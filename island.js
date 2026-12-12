import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const host=document.querySelector('#scene'),hint=document.querySelector('#hint');
try{
const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.1,100);camera.position.set(14,11,18);
const renderer=new T.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;host.prepend(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.2,0);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=8;controls.maxDistance=28;controls.maxPolarAngle=1.48;
scene.add(new T.HemisphereLight(0xfff4e5,0x647966,2));const sun=new T.DirectionalLight(0xffe4bc,3);sun.position.set(-5,10,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11});sun.shadow.normalBias=.025;scene.add(sun);
const root=new T.Group();scene.add(root);let seed=32;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}const mats=new Map();function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.8}));return mats.get(c)}
function mesh(geo,c,x,y,z,p=root){const m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
const box=(w,h,d,c,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p);
const cyl=(a,b,h,c,x,y,z,p,n=20)=>mesh(new T.CylinderGeometry(a,b,h,n),c,x,y,z,p);
function oval(x,y,z,a,b,c,color,p=root){const m=mesh(new T.SphereGeometry(1,20,12),color,x,y,z,p);m.scale.set(a,b,c);return m}
function branch(a,b,r,c,p=root){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),mid=A.clone().add(B).multiplyScalar(.5);const m=cyl(r*.55,r,d.length(),c,mid.x,mid.y,mid.z,p,9);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m}
const outline=new T.Shape();for(let i=0;i<=128;i++){const a=i/128*Math.PI*2,r=5.75+.48*Math.cos(2*a)+.28*Math.sin(3*a)+1.65*Math.pow(Math.max(0,Math.cos(a)),6);const x=r*Math.cos(a),z=r*Math.sin(a);if(i===0)outline.moveTo(x,-z);else outline.lineTo(x,-z)}outline.closePath();
const ground=new T.Mesh(new T.ExtrudeGeometry(outline,{depth:.4,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:3,steps:1}),[mat(0x84956b),mat(0x746957)]);ground.rotation.x=-Math.PI/2;ground.position.y=-.52;ground.receiveShadow=true;ground.castShadow=true;root.add(ground);
const targets=[];function group(x,z,id,label){const g=new T.Group();g.position.set(x,.03,z);g.userData={id,label};root.add(g);targets.push(g);return g}
const wood=0x76503a,red=0x9e4635,tile=0x34474a;
function roof(g,w,d,y){const vertices=[],indices=[];const n=24;for(let i=0;i<=n;i++){const t=i/n*2-1;for(const x of [-w/2,w/2])vertices.push(x,y+.63*Math.pow(1-Math.abs(t),1.65)+.10*Math.pow(Math.abs(t),8),t*d/2)}for(let i=0;i<n;i++){let k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2)}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:tile,side:T.DoubleSide,roughness:.7}));m.castShadow=true;g.add(m);for(let i=0;i<=22;i++){const x=-w/2+w*i/22;for(let j=0;j<12;j++){const t=j/12*2-1,u=(j+1)/12*2-1;const h=t=>y+.63*Math.pow(1-Math.abs(t),1.65)+.10*Math.pow(Math.abs(t),8);branch([x,h(t)+.025,t*d/2],[x,h(u)+.025,u*d/2],.026,tile,g)}}branch([-w/2-.06,y+.65,0],[w/2+.06,y+.65,0],.07,tile,g)}
const tea=group(-2.6,-1.8,'about','Tea house · About me');box(2.45,.18,1.9,wood,0,.1,0,tea);box(1.95,1.18,1.45,0xe8dcc1,0,.77,0,tea);for(const x of [-.96,-.32,.32,.96])box(.075,1.2,.08,wood,x,.77,.76,tea);for(let i=0;i<3;i++)box(1.95,.045,.06,wood,0,.36+i*.34,.77,tea);for(const x of [-1.1,1.1])for(const z of [-.85,.85])box(.12,1.45,.12,wood,x,.8,z,tea);roof(tea,2.8,2.15,1.53);for(let i=0;i<3;i++)box(.85,.08,.2,wood,0,.05+i*.055,1.3-i*.13,tea);
const pagoda=group(2.65,-2.1,'chargedup','Pagoda · ChargedUp');box(1.65,.16,1.65,0xb7afa0,0,.08,0,pagoda);for(let i=0;i<3;i++){const w=1.25-i*.28,y=.18+i*.85;box(w,.62,w,0xe7d6b8,0,y+.31,0,pagoda);for(const x of [-w/2,w/2])for(const z of [-w/2,w/2])box(.09,.65,.09,red,x,y+.32,z,pagoda);roof(pagoda,w+.45,w+.45,y+.63)}cyl(.025,.06,.55,0xb39a58,0,3.15,0,pagoda);
const gate=group(2.9,1.8,'movesg','Torii gate · MoveSG');for(const x of [-.65,.65]){cyl(.085,.105,1.65,red,x,.85,0,gate);cyl(.13,.13,.22,tile,x,.11,0,gate)}box(1.75,.12,.16,red,0,1.48,0,gate);box(2.05,.15,.22,red,0,1.85,0,gate);box(2.2,.07,.25,tile,0,1.96,0,gate);box(.16,.3,.09,wood,0,1.66,0,gate);
const zen=group(-2.9,2.05,'seam','Zen garden · Seam Carving');box(1.9,.07,1.55,0xd9cdb0,0,.04,0,zen);for(const x of [-.96,.96])box(.09,.12,1.65,wood,x,.09,0,zen);for(const z of [-.8,.8])box(2,.12,.09,wood,0,.09,z,zen);for(let i=0;i<8;i++){const z=-.63+i*.18;branch([-.8,.085,z],[.8,.085,z],.009,0xb3a78e,zen)}oval(-.35,.25,-.2,.32,.29,.25,0x777b70,zen);oval(.35,.16,.25,.24,.16,.21,0x92978a,zen);
// Architectural joinery, shoji lattice, eave brackets and stone foundations.
for(const z of [-.75,.75]){for(let i=0;i<13;i++)box(.025,1.03,.035,0x8c694b,-.9+i*.15,.78,z,tea);for(let i=0;i<8;i++)box(1.85,.022,.035,0x8c694b,0,.3+i*.14,z,tea)}
for(const x of [-.99,.99]){for(let i=0;i<9;i++)box(.035,1.02,.025,0x8c694b,x,.78,-.65+i*.16,tea);for(let i=0;i<8;i++)box(.035,.022,1.35,0x8c694b,x,.3+i*.14,0,tea)}
for(let i=0;i<15;i++){const x=-1.2+i*.17;for(const z of [-.93,.93])box(.065,.12,.22,0x5e4433,x,1.47,z,tea)}
for(let i=0;i<3;i++){const w=1.25-i*.28,y=.18+i*.85;for(const z of [-w/2-.015,w/2+.015]){box(w*.48,.4,.035,0x493e34,0,y+.3,z,pagoda);for(let j=-2;j<=2;j++)box(.025,.4,.045,0xb08a60,j*w*.09,y+.3,z,pagoda);for(let j=0;j<3;j++)box(w*.48,.025,.045,0xb08a60,0,y+.15+j*.14,z,pagoda);for(let j=0;j<7;j++)box(.065,.13,.16,red,-w/2+j*w/6,y+.58,z,pagoda)}box(w+.18,.065,w+.18,0x71523d,0,y+.04,0,pagoda)}
for(let i=0;i<6;i++)cyl(.09-i*.009,.09-i*.009,.045,0xb39a58,0,3.02+i*.075,0,pagoda,24);
for(const x of [-.65,.65]){cyl(.115,.115,.035,0xb99b65,x,.25,0,gate);cyl(.09,.09,.035,0xb99b65,x,1.39,0,gate)}
box(.22,.31,.035,0xc3a16b,0,1.66,.065,gate);
const water=new T.MeshStandardMaterial({color:0x397e78,roughness:.19,metalness:.15});const pond=new T.Mesh(new T.CircleGeometry(1,80),water);pond.rotation.x=-Math.PI/2;pond.position.set(0,.038,.35);pond.scale.set(1.65,1.95,1);root.add(pond);for(let i=0;i<42;i++){const a=i/42*Math.PI*2;oval(Math.cos(a)*1.66,.08,.35+Math.sin(a)*1.96,.13+rand()*.12,.09+rand()*.12,.13+rand()*.13,[0x747c70,0x96998a,0xa7a596][i%3])}
const fish=[];for(let i=0;i<5;i++){const g=new T.Group();root.add(g);oval(0,0,0,.13,.035,.055,i%2?0xe7a46e:0xf4e9d7,g);oval(.015,.025,0,.055,.013,.04,0xb95d38,g);const tail=mesh(new T.ConeGeometry(.065,.12,3),0xe4c8a0,-.15,0,0,g);tail.rotation.z=-Math.PI/2;g.userData.tail=tail;g.userData.phase=i*1.26;fish.push(g)}
const bridge=new T.Group();root.add(bridge);bridge.position.set(0,0,.5);for(let i=0;i<21;i++){const x=-1.65+i*.165,y=.12+.58*(1-(x/1.8)**2);box(.16,.09,.66,red,x,y,0,bridge);for(const z of [-.39,.39]){if(i%4===0)box(.065,.36,.065,red,x,y+.19,z,bridge);if(i<20){const u=x+.165,v=.12+.58*(1-(u/1.8)**2);branch([x,y+.35,z],[u,v+.35,z],.045,red,bridge)}}}
function tree(x,z,s,pink){
const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);root.add(g);
const bark=0x766653, palette=pink?[0xf5d9df,0xe7a9bf,0xffeef0,0xc98ca7]:[0x526c39,0x78934c,0x9baa61,0x3e603c];
const leaves=[],twigs=[];
function grow(a,b,r,depth){branch(a,b,r,bark,g);if(depth===0){for(let k=0;k<9;k++){const angle=rand()*6.283,dist=rand()*.13;leaves.push([b[0]+Math.cos(angle)*dist,b[1]+(rand()-.4)*.15,b[2]+Math.sin(angle)*dist,rand()]);}return}
for(let k=0;k<3;k++){const angle=rand()*6.283,len=(.23+rand()*.22)*depth;const c=[b[0]+Math.cos(angle)*len,b[1]+len*(.35+rand()*.55),b[2]+Math.sin(angle)*len];grow(b,c,r*.48,depth-1)}}
branch([0,0,0],[.06,.62,.02],.115,bark,g);branch([.06,.62,.02],[-.08,1.12,.04],.075,bark,g);
for(let i=0;i<7;i++){const a=i*2.39996;grow([.03,.55+i*.085,0],[Math.cos(a)*(.28+rand()*.25),1.02+i*.095,Math.sin(a)*(.28+rand()*.25)],.045,2)}
const geo=new T.SphereGeometry(1,7,5),material=new T.MeshStandardMaterial({color:0xffffff,roughness:.85});const count=leaves.length*(pink?5:1);const inst=new T.InstancedMesh(geo,material,count),dummy=new T.Object3D();let idx=0;
for(const [x,y,z,q] of leaves){const a=rand()*6.283;for(let k=0;k<(pink?5:1);k++){const t=a+k*6.283/5;dummy.position.set(x+(pink?Math.cos(t)*.027:0),y+(pink?Math.sin(t)*.027:0),z);dummy.rotation.set(rand()*.9,rand()*6.283,t);dummy.scale.set(pink?.022:.045,pink?.041:.085,pink?.012:.012);dummy.updateMatrix();inst.setMatrixAt(idx,dummy.matrix);inst.setColorAt(idx,new T.Color(palette[Math.floor(rand()*palette.length)]));idx++}}
inst.castShadow=true;inst.receiveShadow=true;g.add(inst);
for(let i=0;i<5;i++){const a=i*6.283/5;branch([0,.14,0],[Math.cos(a)*.25,.015,Math.sin(a)*.25],.035,bark,g)}
}
for(const [x,z,s,p] of [[-3.8,-2.6,1.2,true],[-.6,-3.7,1.25,true],[3.9,-.8,1.05,false],[3.9,2.8,.8,true],[-4,.1,1,false],[-1.5,3.8,.85,true],[1.2,3.9,.8,false]])tree(x,z,s,p);
for(let i=0;i<16;i++){const x=-4.3+rand()*.55,z=-1.5+rand()*3;const h=1.1+rand()*1.1;cyl(.035,.045,h,0x77974d,x,h/2,z);for(let j=.3;j<h;j+=.35)cyl(.049,.049,.025,0x9aaf70,x,j,z)}
// Fine foliage and flowering ground cover, batched by geometry.
const foliage=[],petals=[],centres=[],stems=[];
for(let i=0;i<27;i++){const a=i*2.39996,r=4.15+rand()*.55,x=Math.cos(a)*r,z=Math.sin(a)*r,s=.19+rand()*.15;
for(let j=0;j<180;j++){const u=rand()*6.283,v=rand(),q=Math.sqrt(1-v*v),rr=s*(.55+rand()*.45);foliage.push([x+Math.cos(u)*q*rr,.05+v*rr,z+Math.sin(u)*q*rr,.035+rand()*.025,.065+rand()*.035,[0x365b32,0x527b39,0x77934c,0x9bab62][j%4]])}
if(i%3===0)for(let j=0;j<12;j++){const u=rand()*6.283,rr=rand()*s,fx=x+Math.cos(u)*rr,fz=z+Math.sin(u)*rr,fy=.15+s*.7+rand()*.09;centres.push([fx,fy,fz,.014,.014,0xe8b956]);for(let k=0;k<5;k++){const t=k*6.283/5;petals.push([fx+Math.cos(t)*.025,fy,fz+Math.sin(t)*.025,.023,.035,i%2?0xe89caf:0xf5eee0,t])}}}
for(let i=0;i<95;i++){const a=rand()*6.283,r=2.1+rand()*2.6,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.hypot(x+2.6,z+1.8)<1.6||Math.hypot(x-2.65,z+2.1)<1.1||Math.hypot(x+2.9,z-2.05)<1.25||Math.hypot(x-2.9,z-1.8)<.8||Math.hypot(x,z-.35)<2.05)continue;const h=.09+rand()*.13;stems.push([x,h/2,z,.009,h/2,0x54763d]);centres.push([x,h,z,.012,.012,0xe9b747]);for(let k=0;k<5;k++){const t=k*6.283/5;petals.push([x+Math.cos(t)*.025,h,z+Math.sin(t)*.025,.02,.034,[0xf3d8df,0xd4a2ce,0xfff0d1][i%3],t])}}
function batchPlants(data,kind){if(!data.length)return;const geo=new T.SphereGeometry(1,8,6),m=new T.InstancedMesh(geo,new T.MeshStandardMaterial({color:0xffffff,roughness:.86}),data.length),o=new T.Object3D();data.forEach(([x,y,z,w,h,c,t],i)=>{o.position.set(x,y,z);o.rotation.set(kind==='leaf'?rand()*2:0, t??rand()*6.283,kind==='leaf'?rand()*2:0);o.scale.set(w,kind==='petal'?.009:h,kind==='petal'?h:kind==='leaf'?.012:w);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,new T.Color(c))});m.castShadow=true;m.receiveShadow=true;root.add(m)}
batchPlants(foliage,'leaf');batchPlants(petals,'petal');batchPlants(centres,'centre');batchPlants(stems,'stem');
for(let i=0;i<9;i++){const a=-2.7+i*.33;const m=oval(Math.cos(a)*3.5,.035,Math.sin(a)*3.5,.24,.055,.17,0xb6b3a3);m.rotation.y=a}
for(const [x,z] of [[-1.8,-.9],[1.9,2.5],[-.9,3.1]]){cyl(.18,.23,.12,0x929589,x,.06,z);cyl(.08,.12,.45,0x929589,x,.34,z);box(.28,.26,.28,0x858a7d,x,.65,z);box(.12,.13,.025,0xe6bd76,x,.65,z+.15);cyl(.05,.25,.17,0x777e72,x,.86,z,root,4)}
// A small Japanese roadside charging courtyard, connected to the project.
const charging=group(5.55,.45,'chargedup','EV charging courtyard · ChargedUp');charging.rotation.y=-.16;
box(2.8,.07,3.25,0x99978a,0,.025,0,charging);
for(let i=0;i<9;i++)for(let j=0;j<7;j++)box(.29,.025,.42,[0xb5b1a2,0xa9a99d,0xbcb6a7][(i+j)%3],-1.2+j*.4,.072,-1.43+i*.35,charging);
for(const x of [-.93,.93])box(.035,.012,2.35,0xe9e1c9,x,.092,.12,charging);
const car=new T.Group();charging.add(car);car.position.set(0,.1,.35);
const paint=0x78958c,glass=0x344d52;
oval(0,.26,0,.73,.24,1.13,paint,car);box(1.24,.25,1.65,paint,0,.25,0,car);oval(0,.51,-.12,.58,.29,.7,glass,car);oval(0,.72,-.12,.49,.075,.49,paint,car);
for(const x of [-.65,.65])for(const z of [-.65,.65]){const wheel=cyl(.23,.23,.17,0x252b2b,x,.22,z,car,32);wheel.rotation.z=Math.PI/2;const hub=cyl(.135,.135,.18,0xb4b9b4,x,.22,z,car,24);hub.rotation.z=Math.PI/2;}
for(const x of [-.44,.44]){box(.31,.09,.045,0xf7efcf,x,.31,1.03,car);box(.3,.075,.045,0xa43d32,x,.31,-1.03,car);oval(x*1.55,.48,.32,.12,.065,.09,paint,car);}
box(.46,.12,.025,0xf3f1df,0,.2,1.08,car);
box(.37,.82,.32,0x4d5e50,-.95,.51,-1.15,charging);box(.28,.32,.035,0xddd9c8,-.95,.67,-.97,charging);box(.18,.13,.04,0x375a58,-.95,.73,-.945,charging);box(.06,.06,.045,0x9ed18a,-.95,.57,-.945,charging);
const cable=new T.CatmullRomCurve3([new T.Vector3(-.78,.62,-1.12),new T.Vector3(-1.05,.18,-.95),new T.Vector3(-.96,.15,-.42),new T.Vector3(-.68,.38,-.2)]);mesh(new T.TubeGeometry(cable,32,.023,8,false),0x303a34,0,0,0,charging);
for(const x of [-1.3,1.3]){box(.11,1.65,.11,wood,x,.86,-1.45,charging);box(.11,1.65,.11,wood,x,.86,-.65,charging)}box(2.85,.12,1.05,wood,0,1.66,-1.05,charging);const shelter=new T.Group();shelter.position.z=-1.05;charging.add(shelter);roof(shelter,2.95,1.25,1.72);
for(let i=0;i<6;i++){const x=3.45+i*.33;oval(x,.035,.15,.18,.055,.24,0xb6b3a3)}
const ray=new T.Raycaster(),pointer=new T.Vector2();let down;function hit(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);let o=ray.intersectObjects(targets,true)[0]?.object;while(o&&!o.userData.id)o=o.parent;return o}
const idle='Explore the garden · Drag to rotate · Select a landmark';hint.textContent=idle;renderer.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);renderer.domElement.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<7){const o=hit(e);if(o)document.getElementById(o.userData.id)?.scrollIntoView({behavior:'smooth'})}down=null});renderer.domElement.addEventListener('pointermove',e=>{const o=hit(e);renderer.domElement.style.cursor=o?'pointer':'grab';hint.textContent=o?o.userData.label:idle});
function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(host);resize();const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;renderer.setAnimationLoop(t=>{fish.forEach((g,i)=>{const t0=reduced?0:t*.001;const p=g.userData.phase;const f=.19+i*.027;const a=t0*f+p;const x= .76*Math.sin(a)+.32*Math.sin(a*1.73+p);const z=.35+1.02*Math.cos(a*.81+p)+.37*Math.sin(a*1.41);const dx=.76*f*Math.cos(a)+.32*f*1.73*Math.cos(a*1.73+p);const dz=-1.02*f*.81*Math.sin(a*.81+p)+.37*f*1.41*Math.cos(a*1.41);g.position.set(x,.075,z);g.rotation.y=Math.atan2(-dz,dx);g.userData.tail.rotation.y=reduced?0:Math.sin(t0*7+p)*.45;});controls.update();renderer.render(scene,camera)});
}catch(e){hint.textContent='3D unavailable — explore selected work below.';console.error(e)}
