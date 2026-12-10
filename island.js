import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const host=document.querySelector('#scene'),hint=document.querySelector('#hint');
try{
const scene=new T.Scene(), camera=new T.PerspectiveCamera(40,1,.1,100);
camera.position.set(12,10,15);
const renderer=new T.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;host.prepend(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,0,0);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=10;controls.maxDistance=28;controls.maxPolarAngle=Math.PI*.48;
const ambient=new T.HemisphereLight(0xfff4ff,0x8074aa,2.3);scene.add(ambient);const sun=new T.DirectionalLight(0xffe6cc,3);sun.position.set(5,10,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9});scene.add(sun);
const island=new T.Group();scene.add(island);
const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.85});
function mesh(g,c,x,y,z,parent=island){const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function box(w,h,d,c,x,y,z,p){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p)}
mesh(new T.CylinderGeometry(5.3,4.8,.55,9),0x9bcbb2,0,-.28,0);
mesh(new T.CylinderGeometry(4.8,2.1,1.7,9),0xa397c9,0,-1.4,0);
mesh(new T.ConeGeometry(2.2,2.5,9),0x8074aa,0,-3.1,0).rotation.z=Math.PI;
const targets=[];
function building(x,z,color,roof,label,id){const g=new T.Group();g.position.set(x,0,z);island.add(g);box(1.7,1.25,1.5,color,0,.625,0,g);const r=mesh(new T.ConeGeometry(1.35,.85,4),roof,0,1.67,0,g);r.rotation.y=Math.PI/4;box(.42,.72,.06,0x514668,0,.36,.78,g);for(const i of [-.55,.55])box(.3,.35,.07,0xffefc0,i,.85,.78,g);g.userData={id,label};targets.push(g);return g}
building(-2.5,-1.5,0xffe1d5,0xd68aa9,'About me','about');building(2,-2,0xe0e4ff,0x817fc9,'ChargedUp','chargedup');building(2.5,1.4,0xffedc5,0xe2a66c,'MoveSG Kiosk','movesg');building(-2,2,0xd7e7f9,0x7599bf,'Seam Carving','seam');
for(let i=0;i<14;i++){const a=i*2.39996,r=4.15;const x=Math.cos(a)*r,z=Math.sin(a)*r;mesh(new T.CylinderGeometry(.07,.12,.65,6),0x93788d,x,.32,z);mesh(new T.IcosahedronGeometry(.48,0),i%3===0?0xf2b3d2:0x83bfa7,x,.95,z)}
for(let i=0;i<9;i++){const a=i*Math.PI*2/9;mesh(new T.CylinderGeometry(.28,.3,.05,6),0xe9dfd4,Math.cos(a)*1.1,.03,Math.sin(a)*1.1)}
const pond=mesh(new T.CylinderGeometry(.75,.75,.05,24),0x83c8e5,0,.03,0);
for(let i=0;i<7;i++){const a=i*2.4;mesh(new T.IcosahedronGeometry(.12,0),0xffe4ef,Math.cos(a)*3.4,.12,Math.sin(a)*3.4)}
const ray=new T.Raycaster(),pointer=new T.Vector2();let down;
function hit(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects(targets,true);if(!hits.length)return null;let o=hits[0].object;while(o&&!o.userData.id)o=o.parent;return o}
renderer.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);renderer.domElement.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<7){const o=hit(e);if(o)document.getElementById(o.userData.id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}down=null});renderer.domElement.addEventListener('pointermove',e=>{const o=hit(e);renderer.domElement.style.cursor=o?'pointer':'grab';hint.textContent=o?o.userData.label:'Drag to orbit · Scroll to zoom · Select a building'});
function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(host);resize();
window.addEventListener('island-theme',()=>{const n=document.body.classList.contains('night');ambient.intensity=n?1.2:2.3;sun.intensity=n?1.3:3;sun.color.set(n?0xabbcff:0xffe6cc)});
renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera)});
}catch(e){hint.textContent='3D unavailable — explore the projects below.';console.error(e)}
