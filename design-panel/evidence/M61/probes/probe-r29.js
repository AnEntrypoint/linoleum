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
(async () => {
  const [url, assets, longName, outDir, widthArg, cssArg] = process.argv.slice(2); const css = cssArg || '';
  const W = +widthArg;
  fs.mkdirSync(outDir, { recursive: true });
  const out = { width: W };
  const b = await puppeteer.launch({ executablePath: '/usr/bin/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage();
  await p.setViewport({ width: W, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto(url, { waitUntil: 'networkidle0', timeout: 60000 }); if (css) await p.addStyleTag({ content: css });
  out.tie = await p.evaluate(() => {
    const st = document.querySelector('.status');
    const texts = {
      two: 'File is 0:33.29 long; the edit is 0:33.35, within 0.1 s. 2 shortened; largest planned cut 0.08 s on scenes 6 and 9.',
      three: 'File is 0:33.29 long; the edit is 0:33.35, within 0.1 s. 2 shortened; largest planned cut 0.08 s on scenes 6, 9 and 11.',
    };
    const lh = parseFloat(getComputedStyle(st).lineHeight) || parseFloat(getComputedStyle(st).fontSize) * 1.2;
    const res = {};
    for (const [k, t] of Object.entries(texts)) { st.textContent = t; res[k] = { scrollH: st.scrollHeight, clientH: st.clientHeight, lines: Math.round(st.scrollHeight / lh) }; }
    return res;
  });
  const input = await p.waitForSelector('#fileInput', { timeout: 60000, hidden: true });
  await input.uploadFile(assets + '/kitchen.webm');
  await p.waitForFunction(() => document.querySelectorAll('.queue-row').length >= 1, { timeout: 60000 });
  await p.evaluate(() => { const row = document.querySelector('.queue-row'); [...row.querySelectorAll('.mode-btn')].find(x => x.textContent.trim() === 'As is').click(); });
  await p.waitForFunction(() => document.querySelectorAll('.scene-card').length > 0 && !document.querySelector('.queue-row') && !document.querySelector('.status.busy'), { timeout: 240000 });
  await new Promise(r => setTimeout(r, 800));
  await p.evaluate(() => { const c = document.querySelector('.scene-card'); const btn = c && c.querySelector('button[title="Copy this scene to Overlay 1"]'); if (btn) btn.click(); });
  await new Promise(r => setTimeout(r, 800));
  await p.evaluate(() => { const t = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'Tracks'); if (t) t.click(); });
  await new Promise(r => setTimeout(r, 600));
  out.label = await p.evaluate(() => {
    const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { t: Math.round(b.top), b: Math.round(b.bottom) }; };
    const lanes = document.querySelector('.lanes-scroll');
    const labels = [...document.querySelectorAll('.track-label')].map(el => ({ text: el.textContent.replace(/\s+/g, ' ').trim().slice(0, 40), rect: r(el) }));
    return { window: r(lanes), labels };
  });
  const lanesEl = await p.$('.lanes-scroll');
  if (lanesEl) await lanesEl.screenshot({ path: outDir + '/w' + W + '-tracks-lanes.png' });
  await p.close();
  const q = await b.newPage();
  await q.setViewport({ width: W, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await q.goto(url, { waitUntil: 'networkidle0', timeout: 60000 }); if (css) await q.addStyleTag({ content: css });
  const fi = await q.waitForSelector('#fileInput', { timeout: 60000, hidden: true });
  await fi.uploadFile(assets + '/kitchen.webm');
  await q.waitForFunction(() => document.querySelectorAll('.queue-row').length >= 1, { timeout: 60000 });
  await dropFileFn(q, assets + '/' + longName, longName);
  await q.waitForFunction(() => document.querySelectorAll('.queue-row').length >= 2, { timeout: 60000 });
  await new Promise(r => setTimeout(r, 400));
  out.queueTop = await q.evaluate(() => { const r = (el) => { const b = el.getBoundingClientRect(); return Math.round(b.top) + '-' + Math.round(b.bottom); }; const cue = document.querySelector('.import-queue .scroll-cue'); return { firstRow: r(document.querySelector('.queue-row')), box: r(document.querySelector('.import-queue')), cueDisplay: cue ? getComputedStyle(cue).display : null, scroller: (() => { const b = document.querySelector('.queue-scroll').getBoundingClientRect(); return Math.round(b.top) + '-' + Math.round(b.bottom); })(), above: document.querySelector('.import-queue').dataset.above || null }; });
  await q.evaluate(() => { const s = document.querySelector('.queue-scroll'); s.scrollTop = s.scrollHeight; });
  await new Promise(r => setTimeout(r, 400));
  out.scroller = await q.evaluate(() => { const r = (el) => { const b = el.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; }; const s = document.querySelector('.queue-scroll'); const row = document.querySelector('.queue-row'); const tr = document.querySelector('.transport'); return { scroller: r(s), row1: r(row), transport: tr ? r(tr) : null, scrollerScroll: [s.scrollHeight, s.clientHeight], docOvf: document.documentElement.scrollWidth - document.documentElement.clientWidth }; });
  out.queueEnd = await q.evaluate(() => { const b = document.querySelector('.import-queue'); const before = getComputedStyle(b, '::before').content; return { above: b.dataset.above || null, beforeContent: before }; });
  await q.screenshot({ path: outDir + '/w' + W + '-queue-end.png' });
  console.log('PROBE29 ' + JSON.stringify(out));
  await b.close();
  process.exit(0);
})().catch(e => { console.log('PROBE29 ERROR ' + String(e && e.stack || e).slice(0, 500)); process.exit(1); });
