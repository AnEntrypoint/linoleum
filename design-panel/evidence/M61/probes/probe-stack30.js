const puppeteer = require('puppeteer-core');
const fs = require('fs');
const dropFileFn = async (page, assetPath, name) => {
  const b64 = fs.readFileSync(assetPath).toString('base64');
  await page.evaluate((data, fname) => {
    const bin = atob(data);
    const u8 = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const dt = new DataTransfer();
    dt.items.add(new File([u8], fname, { type: 'video/webm' }));
    window.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, b64, name);
};
const sleepMs = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const [url, assets, outDir, widthArg, cssArg] = process.argv.slice(2);
  const W = +widthArg;
  const css = cssArg || '';
  fs.mkdirSync(outDir, { recursive: true });
  const b = await puppeteer.launch({ executablePath: '/usr/bin/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage();
  await p.setViewport({ width: W, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  if (css) await p.addStyleTag({ content: css });
  const fi = await p.waitForSelector('#fileInput', { timeout: 60000, hidden: true });
  await fi.uploadFile(assets + '/kitchen.webm');
  await p.waitForFunction(() => document.querySelectorAll('.queue-row').length >= 1, { timeout: 60000 });
  await p.evaluate(() => { const row = [...document.querySelectorAll('.queue-row')].find((r) => r.textContent.includes('kitchen.webm')); const btn = [...row.querySelectorAll('.mode-btn')].find((x) => x.textContent.trim() === 'Split'); btn.click(); });
  await p.waitForFunction(() => document.querySelectorAll('.scene-card').length > 0 && !document.querySelector('.status.busy'), { timeout: 240000 });
  await sleepMs(800);
  await dropFileFn(p, assets + '/nature.webm', 'nature.webm');
  await p.waitForFunction(() => document.querySelectorAll('.queue-row').length >= 1, { timeout: 60000 });
  await sleepMs(700);
  const out = await p.evaluate(() => {
    const r = (sel) => { const el = document.querySelector(sel); if (!el) return null; const b = el.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; };
    const cards = [...document.querySelectorAll('.scene-card')].map((c) => { const b = c.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; }).slice(0, 2);
    return { paneScenes: r('.pane-scenes'), queueBox: r('.import-queue'), stackList: r('.stack-list'), bulkBar: r('.bulk-bar'), paneFoot: r('.pane-foot'), firstCard: cards[0] || null, queueRows: document.querySelectorAll('.queue-row').length, queueFilesOpen: (document.querySelector('details.queue-files') || {}).open, status: (document.querySelector('.status') || {}).textContent };
  });
  await p.screenshot({ path: outDir + '/w' + W + '-stack-with-waiting.png' });
  console.log('PROBE30 ' + JSON.stringify(out));
  await b.close();
  process.exit(0);
})().catch((e) => { console.log('PROBE30 ERROR ' + String(e && e.stack || e).slice(0, 400)); process.exit(1); });
