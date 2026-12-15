import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync, brotliCompressSync, constants } from 'node:zlib';

async function compressDirectory(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) { await compressDirectory(file); continue; }
    if (!/\.(html|js|css|svg|txt)$/.test(entry.name)) continue;
    const contents = await readFile(file);
    await writeFile(file + '.gz', gzipSync(contents, { level: 9 }));
    await writeFile(file + '.br', brotliCompressSync(contents, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }));
  }
}
await compressDirectory('dist');
