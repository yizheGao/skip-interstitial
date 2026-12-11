const fs = require('node:fs');
const path = require('node:path');
const rules = require('../rules.json');

const root = path.join(__dirname, '..');
const check = process.argv.includes('--check');
const matches = rules.pages.map(page => '*://' + page + '*');
const hosts = [...new Set(rules.pages.map(page => '*://' + page.split('/')[0] + '/*'))];

function hostPattern(host) {
  if (!/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host)) throw new Error('Invalid hostname: ' + host);
  return '/(^|\\.)' + host.replaceAll('.', '\\.') + '$/i';
}

function declaration(name, items, format = JSON.stringify) {
  return 'var ' + name + ' = [\n' + items.map(item => '  ' + format(item)).join(',\n') + '\n];';
}

const block = [
  '// BEGIN GENERATED RULES',
  '// Source: rules.json (npm run sync:rules)',
  declaration('INTERSTITIAL_PAGES', rules.pages),
  declaration('MIDDLE_HOSTS', rules.middleHosts, hostPattern),
  declaration('FUNCTION_HOSTS', rules.functionHosts, hostPattern),
  declaration('PARAM_NAMES', rules.parameters),
  '// END GENERATED RULES',
].join('\n');

function update(file, render) {
  const location = path.join(root, file);
  const original = fs.readFileSync(location, 'utf8');
  const source = original.replaceAll('\r\n', '\n');
  const result = render(source);
  if (result === source) return;
  if (check) {
    console.error(file + ' needs regeneration. Run npm run sync:rules.');
    process.exitCode = 1;
  } else {
    fs.writeFileSync(location, original.includes('\r\n') ? result.replaceAll('\n', '\r\n') : result);
    console.log('Updated ' + file);
  }
}

for (const file of ['extension/background.js', 'extension/content.js', 'extension/inject.js', 'userscript/tencent-bypass.user.js']) {
  update(file, source => {
    const region = /^([ \t]*)\/\/ BEGIN GENERATED RULES\n[\s\S]*?^\1\/\/ END GENERATED RULES$/m;
    if (!region.test(source)) throw new Error('Missing generated rule markers in ' + file);
    let result = source.replace(region, (_, indent) => block.split('\n').map(line => indent + line).join('\n'));
    if (file.endsWith('.user.js')) {
      // Anchor the match list in the userscript metadata so missing entries are restored.
      const headerEnd = result.indexOf('// ==/UserScript==');
      if (headerEnd < 0) throw new Error('Missing userscript metadata');
      let header = result.slice(0, headerEnd).replace(/^\/\/\s*@match\s+[^\n]*\n/gm, '');
      if (!header.includes('// @noframes\n')) throw new Error('Missing @noframes in userscript metadata');
      header = header.replace('// @noframes', matches.map(match => '// @match        ' + match).join('\n') + '\n// @noframes');
      result = header + result.slice(headerEnd);
    }
    return result;
  });
}

update('extension/manifest.json', source => {
  const manifest = JSON.parse(source);
  manifest.host_permissions = hosts;
  for (const entry of manifest.content_scripts) entry.matches = matches;
  return JSON.stringify(manifest, null, 2) + '\n';
});
