import Anthropic from '@anthropic-ai/sdk';

// Multi-provider AI client
// Supports: Claude (Anthropic), GPT (OpenAI), Gemini (Google)
// Users configure which APIs they want to use

interface AIProvider {
  name: 'claude' | 'openai' | 'gemini';
  client: any;
  available: boolean;
}

interface SynthesisRequest {
  query: string;
  sources: string;
  maxTokens?: number;
}

interface SynthesisResponse {
  text: string;
  provider: string;
  tokensUsed?: number;
}

class MultiProviderAI {
  private providers: AIProvider[] = [];
  private currentProviderIndex = 0;

  constructor() {
    this.initializeProviders();
  }

  private initializeProviders() {
    // Initialize Claude (Anthropic)
    if (process.env.ANTHROPIC_API_KEY) {
      this.providers.push({
        name: 'claude',
        client: new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY }),
        available: true
      });
    }

    // Initialize GPT (OpenAI)
    if (process.env.OPENAI_API_KEY) {
      try {
        // Lazy load OpenAI SDK only if key exists
        const OpenAI = require('openai');
        this.providers.push({
          name: 'openai',
          client: new OpenAI({ apiKey: process.env.OPENAI_API_KEY }),
          available: true
        });
      } catch (error) {
        console.warn('OpenAI SDK not installed. Run: npm install openai');
      }
    }

    // Initialize Gemini (Google)
    if (process.env.GOOGLE_API_KEY) {
      try {
        const { GoogleGenerativeAI } = require('@google/generative-ai');
        this.providers.push({
          name: 'gemini',
          client: new GoogleGenerativeAI(process.env.GOOGLE_API_KEY),
          available: true
        });
      } catch (error) {
        console.warn('Google Generative AI SDK not installed. Run: npm install @google/generative-ai');
      }
    }

    console.log(`🤖 Initialized ${this.providers.length} AI provider(s): ${this.providers.map(p => p.name).join(', ')}`);
  }

  /**
   * Get next available provider (round-robin load balancing)
   */
  private getNextProvider(): AIProvider | null {
    if (this.providers.length === 0) return null;
    
    const provider = this.providers[this.currentProviderIndex];
    this.currentProviderIndex = (this.currentProviderIndex + 1) % this.providers.length;
    
    return provider.available ? provider : this.getNextProvider();
  }

  /**
   * Get specific provider by name
   */
  private getProvider(name: string): AIProvider | null {
    return this.providers.find(p => p.name === name && p.available) || null;
  }

  /**
   * Synthesize research findings using available AI providers
   * Automatically falls back if primary provider fails
   */
  async synthesize(request: SynthesisRequest, preferredProvider?: string): Promise<SynthesisResponse> {
    let provider = preferredProvider 
      ? this.getProvider(preferredProvider)
      : this.getNextProvider();

    if (!provider) {
      throw new Error('No AI providers available. Please configure at least one API key.');
    }

    console.log(`🤖 Using ${provider.name} for synthesis...`);

    try {
      switch (provider.name) {
        case 'claude':
          return await this.synthesizeWithClaude(request, provider.client);
        
        case 'openai':
          return await this.synthesizeWithOpenAI(request, provider.client);
        
        case 'gemini':
          return await this.synthesizeWithGemini(request, provider.client);
        
        default:
          throw new Error(`Unknown provider: ${provider.name}`);
      }
    } catch (error) {
      console.error(`❌ ${provider.name} failed:`, error);
      
      // Try next provider as fallback
      provider.available = false; // Mark as temporarily unavailable
      
      if (this.providers.some(p => p.available)) {
        console.log(`🔄 Falling back to next available provider...`);
        return this.synthesize(request, undefined); // Retry with next provider
      }
      
      throw error;
    }
  }

  private async synthesizeWithClaude(
    request: SynthesisRequest, 
    client: Anthropic
  ): Promise<SynthesisResponse> {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: request.maxTokens || 4000,
      messages: [{
        role: 'user',
        content: `You are Purple Prism, an AI research synthesizer.

RESEARCH QUERY: ${request.query}

SOURCES:
${request.sources}

TASK:
Synthesize the above sources into a comprehensive research report. Include:
1. Key findings from each source
2. Contradictions or agreements between sources
3. Insights unique to each source
4. Overall conclusion

Be thorough but concise. Cite sources by number.`
      }]
    });

    const text = response.content
      .filter((block: any) => block.type === 'text')
      .map((block: any) => block.text)
      .join('\n');

    return {
      text,
      provider: 'claude',
      tokensUsed: response.usage?.total_tokens
    };
  }

  private async synthesizeWithOpenAI(
    request: SynthesisRequest,
    client: any
  ): Promise<SynthesisResponse> {
    const response = await client.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      max_tokens: request.maxTokens || 4000,
      messages: [{
        role: 'system',
        content: 'You are Purple Prism, an AI research synthesizer.'
      }, {
        role: 'user',
        content: `RESEARCH QUERY: ${request.query}

SOURCES:
${request.sources}

TASK:
Synthesize the above sources into a comprehensive research report. Include:
1. Key findings from each source
2. Contradictions or agreements between sources  
3. Insights unique to each source
4. Overall conclusion

Be thorough but concise. Cite sources by number.`
      }]
    });

    return {
      text: response.choices[0]?.message?.content || '',
      provider: 'openai (GPT-4)',
      tokensUsed: response.usage?.total_tokens
    };
  }

  private async synthesizeWithGemini(
    request: SynthesisRequest,
    client: any
  ): Promise<SynthesisResponse> {
    const model = client.getGenerativeModel({ model: 'gemini-pro' });
    
    const prompt = `You are Purple Prism, an AI research synthesizer.

RESEARCH QUERY: ${request.query}

SOURCES:
${request.sources}

TASK:
Synthesize the above sources into a comprehensive research report. Include:
1. Key findings from each source
2. Contradictions or agreements between sources
3. Insights unique to each source
4. Overall conclusion

Be thorough but concise. Cite sources by number.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return {
      text: response.text(),
      provider: 'gemini',
      tokensUsed: undefined // Gemini doesn't expose token usage easily
    };
  }

  /**
   * Parallel multi-model synthesis (ADVANCED FEATURE)
   * Sends same query to multiple providers, returns all responses
   */
  async parallelSynthesize(request: SynthesisRequest): Promise<SynthesisResponse[]> {
    if (this.providers.length < 2) {
      // Not enough providers for parallel synthesis, fall back to single
      return [await this.synthesize(request)];
    }

    console.log(`🚀 Parallel synthesis with ${this.providers.length} providers...`);

    const promises = this.providers.map(async (provider) => {
      try {
        return await this.synthesize(request, provider.name);
      } catch (error) {
        console.error(`${provider.name} failed in parallel mode:`, error);
        return null;
      }
    });

    const results = await Promise.all(promises);
    return results.filter((r): r is SynthesisResponse => r !== null);
  }

  /**
   * Get status of all configured providers
   */
  getProviderStatus() {
    return {
      total: this.providers.length,
      providers: this.providers.map(p => ({
        name: p.name,
        available: p.available
      }))
    };
  }
}

// Export singleton instance
export const aiClient = new MultiProviderAI();
