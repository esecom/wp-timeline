const { chromium } = require('/home/markus/Dokumente/projekte/wp-timeline/esecom-timeline/node_modules/playwright-core');
const fs = require('fs');
const base = 'https://wp-speisekarte.ddev.site';
const ck = Object.fromEntries(fs.readFileSync(__dirname + '/cookies.txt', 'utf8').trim().split('\n').map(l => l.split(/=(.*)/s).slice(0, 2)));
const what = process.argv[2] || 'all';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--ignore-certificate-errors'] });
  const shot = async (name, url, vp, opts = {}) => {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: opts.dpr || 1, reducedMotion: 'reduce', ignoreHTTPSErrors: true, isMobile: !!opts.mobile, hasTouch: !!opts.mobile });
    if (opts.login) await ctx.addCookies([
      { name: ck.LOGGED_IN_COOKIE, value: ck.logged_in, domain: 'wp-speisekarte.ddev.site', path: '/' },
      { name: ck.SECURE_AUTH_COOKIE, value: ck.secure_auth, domain: 'wp-speisekarte.ddev.site', path: '/wp-admin' },
    ]);
    const p = await ctx.newPage();
    await p.goto(base + url, { waitUntil: opts.login ? 'load' : 'networkidle' });
    if (opts.prep) await opts.prep(p);
    await p.waitForTimeout(800);
    const clip = opts.clip ? await opts.clip(p) : undefined;
    await p.screenshot({ path: __dirname + '/' + name + '.png', clip, fullPage: !!opts.full });
    await ctx.close();
  };
  const tlClip = (h) => async (p) => { const r = await p.locator('.esecom-tl').first().boundingBox(); return { x: 0, y: r.y, width: p.viewportSize().width, height: Math.min(h, r.height) }; };
  if (what === 'all' || what === '1') await shot('s1', '/tl-glow/', { width: 1400, height: 2000 }, { clip: tlClip(1150) });
  if (what === 'all' || what === '2') await shot('s2', '/tl-light/', { width: 1400, height: 2000 }, { clip: tlClip(1000) });
  if (what === 'all' || what === '3') await shot('s3', '/tl-glow/', { width: 390, height: 844 }, { dpr: 2, mobile: true, prep: async p => { await p.evaluate(() => window.scrollTo(0, document.querySelector('.esecom-tl').getBoundingClientRect().top + scrollY)); } });
  if (what === 'all' || what === '4') await shot('s4', '/wp-admin/post.php?post=24&action=edit', { width: 1500, height: 950 }, { login: true, prep: async p => {
    await p.waitForTimeout(2500);
    const close = p.locator('.components-modal__screen-overlay button[aria-label="Close"]'); if (await close.count()) await close.first().click();
    const fr = p.frameLocator('iframe[name="editor-canvas"]');
    await fr.locator('.esecom-tl-station').nth(1).locator('h3, h2, [role=textbox]').first().click();
    await p.waitForTimeout(500);
    await p.locator('.block-editor-block-breadcrumb button', { hasText: 'Timeline' }).first().click();
    await p.waitForTimeout(800);
    await fr.locator('body').evaluate(() => window.scrollTo(0, 120));
  } });
  if (what === 'all' || what === '6') await shot('s6', '/wp-admin/post.php?post=24&action=edit', { width: 1500, height: 950 }, { login: true, prep: async p => {
    await p.waitForTimeout(2500);
    const close = p.locator('.components-modal__screen-overlay button[aria-label="Close"]'); if (await close.count()) await close.first().click();
    const fr = p.frameLocator('iframe[name="editor-canvas"]');
    await fr.locator('.esecom-tl-station').nth(1).locator('h3, h2, [role=textbox]').first().click();
    await p.waitForTimeout(500);
    await p.locator('.block-editor-block-breadcrumb button', { hasText: 'Timeline' }).first().click();
    await p.waitForTimeout(800);
    await fr.locator('body').evaluate(() => window.scrollTo(0, 120));
    await p.locator('.block-editor-block-inspector [role=tab]').nth(1).click(); await p.waitForTimeout(800);
  } });
  if (what === 'all' || what === '5') await shot('s5', '/tl-minimal/', { width: 1400, height: 2000 }, { clip: tlClip(900) });
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
