import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const $=id=>document.getElementById(id);
const rooms=[
 ['Starting Meadow','forest','beetle'],['Forest Maze','forest','beetle'],['Ancient Ruins','ruins','crow'],
 ['Beetle Clearing','forest','beetle'],['Crow Territory','forest','crow'],['Woodland Shrine','shrine','crow'],
 ['Hidden Grove','grove','beetle'],['Mini-Boss Clearing','ruins','crow'],["Shannon's Nest",'boss','boss']
];
const sceneEl=$('scene');
const scene=new THREE.Scene(); scene.background=new THREE.Color('#91b9b0'); scene.fog=new THREE.Fog('#91b9b0',24,48);
const camera=new THREE.PerspectiveCamera(43,1,.1,100); camera.position.set(0,15,13); camera.lookAt(0,0,0);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; sceneEl.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe5f4df,0x536447,2));
const sun=new THREE.DirectionalLight(0xffedc7,2.2); sun.position.set(-7,13,8); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); scene.add(sun);
const world=new THREE.Group();scene.add(world);
// A compact stepped light ramp gives the world the painted, cel-shaded
// Nintendo handheld-adventure look rather than flat default 3D shading.
const toonRampData=new Uint8Array([72,76,91,255, 142,145,151,255, 205,204,190,255, 255,255,244,255]);
const toonRamp=new THREE.DataTexture(toonRampData,4,1,THREE.RGBAFormat);
toonRamp.magFilter=THREE.NearestFilter;toonRamp.minFilter=THREE.NearestFilter;toonRamp.needsUpdate=true;
const mat=(c)=>new THREE.MeshToonMaterial({color:c,gradientMap:toonRamp});
function pixelTexture(base, flecks, seed=1){
 const canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;
 const ctx=canvas.getContext('2d');ctx.fillStyle=base;ctx.fillRect(0,0,64,64);
 let n=seed;const rand=()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296};
 for(let i=0;i<260;i++){ctx.globalAlpha=.18+rand()*.32;ctx.fillStyle=flecks[Math.floor(rand()*flecks.length)];const size=1+Math.floor(rand()*3);ctx.fillRect(Math.floor(rand()*64),Math.floor(rand()*64),size,size)}
 ctx.globalAlpha=1;const tex=new THREE.CanvasTexture(canvas);tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.NearestMipmapNearestFilter;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(5,5);tex.colorSpace=THREE.SRGBColorSpace;return tex;
}
const mats={grass:mat('#6d9b62'),darkGrass:mat('#527d50'),path:mat('#b8a071'),bark:mat('#75523b'),leaf:mat('#326b4b'),leaf2:mat('#548b52'),stone:mat('#858b7b'),gold:mat('#e8bd5c'),hero:mat('#e6c36d'),red:mat('#a94c3d'),blue:mat('#5b93a0'),enemy:mat('#b65d40'),crow:mat('#303c42'),boss:mat('#3d354c'),white:mat('#fff0cf')};
mats.grass.map=pixelTexture('#6d9b62',['#82ae6c','#557e50','#9abb75','#52794b'],17);
mats.path.map=pixelTexture('#b8a071',['#d0b985','#9f875c','#c6ae7d','#aa9166'],29);
mats.stone.map=pixelTexture('#858b7b',['#a5a895','#686f67','#b8b9a7','#74796f'],41);
mats.darkGrass.map=pixelTexture('#527d50',['#658e59','#3f6843','#75965c'],53);
function mesh(geo,material,x,y,z,group=world){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;group.add(m);return m}
const box=(w,h,d,material,x,y,z,g)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,g);
const sphere=(r,material,x,y,z,g)=>mesh(new THREE.SphereGeometry(r,12,10),material,x,y,z,g);
let roomIndex=0,health=6,nuts=0,weapon=1,started=false,paused=false,ended=false,muted=false;
let player, enemies=[], pickups=[], projectiles=[], hostileProjectiles=[], slash=null, boss=null, bossHP=12, attackCooldown=0, throwCooldown=0, invuln=0, last=0, elapsed=0;
let move={x:0,z:0},keys={},audioCtx=null,facing={x:0,z:-1};
const roomLabel=()=>rooms[roomIndex][0];
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.remove('show'),1800)}
function audio(freq=440,duration=.08,type='square'){if(muted)return;try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.07,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration)}catch{}}
function updateHUD(){$('hearts').textContent='♥ '.repeat(health)+'♡ '.repeat(6-health);$('nuts').textContent='🌰 '+nuts;$('room').textContent=roomLabel();$('weapon-label').textContent=weapon===2?'ELVISH SWORD':'WOODEN SWORD'}
function clearWorld(){while(world.children.length)world.remove(world.children[0]);enemies=[];pickups=[];projectiles=[];hostileProjectiles=[];boss=null;slash=null}
function makeTree(x,z,scale=1){
 const trunk=mesh(new THREE.CylinderGeometry(.22*scale,.34*scale,1.45*scale,7),mats.bark,x,.72*scale,z);trunk.rotation.z=(Math.random()-.5)*.12;
 // Faceted overlapping crowns create a clustered, hand-painted canopy silhouette.
 const crown=mesh(new THREE.IcosahedronGeometry(.9*scale,1),mats.leaf2,x,1.95*scale,z);crown.scale.set(1.02,1.08,.94);
 const crownL=mesh(new THREE.IcosahedronGeometry(.62*scale,1),mats.leaf,x-.48*scale,1.83*scale,z+.13*scale);crownL.scale.set(1,.92,1);
 const crownR=mesh(new THREE.IcosahedronGeometry(.56*scale,1),mats.leaf,x+.42*scale,2.05*scale,z-.12*scale);crownR.scale.set(1,1.08,.95);
 sphere(.09*scale,mats.gold,x-.2*scale,2.55*scale,z+.62*scale);
}
function makeRock(x,z,s=1){const r=mesh(new THREE.DodecahedronGeometry(.65*s,0),mats.stone,x,.45*s,z);r.rotation.set(.2,.4,.1)}
function makePickup(type,x,z){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);const m= type==='heart'?sphere(.25,mats.red,0,.45,0,g):sphere(.22,mats.gold,0,.35,0,g);if(type==='key')box(.12,.55,.12,mats.gold,.28,.42,0,g);pickups.push({type,x,z,node:g,baseY:.3})}
function makeEnemy(type,x,z){
 const g=new THREE.Group();g.position.set(x,0,z);world.add(g);
 if(type==='crow'){
  const body=sphere(.37,mats.crow,0,.55,0,g);body.scale.set(.82,1,1.18);
  const head=sphere(.23,mats.crow,0,.86,.22,g);
  const beak=mesh(new THREE.ConeGeometry(.11,.3,5),mats.gold,0,.82,.5,g);beak.rotation.x=Math.PI/2;
  const left=mesh(new THREE.BufferGeometry(),mats.crow,0,0,0,g);
  const wingL=box(.68,.1,.36,mats.crow,-.55,.62,0,g),wingR=box(.68,.1,.36,mats.crow,.55,.62,0,g);wingL.rotation.z=-.18;wingR.rotation.z=.18;
  sphere(.065,mats.white,-.12,.91,.39,g);sphere(.065,mats.white,.12,.91,.39,g);
  sphere(.028,mat('#171a1c'),-.12,.91,.45,g);sphere(.028,mat('#171a1c'),.12,.91,.45,g);
  g.userData.wings=[wingL,wingR];
 }else{
  const shell=mesh(new THREE.SphereGeometry(.43,10,7),mat('#c45b38'),0,.48,0,g);shell.scale.set(1.12,.72,1.28);
  sphere(.23,mat('#7f392b'),0,.42,.43,g);
  sphere(.075,mats.gold,-.13,.57,.52,g);sphere(.075,mats.gold,.13,.57,.52,g);
  for(let side of [-1,1])for(let i=0;i<3;i++){const leg=box(.12,.09,.38,mat('#633d2d'),side*.39,.29,(i-1)*.24,g);leg.rotation.z=side*.22}
  const glint=sphere(.12,mat('#ef9b68'),-.17,.72,-.05,g);glint.scale.set(.7,.35,.8);
 }
 const e={type,x,z,hp:type==='crow'?3:2,node:g,hit:0,phase:Math.random()*5};enemies.push(e)
}
function buildRoom(index){roomIndex=Math.max(0,Math.min(8,index));clearWorld();const type=rooms[roomIndex][1];const ground=box(20,.35,20,type==='ruins'?mats.stone:mats.grass,0,-.22,0);ground.receiveShadow=true;
 // outer wall ring with clear doorways
 for(let i=-10;i<=10;i+=2){if(Math.abs(i)>1.2){box(1.8,.65,.5,mats.darkGrass,i,.18,-10);box(1.8,.65,.5,mats.darkGrass,i,.18,10);box(.5,.65,1.8,mats.darkGrass,-10,.18,i);box(.5,.65,1.8,mats.darkGrass,10,.18,i)}}
 // path and environmental dressing
 box(2.5,.035,18,mats.path,0,-.025,0);box(18,.035,2.5,mats.path,0,-.02,0);
 for(let i=0;i<17;i++){const x=(Math.random()-.5)*17,z=(Math.random()-.5)*17;if(Math.abs(x)<2&&Math.abs(z)<2)continue;if(type==='ruins'&&i%3===0)makeRock(x,z,.7+Math.random()*.6);else if(i%2===0)makeTree(x,z,.65+Math.random()*.45);else makeRock(x,z,.45+Math.random()*.5)}
 if(type==='ruins'){for(let x of [-6,6])for(let z of [-6,6]){box(1.2,2.8,1.2,mats.stone,x,1.4,z);box(1.8,.3,1.8,mats.gold,x,2.9,z)}}
 if(type==='shrine'||type==='grove'){for(let a=0;a<8;a++){const t=a*Math.PI/4;makeTree(Math.cos(t)*6,Math.sin(t)*6,1.25)};const shrine=box(2,1.3,1.2,mats.gold,0,.65,-5);shrine.material=mat('#d4b36c')}
 player=makePlayer();player.position.set(0,0,0);
 if(index===0){makeEnemy('beetle',4,-3);makeEnemy('beetle',-5,4);makePickup('heart',-3,-2);makePickup('nuts',3,5)}
 else if(index===8){boss=makeBoss();bossHP=12}
 else{const count=index===7?4:2;for(let i=0;i<count;i++)makeEnemy(rooms[index][2]==='crow'&&i%2===0?'crow':'beetle',(Math.random()-.5)*12,(Math.random()-.5)*12);if(index===5)makePickup('key',-4,-4);if(index===6)makePickup('heart',3,-3);if(index===7)makePickup('nuts',-4,3)}
 updateHUD();toast(roomLabel());
}
function makePlayer(){
 const g=new THREE.Group();world.add(g);
 const fur=mat('#9a6039'),furLight=mat('#d8b58b'),innerEar=mat('#d98e83'),tunicMat=mat('#3f8750'),capMat=mat('#367347'),leather=mat('#68432d'),wood=mat('#9b7044'),eyeMat=mat('#fff4dc'),pupil=mat('#25231d');
 // Large curled squirrel tail, kept behind Knot's silhouette.
 const tail=mesh(new THREE.TorusGeometry(.52,.2,9,18),fur,-.34,.91,-.43,g);tail.rotation.y=.12;
 sphere(.22,furLight,-.77,1.25,-.43,g);
 // Compact body, green tunic and pale chest.
 const body=sphere(.39,tunicMat,0,.66,0,g);body.scale.set(.84,1.35,.78);
 sphere(.22,furLight,0,.72,.29,g).scale.set(.8,1.05,.45);
 // Head and squirrel muzzle.
 sphere(.32,fur,0,1.34,.06,g);
 sphere(.17,furLight,0,1.22,.34,g).scale.set(1.15,.72,.75);
 sphere(.045,pupil,0,1.28,.47,g);
 // Bright eyes looking forward.
 sphere(.075,eyeMat,-.13,1.42,.32,g);sphere(.075,eyeMat,.13,1.42,.32,g);
 sphere(.035,pupil,-.12,1.42,.386,g);sphere(.035,pupil,.14,1.42,.386,g);
 // Pointed Elvish ears with pink inner details.
 const earL=mesh(new THREE.ConeGeometry(.13,.42,5),fur,-.34,1.53,.02,g);earL.rotation.z=-.48;
 const earR=mesh(new THREE.ConeGeometry(.13,.42,5),fur,.34,1.53,.02,g);earR.rotation.z=.48;
 sphere(.045,innerEar,-.36,1.52,.12,g);sphere(.045,innerEar,.36,1.52,.12,g);
 // Green pointed cap and brim.
 box(.48,.09,.36,capMat,0,1.62,.02,g);
 const cap=mesh(new THREE.ConeGeometry(.25,.56,5),capMat,0,1.91,-.01,g);cap.rotation.z=-.12;cap.rotation.y=.25;
 // Belt and gold buckle.
 box(.57,.1,.42,leather,0,.53,.01,g);box(.12,.13,.06,mats.gold,0,.53,.24,g);
 // Short arms, legs and simple wooden sword at Knot's right side.
 const armL=sphere(.14,fur,-.39,.72,.04,g);armL.scale.set(.72,1.55,.78);armL.rotation.z=-.55;
 const armR=sphere(.14,fur,.39,.72,.04,g);armR.scale.set(.72,1.55,.78);armR.rotation.z=.55;
 box(.17,.27,.2,leather,-.16,.19,.02,g);box(.17,.27,.2,leather,.16,.19,.02,g);
 box(.09,.34,.1,wood,.53,.76,.18,g);box(.13,.48,.1,mat('#c49a62'),.53,1.12,.18,g);
 box(.3,.07,.13,leather,.53,.91,.18,g);
 g.userData.tail=tail;g.userData.body=body;return g
}
function makeBoss(){const g=new THREE.Group();world.add(g);sphere(.9,mats.boss,0,1,0,g);const wing1=box(1.4,.15,.55,mat('#645271'),-1,1.25,0,g),wing2=box(1.4,.15,.55,mat('#645271'),1,1.25,0,g);wing1.rotation.z=-.3;wing2.rotation.z=.3;sphere(.22,mats.gold,0,1.3,.72,g);g.position.set(0,0,-5);return {node:g,hp:12,timer:2,phase:0,hit:0,volleyCooldown:.5}}
function damagePlayer(){if(invuln>0||ended)return;health=Math.max(0,health-1);invuln=1.2;audio(130,.2,'sawtooth');updateHUD();if(health<=0)finish(false);else toast('Ouch! Watch your hearts.')}
function slashAttack(){if(!started||paused||ended||attackCooldown>0)return;attackCooldown=.42;audio(210,.09);const ring=mesh(new THREE.TorusGeometry(1.05,.12,6,18),mats.gold,player.position.x+facing.x*.9,.6,player.position.z+facing.z*.9);ring.rotation.x=Math.PI/2;slash={node:ring,time:.18};for(const e of enemies){const ex=e.x-player.position.x,ez=e.z-player.position.z,ed=Math.hypot(ex,ez)||1;if(ed<2.1&&(ex/ed*facing.x+ez/ed*facing.z)>.15){e.hp-=weapon===2?2:1;e.hit=.18;if(e.hp<=0){world.remove(e.node);e.dead=true;nuts+=2;}}}if(boss){const bx=boss.node.position.x-player.position.x,bz=boss.node.position.z-player.position.z,bd=Math.hypot(bx,bz)||1;if(bd<2.6&&(bx/bd*facing.x+bz/bd*facing.z)>.05&&boss.hit<=0){boss.hp-=weapon===2?2:1;boss.hit=.4;bossHP=boss.hp;audio(90,.12,'triangle');if(boss.hp<=0){world.remove(boss.node);boss=null;finish(true)} }}enemies=enemies.filter(e=>!e.dead);updateHUD()}
function throwBoomerang(){if(!started||paused||ended||throwCooldown>0)return;throwCooldown=1.1;audio(620,.12,'triangle');const sx=player.position.x+facing.x*.5,sz=player.position.z+facing.z*.5;const b=mesh(new THREE.TorusGeometry(.28,.07,5,10),mats.gold,sx,.7,sz);b.rotation.x=Math.PI/2;projectiles.push({node:b,x:sx,z:sz,vx:facing.x*9,vz:facing.z*9,life:.65})}
function moveRoom(dx,dz){let next=roomIndex;if(dx===1&&roomIndex%3<2)next++;if(dx===-1&&roomIndex%3>0)next--;if(dz===1&&roomIndex<6)next+=3;if(dz===-1&&roomIndex>=3)next-=3;if(next!==roomIndex){buildRoom(next);audio(520,.15,'sine')}}
function tick(dt){if(!started||paused||ended)return;elapsed+=dt;attackCooldown=Math.max(0,attackCooldown-dt);throwCooldown=Math.max(0,throwCooldown-dt);invuln=Math.max(0,invuln-dt);if(player){let x=move.x+(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),z=move.z+(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);const len=Math.hypot(x,z);if(len>1){x/=len;z/=len}if(Math.hypot(x,z)>.12){facing={x:x/Math.hypot(x,z),z:z/Math.hypot(x,z)};player.rotation.y=Math.atan2(facing.x,facing.z)}player.position.x+=x*5*dt;player.position.z+=z*5*dt;player.position.x=THREE.MathUtils.clamp(player.position.x,-9.4,9.4);player.position.z=THREE.MathUtils.clamp(player.position.z,-9.4,9.4);
 if(player.position.x>9.25)moveRoom(1,0);else if(player.position.x< -9.25)moveRoom(-1,0);else if(player.position.z>9.25)moveRoom(0,1);else if(player.position.z< -9.25)moveRoom(0,-1);
 camera.position.x+=(player.position.x-camera.position.x)*Math.min(1,dt*3);camera.position.z+=(player.position.z+13-camera.position.z)*Math.min(1,dt*3);camera.lookAt(player.position.x,0,player.position.z);
 }
 for(const e of enemies){const dx=player.position.x-e.x,dz=player.position.z-e.z,d=Math.hypot(dx,dz)||1;if(d<8){e.x+=dx/d*(e.type==='crow'?2.6:1.8)*dt;e.z+=dz/d*(e.type==='crow'?2.6:1.8)*dt;e.node.position.set(e.x,Math.sin(elapsed*5+e.phase)*.08,e.z);e.node.lookAt(player.position.x,.4,player.position.z)}if(d<1.1&&Math.random()<dt*1.8)damagePlayer()}
 if(boss){boss.timer-=dt;boss.hit=Math.max(0,boss.hit-dt);const b=boss.node;if(boss.timer<=0){boss.timer=2.1;boss.phase=(boss.phase+1)%3;if(boss.phase===1)boss.volleyCooldown=.15;if(boss.phase===0)toast('Shannon prepares a swoop!');else if(boss.phase===1)toast('Shannon gathers a feather volley!');else toast('Shannon is charging!')}const dx=player.position.x-b.position.x,dz=player.position.z-b.position.z,d=Math.hypot(dx,dz)||1;if(boss.phase===0){b.position.x+=dx/d*1.9*dt;b.position.z+=dz/d*1.9*dt}else if(boss.phase===2){b.position.x+=dx/d*4.8*dt;b.position.z+=dz/d*4.8*dt}else{boss.volleyCooldown-=dt;if(boss.volleyCooldown<=0){boss.volleyCooldown=1.25;const aim=Math.atan2(dx,dz);for(const spread of [-.24,0,.24]){const a=aim+spread,vx=Math.sin(a)*5.2,vz=Math.cos(a)*5.2;const feather=mesh(new THREE.ConeGeometry(.13,.48,5),mats.gold,b.position.x,.8,b.position.z);feather.rotation.x=Math.PI/2;feather.rotation.y=a;hostileProjectiles.push({node:feather,x:b.position.x,z:b.position.z,vx,vz,life:2.4})}}}b.position.y=.35+Math.sin(elapsed*3)*.35;b.rotation.y+=dt*.6;if(d<1.5&&Math.random()<dt*2)damagePlayer()}
 for(const p of pickups){p.node.position.y=p.baseY+Math.sin(elapsed*3+p.x)*.12;p.node.rotation.y+=dt;if(Math.hypot(player.position.x-p.x,player.position.z-p.z)<1){if(p.type==='heart'){health=Math.min(6,health+1);toast('A heart restored!')}else if(p.type==='nuts'){nuts+=5;toast('Five nuts!')}else{weapon=2;toast('Elvish Sword found!')}world.remove(p.node);p.dead=true;updateHUD()}}pickups=pickups.filter(p=>!p.dead);
 for(const p of projectiles){p.life-=dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.node.position.set(p.x,.7,p.z);for(const e of enemies){if(Math.hypot(p.x-e.x,p.z-e.z)<.8){e.hp-=1;e.hit=.2;p.life=0;if(e.hp<=0){world.remove(e.node);e.dead=true;nuts+=2}}}if(boss&&Math.hypot(p.x-boss.node.position.x,p.z-boss.node.position.z)<1.2&&boss.hit<=0){boss.hp--;bossHP=boss.hp;boss.hit=.35;p.life=0;if(boss.hp<=0){world.remove(boss.node);boss=null;finish(true)}}if(p.life<=0)world.remove(p.node)}projectiles=projectiles.filter(p=>p.life>0);for(const p of hostileProjectiles){p.life-=dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.node.position.set(p.x,.75,p.z);if(Math.hypot(p.x-player.position.x,p.z-player.position.z)<.65){damagePlayer();p.life=0}if(p.life<=0)world.remove(p.node)}hostileProjectiles=hostileProjectiles.filter(p=>p.life>0);enemies=enemies.filter(e=>!e.dead);
 if(slash){slash.time-=dt;slash.node.position.set(player.position.x+facing.x*.9,.55,player.position.z+facing.z*.9);slash.node.rotation.z+=dt*8;if(slash.time<=0){world.remove(slash.node);slash=null}}
 if(Math.floor(elapsed*4)%4===0)updateHUD();
}
function finish(win){ended=true;$('end-screen').classList.remove('hidden');$('end-title').textContent=win?'VICTORY!':'GAME OVER';$('end-eyebrow').textContent=win?'THE WOODLAND IS SAFE':'THE FOREST GROWS QUIET';$('end-copy').textContent=win?'Shannon has fallen. Knot has saved Princess Pikka and the woodland.':'The forest still needs Knot. Try again!';audio(win?880:110,.35,'triangle');}
function reset(){health=6;nuts=0;weapon=1;facing={x:0,z:-1};started=true;paused=false;ended=false;elapsed=0;$('start-screen').classList.add('hidden');$('pause-screen').classList.add('hidden');$('end-screen').classList.add('hidden');buildRoom(0);updateHUD()}
function togglePause(){if(!started||ended)return;paused=!paused;$('pause-screen').classList.toggle('hidden',!paused)}
$('start').onclick=reset;$('again').onclick=reset;$('pause').onclick=togglePause;$('resume').onclick=togglePause;$('restart').onclick=reset;$('sound').onclick=()=>{muted=!muted;$('sound').textContent=muted?'×':'♫';if(!muted)audio(660,.08)};
$('sword').addEventListener('pointerdown',e=>{e.preventDefault();slashAttack()});$('boomerang').addEventListener('pointerdown',e=>{e.preventDefault();throwBoomerang()});
const stick=$('stick'),knob=stick.querySelector('.stick-knob');let pointer=null;
stick.addEventListener('pointerdown',e=>{pointer=e.pointerId;stick.setPointerCapture(pointer);setStick(e)});stick.addEventListener('pointermove',e=>{if(pointer===e.pointerId)setStick(e)});function setStick(e){const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,max=32,l=Math.hypot(dx,dy)||1,k=Math.min(max,l);move.x=dx/l*k/max;move.z=dy/l*k/max;knob.style.transform=`translate(${dx/l*k}px,${dy/l*k}px)`}function release(){pointer=null;move={x:0,z:0};knob.style.transform='translate(0,0)'}stick.addEventListener('pointerup',release);stick.addEventListener('pointercancel',release);
window.addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '){e.preventDefault();slashAttack()}if(e.key.toLowerCase()==='b')throwBoomerang();if(e.key==='Escape')togglePause()});window.addEventListener('keyup',e=>keys[e.key]=false);
function resize(){const w=sceneEl.clientWidth,h=sceneEl.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}window.addEventListener('resize',resize);resize();
buildRoom(0);
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.04,(t-last)/1000||0);last=t;tick(dt);renderer.render(scene,camera)}requestAnimationFrame(frame);
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
