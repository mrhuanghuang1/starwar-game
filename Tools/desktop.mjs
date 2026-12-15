import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
// Explicit desktop release step. Never run as part of an ordinary phone build.
const client=await build({entryPoints:['Source/main.js'],bundle:true,write:false,minify:true,legalComments:'none',target:'es2021',format:'iife'});
const bytes=client.outputFiles[0].contents;
writeFileSync('dist/flight-65c9c5189b.js',bytes);
console.log('Desktop SHA-256:',createHash('sha256').update(bytes).digest('hex'));
