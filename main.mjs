// Tiny RLE: run-length encode each string as count+char pairs.
import fs from 'node:fs';

function encode(s) {
  let out = '';
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (j < s.length && s[j] === s[i]) j++;
    out += (j - i) + s[i];
    i = j;
  }
  return out;
}

function run(data) {
  const parts = data.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  const count = Number(parts[0]);
  return parts.slice(1, 1 + count).map(encode).join('\n') + '\n';
}

let ins = [];
try {
  ins = fs.readdirSync('/input').filter(f => f.endsWith('.in')).sort();
} catch {}

if (ins.length) {
  fs.mkdirSync('/output', { recursive: true });
  for (const f of ins) {
    const text = fs.readFileSync('/input/' + f, 'utf8');
    fs.writeFileSync('/output/' + f.slice(0, -3) + '.out', run(text));
  }
} else {
  process.stdout.write(run(fs.readFileSync(0, 'utf8')));
}
