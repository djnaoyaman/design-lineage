// Local reader tests must not resolve any external host, including analytics.
// Keep the browser's normal cache and image loading behavior for local artwork.
const { chromium } = require('playwright');

exports.launchLocalBrowser = (options = {}) => chromium.launch({
  ...options,
  args: [
    ...(options.args || []),
    '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost'
  ]
});
