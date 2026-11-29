import {createHash} from 'node:crypto';
import {copyFile, mkdir, readFile, readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const website = fileURLToPath(new URL('../', import.meta.url));
const source = path.resolve(website, '../Docs/Diagrams');
const destination = path.join(website, 'static/generated/diagram');
const manifest = JSON.parse(await readFile(path.join(website, 'src/data/diagram-geometry.json'), 'utf8'));
const expected = {
  'system-overview.drawio': '9e46a5c41463225e12d59b90edeb49cd4638ffb24cb21335b4ac8454ba750914',
  'system-overview.drawio.svg': '4be260b62acd5c62336207f9ad86b7a897a1d9d23e662ff50289ece808df8234',
  'system-overview.drawio.png': '181d794db66f904590123d8e28fa34fb24f3e4de69075c60048d8fd7b7dbd46d',
  'data-pipeline.drawio': 'be7f5e0a0ebff37b5ff60269c75ed6e68d4d133519634c7f79f6891998caeee6',
  'data-pipeline.drawio.svg': '070317c585fb27a38ff1a8ee489514476048a083c0ee42861e873752d66cd971',
  'data-pipeline.drawio.png': '77e45488f48a097374c114190a5c3781c0ac1c48525e12f3f76129f96b03404e',
};
const screenshots = path.join(website, 'static/screenshots');
const expectedScreenshots = {
  'soc-bot-desktop-1440.jpg': '3d651a4974f377fad7238b08f7c00a6e8c4b35867865ccb7641be7dc54821ebe',
  'soc-bot-mobile-390.jpg': '73fe61424541572fd6a7f7bae3f57a601639c673e1caf3b3dbfe1b76e874155d',
};
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const xml = await readFile(path.join(source, 'system-overview.drawio'), 'utf8');
const svg = await readFile(path.join(source, 'system-overview.drawio.svg'), 'utf8');
if (!svg.includes(`viewBox="0 0 ${manifest.width} ${manifest.height}"`)) throw new Error('Diagram viewBox changed; review hotspot geometry.');
const cells = new Map([...xml.matchAll(/<mxCell\b([^>]+)>([\s\S]*?)<\/mxCell>/g)].map(match => {
  const attrs = Object.fromEntries([...match[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(item => [item[1], item[2]]));
  const geometry = /<mxGeometry\b([^>]+)\/>/.exec(match[2]);
  const box = geometry ? Object.fromEntries([...geometry[1].matchAll(/(x|y|width|height)="([^"]*)"/g)].map(item => [item[1], Number(item[2])])) : {};
  return [attrs.id, {...attrs, box}];
}));
for (const [id, rect] of Object.entries(manifest.nodes)) {
  const cell = cells.get(id);
  if (!cell) throw new Error(`Missing reviewed diagram node: ${id}`);
  let x = cell.box.x ?? 0, y = cell.box.y ?? 0, parent = cells.get(cell.parent);
  while (parent) { x += parent.box.x ?? 0; y += parent.box.y ?? 0; parent = cells.get(parent.parent); }
  const actual = [x + manifest.offset[0], y + manifest.offset[1], cell.box.width, cell.box.height];
  if (JSON.stringify(actual) !== JSON.stringify(rect)) throw new Error(`Hotspot no longer matches native geometry: ${id}`);
  if (!svg.includes(`data-cell-id="${id}"`)) throw new Error(`Missing exported node: ${id}`);
}
await mkdir(destination, {recursive: true});
// Fail on stale/unreviewed static inputs instead of publishing or deleting them silently.
for (const [directory, allowed] of [
  [path.join(website, 'static'), ['search-loader.js', 'generated', 'screenshots']],
  [path.join(website, 'static/generated'), ['diagram']],
  [destination, Object.keys(expected)],
  [screenshots, Object.keys(expectedScreenshots)],
]) {
  for (const name of await readdir(directory)) if (!allowed.includes(name)) throw new Error(`Unreviewed static input: ${path.relative(website, path.join(directory, name))}`);
}
for (const [name, approvedHash] of Object.entries(expectedScreenshots)) {
  if (hash(await readFile(path.join(screenshots, name))) !== approvedHash) throw new Error(`Screenshot revision changed: ${name}; review before publishing.`);
}
for (const [name, approvedHash] of Object.entries(expected)) {
  if (hash(await readFile(path.join(source, name))) !== approvedHash) throw new Error(`Diagram revision changed: ${name}; review before copying.`);
  await copyFile(path.join(source, name), path.join(destination, name));
  if (hash(await readFile(path.join(destination, name))) !== approvedHash) throw new Error(`Asset copy mismatch: ${name}`);
}
console.log(`Prepared only 6 reviewed diagram assets; verified 2 canonical screenshots, all asset hashes and ${Object.keys(manifest.nodes).length} System Overview hotspots (${manifest.revision}). Pipeline: data-pipeline-v1, 2026-11-28.`);
