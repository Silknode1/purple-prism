import { scrapeMultiple } from '../lib/lightpanda';

async function benchmark() {
  const urls = [
    'https://example.com',
    'https://www.sifive.com',
    'https://news.ycombinator.com',
    'https://techcrunch.com',
    'https://arstechnica.com'
  ];
  
  console.log('🚀 Benchmarking Lightpanda parallel scraping...\n');
  const start = Date.now();
  
  try {
    const results = await scrapeMultiple(urls);
    
    const duration = Date.now() - start;
    const avgTime = duration / urls.length;
    
    console.log(`\n📊 Results:`);
    console.log(`Total time: ${duration}ms`);
    console.log(`Average per site: ${avgTime.toFixed(0)}ms`);
    console.log(`Successful: ${results.filter(r => !r.error).length}/${urls.length}`);
    
    results.forEach((r, i) => {
      console.log(`\n${i+1}. ${r.url}`);
      console.log(`   Status: ${r.error ? '❌ ' + r.error : '✅ Success'}`);
      if (!r.error) {
        console.log(`   Title: ${r.title || 'N/A'}`);
        console.log(`   Content preview: ${r.content.slice(0, 100)}...`);
      }
    });
    
    console.log('\n✅ Benchmark complete!');
  } catch (error) {
    console.error('❌ Benchmark failed:', error);
  }
}

benchmark();
