import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const files=JSON.parse(readFileSync('Tools/v17.json','utf8'));
export const mobile='flight-d35d6ba587.js';
const allowed=new Set([...Object.keys(files),mobile,'_headers']);
for(const f of readdirSync('dist'))if(!allowed.has(f))throw Error('Unexpected public file: '+f);
for(const [f,sha] of Object.entries(files)){
  if(createHash('sha256').update(readFileSync('dist/'+f)).digest('hex')!==sha)
    throw Error('V17 asset changed: '+f);
}
console.log('V17 verified:',Object.keys(files).length,'unchanged files');
