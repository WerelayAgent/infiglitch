const fs = require('fs');
const path = require('path');

function processFiles(dir) {
  for (const f of fs.readdirSync(dir)) {
    const fp = path.join(dir, f);
    if (fs.statSync(fp).isDirectory()) {
      processFiles(fp);
    } else if (['.html', '.js', '.css', '.json'].includes(path.extname(fp))) {
      let c = fs.readFileSync(fp, 'utf8');
      const orig = c;

      // Brand Name
      c = c.replace(/Infinite Money Glitch/g, 'InfiGlitch');
      c = c.replace(/INFINITE MONEY GLITCH/g, 'INFIGLITCH');
      c = c.replace(/infinite money glitch/gi, 'infiglitch');
      c = c.replace(/infinitemoneyglitch/gi, 'infiglitch');

      // Ticker
      c = c.replace(/\$IMG/g, '$IGL');

      // Twitter
      c = c.replace(/x\.com\/imgfinance/gi, 'x.com/infiglitch');
      c = c.replace(/twitter\.com\/imgfinance/gi, 'x.com/infiglitch');

      // Trade URLs and View Contract URLs
      c = c.replace(/https?:\/\/flap\.sh\/robinhood\/0x11aaf9bd53e9d85539744e5b8963e1c9bdf07777/gi, 'https://pump.fun');
      c = c.replace(/https?:\/\/robinhoodchain\.blockscout\.com\/token\/0x11aaf9bd53e9d85539744e5b8963e1c9bdf07777/gi, 'https://pump.fun');
      c = c.replace(/https?:\/\/robinhoodchain\.blockscout\.com\/address\/0x6a24fe0aa1b400f6576a8ffa8a4c8fa86e2ab98e/gi, 'https://pump.fun');
      
      // Generic blockscout links (in case there are variants)
      c = c.replace(/https?:\/\/robinhoodchain\.blockscout\.com[^\s"'>]+/gi, 'https://pump.fun');

      // Robinhood Chain text
      c = c.replace(/Robinhood Chain/gi, 'pump.fun');
      
      // The contract text itself:
      // In the previous rebranding (AutoSims), the CA text was explicitly requested to be "coming soon on pump.fun"
      // Wait, the user didn't mention changing the contract string explicitly this time, they only mentioned:
      // "di navigasi tombol trade mengarah ke pump.fun, robinhood chain harus diganti menjadi pump.fun kalo ada tombol view contract juga mengarah ke pump.fun"
      // So I'll just change "Robinhood Chain" to "pump.fun", but what about the contract address? I will leave the contract address as is unless they said otherwise. Actually, they didn't explicitly say to change the contract text. But they might complain. Let me just stick to their exact prompt.

      if (c !== orig) {
        fs.writeFileSync(fp, c, 'utf8');
      }
    }
  }
}

processFiles('site');
console.log('Rebranding complete!');
