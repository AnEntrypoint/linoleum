const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
  const out = {};
  for (const W of [360, 390]) {
    const p = await b.newPage();
    await p.setViewport({ width: W, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await p.goto(process.argv[2], { waitUntil: 'networkidle0', timeout: 60000 });
    out[W] = await p.evaluate(() => {
      const st = document.querySelector('.status');
      const texts = {two2d: "File is 0:33.29 long; the edit is 0:33.35, within 0.1 s. 2 shortened; largest planned cut 0.08 s on scenes 10 and 11.",three2d: "File is 0:33.29 long; the edit is 0:33.35, within 0.1 s. 2 shortened; largest planned cut 0.08 s on scenes 10, 11 and 12.",count3: "File is 0:33.29 long; the edit is 0:33.35, within 0.1 s. 2 shortened; largest planned cut 0.08 s on 3 scenes.",two2dCount: "File is 0:33.29 long; the edit is 0:33.35, within 0.1 s. 2 shortened; largest planned cut 0.08 s on scenes 9 and 10."};
      const lh = parseFloat(getComputedStyle(st).lineHeight) || parseFloat(getComputedStyle(st).fontSize) * 1.2;
      const res = {};
      for (const [k, t] of Object.entries(texts)) { st.textContent = t; res[k] = { lines: Math.round(st.scrollHeight / lh), fits: st.scrollHeight <= st.clientHeight + 1 }; }
      return res;
    });
    await p.close();
  }
  console.log('TIE28 ' + JSON.stringify(out));
  await b.close();
  process.exit(0);
})().catch(e => { console.log('TIE28 ERROR ' + String(e && e.stack || e).slice(0, 300)); process.exit(1); });
