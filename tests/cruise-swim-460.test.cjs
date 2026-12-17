const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
require('../fishing-world.js');require('../fishing-cruise-437.js');
const api=global.LiveQuestCruise437;
const root=path.join(__dirname,'..');
test('all 13 active swimwear frames are exercised, fit the atlas and remain on the foreground deck',()=>{
 const frames=api.swimFrames460,seen=new Set();assert.equal(Object.keys(frames).length,14);
 for(let t=0;t<30000;t+=40)for(const item of api.poolPose460(t)){
  const {pose,x,y,h,bob}=item;seen.add(pose);const [sx,sy,sw,sh]=frames[pose];
  assert.ok(sx>=0&&sy>=0&&sw>0&&sh>0&&sx+sw<=1504&&sy+sh<=1280,pose);
  assert.ok(x-h*sw/sh/2>=0&&x+h*sw/sh/2<=480,pose);assert.ok(y-bob>=215&&y<=240,pose);
 }
 assert.deepEqual([...seen].sort(),Object.keys(frames).filter(p=>p!=="sit").sort());
 assert.deepEqual(api.poolPose460(30000),api.poolPose460(0));
 assert.equal(api.poolPose460(10000,true)[0].pose,'hands');
});
test('only the ship pool draws the swim atlas, and reduced motion uses one still couple pose',()=>{
 const original=JSON.parse(fs.readFileSync(path.join(root,'fishing-house-wife-353.js'),'utf8').match(/const art=(\{.*?\});/)[1]);
 global.houseTravelSprites442=original;global.Image=class{set src(v){this.value=v;this.onload?.()}};
 const drawn=[];const gradient={addColorStop(){}};
 const ctx=new Proxy({drawImage:(img,...args)=>drawn.push({src:img.value,args}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(target,key)=>target[key]||(()=>{}),set:()=>true});
 const canvas={width:1440,getContext:()=>ctx},s=api.newState();
 try{
  global.matchMedia=()=>({matches:false});
  api.draw(canvas,'pool',1600,s);assert.equal(drawn.length,2);assert.ok(drawn.every(x=>x.src==='./fishing-cruise-swim-460.webp'&&x.args.length===8));
  drawn.length=0;global.matchMedia=()=>({matches:true});api.draw(canvas,'pool',15000,s);assert.equal(drawn.length,1);assert.deepEqual(drawn[0].args.slice(0,4),api.swimFrames460.hands);
  global.matchMedia=()=>({matches:false});
  for(const scene of ['cabin','casino','bridge','restaurant','stars','port','boarding','returnPort',...Object.keys(api.island)]){
   drawn.length=0;api.draw(canvas,scene,1000,s);
   assert.ok(drawn.length>0,scene);assert.ok(drawn.every(x=>x.src.startsWith('data:image/webp;base64,')),scene);
  }
 }finally{delete global.matchMedia;delete global.Image;delete global.houseTravelSprites442}
});
test('the alpha sprite atlas is packaged and cached with the matching cruise version',()=>{
 const image=fs.readFileSync(path.join(root,'fishing-cruise-swim-460.webp'));
 assert.equal(image.toString('ascii',0,4),'RIFF');assert.equal(image.toString('ascii',8,12),'WEBP');assert.ok(image.length>10000&&image.length<600000);
 const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.ok(sw.includes('./fishing-cruise-swim-460.webp'));assert.ok(sw.includes('livequest-mobile-463-cruise-holdem'));
 assert.ok(sw.includes('fishing-cruise-437.js?v=463')&&html.includes('fishing-cruise-437.js?v=463'));
});
