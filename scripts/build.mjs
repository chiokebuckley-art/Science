import fs from 'node:fs';
import path from 'node:path';
import { stripTypeScriptTypes } from 'node:module';

const rootDir = process.cwd();
const srcDir = path.join(rootDir, 'src');
const distDir = path.join(rootDir, 'dist');

fs.mkdirSync(distDir, { recursive: true });

const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.ts'));

for (const file of files) {
  const srcPath = path.join(srcDir, file);
  const tsCode = fs.readFileSync(srcPath, 'utf8');
  const stripped = stripTypeScriptTypes(tsCode, { mode: 'strip', sourceUrl: file });
  const jsCode = stripped.replace(/(from\s+['"]\.\/[^'"]+)\.ts(['"])/g, '$1.js$2');
  const outPath = path.join(distDir, file.replace(/\.ts$/, '.js'));
  fs.writeFileSync(outPath, jsCode, 'utf8');
}

console.log(`Built ${files.length} TypeScript modules into dist/`);
