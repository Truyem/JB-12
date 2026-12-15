import { mkdirSync, copyFileSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
copyFileSync('index_release.html', 'dist/index.html');
for (const file of ['amethyst-icon.png', 'utils.js', 'int64.js', 'stages.js', 'offsets.js', 'pwn.js']) {
  copyFileSync(file, `dist/${file}`);
}
console.log('Built Fix app website in dist/');
