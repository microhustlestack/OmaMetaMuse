const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, 'Safety.js'), 'utf8'), ctx);
assert.equal(ctx.serviceState('active\n'), 'active');
for (const input of ['', '<img src="https://example.invalid/tracker">', 'active\n<img>', 'a'.repeat(10000)]) {
  assert.equal(ctx.serviceState(input), 'unavailable');
  assert.ok(!/[<>]/.test(ctx.tooltip(input)));
}
assert.equal(ctx.tooltip('<b>&"\''), '&lt;b&gt;&amp;&quot;&#39;');
assert.ok(ctx.tooltip('a'.repeat(10000)).length <= 512);
const qml = fs.readFileSync(path.join(__dirname, 'BarWidget.qml'), 'utf8');
assert.equal((qml.match(/return Safety\.tooltip\(/g) || []).length, 3);
assert.ok(qml.includes('root.linkState = Safety.serviceState(text)'));
assert.ok(qml.includes('textFormat: Text.PlainText'));
console.log('Muse tooltip and service-output safety tests passed');
