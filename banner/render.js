const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 420 }, deviceScaleFactor: Number(process.argv[2] || 2) });
  await p.goto('file://' + path.resolve(__dirname, 'banner.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: process.argv[3] || path.resolve(__dirname, '..', 'banner.png') });
  await b.close();
})();
