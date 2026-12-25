(()=>{
const T=THREE, {sin,cos,PI}=Math, S=new T.Scene(), cam=new T.PerspectiveCamera(36,9/16,.04,70);
const renderer=new T.WebGLRenderer({canvas:document.querySelector('#mundo'),antialias:true,preserveDrawingBuffer:true});
renderer.setSize(720,1280,false);
const mats={},sphere=new T.SphereGeometry(1,20,14),cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,32);
const dark=0x321f31,cream=0xfff6dc,pink=0xff8980,leaf=0x69ba39,wood=0xa74a27,blue=0x1264c4;
function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function group(p,...a){return put(p,new T.Group(),...a)}
function mesh(p,g,c,x,y,z,a=1,b=1,d=1){
 let m=c.isMaterial?c:(mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.76}));
 let o=put(p,new T.Mesh(g,m),x,y,z);o.scale.set(a,b,d);return o
}
const ball=(p,...a)=>mesh(p,sphere,...a), box=(p,...a)=>mesh(p,cube,...a), cyl=(p,c,x,y,z,r,h)=>mesh(p,tube,c,x,y,z,r,h,r);
function ring(p,c,x,y,z,r,w){return mesh(p,new T.TorusGeometry(r,w,10,40),c,x,y,z)}
function stroke(p,c,w,...pts){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),12,w,7,false),c,0,0,0)}
function paint(w,h,fn){
 let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'));
 let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map,transparent:true})
}
const shade=paint(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#340f19ab');g.addColorStop(1,'#37162a00');c.fillStyle=g;c.fillRect(0,0,128,128)});
shade.depthWrite=false;
function shadow(p,x,y,z,w,h){let o=mesh(p,new T.PlaneGeometry(w,h),shade,x,y,z);o.rotation.x=-PI/2;return o}
function carrot(p,x,y,z,s=1){
 let o=group(p,x,y,z);o.scale.setScalar(s);
 mesh(o,new T.CylinderGeometry(.174,.02,.68,18),0xff6712,0,-.34,0);
 ball(o,0xff7015,0,-.01,0,.174,.092,.174);
 for(let i=-1;i<=1;i++)ball(o,i?leaf:0x339440,i*.096,.17,0,.075,.21,.058).rotation.z=-i*.55;
 for(let i=0;i<3;i++)ball(o,0xb63909,(i%2-.5)*.046,-.12-i*.15,.14-i*.034,.054,.012,.012);
 return o
}
function actor(fur){
 let rabbit=!!fur,root=group(S),body=group(root),head=group(body,0,rabbit?1.18:1.85,0);
 let eyes=[],arms=[],legs=[],ears=[],skin=fur||0xf39a64,shirt=rabbit?blue:0x23935c;
 const brow=rabbit?dark:0x797077;
 ball(body,shirt,0,rabbit?.61:.92,0,rabbit?.404:.52,rabbit?.465:.61,rabbit?.35:.42);
 ball(head,skin,0,0,0,rabbit?.536:.635,rabbit?.485:.61,.52);
 if(rabbit){
  ball(body,fur,0,.48,-.373,.18,.18,.18);
  box(body,0x17428d,0,.52,.327,.346,.22,.046);
  carrot(body,.03,.57,.374,.22).rotation.z=-.5;
 }else{
  ball(body,0x653328,0,.51,0,.51,.275,.407);
  cyl(body,0x48202a,0,.65,0,.473,.105).scale.z=.397;
  box(body,0xfdb433,0,.65,.405,.19,.13,.04);
  for(let i=0;i<3;i++)ball(body,cream,0,.85+i*.163,.42-i*.012,.035,.035,.021);
  cyl(head,0xe9a23d,0,.51,0,.965,.093);
  ball(head,0xffc04f,0,.54,0,.64,.465,.64);
  cyl(head,0xa54224,0,.663,0,.656,.154);
  for(let r=.73;r<.96;r+=.07)ring(head,0xffcd61,0,.557,0,r,.013).rotation.x=PI/2;
 }
 for(let i of [-1,1]){
  let leg=group(body,i*(rabbit?.19:.257),rabbit?.36:.53,0);legs.push(leg);
  ball(leg,rabbit?fur:0x743d28,0,rabbit?-.11:-.214,0,.174,rabbit?.177:.295,.17);
  ball(leg,rabbit?fur:0x44222a,0,rabbit?-.257:-.398,.081,.19,.134,.29);
  let arm=group(body,i*(rabbit?.343:.442),rabbit?.81:1.228,0);arms.push(arm);
  ball(arm,rabbit?fur:shirt,0,-.19,0,.146,.287,.153);
  ball(arm,skin,0,rabbit?-.387:-.532,0,.128,rabbit?.152:.263,.134);
  let hand=group(arm,0,rabbit?-.478:-.69,0);arm.hand=hand;
  ball(hand,skin,0,0,0,.158,.159,.16);
  if(rabbit){
   let ear=group(head,i*.22,.31,-.06);ears.push(ear);
   ball(ear,fur,0,.371,0,.156,.512,.123);
   ball(ear,pink,0,.39,.072,.095,.381,.064);
   ball(body,cream,i*.218,.862,.252,.046,.046,.032)
  }else{
   ball(head,skin,i*.6,-.032,0,.146,.189,.115);
   ball(head,0xd16954,i*.64,-.04,.087,.069,.101,.032);
   ball(head,0xc9bab1,i*.537,.2,.006,.122,.269,.235);
  }
  let eye=group(head,i*.199,.056,.45);eyes.push(eye);
  ball(eye,0xfffdf7,0,0,0,.143,.179,.083);
  eye.iris=group(eye,0,0,.069);
  ball(eye.iris,0x492233,0,0,0,.085,.11,.037);
  ball(eye.iris,0x180f20,0,-.006,.015,.065,.086,.034);
  ball(eye.iris,0xffffff,-.024,.043,.045,.027,.03,.013);
  eye.brow=ball(head,brow,i*.204,.274,.496,.148,rabbit?.027:.05,.04);
  ball(head,rabbit?0xffada1:0xe77658,i*.347,-.093,.37,.096,.056,.041);
  if(!rabbit)ball(head,0xe7dfd2,i*.141,-.166,.54,.201,.09,.09).rotation.z=-i*.27;
  else ball(head,fur,i*.086,-.111,.502,.127,.086,.07)
 }
 ball(head,rabbit?0xf5646c:0xed8153,0,-.065,.56,rabbit?.084:.161,rabbit?.06:.137,rabbit?.055:.138);
 let mouth=ball(head,0x4c1924,0,rabbit?-.191:-.297,rabbit?.472:.455,.091,.07,.044);
 let smile=group(head);
 if(rabbit){
  stroke(smile,dark,.019,[-.134,-.166,.521],[0,-.202,.52],[.13,-.17,.526],[.208,-.107,.5]);
  box(smile,0xffffff,.012,-.235,.505,.096,.072,.036);
 }
 let finger=ball(arms[1].hand,skin,0,-.171,0,.067,.175,.068);
 function pose(t,x,z,yaw,walk=0,pitch=0,look=0,wide=1,anger=0){
  let beat=t*13;
  root.position.set(x,0,z);root.rotation.y=yaw;
  body.position.y=Math.abs(sin(beat))*.149*walk+.012*sin(t*4);
  body.rotation.x=walk*.125;
  head.rotation.set(pitch,look,.035*sin(3*t)*walk);
  let blink=t<28&&Math.abs(sin(t*1.37+1.1+(rabbit?.71:0)+(fur===0xa9959f?.9:0)))<.069;
  eyes.forEach((e,j)=>{
   let i=j*2-1;
   e.scale.y=blink?.08:wide;
   e.iris.position.x=look*.068-i*.021;e.iris.position.y=-pitch*.072;
   e.brow.position.y=.248+(wide-1)*.105+i*anger*.027;
   e.brow.rotation.z=i*anger*.45;
   legs[j].rotation.x=i*sin(beat)*.84*walk;
   arms[j].rotation.set(-i*sin(beat)*.91*walk,0,i*.21);
   if(rabbit)ears[j].rotation.set(-.13-walk*(.58+.24*sin(beat+i)),0,-i*(.232+.11*sin(t*4+i)))
  });
  mouth.scale.y=.035+Math.max(0,wide-1)*.22;mouth.visible=!rabbit||anger<-.5;smile.visible=!mouth.visible;
  finger.visible=false
 }
 return {root,head,body,arms,pose,finger,eyes,ears,mouth}
}
const J=actor(), R=actor(0xfffbf6), A=actor(0xe2a479),B=actor(0xa9959f);
const can=group(J.arms[0].hand,0,-.4,0);
cyl(can,0x278b9b,0,0,0,.25,.39);ring(can,0x286375,0,.235,0,.19,.038);
stroke(can,0x31869d,.063,[-.18,-.12,0],[-.417,.038,0],[-.62,.29,0]);
cyl(can,0x235975,-.62,.28,0,.113,.084).rotation.z=.69;
const yard=group(S),room=group(S);
let hemi=put(S,new T.HemisphereLight(0xfff8f2,0xffcab0,1.73)),sun=put(S,new T.DirectionalLight(0xffebca,2.24),-4,7,4),rim=put(S,new T.DirectionalLight(0xcafaff,2.1),4,4,-4);
const sky=new T.Color(0x91ddff);
box(yard,0x87bc3e,5,-.15,-2,75,.27,44);
box(yard,0xe4ac61,6,-.045,.38,19,.08,2.12);
for(let i=0;i<16;i++){
 let x=i*2-8;
 ball(yard,0x4ca257,x,0,-9,3,2.5+sin(i*7),3);
 cyl(yard,wood,x,1,-5,.19,2.8);
 ball(yard,i%2?0x448e39:0x73ac31,x,2.8+sin(i*8),-5,1.54,1.81,1.52);
 ball(yard,0x559538,x,0,-2.93,1.36,1.1+.26*sin(i),1.1)
}
for(let i=0;i<46;i++){
 let x=-4+i*.395,z=i%2?1.8+.3*sin(i):-.946;
 for(let j=-1;j<=1;j++)ball(yard,0x488733,x+j*.054,.093,z,.04,.161,.04).rotation.z=-j*.56;
 if(i%3===0)ball(yard,i%2?0xffcc26:cream,x,.247,z,.092,.101,.093);
 ball(yard,0xc18b50,x,0,.35+sin(i*11)*.8,.09,.019,.056)
}
for(let i=-8;i<=10;i++){
 let x=i*.39;
 box(yard,0xd29454,x,.484,-1.25,.336,.976,.126);
 box(yard,0xf8b961,x,.97,-1.25,.24,.24,.125).rotation.z=PI/4;
 ball(yard,0x834b3a,x,.755,-1.169,.028,.028,.014)
}
for(let y of [.28,.76])box(yard,0xae6334,.4,y,-1.153,7.6,.142,.12);
box(yard,0x864330,0,.032,.82,3.95,.168,1.223);
for(let z of [.18,1.46])box(yard,0xc57936,0,.115,z,4.12,.209,.09);
function pit(x){
 ball(yard,0x67351e,x,.135,.81,.376,.091,.338);
 ball(yard,0x331b1c,x,.194,.81,.265,.05,.239);
 for(let j=0;j<8;j++)ball(yard,0xaf5930,x+.328*sin(j*2.4),.162,.81+.31*cos(j*2.4),.077,.071,.071)
}
for(let x of [-1.41,-.475,.475,1.41])pit(x);
const loot=carrot(S,0,0,0,1.19);
const gate=group(yard,11.8,0,-.45);gate.rotation.y=-.76;
ball(gate,0x69a032,0,-.4,-2.72,5.55,4.83,3.07);
function portal(p){
 let disk=cyl(p,0x20152b,0,1.32,.457,1.56,.09);disk.rotation.x=PI/2;
 ring(p,0x693323,0,1.32,.51,1.6,.194);
 ring(p,0xffbc4b,0,1.32,.642,1.47,.05);
 carrot(p,0,3.216,.58,.92).rotation.z=1.06;
 return disk
}
portal(gate);
const dirt=Array.from({length:9},()=>ball(yard,0x9c4d24,0,0,0,.06,.057,.061));
const plank=0x7b382a;
for(let i=-8;i<=8;i++)box(room,i%2?0xa25131:0x91432f,i*.59,-.07,0,.585,.131,16);
box(room,0xcc6235,0,2.76,-3.2,9,5.55,.18);
for(let i of [-1,1]){
 box(room,0x95452a,i*3.9,2,0,.15,6,14);
 for(let j=-1;j<5;j++)box(room,plank,i*3.75,2,j*1.6,.255,5,.2);
 box(room,plank,i*1.81,2.36,-3,.19,4.72,.25);
 for(let y of [1.04,1.78]){
  box(room,plank,i*2.47,y,-2.81,1.25,.104,.41);
  for(let j=0;j<3;j++)cyl(room,[cream,0x309885,0xffab31][j],i*2.47+j*.34-.34,y+.24,-2.78,.131,.375)
 }
}
box(room,plank,0,4.57,0,8,.25,15);
let entrance=group(room,0,0,5.6);entrance.rotation.y=PI;let panel=portal(entrance);
panel.material=new T.MeshBasicMaterial({color:0xffedba});
ring(room,0xffb12f,0,2.34,-3,.717,.071);
carrot(room,-.12,2.51,-2.83,1.17).rotation.z=.69;
for(let x of [-1.48,1.48]){
 cyl(room,dark,x,3.97,.23,.023,1.46);
 mesh(room,new T.CylinderGeometry(.145,.415,.322,24),0x16857e,x,3.25,.23);
 ball(room,new T.MeshBasicMaterial({color:0xffee8c}),x,3.072,.23,.18,.14,.18);
 put(room,new T.PointLight(0xffa42b,5,5),x,2.99,.23)
}
box(room,plank,0,.431,-.16,4.79,.879,1.249);
for(let j=-6;j<=6;j++) box(room,0xad582a,j*.362,.433,.484,.34,.77,.067);
box(room,0xea974d,0,.906,-.16,4.97,.15,1.41);
box(room,0xffc05c,0,.866,.559,4.95,.044,.026);
function dish(p,x,y,z){
 let q=group(p,x,y,z);cyl(q,cream,0,.041,0,.398,.076);
 ring(q,0x229595,0,.082,0,.352,.015).rotation.x=PI/2;
 for(let i of [-1,1]){
  let v=carrot(q,i*.095,.2,i*.081,.562);v.rotation.z=-i*1.54
 }
 return q
}
for(let i of [-1,1]){
 let x=i*1.367;
 cyl(room,plank,x,.378,1.94,.154,.756);
 cyl(room,0xe8984a,x,.73,1.94,.711,.136);
 shadow(room,x,.008,1.94,1.93,1.6);
 dish(room,x,.8,1.94);
 cyl(room,0x1aa19c,x+i*.449,.94,2,.095,.29);
 cyl(room,plank,x,.274,1.14,.39,.547)
}
let plate=dish(room,0,.984,0);
const receipt=group(room);
const ticket=paint(512,720,c=>{
 c.fillStyle='#fff5d8';c.fillRect(0,0,512,720);
 c.textAlign='center';c.fillStyle='#392039';c.font='900 49px Arial';c.fillText('A TOCA',256,106);
 c.font='bold 28px Consolas';c.fillText('CONTA   /   MESA 01',256,166);
 c.setLineDash([10,8]);c.lineWidth=4;c.strokeStyle='#9f7262';c.strokeRect(30,204,452,314);
 c.font='bold 38px Arial';c.fillText('1 × CENOURA',256,280);
 c.fillStyle='#ab2b1a';c.font='900 86px Arial';c.fillText('R$ 49,90',256,425);
 c.fillStyle='#392039';c.font='bold 28px Consolas';c.fillText('VOLTE SEMPRE!',256,586);
 for(let i=0;i<53;i++) c.fillRect(76+i*7,623,2+(i*7%5),44)
});
mesh(receipt,new T.PlaneGeometry(.64,.9),ticket,0,0,0).rotation.x=-PI/2;
const shadows=[J,R].map(()=>shadow(S,0,.01,0,1.7,1.03));
const sat=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t;
function shot(x,y,z,a,b,c,f=40){
 cam.position.set(x,y,z);cam.lookAt(a,b,c);cam.fov=f;cam.updateProjectionMatrix()
}
function frame(t){
 const u=(a,b)=>sat((t-a)/(b-a)),e=(a,b)=>{let s=u(a,b);return s*s*(3-2*s)},pulse=(a,b,c)=>e(a,b)-e(b,c);
 let inside=t>=13;
 S.background=inside?new T.Color(0x401825):sky;
 yard.visible=!inside;room.visible=inside;can.visible=t<4;R.root.visible=t>=4;J.root.visible=true;
 sun.intensity=inside?1.62:2.16;rim.intensity=inside?1.33:1.81;
 hemi.intensity=inside?1.53:1.77;
 sun.position.set(-4,7,t>=27?-5:4);
 for(let [i,o] of [[-1,A],[1,B]]){
  o.root.visible=inside&&t<19;o.pose(t,i*1.367,1.145,-i*.26,0,.2+.113*sin(t*5+i),i*.14,.91);
  o.root.scale.setScalar(.82);o.body.position.y+=.49;o.arms[0].rotation.x=-1.64+.44*sin(5*t+i)
 }
 receipt.visible=t>=24;plate.position.set(.37,.984,-.392);
 loot.visible=t>=4&&t<19;loot.rotation.set(0,0,0);
 dirt.forEach(o=>o.visible=false);
 if(t<4){
  let w=e(.12,1.55),shock=e(1.56,1.85);
  J.pose(t,-2.07+1.82*w,-.43,.65*(1-w)+.21,4*w*(1-w),.27*shock,.25*sin(t*5)*shock,1+.28*shock,-.25);
  J.arms[0].rotation.z=-.48;J.arms[0].rotation.x=-.23;
  J.arms[1].rotation.z=.19+shock*1.85;
  J.body.position.y+=.18*pulse(1.57,1.76,1.99);
  if(t<2.98)shot(1.27,3.08,8.63-t*.72,-.71+.54*w,1.17,.1);
  else shot(-.35,1.69-.16*u(3,4),2.09,-.475,.22,.81,38);
 }else if(t<9){
  let peek=e(4.52,5.14),grab=e(5.67,6.4),pull=e(6.42,6.81),run=e(7.57,9.66),jump=pulse(6.42,6.86,7.21);
  J.pose(t,-.81,-1.71,.34,0,.23,.27+run,.77+.32*pull,.91);
  J.body.position.y-=.79-.301*peek-.26*run;
  let x=1.93-1.106*e(4.7,5.93)+5.32*run;
  R.pose(t,x,.26,-.61+1.99*e(7.29,7.93),.61*pulse(4.7,5.2,5.94)+e(7.65,8),.31*grab-.52*jump-.37*pull,-.28*pull,1-.28*grab+.31*pull,.46);
  R.body.position.y+=.126+.306*jump-.21*(grab-pull);
  R.body.rotation.x+=.58*(grab-pull);
  R.arms[0].rotation.x=-1.02*grab-.98*pull;
  R.arms[1].rotation.x=-1.3*grab-.53*pull;
  loot.position.set(.475+(x-.71)*pull,.243+.92*pull+.24*jump+run*.09*sin(13*t),.81-.162*pull);
  loot.rotation.z=-.89*pull;
  dirt.forEach((o,i)=>{let s=u(6.42,7.12);o.visible=s>0&&s<1;o.position.set(.475+sin(i*7)*s,.2+sin(s*PI)*(.3+i*.089),.81+cos(i*7)*s)});
  shot(.04+run*2,2.24,7.82-e(4,7)*1.39,.19+run*2.5,1.22,0);
 }else if(t<13){
  let path=u(9,11.85),x=4.82+7.11*path,z=.41-1.13*e(11.26,11.87);
  R.pose(t,x,z,1.22+1.17*e(11,11.8),1,-.11,-.18,1,.46);
  R.arms.forEach(a=>a.rotation.x=-1.45);R.root.visible=t<11.72;loot.visible=R.root.visible;
  loot.position.set(x+.472,.938+.112*Math.abs(sin(13*t)),z+.39);loot.rotation.z=.47;
  let j=3.28+7.04*(1-(1-u(9,12.86))**1.29),slow=e(11.51,12.6);
  J.pose(t,j,.56,1.24+.73*slow,1-slow,-.09-.14*slow,.12,1.06,.74-.83*slow);
  J.arms[1].rotation.x-=slow*1.12;
  let a=mix((x+j)/2,11.28,e(10.95,12.97));
  shot(a-.54-1.54*slow,1.36+.59*slow,8.69-2.74*slow,a+.174,1.38,.12,47);
 }else if(t<19){
  let enter=e(13,15.54),turn=e(17.48,18.58);
  J.pose(t,0,4.66-1.24*turn,PI-.073*turn,.5*(1-turn),.018,.17*sin(4*t),1.29,-.42);
  J.root.visible=t>=17.44;
  R.pose(t,.09,-1.009,.08,0,.179+.167*sin(t*5),.22*cos(t*4),.96,.38);
  R.arms[0].rotation.x=-1.61+.402*sin(6*t);R.arms[1].rotation.x=-1.48-.36*sin(6*t);
  loot.position.set(-.242,1.15+.128*Math.abs(sin(6*t)),-.422);loot.rotation.z=-1.19+.25*sin(6*t);
  panel.visible=t>=17.44;R.root.visible=loot.visible=!panel.visible;
  if(t<15.65)shot(0,1.58+.68*enter,9.87-4.98*enter,0,1.29,0,58+18*enter);
  else if(t<17.44)shot(0,2.02,2.92-.44*e(15.65,17.44),0,1.74,-.73,44);
  else shot(0,1.87,-.92+.31*turn,0,1.65,4.45-turn,37);
 }else{
  panel.visible=true;
  let point=e(19.11,19.57),down=e(20.38,21.23),serve=e(22,23.46),bill=e(24.19,25.06),raise=e(27.46,28.89);
  let final=t>=27;
  J.pose(t,final?0:-.24,1.138,final?PI:3.29,0,final?.589*(1-raise):.23+.355*down,0,final?.84+.434*raise:.89,final?.96:1.06);
  J.arms[1].rotation.set(-1.996*point+.561*down,0,.16);J.finger.visible=!final;
  if(final){
   J.arms[1].rotation.x=-.31;J.mouth.scale.y=.039;
   J.eyes.forEach(o=>o.iris.position.y=-.046*(1-raise));
  }
  R.pose(t,.372-.21*bill,-1.021+.27*serve,-.41,0,-.26+.46*serve-.28*bill,-.18,.88,.81);
  R.arms[0].rotation.x=-.31-.72*serve+.57*e(23.46,23.94)-.56*bill;
  R.arms[1].rotation.x=-1.29-.32*sin(4*t);
  R.root.visible=!final;J.root.visible=t<21.63||final;
  plate.position.set(.37-.42*serve+.576*e(23.51,24.19),.984,-.392+.461*serve);
  receipt.position.set(-.276,1.002,-.65+.732*bill);
  if(t<21.63)shot(-3.56+.18*point,1.93,.15,0,1.46,0,70);
  else if(t<25.16)shot(-.112,2.21,3.16-.43*serve,.19,1.58,-.551,47);
  else if(!final)shot(-.276,2.97-.205*bill,.47,-.276,1,.082,40);
  else shot(0,1.899,-2.82+.486*e(27,30),0,1.806,1.14,36);
 }
 if(inside)R.body.position.y+=.544-.136*e(22,23.45);shadows.forEach((o,i)=>{let a=i?R:J;o.visible=a.root.visible;o.position.set(a.root.position.x,t<9&&i?.124:.008,a.root.position.z)});
 renderer.render(S,cam)
}
window.addEventListener('hf-seek',ev=>frame(ev.detail.time));frame(0)
})();
