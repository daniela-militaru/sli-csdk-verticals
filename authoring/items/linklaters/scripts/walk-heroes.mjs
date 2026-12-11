import fs from 'fs';

function heroes(file) {
  const html = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(
    html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/)[1]
  );
  const hits = [];
  function walk(node, trail) {
    if (!node || typeof node !== 'object') return;
    if (typeof node.value === 'string' && node.value.length < 120 && /Fintech|Private Capital|banner/.test(node.value) && /Title|Heading/.test(trail)) {
      hits.push(trail.split('.').slice(-3).join('.') + ' :: ' + node.value);
    }
    if (node.src && String(node.src).includes('contenthub') && /Hero|Banner|Desktop|Image/.test(trail) && !/Nav |Meta |Listing|Og/.test(trail)) {
      hits.push(trail.split('.').slice(-6).join('.') + ' IMG ' + node.alt + ' ' + node.src);
    }
    if (Array.isArray(node)) node.forEach((c, i) => walk(c, trail + '[' + i + ']'));
    else for (const [k, c] of Object.entries(node)) walk(c, trail + '.' + k);
  }
  walk(data.props.pageProps.page.layout.sitecore.route, 'route');
  console.log('\n' + file);
  console.log(hits.slice(0, 12).join('\n'));
}

heroes('design-screenshots/linklaters/linklaters-com--services-fintech/page.html');
heroes('design-screenshots/linklaters/linklaters-com--sectors-private-capital/page.html');
