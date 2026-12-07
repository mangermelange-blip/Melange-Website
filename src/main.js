import * as THREE from 'three';
import './style.css';

const mount = document.querySelector('#scene');
const loader = document.querySelector('#scene-loader');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe6e1d7);
scene.fog = new THREE.Fog(0xe6e1d7, 10, 22);

const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
camera.position.set(7.8, 5.4, 9.5);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
mount.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xfff4df, 0x81796b, 2.0));
const sun = new THREE.DirectionalLight(0xffe7c6, 3.1);
sun.position.set(-4, 8, 5); sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024); scene.add(sun);
const fill = new THREE.DirectionalLight(0xffffff, 1.1); fill.position.set(5,4,-4); scene.add(fill);

const mats = {
  plaster: new THREE.MeshStandardMaterial({color:0xe8e1d4, roughness:.92}),
  floor: new THREE.MeshStandardMaterial({color:0xb6a58e, roughness:.78}),
  oak: new THREE.MeshStandardMaterial({color:0x9a7651, roughness:.66}),
  oakLight: new THREE.MeshStandardMaterial({color:0xb18c65, roughness:.68}),
  stone: new THREE.MeshStandardMaterial({color:0xd4cabb, roughness:.34}),
  dark: new THREE.MeshStandardMaterial({color:0x393a35, roughness:.38}),
  metal: new THREE.MeshStandardMaterial({color:0x8a857b, metalness:.78, roughness:.25}),
  glass: new THREE.MeshPhysicalMaterial({color:0xdce4e1, roughness:.08, transmission:.65, transparent:true, opacity:.5}),
  black: new THREE.MeshStandardMaterial({color:0x20211e, roughness:.3})
};
const room = new THREE.Group(); scene.add(room);
function box(parent, name, size, pos, mat, cast=true, receive=true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  mesh.name=name; mesh.position.set(...pos); mesh.castShadow=cast; mesh.receiveShadow=receive; parent.add(mesh); return mesh;
}
function cylinder(parent, size, pos, mat, rotation=[0,0,0]) {
  const mesh=new THREE.Mesh(new THREE.CylinderGeometry(size[0],size[1],size[2],32),mat);
  mesh.position.set(...pos); mesh.rotation.set(...rotation); mesh.castShadow=true; parent.add(mesh); return mesh;
}

// Architectural shell: open-front room for an unobstructed product-style view.
box(room,'floor',[10,.18,8],[0,-.1,0],mats.floor);
box(room,'back wall',[10,4.8,.18],[0,2.3,-3.9],mats.plaster);
box(room,'left wall',[.18,4.8,8],[-4.9,2.3,0],mats.plaster);
box(room,'right return',[.18,4.8,3.1],[4.9,2.3,-2.45],mats.plaster);
// Tall window on left wall, slim dark frame.
box(room,'window glass',[.025,2.8,3.2],[-4.78,2.65,.9],mats.glass,false,false);
for (const z of [-.72,.9,2.52]) box(room,'window mullion',[.07,2.95,.045],[-4.73,2.65,z],mats.dark,false,false);
box(room,'window frame top',[.08,.08,3.35],[-4.72,4.12,.9],mats.dark,false,false);
box(room,'window frame bottom',[.08,.08,3.35],[-4.72,1.18,.9],mats.dark,false,false);

// Full-height oak cabinetry on rear wall.
box(room,'cabinet bank',[5.5,2.65,.62],[.35,1.36,-3.45],mats.oak);
for(let i=0;i<7;i++){
  const x=-2.05+i*.8;
  box(room,'cabinet door', [.76,2.55,.045],[x,1.38,-3.105],i%2?mats.oakLight:mats.oak);
  box(room,'cabinet handle',[.025,.35,.035],[x+.28,1.35,-3.065],mats.metal,false,false);
}
// Upper cabinets.
for(let i=0;i<5;i++){
  const x=-1.45+i*.92;
  box(room,'upper cabinet',[.86,1.05,.48],[x,3.25,-3.48],i%2?mats.oak:mats.oakLight);
  box(room,'upper door detail',[.8,.99,.025],[x,3.25,-3.22],mats.oakLight);
}
// Stone backsplash and counter.
box(room,'backsplash',[5.6,.72,.07],[.35,2.38,-3.04],mats.stone);
box(room,'countertop',[5.9,.13,.82],[.35,2.0,-2.82],mats.stone);
// Island.
box(room,'island body',[3.35,1.05,1.45],[.05,.55,-.45],mats.oak);
box(room,'island stone top',[3.55,.16,1.62],[.05,1.16,-.45],mats.stone);
box(room,'island waterfall',[.12,1.05,1.45],[-1.72,.58,-.45],mats.stone);
box(room,'island waterfall',[.12,1.05,1.45],[1.82,.58,-.45],mats.stone);
// Sink and faucet.
box(room,'sink inset',[.9,.025,.55],[.65,1.25,-.45],mats.dark,false,false);
cylinder(room,[.035,.035,.55],[.65,1.56,-.78],mats.metal,[Math.PI/2,0,0]);
cylinder(room,[.035,.035,.42],[.65,1.75,-.52],mats.metal);
// Hob.
box(room,'induction hob',[.9,.035,.48],[-.9,1.26,-.45],mats.black,false,false);
for(let i=0;i<2;i++) for(let j=0;j<2;j++) {
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.12,.012,8,32),mats.metal);
  ring.rotation.x=Math.PI/2; ring.position.set(-1.13+i*.42,1.285,-.57+j*.24); room.add(ring);
}
// Oven integrated into cabinetry.
box(room,'oven glass',[.85,.7,.045],[1.85,.85,-3.06],mats.black,false,false);
box(room,'oven handle',[.7,.035,.045],[1.85,1.25,-3.01],mats.metal,false,false);
// Open shelves and decor.
box(room,'floating shelf',[2.3,.09,.38],[-1.35,2.65,-2.86],mats.oakLight);
for(let i=0;i<3;i++){
  const vase=cylinder(room,[.12,.09,.35+i*.06],[-2.05+i*.62,2.92,-2.85],mats.stone);
  vase.scale.x=.8;
}
// Pendant lights.
for(const x of [-1.25,1.15]){
  cylinder(room,[.012,.012,.85],[x,3.75,-.15],mats.dark);
  cylinder(room,[.22,.22,.18],[x,3.28,-.15],mats.dark);
  const glow=new THREE.PointLight(0xffd9a0,22,4); glow.position.set(x,3.12,-.15); scene.add(glow);
}
// Stools.
for(const x of [-1.05,1.05]){
  cylinder(room,[.035,.035,.72],[x,.38,.85],mats.dark);
  cylinder(room,[.36,.36,.12],[x,.78,.85],mats.oakLight);
  cylinder(room,[.025,.025,.5],[x,.17,.85],mats.metal);
}
// Styling objects: bowl, chopping board and plant.
cylinder(room,[.19,.24,.08],[-.65,1.28,-.35],mats.oakLight);
box(room,'cutting board',[.5,.045,.28],[1.18,1.27,-.5],mats.oakLight);
const plant = new THREE.Group(); room.add(plant); plant.position.set(3.55,0,-2.8);
cylinder(plant,[.18,.13,.38],[0,.19,0],mats.stone);
for(let i=0;i<5;i++){
 const leaf=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),new THREE.MeshStandardMaterial({color:0x65745b,roughness:.8}));
 leaf.scale.set(.55,1.8,.5); leaf.position.set(Math.sin(i*1.25)*.18,.58+Math.cos(i)*.08,Math.cos(i*1.25)*.15); leaf.rotation.z=(i-2)*.25; plant.add(leaf);
}

// Grounding plinth shadow catcher and soft sun shaft impression.
const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.16}));
ground.rotation.x=-Math.PI/2; ground.position.y=-.205; ground.receiveShadow=true; scene.add(ground);

let target = new THREE.Vector3(0,1.75,-1.05);
let radius=12.1, theta=.68, phi=1.18, desiredTheta=theta, desiredPhi=phi, desiredRadius=radius;
const minPhi=.55,maxPhi=1.48;
function updateCamera(){
 camera.position.set(
  target.x+radius*Math.sin(phi)*Math.sin(theta),
  target.y+radius*Math.cos(phi),
  target.z+radius*Math.sin(phi)*Math.cos(theta)
 );
 camera.lookAt(target);
}
updateCamera();

let dragging=false, lastX=0,lastY=0;
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)});
renderer.domElement.addEventListener('pointermove',e=>{
 if(!dragging)return;
 desiredTheta-=(e.clientX-lastX)*.006;
 desiredPhi=Math.max(minPhi,Math.min(maxPhi,desiredPhi+(e.clientY-lastY)*.004));
 lastX=e.clientX;lastY=e.clientY;
});
renderer.domElement.addEventListener('pointerup',()=>dragging=false);
renderer.domElement.addEventListener('pointercancel',()=>dragging=false);
renderer.domElement.addEventListener('wheel',e=>{desiredRadius=Math.max(8.3,Math.min(16,desiredRadius+e.deltaY*.008))},{passive:true});
document.querySelector('#rotate-left').addEventListener('click',()=>desiredTheta+=.22);
document.querySelector('#rotate-right').addEventListener('click',()=>desiredTheta-=.22);
document.querySelector('#reset-view').addEventListener('click',()=>{desiredTheta=.68;desiredPhi=1.18;desiredRadius=12.1});
document.querySelector('#enter-tour').addEventListener('click',()=>{document.querySelector('.scene-wrap').scrollIntoView({behavior:'smooth',block:'center'});desiredTheta=.35;});
function resize(){
 const w=mount.clientWidth,h=mount.clientHeight;
 camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
}
window.addEventListener('resize',resize);resize();

function animate(){
 requestAnimationFrame(animate);
 theta+=(desiredTheta-theta)*.055;phi+=(desiredPhi-phi)*.055;radius+=(desiredRadius-radius)*.055;
 updateCamera();renderer.render(scene,camera);
}
animate();
setTimeout(()=>loader.classList.add('hidden'),650);

const card=document.querySelector('#hotspot-card');
function showDetail(title,copy){document.querySelector('#detail-title').textContent=title;document.querySelector('#detail-copy').textContent=copy;card.classList.add('open')}
document.querySelector('#hotspot-stone').addEventListener('click',()=>showDetail('Honed natural stone','A softly honed surface adds tactile depth and a timeless quality to the heart of the kitchen.'));
document.querySelector('#hotspot-cabinet').addEventListener('click',()=>showDetail('Warm oak cabinetry','Natural oak brings warmth and quiet character, balanced by clean lines and discreet detailing.'));
document.querySelector('.close-card').addEventListener('click',()=>card.classList.remove('open'));
document.querySelectorAll('.hotspot').forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}));
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.desktop-nav').classList.toggle('mobile-open'));
