import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const files=JSON.parse(readFileSync('Tools/v17.json','utf8'));
export const mobile='flight-d35d6ba587.js';
export const desktop='flight-65c9c5189b.js';
// Explicitly approved changes after the V17 snapshot. The original hashes stay in v17.json.
files[desktop]='94243406b055315796368690a71541003e231e24e4dbaa1a49ffed155ddf4b37';
files['index.html']='cb8d326dc6e607d0db2e86994020aed83d3ba9a90c1925dcbce8622e91826541';
const allowed=new Set([...Object.keys(files),mobile,'_headers']);
for(const f of readdirSync('dist'))if(!allowed.has(f))throw Error('Unexpected public file: '+f);
for(const [f,sha] of Object.entries(files)){
  if(createHash('sha256').update(readFileSync('dist/'+f)).digest('hex')!==sha)
    throw Error('Unapproved asset change: '+f);
}
console.log('Verified V17 assets, manual-aim PC client and touch labels');
