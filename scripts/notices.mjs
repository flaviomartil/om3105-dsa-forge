import { copyFileSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
const read = (path) => readFileSync(path, 'utf8');
for (const name of ['favicon.svg', 'sw.js', 'pyodide-worker.js']) copyFileSync('public/' + name, 'dist/' + name);

const files = [
  'dompurify/LICENSE',
  'marked/LICENSE.md',
  '@vscode/diff/LICENSE',
  'tslib/CopyrightNotice.txt',
  'lucide-react/LICENSE',
  'monaco-editor/ThirdPartyNotices.txt',
  'monaco-editor/LICENSE',
  '@fontsource/urbanist/LICENSE',
  '@fontsource/jetbrains-mono/LICENSE',
];
const notices = files.map((file) => {
  const content = read('node_modules/' + file);
  if (!content.trim()) throw new Error('Empty notice: ' + file);
  return file + '\n' + content;
});
const text = [
  read('LICENSE'),
  read('THIRD_PARTY.md'),
  read('dist/bundled-licenses.md'),
  'Firebase SDK (Google LLC) and DOMPurify · Apache License 2.0',
  ...notices,
].join('\n\n');
for (const name of [
  'Feather',
  'Apache License',
  'Urbanist',
  'JetBrains Mono',
  'monaco-editor/ThirdPartyNotices.txt',
]) {
  if (!text.includes(name)) throw new Error('Missing credit: ' + name);
}
writeFileSync('dist/THIRD-PARTY-NOTICES.txt', text);
for (const path of readdirSync('dist', { recursive: true })) {
  if (/\.jar$|cheerpj.*\.html$/i.test(path)) throw new Error('Unexpected Java asset: ' + path);
}
