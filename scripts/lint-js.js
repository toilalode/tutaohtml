'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const files = fs.readdirSync(ROOT)
  .filter((name) => name.endsWith('.js'))
  .concat(
    fs.existsSync(path.join(ROOT, 'scripts'))
      ? fs.readdirSync(path.join(ROOT, 'scripts'))
          .filter((name) => name.endsWith('.js'))
          .map((name) => path.join('scripts', name))
      : []
  );

for (const file of files) {
  const code = fs.readFileSync(path.join(ROOT, file), 'utf8');
  new vm.Script(code, { filename: file });
}
console.log('Syntax check passed for ' + files.length + ' JavaScript files.');
