import fs from 'fs';

const files = [
  'design-screenshots/linklaters/linklaters-com--home/page.html',
  'design-screenshots/linklaters/linklaters-com--services-fintech/page.html',
  'design-screenshots/linklaters/linklaters-com--sectors-private-capital/page.html',
];

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  const urls = new Set();
  const re = /https:\/\/contenthub\.linklaters\.com\/api\/public\/content\/[a-z0-9]+(?:\?v=[a-z0-9]+)?/gi;
  let m;
  const source = match ? match[1] : html;
  while ((m = re.exec(source))) urls.add(m[0]);
  console.log('\n' + file + ' ' + urls.size);
  [...urls].slice(0, 24).forEach((u) => console.log(u));
}
