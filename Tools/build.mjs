import {build} from 'esbuild';
import {readFileSync,writeFileSync,statSync} from 'node:fs';
import {mobile} from './verify.mjs';
// Bundle for the existing phone-only URL. PC releases are built and pinned separately.
// Fail closed if the integration points of the original V17 UI ever change.
function section(s,from,until,body=''){
  const a=s.indexOf(from),b=s.indexOf(until,a+from.length);
  if(a<0||b<0||s.lastIndexOf(from)!==a)throw Error('Changed V17 UI hook: '+from);
  return s.slice(0,a)+body+s.slice(b)
}
const input=path=>readFileSync(path,'utf8').replaceAll('\r\n','\n');
const bundle=await build({
 entryPoints:['Mobile/entry.js'],bundle:true,minify:true,legalComments:'none',target:'es2021',format:'iife',
 write:false,loader:{'.css':'text'},define:{CANOPY_BYTES:String(statSync('dist/canopy.webp').size)},
 plugins:[{name:'phone-shell',setup(b){
   b.onLoad({filter:/[\\/]Source[\\/]main\.js$/},({path})=>{
     let s=input(path).replace("from './touch.js'","from '../Mobile/pilot.js'");
     s=section(s,'const hotkeys=',"const optional=");
     s=section(s,'let lockGeneration=',"function run(skip=", 'function release(){} function pointer(){}\n');
     s=section(s,"window.addEventListener('mousedown'","function metrics(");
     s=s.replace('ship:()=>g,playing:', 'ship:()=>g,cameraMode,playing:')
        .replaceAll("'eg-cockpit'","'eg-phone-cockpit'").replaceAll("'s17-audio'","'s17-phone-audio'");
     return {contents:s,loader:'js'};
   });
   // Keep projected markers, captions, damage edges and radar. Route the other
   // instruments to safe-area-aware controls instead of painting desktop labels.
   b.onLoad({filter:/[\\/]Source[\\/]hud\.js$/},({path})=>{
     let s=section(input(path),'  top(g,d);','  const radius=large?',
       '  if(!large&&!g.failed&&!g.solved&&!g.transferAt)centerHud(g,low,bar);\n');
     s=section(s,'  const radius=large?','  const range=large?',`
       const box=g.io.radar,scale=w/innerWidth;
       const radius=large?Math.min(h*.32,335):box.r*scale;
       const rx=large?ix:box.x*scale,ry=large?h*.49:box.y*scale;
     `);
     s=section(s,'  if(low&&!large&&!g.docked){','  if(g.solved&&t-g.solvedAt>3.4){');
     return {contents:s,loader:'js'};
   });
 }}]
});
writeFileSync('dist/'+mobile,bundle.outputFiles[0].contents);
console.log('Phone bundle:',bundle.outputFiles[0].contents.length,'bytes');
await build({entryPoints:['Leaderboard/client.js'],bundle:true,minify:true,legalComments:'none',
 target:'es2021',format:'iife',loader:{'.css':'text'},outfile:'dist/ranks.js'});
