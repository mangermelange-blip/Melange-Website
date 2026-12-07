import * as THREE from 'three';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './style.css';
gsap.registerPlugin(ScrollTrigger);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced){gsap.ticker.lagSmoothing(0)}
window.addEventListener('load',()=>{gsap.to('.loader',{autoAlpha:0,delay:.5,duration:.7,onComplete:()=>document.querySelector('.loader').classList.add('done')});gsap.from('.intro-copy>*',{y:28,opacity:0,stagger:.12,duration:1,delay:.7,ease:'power3.out'})});

// Three-dimensional sculpture: reflective abstract form in a dark architectural void.
const canvas=document.querySelector('#world'),scene=new THREE.Scene();scene.background=new THREE.Color(0x030303);
const camera=new THREE.PerspectiveCamera(36,1,.1,100);camera.position.set(0,0,10);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
scene.add(new THREE.AmbientLight(0x777777,1.1));
function area(color,intensity,pos){const l=new THREE.PointLight(color,intensity,30);l.position.set(...pos);scene.add(l);return l}
area(0xffffff,120,[4,3,5]);area(0x9eb4d2,85,[-4,1,2]);area(0xc59a6d,95,[1,-4,-1]);
const group=new THREE.Group();scene.add(group);
const chrome=new THREE.MeshPhysicalMaterial({color:0xbfc4c9,metalness:.92,roughness:.16,clearcoat:1,clearcoatRoughness:.08});
const dark=new THREE.MeshStandardMaterial({color:0x24272a,metalness:.75,roughness:.25});
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.35,.39,240,32,2,5),chrome);group.add(knot);
const inner=new THREE.Mesh(new THREE.TorusGeometry(.82,.055,16,120),dark);inner.rotation.set(.8,.4,.2);group.add(inner);
const ico=new THREE.Mesh(new THREE.IcosahedronGeometry(.34,2),new THREE.MeshPhysicalMaterial({color:0xe5ded2,metalness:.55,roughness:.18,clearcoat:1}));group.add(ico);ico.position.set(0,0,1.1);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.2,.008,8,180),new THREE.MeshBasicMaterial({color:0x9a8060,transparent:true,opacity:.5}));ring.rotation.x=1.2;group.add(ring);
const particles=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:0xaaa49a,size:.012,transparent:true,opacity:.7}));const positions=[];for(let i=0;i<700;i++){const r=3+Math.random()*4,a=Math.random()*Math.PI*2,b=Math.random()*Math.PI;positions.push(r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a),r*Math.cos(b))}particles.geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));scene.add(particles);
let pointerX=0,pointerY=0;addEventListener('pointermove',e=>{pointerX=(e.clientX/innerWidth-.5);pointerY=(e.clientY/innerHeight-.5)});
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}addEventListener('resize',resize);resize();
let scrollProgress=0;
function render(){requestAnimationFrame(render);if(!reduced){group.rotation.y+=.002;group.rotation.x+=.001;particles.rotation.y-=.00025;group.rotation.y+=pointerX*.0007;group.rotation.x+=(pointerY*.15-group.rotation.x)*.003}renderer.render(scene,camera)}render();

// Pinned scroll sequence: sculpture evolves through three visual states.
const seq=document.querySelector('.sequence');
if(!reduced){
 const timeline=gsap.timeline({scrollTrigger:{trigger:seq,start:'top top',end:'bottom bottom',scrub:1}});
 timeline.to('.copy-a',{autoAlpha:0,duration:.3},0.18).to('.copy-b',{autoAlpha:1,duration:.3},0.32)
 .to(group.scale,{x:1.35,y:1.35,z:1.35,duration:.5},.3).to(group.rotation,{x:1.3,y:2.2,z:.5,duration:.8},.35)
 .to('.copy-b',{autoAlpha:0,duration:.25},.62).to('.copy-c',{autoAlpha:1,duration:.3},.7)
 .to(group.scale,{x:.7,y:.7,z:.7,duration:.5},.72).to(camera.position,{z:7.2,duration:.7},.72)
 .to(group.rotation,{x:2.5,y:4.5,z:1.1,duration:.7},.72);
 gsap.from('.approach-grid>*',{y:45,opacity:0,stagger:.15,duration:1,scrollTrigger:{trigger:'.approach',start:'top 75%'}});
 gsap.from('.space-card',{y:50,opacity:0,stagger:.15,duration:1,scrollTrigger:{trigger:'.space-grid',start:'top 80%'}});
 gsap.from('.project-feature',{clipPath:'inset(0 0 100% 0)',duration:1.3,ease:'power3.out',scrollTrigger:{trigger:'.project-feature',start:'top 80%'}});
 gsap.to('.statement-orbit',{rotation:180,scale:1.15,scrollTrigger:{trigger:'.statement',start:'top bottom',end:'bottom top',scrub:1}});
}
document.querySelector('.menu').addEventListener('click',()=>document.querySelector('.nav-links').classList.toggle('mobile-open'));
