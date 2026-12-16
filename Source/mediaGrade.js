import {grade,goldAmount} from './grade.js';

// The cover and the HTML movie are outside the game's WebGL scene. Share one
// surface between them, below the HUD. No frame loop or full-size buffer in flight.
function painter(canvas){
 const gl=canvas.getContext('webgl2',{alpha:false,depth:false,antialias:false});
 if(!gl)throw Error('WebGL2 unavailable');
 const program=gl.createProgram();
 function attach(type,source){
  const shader=gl.createShader(type);
  gl.shaderSource(shader,source);gl.compileShader(shader);
  gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 attach(gl.VERTEX_SHADER,`#version 300 es
 out vec2 uv;
 void main(){
   vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
   gl_Position=vec4(p*2.-1.,0.,1.);
   uv=vec2(p.x,1.-p.y);
 }`);
 attach(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec2 uv;
 uniform sampler2D picture;
 out vec4 pixel;
 ${grade}
 void main(){pixel=vec4(darkGold(texture(picture,uv).rgb),1.);}`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 gl.uniform1f(gl.getUniformLocation(program,'goldAmount'),goldAmount.value);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 return source=>{
  if(!source){
   canvas.width=canvas.height=1;
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
   return
  }
  const w=source.videoWidth||source.naturalWidth,h=source.videoHeight||source.naturalHeight;
  if(canvas.width!==w||canvas.height!==h){
   canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)
  }
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
}

export function gradeMedia(menu,video){
 const surface=document.createElement('canvas'),cover=new Image();
 surface.id='gradePlate';surface.hidden=true;surface.setAttribute('aria-hidden','true');
 video.after(surface);
 let draw,current=null,ticket=null;
 const useFrames=!!video.requestVideoFrameCallback;
 function hide(){
  if(ticket!==null){
   if(useFrames)video.cancelVideoFrameCallback(ticket);
   else cancelAnimationFrame(ticket);
   ticket=null
  }
  surface.hidden=true;menu.style.removeProperty('--cover')
 }
 // The original movie and background stay available if a device drops the context.
 function fallback(error){
  hide();draw=null;console.warn('Media grade unavailable',error)
 }
 function refresh(){
  if(!draw||!current)return;
  if(current===cover?!cover.naturalWidth:video.readyState<2)return;
  try{draw(current)}catch(e){fallback(e);return}
  surface.hidden=false;
  if(current===cover)menu.style.setProperty('--cover','none');
  else if(!video.paused&&!video.ended&&ticket===null)
   ticket=useFrames?video.requestVideoFrameCallback(frame):requestAnimationFrame(frame)
 }
 function frame(){ticket=null;refresh()}
 function sync(){
  const next=!menu.hidden?cover:video.hidden?null:video;
  if(next===current)return;
  hide();current=next;
  surface.className=next===cover?'cover':'film';
  if(next)refresh();else draw?.(null)
 }
 function init(){
  try{draw=painter(surface);refresh()}catch(e){fallback(e)}
 }
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();hide();draw=null});
 surface.addEventListener('webglcontextrestored',init);
 const observer=new MutationObserver(sync);
 for(const node of [menu,video])observer.observe(node,{attributeFilter:['hidden']});
 for(const event of ['loadeddata','playing','seeked','pause'])
  video.addEventListener(event,()=>{if(current===video)refresh()});
 cover.onload=()=>{if(current===cover)refresh()};
 cover.src='cover.webp';sync();init()
}
