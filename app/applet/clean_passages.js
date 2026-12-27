const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.json')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('/app/applet/public/assets/passages');
files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(content);
  let modified = false;
  data.forEach(p => {
    if (p.subtitle && p.subtitle.toLowerCase().includes('structured study summary')) {
      let sub = p.subtitle;
      sub = sub.replace(/^Structured study summary (of|on|comparing|for|by|across)?\s*/i, '');
      if (sub === p.subtitle) {
        sub = sub.replace(/Structured study summary/gi, '').trim();
      }
      if (sub.length > 0) {
        sub = sub.charAt(0).toUpperCase() + sub.slice(1);
      }
      p.subtitle = sub;
      modified = true;
    }
  });
  if (modified) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
    console.log('Cleaned:', file);
  }
});
console.log('Done cleaning passage subtitles.');
