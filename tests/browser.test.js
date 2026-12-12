// Validate the same HTML a visitor opens on disk or at a GitHub Pages subpath.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const base = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.resolve(base,file),'utf8');
const html = read('index.html');

test('scripts, styles and fonts are present and use project-relative paths', () => {
  const files = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map(m=>m[1]).filter(s=>!s.startsWith('data:'));
  assert.ok(files.includes('src/app.js') && files.includes('src/style.css'));
  for(const file of files) {
    assert.match(file,/^src\/[\w.-]+$/);
    const source = read(file);
    if (file.endsWith('.js')) new vm.Script(source,{filename:file});
    if (file.endsWith('.css')) {
      for(const match of source.matchAll(/url\("([^"]+)"\)/g)) {
        assert.match(match[1],/^\.\.\/fonts\/[\w.-]+\.ttf$/);
        assert.ok(fs.statSync(path.join(base,'src',match[1])).size > 0);
      }
    }
  }
});
test('classic browser scripts load the real graph before app startup', () => {
  const ctx = vm.createContext({});
  const paths = [...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(paths.at(-1),'src/app.js');
  for(const file of paths) {
    if (file==='src/map.js') break;
    vm.runInContext(read(file),ctx,{filename:file});
  }
  assert.equal(vm.runInContext('Network.solve().cost',ctx),19500);
});
