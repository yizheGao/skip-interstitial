const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'extension');
const dist = path.join(root, 'dist');
const { version } = require('../extension/manifest.json');

function listFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith('.')) return [];
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return listFiles(file);
    if (!entry.isFile()) throw new Error(`Unsupported extension entry: ${file}`);
    return [path.relative(source, file).split(path.sep).join('/')];
  });
}

const files = listFiles(source).sort();
const filename = `skip-interstitial-${version}.zip`;
fs.mkdirSync(dist, { recursive: true });
const temporary = fs.mkdtempSync(path.join(dist, '.pack-'));
try {
  const archive = path.join(temporary, filename);
  const options = { cwd: source, stdio: 'inherit' };
  if (process.platform === 'win32') {
    execFileSync('tar.exe', ['-a', '-cf', archive, '--', ...files], options);
  } else {
    execFileSync('zip', ['-q', '-X', archive, '--', ...files], options);
  }
  const digest = createHash('sha256').update(fs.readFileSync(archive)).digest('hex');
  fs.renameSync(archive, path.join(dist, filename));
  console.log(`${digest}  dist/${filename}`);
} finally {
  fs.rmSync(temporary, { force: true, recursive: true });
}
