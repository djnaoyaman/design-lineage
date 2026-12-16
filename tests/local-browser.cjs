// Keep the reader tests on their local server, including during the first page load.
// This also prevents staging visits and UI interactions from reaching production analytics.
const { chromium } = require('playwright');

async function localOnly(target) {
  await target.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === 'http://127.0.0.1:8793' || url.origin === 'http://localhost:8793') {
      return route.fallback();
    }
    return route.abort('blockedbyclient');
  });
  return target;
}

exports.launchLocalBrowser = async options => {
  const browser = await chromium.launch(options);
  return {
    newPage: async opts => localOnly(await browser.newPage(opts)),
    newContext: async opts => localOnly(await browser.newContext(opts)),
    close: () => browser.close()
  };
};
