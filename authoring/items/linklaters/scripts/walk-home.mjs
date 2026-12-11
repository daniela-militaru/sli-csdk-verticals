import fs from 'fs';

const html = fs.readFileSync(
  'design-screenshots/linklaters/linklaters-com--home/page.html',
  'utf8'
);
const json = html.match(
  /<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/
)[1];
const data = JSON.parse(json);

function walk(node, trail, hits) {
  if (!node || typeof node !== 'object') return;
  if (typeof node.value === 'string' && node.value.length < 180 && /Tech Agenda|private capital|using AI|Client impact|global team|Applied Intelligence|Jenine|Schneider|Inhong|Chambers|Theramex/.test(node.value)) {
    hits.push(trail + ' :: ' + node.value.replace(/\s+/g, ' '));
  }
  if (node.src && String(node.src).includes('contenthub')) {
    hits.push(trail + ' IMG ' + node.src + ' alt=' + (node.alt || ''));
  }
  if (Array.isArray(node)) {
    node.forEach((child, i) => walk(child, trail + '[' + i + ']', hits));
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key === 'componentName' && typeof child === 'string') {
      hits.push('COMPONENT ' + child);
    }
    walk(child, trail + '.' + key, hits);
  }
}

const hits = [];
walk(data, 'root', hits);
const interesting = hits.filter((line) => line.startsWith('COMPONENT') || line.includes('::') || line.includes(' IMG '));
console.log(interesting.slice(0, 80).join('\n'));
console.log('TOTAL', interesting.length);
