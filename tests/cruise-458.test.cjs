const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
require('../fishing-world.js');
require('../fishing-cruise-437.js');
const {arrivalPose458:pose,ARRIVAL_MS458:duration,draw}=global.LiveQuestCruise437;
test('the liner enters from the left, slows down, and stops parallel to the quay',()=>{
  const start=pose(0),mid=pose(duration/2),end=pose(duration);
  assert.ok(start.x+start.width<=0);
  assert.ok(start.x<mid.x&&mid.x<end.x);
  assert.ok(mid.x-start.x>end.x-mid.x);
  assert.ok(start.bottom>mid.bottom&&mid.bottom>end.bottom);
  assert.ok(end.x>=24&&end.x+end.width<=218);
  assert.ok(end.bottom>=165&&end.bottom<=175);
  assert.equal(end.wake,0);
  assert.deepEqual(pose(duration*3),end);
  assert.deepEqual(pose(-100),start);
});
test('arrival canvas is transparent for the 2:1 illustrated background',()=>{
  const calls=[];
  const ctx=new Proxy({},{
    get(_,k){return (...args)=>calls.push([k,...args])},
    set(){return true}
  });
  draw({width:1440,getContext:()=>ctx},'approach',duration,{});
  assert.deepEqual(calls,[['setTransform',3,0,0,3,0,0],['clearRect',0,0,480,240]]);
});
test('both supplied backgrounds are included in offline cache and use the new version',()=>{
  const read=(f)=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
  const css=read('fishing-cruise-437.css'),sw=read('sw.js'),html=read('index.html');
  for(const name of ['fishing-cruise-stern-458.jpg','fishing-cruise-island-458.jpg']){
    assert.ok(fs.statSync(path.join(__dirname,'..',name)).size>100000);
    assert.ok(css.includes(name));assert.ok(sw.includes(name));
  }
  for(const f of ['fishing-cruise-437.js?v=460','fishing-cruise-437.css?v=460'])assert.ok(sw.includes(f)&&html.includes(f));
});
