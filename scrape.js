(async () => {
  const scrape = (await import('website-scraper')).default;
  const options = {
    urls: ['https://www.infinitemoneyglitch.finance/'],
    directory: './site',
    recursive: true,
    maxDepth: 3,
    ignoreErrors: true,
    urlFilter: (url) => url.startsWith('https://www.infinitemoneyglitch.finance/')
  };
  try {
    await scrape(options);
    console.log('Done scraping!');
  } catch(e) {
    console.error('Error:', e.message);
  }
})();
