// Uygun JDK (17-21) bulur, yolunu stdout'a yazar. Bulamazsa bos cikar ve kod 1 doner.
const fs = require('fs');
const path = require('path');
const os = require('os');

function major(home) {
  try {
    const rel = fs.readFileSync(path.join(home, 'release'), 'utf8');
    const m = rel.match(/JAVA_VERSION="?([\d._]+)/);
    if (!m) return 0;
    const v = m[1];
    return v.startsWith('1.') ? parseInt(v.split('.')[1], 10) : parseInt(v.split('.')[0], 10);
  } catch (e) { return 0; }
}
function hasJava(home) {
  return fs.existsSync(path.join(home, 'bin', process.platform === 'win32' ? 'java.exe' : 'java'));
}
function subdirs(d) {
  try { return fs.readdirSync(d, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => path.join(d, e.name)); }
  catch (e) { return []; }
}

const env = process.env;
const pf = [env['ProgramFiles'], env['ProgramFiles(x86)'], env['ProgramW6432']].filter(Boolean);
const lad = env.LOCALAPPDATA || '';
const roots = [];
if (env.JAVA_HOME) roots.push(env.JAVA_HOME);
for (const p of pf) {
  roots.push(path.join(p, 'Android', 'Android Studio', 'jbr'));
  for (const d of subdirs(path.join(p, 'Android'))) roots.push(path.join(d, 'jbr'));
  for (const v of ['Java', 'Eclipse Adoptium', 'Microsoft', 'Zulu', 'Amazon Corretto', 'Semeru', 'BellSoft', 'AdoptOpenJDK', 'RedHat'])
    for (const d of subdirs(path.join(p, v))) roots.push(d);
  for (const d of subdirs(path.join(p, 'JetBrains'))) roots.push(path.join(d, 'jbr'));
}
if (lad) {
  for (const d of subdirs(path.join(lad, 'Programs'))) { roots.push(path.join(d, 'jbr')); }
  for (const d of subdirs(path.join(lad, 'Programs', 'Eclipse Adoptium'))) roots.push(d);
  // JetBrains Toolbox kurulumlari
  const tb = path.join(lad, 'JetBrains', 'Toolbox', 'apps');
  for (const app of subdirs(tb)) for (const ch of subdirs(app)) for (const ver of subdirs(ch)) roots.push(path.join(ver, 'jbr'));
}
for (const d of subdirs(path.join(os.homedir(), '.jdks'))) roots.push(d);
// macOS / Linux (calistirici makine Windows olsa da zararsiz)
for (const d of subdirs('/Library/Java/JavaVirtualMachines')) roots.push(path.join(d, 'Contents', 'Home'));
for (const d of subdirs('/usr/lib/jvm')) roots.push(d);

const found = [];
const seen = new Set();
for (const r of roots) {
  const key = path.resolve(r).toLowerCase();
  if (seen.has(key)) continue;
  seen.add(key);
  if (!hasJava(r)) continue;
  const mj = major(r);
  if (mj >= 17 && mj <= 21) found.push({ home: r, mj });
}
if (process.argv.includes('--list')) { console.error(found); }
// Oncelik: 17, sonra 21, sonra 18-20
const rank = mj => (mj === 17 ? 0 : mj === 21 ? 1 : 2);
found.sort((a, b) => rank(a.mj) - rank(b.mj));
if (!found.length) process.exit(1);
process.stdout.write(found[0].home);
