// The clip covers the non-interactive portion only. Its clock also drives
// the live location captions and spatial audio. No key input depends on decoding.
import {getFilm,filmDone} from './loading.js';
import {gradeMedia} from './mediaGrade.js';
export function createReel(video){
 gradeMedia(document.getElementById('menu'),video);
 let active=false,prepared=false,generation=0,idle=0,previous=0;
 let sampledAt=0,frameStart=0,label='';
 function stats(t){
   const q=video.getVideoPlaybackQuality?.();
   const f=q?q.totalVideoFrames-q.droppedVideoFrames:0;
   if(!sampledAt||t-sampledAt>1.4){sampledAt=t;frameStart=f}
   else if(t-sampledAt>=.92&&f>frameStart){
     label=Math.round((f-frameStart)/(t-sampledAt))+' FPS    /    ';
     sampledAt=t;frameStart=f
   }
   return label+video.videoWidth+' × '+video.videoHeight+'    序章'
 }
 const out=12.42;
 async function prepare(){
   const src=video.dataset.src;
   video.removeAttribute('data-src');
   if(!video.canPlayType('video/mp4; codecs="avc1.640028"')){filmDone(false);return}
   try{
     // Download once before launch, so even a server with no range support
     // can play and restart without hitting the network during the sequence.
     const url=await getFilm(src);
     if(!url)return;
     video.muted=true;
     prepared=await new Promise(resolve=>{
       const finish=ok=>{clearTimeout(timeout);video.onloadeddata=video.onerror=null;resolve(ok)};
       const timeout=setTimeout(()=>finish(false),7000);
       video.onloadeddata=()=>finish(video.videoWidth>0);
       video.onerror=()=>finish(false);
       video.src=url;video.load()
     })
   }catch{prepared=false}finally{filmDone(prepared)}
 }
 function stop(){
   generation++;active=false;video.hidden=true;
   if(!video.paused)video.pause()
 }
 function pause(){if(active){generation++;video.pause()}}
 function resume(){
   if(!active)return;
   const token=++generation;
   idle=0;
   video.play().catch(()=>{if(token===generation)stop()})
 }
 function start(){
   stop();if(!prepared||video.error)return;
   previous=0;sampledAt=0;label='';video.currentTime=0;
   active=true;video.hidden=false;resume()
 }
 function tick(dt,now){
   if(!active)return;
   if(video.error){stop();return}
   let t=video.currentTime;
   if(video.ended||t>=out-.006){
     stop();return out
   }
   idle=t>previous?0:idle+dt;previous=t;
   if(idle>1500){stop();return}
   // At a replay, keep the zero frame until the decoder has sought back.
   return video.seeking?now:Math.max(now,t)
 }
 return {prepare,start,stop,pause,resume,tick,stats,get active(){return active}}
}

