'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const WWW_DIR = path.join(ROOT, 'ios', 'App', 'www');

const ROOT_FILES = fs.readdirSync(ROOT).filter((name) => {
  const ext = path.extname(name).toLowerCase();
  return ext === '.html' || ext === '.css' || ext === '.js' || ext === '.json';
}).filter((name) => name !== 'package.json' && name !== 'package-lock.json' && name !== 'server.js');

const EXTRA_DIRS = ['lib', 'icons'];

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function verifyIndexRefs() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const missing = [];
  const attrRegex = /(?:src|href)=["']([^"']+)["']/g;
  let match;
  while ((match = attrRegex.exec(html)) !== null) {
    const ref = match[1];
    if (ref.startsWith('http') || ref.startsWith('data:')) continue;
    if (!fs.existsSync(path.join(WWW_DIR, ref))) missing.push(ref);
  }
  const loadPatchedRegex = /loadPatched\(['"]([^'"]+)['"]\)/g;
  while ((match = loadPatchedRegex.exec(html)) !== null) {
    const ref = match[1];
    if (!fs.existsSync(path.join(WWW_DIR, ref))) missing.push(ref);
  }
  if (missing.length > 0) {
    throw new Error('Missing web assets in iOS bundle: ' + missing.join(', '));
  }
}

fs.rmSync(WWW_DIR, { recursive: true, force: true });
fs.mkdirSync(WWW_DIR, { recursive: true });

for (const file of ROOT_FILES) {
  fs.copyFileSync(path.join(ROOT, file), path.join(WWW_DIR, file));
}
for (const dir of EXTRA_DIRS) {
  const srcDir = path.join(ROOT, dir);
  if (fs.existsSync(srcDir)) {
    copyDir(srcDir, path.join(WWW_DIR, dir));
  }
}

verifyIndexRefs();
console.log('Synced ' + ROOT_FILES.length + ' root files and assets to ios/App/www');
