'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const WWW_DIR = path.join(ROOT, 'android', 'app', 'src', 'main', 'assets', 'www');
const RES_DIR = path.join(ROOT, 'android', 'app', 'src', 'main', 'res');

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

function syncLauncherIcons() {
  const icon192 = path.join(ROOT, 'icons', 'icon-192.png');
  const icon512 = path.join(ROOT, 'icons', 'icon-512.png');
  const targets = [
    ['mipmap-mdpi', icon192],
    ['mipmap-hdpi', icon192],
    ['mipmap-xhdpi', icon192],
    ['mipmap-xxhdpi', icon512],
    ['mipmap-xxxhdpi', icon512]
  ];
  for (const [folder, src] of targets) {
    if (!fs.existsSync(src)) continue;
    const outDir = path.join(RES_DIR, folder);
    fs.mkdirSync(outDir, { recursive: true });
    fs.copyFileSync(src, path.join(outDir, 'ic_launcher.png'));
    fs.copyFileSync(src, path.join(outDir, 'ic_launcher_round.png'));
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
    throw new Error('Missing web assets in Android bundle: ' + missing.join(', '));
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

syncLauncherIcons();
verifyIndexRefs();
console.log('Synced ' + ROOT_FILES.length + ' root files and assets to android/app/src/main/assets/www');
