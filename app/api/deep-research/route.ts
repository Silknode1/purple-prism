import { NextRequest } from 'next/server';
import { autonomousResearch } from '@/lib/lightpanda';
import { aiClient } from '@/lib/ai-client';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { query, deepResearchMode, preferredProvider } = await req.json();

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const sendMessage = (text: string) => {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
        };

        if (deepResearchMode) {
          // LIGHTPANDA MODE: Autonomous parallel research
          sendMessage('🔮 Initializing Lightpanda Deep Research...\n\n');
          
          try {
            // Step 1: Autonomous research with Lightpanda
            sendMessage('🌐 Finding relevant sources...\n');
            const { sources, summary } = await autonomousResearch(query);
            
            sendMessage(`\n📊 Successfully scraped ${sources.length} sources:\n`);
            sources.forEach((source, i) => {
              sendMessage(`${i+1}. ${source.title || source.url}\n`);
            });
            
            // Show which AI provider will be used
            const providerStatus = aiClient.getProviderStatus();
            sendMessage(`\n🤖 Using ${providerStatus.total} AI provider(s) for synthesis...\n\n`);
            
            // Step 2: Send to AI for synthesis (multi-provider support)
            const sourceTexts = sources
              .map((s, i) => `Source ${i+1}: ${s.url}\nTitle: ${s.title}\nContent: ${s.content.slice(0, 2000)}...`)
              .join('\n\n---\n\n');
            
            const response = await aiClient.synthesize({
              query,
              sources: sourceTexts,
              maxTokens: 4000
            }, preferredProvider);

            // Show which provider was actually used
            sendMessage(`✅ Synthesis by ${response.provider}\n\n`);
            sendMessage(response.text);
            
          } catch (error) {
            sendMessage(`\n❌ Error during research: ${(error as Error).message}\n`);
          }
          
        } else {
          // STANDARD MODE: Quick AI synthesis (single provider)
          sendMessage('⚡ Running standard research...\n\n');
          
          const response = await aiClient.synthesize({
            query,
            sources: '',
            maxTokens: 2000
          }, preferredProvider);

          sendMessage(response.text);
        }

        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
