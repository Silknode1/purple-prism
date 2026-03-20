import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';

const execAsync = promisify(exec);

const LIGHTPANDA_BIN = path.join(process.cwd(), 'bin', 'lightpanda');

export interface ScrapeResult {
  url: string;
  title?: string;
  content: string;
  links?: string[];
  metadata?: Record<string, any>;
  error?: string;
}

/**
 * Scrape a single URL using Lightpanda
 */
export async function scrapeSite(url: string): Promise<ScrapeResult> {
  try {
    const { stdout, stderr } = await execAsync(
      `${LIGHTPANDA_BIN} fetch --json "${url}"`,
      { 
        timeout: 10000, // 10s timeout
        maxBuffer: 1024 * 1024 * 10 // 10MB max output
      }
    );

    if (stderr) {
      console.warn(`Lightpanda warning for ${url}:`, stderr);
    }

    // Parse JSON output
    const result = JSON.parse(stdout);
    
    return {
      url,
      title: result.title || '',
      content: result.text || result.content || '',
      links: result.links || [],
      metadata: result.metadata || {}
    };
  } catch (error) {
    console.error(`Lightpanda error for ${url}:`, error);
    return {
      url,
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Scrape multiple URLs in parallel
 */
export async function scrapeMultiple(urls: string[]): Promise<ScrapeResult[]> {
  console.log(`🌐 Scraping ${urls.length} sites in parallel...`);
  const startTime = Date.now();
  
  const results = await Promise.allSettled(
    urls.map(url => scrapeSite(url))
  );
  
  const duration = Date.now() - startTime;
  console.log(`✅ Scraped ${urls.length} sites in ${duration}ms`);
  
  return results.map((result, index) => {
    if (result.status === 'fulfilled') {
      return result.value;
    } else {
      return {
        url: urls[index],
        content: '',
        error: result.reason?.message || 'Unknown error'
      };
    }
  });
}

/**
 * Find relevant sources for a research query
 */
export async function findResearchSources(query: string): Promise<string[]> {
  // Simple heuristic: generate likely source URLs
  // In production, integrate with web search API
  
  const keywords = query.toLowerCase().split(' ');
  const sources: string[] = [];
  
  // Technology keywords → tech blogs
  if (keywords.some(k => ['ai', 'ml', 'tech', 'software', 'riscv', 'risc-v', 'quantum'].includes(k))) {
    sources.push('https://techcrunch.com');
    sources.push('https://arstechnica.com');
    sources.push('https://www.sifive.com/blog');
  }
  
  // Research keywords → academic sources
  if (keywords.some(k => ['research', 'study', 'paper', 'science'].includes(k))) {
    sources.push('https://arxiv.org');
  }
  
  // News keywords → news sites
  if (keywords.some(k => ['news', 'latest', 'recent', 'update'].includes(k))) {
    sources.push('https://news.ycombinator.com');
  }
  
  // Default: always add HN for tech context
  if (!sources.includes('https://news.ycombinator.com')) {
    sources.push('https://news.ycombinator.com');
  }
  
  return sources.slice(0, 5); // Limit to 5 sources for now
}

/**
 * Autonomous research using Lightpanda + Claude
 */
export async function autonomousResearch(query: string): Promise<{
  sources: ScrapeResult[];
  summary: string;
}> {
  // 1. Find relevant sources
  const sourceUrls = await findResearchSources(query);
  
  // 2. Scrape all sources in parallel
  const sources = await scrapeMultiple(sourceUrls);
  
  // 3. Filter out failed scrapes
  const successfulSources = sources.filter(s => !s.error && s.content);
  
  // 4. Generate summary
  const summary = `
Researched "${query}" across ${successfulSources.length} sources:
${successfulSources.map((s, i) => `${i+1}. ${s.title || s.url}`).join('\n')}
  `.trim();
  
  return { sources: successfulSources, summary };
}
