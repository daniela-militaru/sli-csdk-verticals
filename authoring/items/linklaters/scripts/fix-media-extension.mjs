import fs from 'fs';
import path from 'path';

const dir = 'authoring/items/linklaters/serialized-content/media-library/linklaters/linklaters/api/public/content';

for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith('.yml')) continue;
  const full = path.join(dir, file);
  const text = fs.readFileSync(full, 'utf8');
  const fixed = text.replace(/\r?\n\s+jpg\r?\n/, '\n  Hint: Extension\n  Value: jpg\n');
  if (fixed === text) {
    console.log('unchanged', file);
    continue;
  }
  fs.writeFileSync(full, fixed);
  console.log('fixed', file);
}
