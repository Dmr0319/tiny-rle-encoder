import fs from 'node:fs';import path from 'node:path';
const enc=s=>{let o='',i=0;while(i<s.length){let j=i;while(j<s.length&&s[j]===s[i])j++;o+=(j-i)+s[i];i=j}return o};
const run=d=>{let[a,...l]=d.trim().split(/\s+/);return l.slice(0,+a).map(enc).join('\n')+'\n'};
let ins=[];try{ins=fs.readdirSync('/input').filter(f=>f.endsWith('.in')).sort()}catch{}
if(ins.length){fs.mkdirSync('/output',{recursive:true});for(const f of ins)fs.writeFileSync('/output/'+f.slice(0,-3)+'.out',run(fs.readFileSync('/input/'+f,'utf8')))}else process.stdout.write(run(fs.readFileSync(0,'utf8')));
