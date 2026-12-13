const puppeteer = require('puppeteer-core');
const fs = require('fs');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const [MODE, URL_, PROJ, SRT, OUTF] = process.argv.slice(2);
const WIDTHS = [280, 300, 320, 340, 360, 375, 390, 412, 430, 480, 540, 600, 640, 672, 719, 720, 768, 820, 880, 960, 1024, 1099, 1100, 1180, 1199, 1200, 1280, 1366, 1440, 1600, 1920, 2560, 3000, 3840];
const HEIGHTS = [300, 360, 400, 480, 540, 600, 700, 800, 900, 1080, 1400, 2400];
const TOUCH_W = [280, 320, 360, 375, 390, 412, 430, 600, 768, 1024];
const TOUCH_H = [568, 667, 740, 844, 932];
const TEXT_W = [280, 320, 390, 720, 1024, 1280, 1920];
const TEXT_H = [540, 800];
function measure(scaleText) {
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const isVisible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none';
  };
  if (scaleText) {
    for (const el of document.querySelectorAll('body *')) {
      if (el.closest('svg')) continue;
      if (!el.dataset.tsBase) { el.dataset.tsBase = String(parseFloat(getComputedStyle(el).fontSize)); }
      el.style.fontSize = (parseFloat(el.dataset.tsBase) * 1.3) + 'px';
    }
  }
  for (const el of document.querySelectorAll('*')) { if (el.scrollTop) el.scrollTop = 0; if (el.scrollLeft) el.scrollLeft = 0; }
  window.scrollTo(0, 0);
  const ctrls = [...document.querySelectorAll('button, input:not([type=hidden]), select, textarea, [role=slider], [role=button], a[href]')].filter((el) => !el.closest('.hidden-file-input') && isVisible(el));
  const label = (el) => (el.getAttribute('aria-label') || el.textContent || el.placeholder || el.id || el.tagName).trim().slice(0, 48);
  const inVp = (r) => r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  const centerIn = (r) => { const x = r.left + r.width / 2, y = r.top + r.height / 2; return x >= 0 && y >= 0 && x <= vw && y <= vh; };
  const res = {};
  res.docOverflowX = Math.max(0, document.documentElement.scrollWidth - vw);
  const probe = (sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), centerIn: centerIn(r), visibleFrac: Math.round(Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) / Math.max(1, r.height) * 100) }; };
  res.transport = probe('.play-btn');
  res.status = probe('.statusbar');
  res.preview = probe('.preview-stage');
  const covered = [];
  for (const c of ctrls) {
    const r = c.getBoundingClientRect();
    if (!inVp(r) || !centerIn(r) || c.disabled) continue;
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (!hit || !(c === hit || c.contains(hit))) covered.push(label(c));
  }
  res.coveredAtRest = covered.slice(0, 12);
  res.coveredCount = covered.length;

  const scrollAncestor = (el) => { let p = el.parentElement; while (p && p !== document.body) { const cs = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(cs.overflowY) && p.scrollHeight > p.clientHeight + 1) return p; p = p.parentElement; } return null; };
  const scrollAncestorX = (el) => { let p = el.parentElement; while (p && p !== document.body) { const cs = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(cs.overflowX) && p.scrollWidth > p.clientWidth + 1) return p; p = p.parentElement; } return null; };
  const fullyInside = (c, r) => { for (let p = c.parentElement; p && p !== document.body; p = p.parentElement) { const cs = getComputedStyle(p); const b = p.getBoundingClientRect(); if (/(auto|scroll|hidden)/.test(cs.overflowY) && p.scrollHeight > p.clientHeight + 1 && !(r.top >= Math.max(b.top, 0) - 0.5 && r.bottom <= Math.min(b.bottom, vh) + 0.5)) return false; if (/(auto|scroll|hidden)/.test(cs.overflowX) && p.scrollWidth > p.clientWidth + 1 && !(r.left >= Math.max(b.left, 0) - 0.5 && r.right <= Math.min(b.right, vw) + 0.5)) return false; } return true; };
  const coveredStrict = [];
  for (const c of ctrls) {
    const r = c.getBoundingClientRect();
    if (!inVp(r) || !centerIn(r) || c.disabled || !fullyInside(c, r)) continue;
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (!hit || !(c === hit || c.contains(hit))) coveredStrict.push(label(c));
  }
  res.coveredStrict = coveredStrict.slice(0, 12);
  res.coveredStrictCount = coveredStrict.length;
  const unreachable = [];
  for (const c of ctrls) {
    if (c.disabled) continue;
    c.scrollIntoView({ block: 'center', inline: 'nearest' });
    const r = c.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (x < 0 || y < 0 || x > vw || y > vh) { unreachable.push(label(c)); continue; }
    const hit = document.elementFromPoint(x, y);
    if (!hit || !(c === hit || c.contains(hit))) unreachable.push(label(c));
  }
  window.scrollTo(0, 0);
  res.unreachable = unreachable.slice(0, 12);
  res.unreachableCount = unreachable.length;
  res.controls = ctrls.length;
  const small = ctrls.filter((c) => !c.disabled).map((c) => { const r = c.getBoundingClientRect(); return { l: label(c), w: Math.round(r.width), h: Math.round(r.height) }; }).filter((o) => o.w < 44 || o.h < 44);
  res.smallTargets = small.length;
  res.smallSample = small.slice(0, 10);
  const ws = document.querySelector('.workspace');
  res.workspaceWidthRatio = ws ? Math.round((ws.getBoundingClientRect().width / vw) * 100) / 100 : null;
  const bottoms = [...document.querySelectorAll('.workspace > *')].map((el) => el.getBoundingClientRect()).filter((r) => r.height > 0).map((r) => r.bottom);
  res.contentBottom = bottoms.length ? Math.round(Math.max(...bottoms)) : null;
  res.vh = vh; res.vw = vw;
  res.docH = document.documentElement.scrollHeight;
  return res;
}
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
  const p = await b.newPage();
  p.on('dialog', (d) => d.accept());
  const errs = [];
  p.on('pageerror', (e) => errs.push(String(e.message).slice(0, 200)));
  const out = { mode: MODE, results: [], errs };
  const boot = async (touch) => {
    await p.setViewport({ width: 1280, height: 800, hasTouch: !!touch, isMobile: !!touch });
    await p.goto(URL_, { waitUntil: 'load', timeout: 120000 });
    await sleep(700);
    await p.evaluate(() => localStorage.removeItem('linoleum-draft-v1'));
    await (await p.$('#projectInput')).uploadFile(PROJ);
    await sleep(2000);
    if (SRT) { await (await p.$('#captionInput')).uploadFile(SRT); await sleep(1200); }
  };
  if (MODE === 'grid' || MODE === 'text') {
    await boot(false);
    if (MODE === 'grid') {
      for (const w of WIDTHS) for (const h of HEIGHTS) {
        await p.setViewport({ width: w, height: h });
        await sleep(120);
        out.results.push(await p.evaluate(measure, false));
        out.results[out.results.length - 1].cfg = w + 'x' + h;
      }
    } else {
      for (const w of TEXT_W) for (const h of TEXT_H) {
        await p.setViewport({ width: w, height: h });
        await sleep(150);
        out.results.push(await p.evaluate(measure, true));
        out.results[out.results.length - 1].cfg = 'text ' + w + 'x' + h;
      }
    }
  } else if (MODE === 'touch') {
    await boot(true);
    for (const w of TOUCH_W) for (const h of TOUCH_H) {
      await p.setViewport({ width: w, height: h, hasTouch: true, isMobile: true });
      await sleep(150);
      out.results.push(await p.evaluate(measure, false));
      out.results[out.results.length - 1].cfg = 'touch ' + w + 'x' + h;
    }
  } else if (MODE === 'motion') {
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await boot(false);
    for (const [w, h] of [[280, 540], [390, 844], [720, 600], [1280, 800], [1920, 1080], [3840, 2400]]) {
      await p.setViewport({ width: w, height: h });
      await sleep(150);
      const r = await p.evaluate(measure, false);
      r.cfg = 'motion ' + w + 'x' + h;
      r.animations = await p.evaluate(() => document.getAnimations().length);
      out.results.push(r);
    }
  }
  fs.writeFileSync(OUTF, JSON.stringify(out, null, 1));
  console.log('SWEEP ' + MODE + ' ' + out.results.length + ' configs, errs ' + errs.length);
  await b.close();
})().catch((e) => { console.log('SWEEP ERROR ' + e.message.slice(0, 500)); process.exit(1); });
