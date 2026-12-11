// The browser a web field drives: Chrome (the default) or Firefox, by FLINT_BENCH_WEB_BROWSER
// (the harness sets it for a Firefox field). FIREFOX.md says why flint's Firefox run is the one
// it is. It takes the environment, so browser.test.mjs checks it without a browser.
//
//   FLINT_CHROME     the Chrome every tool drives (Chrome for Testing, pinned in CI)
//   FLINT_FIREFOX    the Firefox flint drives (a pinned release in CI)

export function browserName(env = process.env) {
  const b = (env.FLINT_BENCH_WEB_BROWSER || 'chrome').toLowerCase();
  if (b !== 'chrome' && b !== 'firefox') throw new Error(`FLINT_BENCH_WEB_BROWSER is ${b}: chrome or firefox`);
  return b;
}

export const isFirefox = (env = process.env) => browserName(env) === 'firefox';
