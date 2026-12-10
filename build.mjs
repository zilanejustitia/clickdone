import {copyFile, mkdir, rm} from 'node:fs/promises';

const output = new URL('./dist/', import.meta.url);
const publicFiles = [
  'index.html', 'harga.html', 'style.css', 'script.js', 'service-options.js',
  'clickdone-logo.png', 'donchie-main.png', 'donchie-satset.png',
  'donchie-admin.png', 'donchie-working.png', 'donchie-done.png'
];

await rm(output, {recursive: true, force: true});
await mkdir(output);
await Promise.all(publicFiles.map(file => copyFile(new URL(file, import.meta.url), new URL(file, output))));
