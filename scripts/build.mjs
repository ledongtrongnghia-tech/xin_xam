// Build tĩnh, không cần thư viện ngoài
import fs from 'node:fs';
import vm from 'node:vm';
process.chdir(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const read = p => fs.readFileSync(p, 'utf8');
const data = JSON.parse(read('data/fortunes-100.json'));
if (data.length !== 100 || data.some((q, i) => q.so !== i + 1 || q.tho.length !== 4)) throw new Error('Dữ liệu quẻ không hợp lệ');
const order = ['assets', 'state', 'audio', 'fx', 'art', 'ui', 'shrines', 'tabs', 'main'];
const app = '"use strict";\n' + order.map(n => read(`src/js/${n}.js`)).join('\n');
new vm.Script(app);
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('public', 'dist', { recursive: true });
fs.copyFileSync('src/index.html', 'dist/index.html');
fs.copyFileSync('src/styles.css', 'dist/styles.css');
fs.writeFileSync('dist/data.js', `const QUE=${JSON.stringify(data)};\n`);
fs.writeFileSync('dist/app.js', app);
for (const [, f] of (app + read('src/styles.css')).matchAll(/["'](assets\/[^"']+)["']/g))
  if (!fs.existsSync('dist/' + f)) throw new Error('Thiếu ảnh: ' + f);
console.log('Build xong: dist/');
