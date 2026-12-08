async page => {
  const base = 'http://localhost:3000';
  const routes = ['/', '/writing', '/projects', '/about', '/resume', '/contact'];
  const viewports = [
    { width: 1440, height: 900 },
    { width: 1280, height: 800 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 },
  ];
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto(base);
  await page.evaluate(() => localStorage.removeItem('houssamhamdy-theme'));
  await page.reload();
  if (await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme) !== 'light') {
    throw new Error('The site should default to light mode');
  }
  const results = [];
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    for (const route of routes) {
      const response = await page.goto(base + route);
      if (response.status() !== 200) throw new Error(`${route}: HTTP ${response.status()}`);
      await page.evaluate(() => document.fonts.ready);
      const layout = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        grid: getComputedStyle(document.body).backgroundImage.includes('linear-gradient'),
        headings: document.querySelectorAll('h1').length,
      }));
      if (layout.overflow || !layout.grid || layout.headings !== 1) {
        throw new Error(`${route} at ${viewport.width}: ${JSON.stringify(layout)}`);
      }
      const links = await page.locator('a[href^="/"]').evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
      if (links.some(link => !routes.includes(link))) throw new Error(`Unexpected internal link: ${route}`);
    }
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    await page.getByRole('img', { name: 'Houssam Hamdy', exact: true }).evaluate(image => image.decode());
    await page.screenshot({ path: `output/playwright/home-${viewport.width}.png`, fullPage: true });
    results.push({ viewport, routes: 'passed', overflow: false, grid: true });
  }
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  if ((await menu.boundingBox()).height > 48) throw new Error('Menu label wraps at small mobile width');
  await menu.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Explore the notebook' });
  await dialog.waitFor();
  await dialog.getByRole('link', { name: 'Contact', exact: true }).focus();
  await page.keyboard.press('Tab');
  if (!await page.getByRole('button', { name: 'Close menu', exact: true }).evaluate(node => node === document.activeElement)) {
    throw new Error('Menu focus did not wrap');
  }
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  if (!await menu.evaluate(node => node === document.activeElement)) throw new Error('Focus was not restored');
  await menu.click();
  await dialog.getByRole('link', { name: 'Writing', exact: true }).click();
  await page.waitForURL('**/writing');
  await dialog.waitFor({ state: 'hidden' });
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  if (!await page.evaluate(() => getComputedStyle(document.body).backgroundImage === 'none')) throw new Error('Forced-colors grid override failed');
  await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'no-preference' });
  await page.goto(base);
  const fonts = await page.evaluate(() => [...document.fonts].filter(font => font.status === 'loaded').map(font => font.family));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) {
    throw new Error('Horizontal overflow at 200% text size');
  }
  await page.evaluate(() => document.documentElement.style.fontSize = '');
  const themeToggle = page.getByRole('button', { name: 'Dark mode', exact: true });
  await themeToggle.press('Space');
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      const response = await page.goto(base + route);
      await page.getByRole('button', { name: 'Dark mode', pressed: true }).waitFor();
      const darkLayout = await page.evaluate(() =>
        getComputedStyle(document.documentElement).colorScheme === 'dark' &&
        getComputedStyle(document.body).backgroundImage.includes('linear-gradient') &&
        document.documentElement.scrollWidth <= innerWidth
      );
      if (response.status() !== 200 || !darkLayout) throw new Error(`Dark mode failed on ${route} at ${width}px`);
      if (route === '/' || route === '/contact') {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: `output/playwright/theme-dark-${route === '/' ? 'home' : 'contact'}-${width}.png`, fullPage: true });
      }
    }
  }
  await themeToggle.click();
  await page.getByRole('button', { name: 'Dark mode', pressed: false }).waitFor();
  await page.reload();
  if (await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme) !== 'light') {
    throw new Error('Light mode did not persist');
  }
  const missing = await page.goto(base + '/environment-missing-page');
  if (missing.status() !== 404) throw new Error('Missing page must return 404');
  const unexpectedErrors = errors.filter(error => !error.includes('404 (Not Found)'));
  if (unexpectedErrors.length) throw new Error(unexpectedErrors.join('\n'));
  return {
    results, fonts, keyboard: 'passed', forcedColors: 'passed', themePersistence: 'passed', consoleErrors: unexpectedErrors,
    pending: ['Articles and article-local sidebars are not implemented'],
  };
}
