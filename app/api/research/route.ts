import Anthropic from '@anthropic-ai/sdk';
import { Client } from '@notionhq/client';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';
export const revalidate = 60;

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const notion = new Client({
  auth: process.env.NOTION_API_KEY!,
});

const DOMAIN_PATTERNS = {
  'AI/ML': /\b(ai|ml|machine learning|neural|transformer|gpt|llm|deep learning|pytorch|tensorflow)\b/i,
  'Health': /\b(health|medical|vitamin|supplement|creatine|fitness|nutrition|workout|diet)\b/i,
  'Recruiting': /\b(recruit|hiring|candidate|job|talent|engineer|developer|sourcing)\b/i,
  'Physics': /\b(physics|quantum|particle|relativity|mechanics|cosmology|string theory)\b/i,
  'Neuroscience': /\b(neuroscience|brain|cognitive|dopamine|serotonin|neuron|synapse)\b/i,
  '3D Printing': /\b(3d print|filament|pla|abs|fdm|sla|slicer|nozzle)\b/i,
  'Business': /\b(business|startup|revenue|market|strategy|sales|growth)\b/i,
  'Automation': /\b(automat|workflow|zapier|n8n|integromat|make|pipeline)\b/i,
};

function detectDomain(query: string): string {
  for (const [domain, pattern] of Object.entries(DOMAIN_PATTERNS)) {
    if (pattern.test(query)) return domain;
  }
  return 'General';
}

async function saveToNotion(
  query: string,
  results: string,
  domain: string,
  outputFormat: string,
  depth: string
): Promise<boolean> {
  try {
    const now = new Date().toISOString();
    
    await notion.pages.create({
      parent: { database_id: process.env.NOTION_DATABASE_ID! },
      properties: {
        Title: {
          title: [{ text: { content: query.slice(0, 100) } }],
        },
        Domain: {
          select: { name: domain },
        },
        'Output Format': {
          select: { name: outputFormat },
        },
        Depth: {
          select: { name: depth },
        },
        Date: {
          date: { start: now },
        },
      },
      children: [
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{ text: { content: 'Research Query' } }],
          },
        },
        {
          object: 'block',
          type: 'quote',
          quote: {
            rich_text: [{ text: { content: query } }],
          },
        },
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{ text: { content: 'Results' } }],
          },
        },
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [{ text: { content: results.slice(0, 2000) } }],
          },
        },
      ],
    });
    
    return true;
  } catch (error) {
    console.error('Notion save failed:', error);
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const { query, outputFormat = 'quick', depth = 'standard', saveToNotion: shouldSave = true } = await req.json();
    
    if (!query) {
      return NextResponse.json({ error: 'Query required' }, { status: 400 });
    }
    
    const domain = detectDomain(query);
    
    const systemPrompt = `You are the Omni-Research Engine with deep expertise across multiple domains.

CURRENT QUERY DOMAIN: ${domain}
OUTPUT FORMAT: ${outputFormat}
RESEARCH DEPTH: ${depth}

Execute multi-engine research strategy optimized for this domain. Synthesize results with source attribution.

${outputFormat === 'quick' ? 'Provide concise key findings with sources.' : ''}
${outputFormat === 'notion' ? 'Format for Notion with clear sections and bullet points.' : ''}
${outputFormat === 'presentation' ? 'Structure as presentation outline with slide-worthy insights.' : ''}
${outputFormat === 'deepdoc' ? 'Provide comprehensive analysis with full citations and methodology.' : ''}
${outputFormat === 'audio' ? 'Write conversational script suitable for voice narration (3-5 min).' : ''}

${depth === 'quick' ? 'Quick scan: Surface-level, key points only (5 min equivalent).' : ''}
${depth === 'standard' ? 'Standard dive: Multiple sources with analysis (15 min equivalent).' : ''}
${depth === 'deep' ? 'Deep immersion: Comprehensive multi-perspective research (30+ min equivalent).' : ''}`;

    const stream = await anthropic.messages.stream({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 4000,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: query,
        },
      ],
    });

    let fullResponse = '';
    
    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
              const text = chunk.delta.text;
              fullResponse += text;
              
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
            }
          }
          
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`));
          
          if (shouldSave && process.env.NOTION_API_KEY && process.env.NOTION_DATABASE_ID) {
            saveToNotion(query, fullResponse, domain, outputFormat, depth).catch(console.error);
          }
          
          controller.close();
        } catch (error) {
          console.error('Stream error:', error);
          controller.error(error);
        }
      },
    });

    return new NextResponse(readableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive',
        'X-Content-Type-Options': 'nosniff',
      },
    });
    
  } catch (error: any) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
