import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'www');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const copyTargets = ['index.html', 'style.css', 'manifest.json', 'js', 'icons'];

for (const target of copyTargets) {
  const src = path.join(root, target);
  const dst = path.join(outDir, target);
  if (!fs.existsSync(src)) continue;
  fs.cpSync(src, dst, { recursive: true });
}

console.log('Prepared www/ directory for iOS Capacitor build.');
