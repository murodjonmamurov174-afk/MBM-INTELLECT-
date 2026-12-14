const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html', 'utf8');
const assert = require('node:assert/strict');

const ids = [...html.matchAll(/id="([^"]+)"/g)].map(m => m[1]);
assert(ids.length > 0, 'No HTML element IDs found');
assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML IDs found');

const idSet = new Set(ids);
for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
  assert(idSet.has(target), `Broken in-page link: #${target}`);
}
for (const [, target] of html.matchAll(/<label[^>]*for="([^"]+)"/g)) {
  assert(idSet.has(target), `Label points to missing control: ${target}`);
}

const requiredIds = [
  'language', 'complaint', 'analyze', 'clear', 'result',
  'service', 'need', 'customerContact', 'makeRequest',
  'sendRequest', 'copyRequest', 'requestResult'
];
for (const id of requiredIds) {
  assert(idSet.has(id), `Required UI element missing: ${id}`);
}

const scripts = html.split('<script>').slice(1).map(part => part.split('</script>')[0]);
assert(scripts.length >= 2, 'Expected application scripts were not found');
for (let i = 0; i < scripts.length; i++) {
  new vm.Script(scripts[i], { filename: `inline-script-${i + 1}.js` });
}

assert(html.includes('mailto:Murodjonmamurov174@outlook.com'), 'Email handoff missing');
assert(html.includes('navigator.clipboard.writeText(value)'), 'Copy fallback missing');
console.log('MBM smoke checks passed: HTML IDs, anchors, labels, required controls, JS syntax, email and copy flows.');

assert(html.includes('src="./account.js"'), 'Supabase account module is not loaded');
for (const id of ['accountName','accountEmail','accountPassword','accountSignup','accountLogin','accountLogout','accountRefresh','accountStatus','myRequests','myLedger']) {
  assert(idSet.has(id), `Account UI element missing: ${id}`);
}
assert(fs.existsSync('account.js'), 'Supabase account module is missing');
