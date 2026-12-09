// Original low-resolution Canvas pixel-art prototype for The Legend of Pikka.
const $=id=>document.getElementById(id),root=$('scene'),canvas=document.createElement('canvas');
canvas.width=320;canvas.height=180;canvas.setAttribute('aria-label','Pixel-art woodland game world');root.replaceChildren(canvas);
const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
const knotSheet=new Image();knotSheet.decoding='async';knotSheet.src=new URL('../assets/knot-sprites.svg',import.meta.url).href;
let knotSheetReady=false;
const knotSheetPromise=new Promise(resolve=>{knotSheet.onload=()=>{knotSheetReady=true;resolve(true)};knotSheet.onerror=()=>{console.error('Knot sprite sheet failed to load:',knotSheet.src);resolve(false)}});
const W=320,H=180,T=16,MW=32,MH=22;
const tiles=Array.from({length:MH},(_,y)=>Array.from({length:MW},(_,x)=>x===0||y===0||x===MW-1||y===MH-1?2:((x*13+y*7)%61===0?3:((x*5+y*11)%71===0?4:0))));
for(let y=3;y<MH-3;y++)tiles[y][15]=1;for(let x=4;x<MW-4;x++)tiles[10][x]=1;tiles[10][15]=0;
const P={grass:'#5f9655',light:'#78a963',path:'#b99b69',pathlight:'#d0b582',tree:'#28583d',leaf:'#39764b',bark:'#75472f',water:'#397f9a'};
let hero,npcs,enemies,pickups,chest,shots,parcelCount=0,parcelQuest=false,parcelRewarded=false,upgradePending=false,move={x:0,y:0},keys={},started=false,paused=false,ended=false,clock=0,slash=0,toast='',toastTime=0,dialog='',dialogTime=0,stickPointer=null;
function say(s,t=2.5){toast=s;toastTime=t}
function init(){
 hero={x:150,y:168,hp:6,nuts:0,sword:1,boomerang:false,inv:0,face:'down',moving:false};
 npcs=[{x:184,y:99,type:'beaver',name:'Bramble',line:'A good blade is worth caring for. Bring me 8 forest nuts.'},{x:105,y:70,type:'sparrow',name:'Pip',line:'Three message parcels went missing along the trail. Could you find them?'}];
 enemies=[{x:236,y:116,hp:3,kind:'lizard',cool:0},{x:72,y:137,hp:2,kind:'beetle',cool:0}];
 parcelCount=0;parcelQuest=false;parcelRewarded=false;upgradePending=false;pickups=[{x:132,y:130,type:'nuts'},{x:208,y:69,type:'nuts'},{x:258,y:142,type:'nuts'},{x:42,y:92,type:'nuts'},{x:56,y:176,type:'parcel'},{x:302,y:232,type:'parcel'},{x:438,y:292,type:'parcel'}];chest={x:270,y:78,open:false};shots=[];move={x:0,y:0};keys={};clock=0;slash=0;dialog='';dialogTime=0;started=true;paused=false;ended=false;
 $('start-screen').classList.add('hidden');$('pause-screen').classList.add('hidden');$('end-screen').classList.add('hidden');hud();say('Find Bramble, collect nuts, and open the meadow chest.');render();
}
function hud(){$('hearts').textContent='♥ '.repeat(hero.hp)+'♡ '.repeat(6-hero.hp);$('nuts').textContent='🌰 '+hero.nuts;$('room').textContent='Whispering Meadow';$('weapon-label').textContent=hero.sword===1?'WOODEN SWORD':hero.sword===2?'TEMPERED OAKBLADE':'MOONHEART BLADE';}
function R(x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)}
function tile(id,x,y){
 const px=x*T,py=y*T;
 if(id===0){
  R(px,py,16,16,P.grass);
  if((x*7+y*3)%4===0){R(px+2,py+4,2,1,'#4f874d');R(px+11,py+12,3,1,P.light);R(px+5,py+10,1,2,'#4b8248')}
  if((x*3+y*5)%11===0){R(px+7,py+2,1,3,'#d4c56d');R(px+6,py+4,3,1,'#e7d48b');R(px+6,py+2,1,1,'#f2e3a3')}
  if((x*11+y*3)%29===0){R(px+3,py+11,2,2,'#e6d6a1');R(px+2,py+10,1,1,'#fff0c0')}
 }else if(id===1){
  R(px,py,16,16,P.path);R(px+1,py+3,5,1,P.pathlight);R(px+10,py+11,4,1,'#a98a5e');R(px+6,py+7,2,1,'#d7bd8a');R(px+12,py+2,1,2,'#a98a5e');
 }else if(id===2){
  R(px,py,16,16,'#315f40');R(px+1,py+2,14,10,P.tree);R(px+3,py,10,9,P.leaf);R(px+5,py+2,5,5,'#4d8954');R(px+2,py+7,3,3,'#477f4c');R(px+11,py+6,3,3,'#326a43');R(px+6,py+10,4,6,P.bark);R(px+7,py+12,1,3,'#9b6940');
 }else if(id===3){
  R(px,py,16,16,'#4b7850');R(px+2,py+5,12,9,'#356c46');R(px+4,py+2,8,7,'#548a51');R(px+5,py+7,2,2,'#75a963');R(px+10,py+10,2,2,'#75a963');
 }else{
  R(px,py,16,16,P.water);R(px,py+3,16,1,'#2e708c');R(px+2,py+5,5,1,'#80c2c6');R(px+9,py+10,5,1,'#65b1bd');R(px+5,py+14,3,1,'#2e708c');
 }
}
function ellipse(x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(Math.round(x),Math.round(y),rx,ry,0,0,Math.PI*2);c.fill()}
function poly(points,col){c.fillStyle=col;c.beginPath();c.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)c.lineTo(points[i][0],points[i][1]);c.closePath();c.fill()}
function knot(x,y,face){
 const row={down:0,left:1,right:2,up:3}[face]??0;
 const frame=hero.moving?Math.floor(clock*9)%4:0;
 if(knotSheetReady&&knotSheet.complete&&knotSheet.naturalWidth){
  ellipse(x,y+2,11,3,'rgba(25,48,29,.42)');
  c.drawImage(knotSheet,frame*40,row*40,40,40,Math.round(x-20),Math.round(y-39),40,40);
  if(slash>0){
   const sx=x+(face==='left'?-15:face==='right'?15:0);
   const sy=y+(face==='up'?-25:face==='down'?0:-12);
   R(sx-4,sy-3,8,2,'#fff0a1');R(sx-5,sy-1,2,7,'#fff0a1');R(sx+3,sy-1,2,7,'#fff0a1');
  }
  return;
 }
 // Keep a procedural fallback visible while the authored sprite sheet loads.
 const moving=!!hero.moving,step=moving?Math.sin(clock*20):0,bob=moving?Math.round(Math.abs(step)*2):Math.round(Math.sin(clock*2)*.35),tailSway=moving?Math.sin(clock*9)*3.2:Math.sin(clock*2.8)*1.2;
 c.save();c.translate(0,Math.round(-bob));
 ellipse(x-9,y+1+tailSway,8,8,'#573723');ellipse(x-10,y+tailSway,7,7,'#a9663d');ellipse(x-12,y-2+tailSway,4,5,'#d8b68b');ellipse(x-8,y-1+tailSway,3,4,'#f0d7ac');
 const phase=moving?Math.sin(clock*12):0,legA=Math.round(phase*3),legB=-legA;
 poly([[x-6,y-3],[x-10,y-1],[x-8,y+5],[x-5,y+4],[x-5,y+9],[x+5,y+9],[x+5,y+4],[x+8,y+5],[x+10,y-1],[x+6,y-3],[x+3,y-5],[x-3,y-5]],'#245c3c');R(x-4,y-4,8,10,'#3f9854');R(x-3,y-3,2,7,'#64b56a');R(x+3,y-2,2,6,'#2d7546');R(x-6,y+4,12,2,'#593c2b');R(x-1,y+4,3,2,'#edc66a');
 R(x-5+legA,y+7,4,5,'#8c5638');R(x+1+legB,y+7,4,5,'#8c5638');R(x-6+legA,y+11,6,3,'#49352b');R(x+1+legB,y+11,6,3,'#49352b');
 ellipse(x,y-9,7,8,'#70452f');ellipse(x,y-10,6,7,'#b9794a');ellipse(x,y-6,5,4,'#e3c39a');ellipse(x-3,y-10,1.8,2.4,'#fff4d9');ellipse(x+3,y-10,1.8,2.4,'#fff4d9');ellipse(x-2.7,y-9.8,.8,1.3,'#29221d');ellipse(x+3.2,y-9.8,.8,1.3,'#29221d');
 poly([[x-8,y-14],[x-7,y-18],[x-3,y-20],[x+3,y-19],[x+7,y-15],[x+9,y-14]],'#245b39');poly([[x-5,y-18],[x-3,y-23],[x+3,y-22],[x+8,y-25],[x+6,y-17]],'#3d9252');R(x-7,y-14,15,2,'#b6a05e');
 const arm=Math.round(phase*2);R(x-9,y-1-arm,3,6,'#a96d43');R(x+6,y-1+arm,3,6,'#a96d43');
 if(face==='left'||face==='right'){const d=face==='right'?1:-1;R(x+d*8,y-1,2,8,'#76502f');R(x+d*9,y-8,2,9,'#d7c59a');}else{R(x+5,y-1,2,7,'#76502f');R(x+5,y-8,2,8,'#d7c59a');}
 c.restore();
}
function npc(n,x,y){
 if(n.type==='beaver'){
  // Bramble's broad paddle tail sways behind his work clothes.
  const tail=Math.sin(clock*2.4)*2;
  ellipse(x+8,y+5,6,3,'#593a2b');poly([[x+5,y+5],[x+9,y+2+tail],[x+14,y+3+tail],[x+15,y+7+tail],[x+10,y+9],[x+6,y+8]],'#8b5a39');
  R(x+9,y+4+tail,4,1,'#bd8b58');
  // Bramble: broad beaver muzzle, work shirt, leather apron and tool belt.
  ellipse(x,y-7,8,8,'#70442e');ellipse(x,y-6,7,7,'#a96d43');ellipse(x,y-3,6,4,'#d7ad7d');
  ellipse(x-3,y-9,1.5,2,'#fff0d2');ellipse(x+3,y-9,1.5,2,'#fff0d2');R(x-3,y-9,1,2,'#28211d');R(x+3,y-9,1,2,'#28211d');
  R(x-2,y-4,4,2,'#4d3028');R(x-2,y-3,4,1,'#f0e2c2');
  R(x-8,y-14,16,3,'#795039');R(x-7,y-16,14,2,'#b47b4b');
  poly([[x-7,y-1],[x-9,y+2],[x-7,y+9],[x+7,y+9],[x+9,y+2],[x+7,y-1]],'#4e7951');
  R(x-5,y+1,10,9,'#b77945');R(x-4,y+2,8,7,'#d39a5e');R(x-6,y+8,12,2,'#61422e');
  R(x-2,y+8,4,2,'#e5c16b');R(x-9,y+10,6,3,'#553a2b');R(x+3,y+10,6,3,'#553a2b');
  R(x+7,y+1,3,5,'#d8b16b');R(x+8,y+2,1,3,'#74502f');
 }else{
  // Pip's wings make a small, readable courier idle animation.
  const flap=Math.sin(clock*7)*3;
  poly([[x-5,y],[x-11,y-3-flap],[x-9,y+4],[x-5,y+5]],'#8a5735');
  poly([[x+5,y],[x+11,y-3-flap],[x+9,y+4],[x+5,y+5]],'#8a5735');
  // Pip: sparrow courier with feather crest, blue jacket, scarf and satchel.
  ellipse(x,y-8,7,8,'#795035');ellipse(x,y-7,6,7,'#b47a47');ellipse(x,y-4,5,4,'#e8c995');
  poly([[x-4,y-14],[x-2,y-19],[x+1,y-14]],'#9b633b');poly([[x,y-14],[x+4,y-18],[x+4,y-13]],'#c18a4e');
  ellipse(x-2,y-9,1.4,2,'#fff4d5');ellipse(x+3,y-9,1.4,2,'#fff4d5');R(x-2,y-9,1,2,'#28211d');R(x+3,y-9,1,2,'#28211d');
  poly([[x+5,y-6],[x+11,y-4],[x+5,y-2]],'#e1b14f');
  poly([[x-7,y-1],[x-5,y-3],[x+5,y-3],[x+8,y+1],[x+6,y+9],[x-6,y+9]],'#315f87');
  R(x-3,y-1,6,8,'#477fa5');R(x-2,y-3,4,3,'#e6d08a');R(x-1,y,1,5,'#e6d08a');
  R(x-7,y+1,3,7,'#284d70');R(x+5,y+1,3,7,'#284d70');
  R(x-5,y+8,4,4,'#79513a');R(x+2,y+8,4,4,'#79513a');
  R(x+5,y-1,4,7,'#a77a43');R(x+6,y,2,5,'#d4a85f');R(x-6,y+2,3,4,'#d7b36e');
  R(x-5,y+3,2,1,'#f1d28a');
 }
}
function foe(e,x,y){
 if(e.kind==='lizard'){
  // Moss-scaled raider with angular head, plated back and hooked tail.
  poly([[x-10,y-2],[x-7,y-8],[x+2,y-9],[x+8,y-5],[x+7,y+3],[x-5,y+5]],'#405d36');
  poly([[x-8,y-5],[x-4,y-10],[x+5,y-9],[x+9,y-4],[x+5,y+1],[x-7,y+1]],'#7eaa53');
  R(x-5,y-8,3,2,'#b5ce72');R(x+2,y-8,3,2,'#b5ce72');
  R(x-5,y-7,1,2,'#20261d');R(x+3,y-7,1,2,'#20261d');
  poly([[x-2,y-3],[x+6,y-3],[x+4,y],[x-1,y]],'#d2d99b');
  poly([[x-8,y+2],[x-15,y+7],[x-12,y+8],[x-5,y+5]],'#54783d');
  R(x-5,y+4,3,4,'#405b35');R(x+3,y+4,3,4,'#405b35');
  R(x-2,y-11,4,2,'#a7c56a');
 }else{
  // Armored beetle with segmented shell, horn and tiny articulated legs.
  ellipse(x,y,9,7,'#5e3328');ellipse(x,y-2,8,7,'#a94f32');ellipse(x-3,y-4,4,3,'#d17b48');ellipse(x+3,y-4,4,3,'#8e3e2d');
  R(x-1,y-8,2,7,'#5a3327');R(x-3,y-10,2,3,'#d39a54');R(x+1,y-10,2,3,'#d39a54');
  R(x-5,y-5,2,2,'#f7d777');R(x+3,y-5,2,2,'#f7d777');R(x-4,y-5,1,1,'#35231e');R(x+4,y-5,1,1,'#35231e');
  const crawl=Math.round(Math.sin(clock*8)*2);
  R(x-11,y,4,2,'#5b3528');R(x+7,y,4,2,'#5b3528');R(x-8+ crawl,y+4,4,2,'#5b3528');R(x+4-crawl,y+4,4,2,'#5b3528');
  R(x-1,y-7,2,11,'#713c2c');R(x-6,y-3,3,1,'#e69a58');R(x+3,y-3,3,1,'#e69a58');
 }
}

const scenery=[
 {kind:'tree',x:34,y:38},{kind:'tree',x:116,y:34},{kind:'tree',x:218,y:34},{kind:'tree',x:330,y:40},{kind:'tree',x:470,y:38},
 {kind:'tree',x:30,y:190},{kind:'tree',x:92,y:302},{kind:'tree',x:224,y:306},{kind:'tree',x:340,y:304},{kind:'tree',x:478,y:196},
 {kind:'bush',x:80,y:44},{kind:'bush',x:270,y:48},{kind:'bush',x:400,y:84},{kind:'bush',x:58,y:286},{kind:'bush',x:286,y:276},{kind:'bush',x:448,y:282},
 {kind:'rock',x:74,y:82},{kind:'rock',x:248,y:52},{kind:'rock',x:388,y:142},{kind:'rock',x:114,y:250},{kind:'rock',x:430,y:238},
 {kind:'stump',x:196,y:72},{kind:'stump',x:350,y:258},{kind:'sign',x:164,y:190},
 {kind:'flower',x:42,y:116},{kind:'flower',x:90,y:112},{kind:'flower',x:278,y:92},{kind:'flower',x:322,y:180},{kind:'flower',x:188,y:284},{kind:'flower',x:460,y:110},{kind:'flower',x:390,y:290}
];
function drawScenery(camX,camY){
 for(const p of scenery){
  const x=Math.round(p.x-camX),y=Math.round(p.y-camY);
  if(x<-30||x>W+30||y<-34||y>H+30)continue;
  if(p.kind==='tree'){
   ellipse(x,y+8,15,5,'#31563a');
   R(x-3,y-2,6,13,'#70452d');R(x-2,y,2,10,'#a16a3e');
   ellipse(x,y-8,13,11,'#285b3c');ellipse(x-7,y-6,8,8,'#367447');ellipse(x+7,y-5,8,8,'#397c49');
   ellipse(x-2,y-13,8,6,'#4d8d50');ellipse(x+6,y-10,5,5,'#4b8950');
   R(x-8,y-9,4,2,'#6ba35b');R(x+2,y-15,4,2,'#6ba35b');R(x+8,y-4,3,2,'#2c663f');
   R(x-3,y+4,2,3,'#bd8a55');
  }else if(p.kind==='bush'){
   ellipse(x,y+3,11,4,'#315b3a');ellipse(x-5,y-2,7,6,'#39794a');ellipse(x+3,y-4,8,7,'#46894d');ellipse(x+8,y,6,5,'#2f6b42');
   R(x-5,y-5,3,2,'#79ad62');R(x+2,y-8,3,2,'#75a95c');
   R(x-1,y-1,2,2,'#d6c36c');
  }else if(p.kind==='rock'){
   ellipse(x,y+3,8,3,'#4b714b');poly([[x-8,y+2],[x-6,y-5],[x-2,y-9],[x+5,y-7],[x+9,y],[x+6,y+3]],'#777f73');
   poly([[x-5,y-4],[x-2,y-8],[x+3,y-6],[x+1,y-3]],'#b3b5a0');R(x+3,y-2,3,2,'#626e64');
  }else if(p.kind==='stump'){
   ellipse(x,y+3,7,3,'#4c7545');R(x-5,y-5,10,8,'#71462d');R(x-4,y-7,8,3,'#c18a52');R(x-2,y-6,4,1,'#e1b77b');R(x-4,y+1,8,2,'#573a2a');
   R(x+4,y-3,2,4,'#a56b3e');
  }else if(p.kind==='sign'){
   R(x-2,y-1,4,13,'#70462e');R(x-9,y-11,18,10,'#87572f');R(x-8,y-10,16,7,'#c28b4d');R(x-5,y-8,9,1,'#6d492e');R(x-5,y-5,7,1,'#6d492e');R(x-1,y-9,2,2,'#f0d08a');
  }else if(p.kind==='flower'){
   R(x,y+1,1,5,'#36784a');R(x-2,y+3,2,2,'#4e9851');R(x+1,y+2,2,2,'#4e9851');
   R(x-2,y-2,2,2,'#f3d77f');R(x,y-4,2,2,'#f7e7a6');R(x+2,y-2,2,2,'#e7bd69');R(x,y-1,2,2,'#e5a94f');
  }
 }
}

function render(){
 const camX=Math.max(0,Math.min(MW*T-W,hero.x-W/2)),camY=Math.max(0,Math.min(MH*T-H,hero.y-H/2));R(0,0,W,H,'#4f8a54');
 for(let y=Math.floor(camY/T);y<=Math.ceil((camY+H)/T);y++)for(let x=Math.floor(camX/T);x<=Math.ceil((camX+W)/T);x++)tile(tiles[y]?.[x]??2,x,y);
 drawScenery(camX,camY);
 [{x:58,y:54},{x:292,y:120},{x:300,y:260},{x:38,y:260}].forEach(p=>{let x=p.x-camX,y=p.y-camY;R(x,y,8,5,'#347447');R(x+2,y-3,4,4,'#e7c77b')});
 let cx=chest.x-camX,cy=chest.y-camY;R(cx-7,cy-5,14,10,chest.open?'#6b5137':'#9a5b2e');R(cx-8,cy-7,16,4,chest.open?'#8b704a':'#d29a4b');R(cx-1,cy-3,3,4,'#f4d36f');
 npcs.forEach(n=>{let x=n.x-camX,y=n.y-camY;npc(n,x,y);R(x-14,y-19,n.name.length*4+8,8,'#263b32');c.fillStyle='#f5e8bf';c.font='5px monospace';c.fillText(n.name,x-10,y-13)});
 enemies.forEach(e=>{if(!e.dead){foe(e,e.x-camX,e.y-camY);if(e.hit>0){c.globalAlpha=.58;R(e.x-camX-10,e.y-camY-10,20,17,'#fff1b8');c.globalAlpha=1}}});
 pickups.forEach(p=>{if(!p.got){let x=p.x-camX,y=p.y-camY+Math.sin(clock*4+p.x)*2;if(p.type==='parcel'){R(x-5,y-4,10,8,'#c89a5a');R(x-5,y-4,10,2,'#e2bd7a');R(x-1,y-4,2,8,'#8b5b36');R(x-5,y-1,10,1,'#8b5b36');R(x+3,y-6,4,3,'#6d9b63')}else{R(x-3,y-3,7,7,'#a66a32');R(x-2,y-5,4,3,'#e4b75e');R(x,y-6,2,2,'#5a8d49')}}});
 knot(hero.x-camX,hero.y-camY,hero.face);
 shots.forEach(p=>{c.save();c.translate(p.x-camX,p.y-camY);c.rotate(clock*18);R(-5,-3,10,6,'#a66a32');R(-3,-2,6,3,'#e4b75e');R(-1,-5,2,10,'#f1d08a');c.restore()});
 if(slash>0){let sx=hero.x-camX+(hero.face==='left'?-10:hero.face==='right'?10:0),sy=hero.y-camY+(hero.face==='up'?-10:8);R(sx-5,sy-5,10,2,'#fff0a1');R(sx-7,sy-3,2,7,'#fff0a1');R(sx+5,sy-3,2,7,'#fff0a1')}
 if(toastTime>0){R(5,5,310,15,'#243b30');c.fillStyle='#fff0c4';c.font='7px monospace';c.fillText(toast.slice(0,72),10,15)}
 if(dialogTime>0){R(8,128,304,42,'#20372c');R(10,130,300,38,'#3b5940');c.fillStyle='#fff0c4';c.font='7px monospace';let words=dialog.split(' '),line='',yy=141;for(const word of words){if((line+word).length>68){c.fillText(line,16,yy);line='';yy+=9}line+=word+' '}c.fillText(line,16,yy)}
}
function attack(){if(!started||paused||ended||slash>0)return;slash=.22;enemies.forEach(e=>{if(!e.dead&&Math.hypot(e.x-hero.x,e.y-hero.y)<24){e.hp-=hero.sword===1?1:2;e.hit=.16;let push=Math.max(1,Math.hypot(e.x-hero.x,e.y-hero.y));e.x+=(e.x-hero.x)/push*5;e.y+=(e.y-hero.y)/push*5;if(e.hp<=0){e.dead=true;hero.nuts+=2;say('A foe defeated. Two forest nuts!')}}});enemies=enemies.filter(e=>!e.dead);hud()}
function throwBoomerang(){if(!hero.boomerang){say('Find the acorn boomerang in the meadow chest.');return}let d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[hero.face];shots.push({x:hero.x+d[0]*8,y:hero.y+d[1]*8,vx:d[0]*100,vy:d[1]*100,life:.75});say('Acorn away!')}
function interact(){
 if(!started||paused)return;
 let n=npcs.find(n=>Math.hypot(hero.x-n.x,hero.y-n.y)<28);
 if(n){
  if(n.type==='sparrow'){
   if(!parcelQuest){parcelQuest=true;dialog='Pip: Please find my three missing message parcels. I will reward your help!';}
   else if(parcelCount<3){dialog='Pip: Thank you for searching. You have found '+parcelCount+' of 3 parcels.';}
   else if(!parcelRewarded){parcelRewarded=true;hero.nuts+=5;dialog='Pip: All three! These 5 forest nuts are yours. Thank you, friend!';hud();}
   else dialog='Pip: The woodland paths are safer with you looking out for us.';
  }else{
   if(hero.sword===1&&hero.nuts>=8&&!upgradePending){upgradePending=true;dialog='Bramble: I can temper your wooden sword for 8 nuts. Press X again to confirm.';}
   else if(hero.sword===1&&upgradePending){hero.nuts-=8;hero.sword=2;upgradePending=false;dialog='Bramble: The Tempered Oakblade is yours! Its edge will hit harder.';hud();}
   else if(hero.sword===1){dialog='Bramble: Bring me 8 forest nuts and I can temper your wooden sword.';upgradePending=false;}
   else dialog='Bramble: That blade has a fine edge now. Keep it sharp, hero.';
  }
  dialogTime=4;say(dialog,4);return;
 }
 if(Math.hypot(hero.x-chest.x,hero.y-chest.y)<28&&!chest.open){chest.open=true;hero.boomerang=true;dialog='You found the Acorn Returning-boomerang! Press B to throw it.';dialogTime=4;say(dialog,3);return;}
 say('Nothing nearby to interact with.');
}
function update(dt){if(!started||paused||ended)return;clock+=dt;hero.inv=Math.max(0,hero.inv-dt);slash=Math.max(0,slash-dt);toastTime=Math.max(0,toastTime-dt);dialogTime=Math.max(0,dialogTime-dt);
 let dx=move.x+(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),dy=move.y+(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0),l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}if(Math.abs(dx)+Math.abs(dy)>.08)hero.face=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
 hero.moving=Math.abs(dx)+Math.abs(dy)>.08;let nx=hero.x+dx*68*dt,ny=hero.y+dy*68*dt;if(![2,3].includes(tiles[Math.floor((hero.y+5)/T)]?.[Math.floor(nx/T)]))hero.x=nx;if(![2,3].includes(tiles[Math.floor(ny/T)]?.[Math.floor(hero.x/T)]))hero.y=ny;
 hero.x=Math.max(18,Math.min(494,hero.x));hero.y=Math.max(28,Math.min(326,hero.y));
 pickups.forEach(p=>{if(!p.got&&Math.hypot(hero.x-p.x,hero.y-p.y)<12){p.got=true;if(p.type==='parcel'){parcelCount++;say('Lost parcel recovered ('+parcelCount+'/3).')}else{hero.nuts++;say('Forest nut collected.')}hud()}});
 enemies.forEach(e=>{if(e.dead)return;e.hit=Math.max(0,(e.hit||0)-dt);let d=Math.hypot(hero.x-e.x,hero.y-e.y);e.cool=Math.max(0,e.cool-dt);if(d<50){e.x+=(hero.x-e.x)/Math.max(d,1)*14*dt;e.y+=(hero.y-e.y)/Math.max(d,1)*14*dt}if(d<12&&e.cool===0&&hero.inv===0){hero.hp=Math.max(0,hero.hp-1);hero.inv=.9;e.cool=1.1;hud();say('Ouch! Watch your hearts.');if(!hero.hp){ended=true;$('end-screen').classList.remove('hidden');$('end-title').textContent='GAME OVER';$('end-copy').textContent='The meadow still needs Knot. Try again!'}}});
 shots.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;enemies.forEach(e=>{if(!e.dead&&Math.hypot(p.x-e.x,p.y-e.y)<10){e.hp--;e.hit=.16;p.life=0;if(e.hp<=0){e.dead=true;hero.nuts+=2;hud()}}})});shots=shots.filter(p=>p.life>0);enemies=enemies.filter(e=>!e.dead);
}
function frame(t){let dt=Math.min(.04,(t-(frame.last||t))/1000);frame.last=t;update(dt);if(started&&!paused&&!ended)render();requestAnimationFrame(frame)}
$('start').onclick=async()=>{const loaded=await knotSheetPromise;if(!loaded){say('Knot’s character art could not load. Please reload the game.',4);return}init()};$('again').onclick=init;$('restart').onclick=init;
$('pause').onclick=()=>{if(!started||ended)return;paused=!paused;$('pause-screen').classList.toggle('hidden',!paused)};$('resume').onclick=()=>{paused=false;$('pause-screen').classList.add('hidden')};
$('sound').onclick=()=>{$('sound').textContent=$('sound').textContent==='♫'?'♪̸':'♫'};$('sword').onclick=attack;$('boomerang').onclick=throwBoomerang;$('interact').onclick=interact;
window.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '){e.preventDefault();attack()}if(e.key.toLowerCase()==='b')throwBoomerang();if(e.key.toLowerCase()==='x'||e.key==='Enter')interact();if(e.key==='Escape')$('pause').click()});window.addEventListener('keyup',e=>keys[e.key]=false);
const stick=$('stick'),knob=stick.querySelector('.stick-knob');let activeTouch=null;
function applyStickPoint(clientX,clientY){const r=stick.getBoundingClientRect();let dx=(clientX-r.left-r.width/2)/(r.width*.36),dy=(clientY-r.top-r.height/2)/(r.height*.36),l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}move={x:dx,y:dy};knob.style.transform='translate('+dx*27+'px,'+dy*27+'px)'}
function resetStick(){stickPointer=null;activeTouch=null;move={x:0,y:0};knob.style.transform=''}
stick.addEventListener('pointerdown',e=>{e.preventDefault();stickPointer=e.pointerId;try{stick.setPointerCapture(e.pointerId)}catch(_){}applyStickPoint(e.clientX,e.clientY)});
stick.addEventListener('pointermove',e=>{if(e.pointerId===stickPointer){e.preventDefault();applyStickPoint(e.clientX,e.clientY)}});
stick.addEventListener('pointerup',e=>{if(e.pointerId===stickPointer)resetStick()});
stick.addEventListener('pointercancel',e=>{if(e.pointerId===stickPointer)resetStick()});
stick.addEventListener('lostpointercapture',()=>{if(stickPointer!==null)resetStick()});
// Explicit iOS touch fallback: do not depend on Safari's Pointer Events translation.
stick.addEventListener('touchstart',e=>{e.preventDefault();if(activeTouch===null&&e.changedTouches.length){activeTouch=e.changedTouches[0].identifier;const t=e.changedTouches[0];applyStickPoint(t.clientX,t.clientY)}},{passive:false});
stick.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===activeTouch){applyStickPoint(t.clientX,t.clientY);break}},{passive:false});
function endTouch(e){for(const t of e.changedTouches)if(t.identifier===activeTouch){resetStick();break}e.preventDefault()}
stick.addEventListener('touchend',endTouch,{passive:false});stick.addEventListener('touchcancel',endTouch,{passive:false});
function resize(){let s=Math.min(innerWidth/W,innerHeight/H);canvas.style.width=Math.floor(W*s)+'px';canvas.style.height=Math.floor(H*s)+'px';canvas.style.position='absolute';canvas.style.left='50%';canvas.style.top='50%';canvas.style.transform='translate(-50%,-50%)'}window.addEventListener('resize',resize);resize();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(err=>console.warn('Service worker registration failed:',err)));
requestAnimationFrame(frame);
