// src/index.html -> www/index.html  (Three.js yerel dosyaya çevrilir, internet gerekmez)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const www = path.join(root, 'www');
fs.mkdirSync(www, { recursive: true });

const three = path.join(root, 'node_modules', 'three', 'build', 'three.min.js');
if (!fs.existsSync(three)) {
  console.error('HATA: node_modules/three/build/three.min.js bulunamadı. Önce "npm install" çalıştırın.');
  process.exit(1);
}
fs.copyFileSync(three, path.join(www, 'three.min.js'));

let html = fs.readFileSync(path.join(root, 'src', 'index.html'), 'utf8');
const before = html.length;
html = html.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js"><\/script>/, '<script src="three.min.js"></script>');
if (!html.includes('<script src="three.min.js"></script>')) {
  console.error('HATA: Three.js script satırı src/index.html içinde bulunamadı.');
  process.exit(1);
}
// çevrimdışı çalışsın: Google Fonts bağlantılarını kaldır (yazı tipi sistem fontuna düşer)
html = html.replace(/<link rel="preconnect"[^>]*>\s*/g, '').replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g, '');
fs.writeFileSync(path.join(www, 'index.html'), html);
console.log('www/ hazır (' + before + ' -> ' + html.length + ' bayt), three.min.js kopyalandı.');
