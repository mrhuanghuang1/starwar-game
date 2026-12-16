import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const files=JSON.parse(readFileSync('Tools/v17.json','utf8'));
export const mobile='flight-d35d6ba587.js';
export const desktop='flight-65c9c5189b.js';
// Explicitly approved changes after the V17 snapshot. The original hashes stay in v17.json.
files[desktop]='743e6bf419f6f43a8c975ce79d44346c83f8f546b953d39780ca123c0583f8f7';
files['index.html']='64a204dc993fa1b003fb3c7f828db4116cfda51a0b7c5c40d8a9bdbd6140dbad';
const allowed=new Set([...Object.keys(files),mobile,'ranks.js','_headers']);
for(const f of readdirSync('dist'))if(!allowed.has(f))throw Error('Unexpected public file: '+f);
for(const [f,sha] of Object.entries(files)){
  if(createHash('sha256').update(readFileSync('dist/'+f)).digest('hex')!==sha)
    throw Error('Unapproved asset change: '+f);
}
console.log('Verified V17 assets, Dark Gold 39 desktop client and media layout');
