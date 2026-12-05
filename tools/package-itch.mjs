import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { strToU8, zipSync } from 'fflate';

const {version} = JSON.parse(await readFile('package.json', 'utf8'));
const files = {};
async function collect(directory = '') {
  for (const entry of await readdir(path.join('dist', directory), {withFileTypes: true})) {
    const name = path.posix.join(directory, entry.name);
    if (entry.isDirectory()) await collect(name);
    else files[name] = await readFile(path.join('dist', name));
  }
}

await collect();
files['online.json'] = strToU8(JSON.stringify({
  apiBase: 'https://emerald-hollows-itch-api.emerald-hollows.workers.dev'
}) + '\n');
const target = `release/emerald-hollows-${version}-itchio-online.zip`;
await mkdir('release', {recursive: true});
await writeFile(target, zipSync(files, {level: 9}));
console.log(`${target} (${Object.keys(files).length} Dateien)`);
