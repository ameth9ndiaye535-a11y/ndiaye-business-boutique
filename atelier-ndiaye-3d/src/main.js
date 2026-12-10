import * as THREE from "three";
import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger.js";
gsap.registerPlugin(ScrollTrigger);
const canvas=document.querySelector("#showroom"),scene=new THREE.Scene();
scene.background=new THREE.Color("#100d0a");scene.fog=new THREE.Fog("#100d0a",13,34);
const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(8.8,5.3,13.5);camera.lookAt(0,1.6,0);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
const mat=(c,r=.65,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const brass=mat("#b18b55",.28,.82),fabric=[mat("#5a3d2e",.92),mat("#d7cfc1",.94),mat("#6a6257",.95),mat("#8b5c48",.92)];
function box(w,h,d,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
box(18,.25,16,mat("#29231d",.32,.16),0,-.15,0);box(18,7,.25,mat("#211a14"),0,3.3,-7.9);box(.25,7,16,mat("#211a14"),-9,3.3,0);box(.25,7,16,mat("#211a14"),9,3.3,0);
for(let x=-7.5;x<=7.5;x+=1.5)box(.035,6.8,.04,brass,x,3.3,-7.72);
const ceiling=new THREE.Mesh(new THREE.BoxGeometry(18,.15,16),mat("#17130f",.5));ceiling.position.y=6.8;scene.add(ceiling);
for(const x of [-5.5,0,5.5]){const p=new THREE.Mesh(new THREE.BoxGeometry(2.1,.08,1.4),new THREE.MeshStandardMaterial({color:"#f2dfbd",emissive:"#b78c50",emissiveIntensity:1.1}));p.position.set(x,6.68,-.5);scene.add(p)}
function garment(type,color,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);const cloth=mat(color,.92);
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.78,5,12),cloth);torso.position.y=2.15;torso.castShadow=true;g.add(torso);
if(type==="robe"){const skirt=new THREE.Mesh(new THREE.CylinderGeometry(.28,.72,1.55,32,1,true),cloth);skirt.position.y=1.18;skirt.castShadow=true;g.add(skirt);const belt=new THREE.Mesh(new THREE.TorusGeometry(.34,.035,8,32),brass);belt.rotation.x=Math.PI/2;belt.position.y=1.72;g.add(belt)}
if(type==="body"){const hip=new THREE.Mesh(new THREE.SphereGeometry(.4,20,14),cloth);hip.scale.set(1,.65,.7);hip.position.y=1.25;g.add(hip)}
for(const side of [-1,1]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.45,4,10),cloth);arm.position.set(side*.43,2.35,0);arm.rotation.z=side*.35;arm.castShadow=true;g.add(arm)}
const neck=new THREE.Mesh(new THREE.CylinderGeometry(.1,.12,.2,16),mat("#b58d6b"));neck.position.y=2.66;g.add(neck);const head=new THREE.Mesh(new THREE.SphereGeometry(.22,24,20),mat("#7c5944"));head.scale.set(.8,1.15,.85);head.position.y=2.96;g.add(head);
const base=new THREE.Mesh(new THREE.CylinderGeometry(.52,.55,.16,48),mat("#171512",.28,.5));base.position.y=.08;g.add(base);const ring=new THREE.Mesh(new THREE.TorusGeometry(.52,.018,8,48),brass);ring.rotation.x=Math.PI/2;ring.position.y=.16;g.add(ring);return g}
const robe=garment("robe","#4d3025",-5.4,-1.5,1.05);garment("tee","#ded6c8",-1.8,-2.3,.9);garment("pull","#55504a",2,-2.2,.95);garment("body","#875d4b",5.5,-1.4);
function rail(x,z){box(4.4,.07,.07,brass,x,4.4,z);for(const dx of [-2,2]){box(.07,4.4,.07,brass,x+dx,2.2,z);box(.45,.08,.55,brass,x+dx,.05,z)}for(let i=0;i<7;i++){const h=new THREE.Mesh(new THREE.TorusGeometry(.12,.018,6,16,Math.PI),brass);h.position.set(x-1.55+i*.52,4.13,z);h.rotation.z=Math.PI;scene.add(h);const shirt=new THREE.Mesh(new THREE.BoxGeometry(.42,.95,.12),fabric[i%4]);shirt.position.set(x-1.55+i*.52,3.48,z);shirt.castShadow=true;scene.add(shirt)}}
rail(-5.2,3.6);rail(5.2,3.6);box(3.4,1.05,.85,mat("#171310",.26,.32),0,.52,5.1);box(3.45,.06,.9,brass,0,1.08,5.1);

// Moving luxury clothing conveyor: a continuous rail with individually suspended pieces.
const conveyor=new THREE.Group();scene.add(conveyor);
const railMat=mat("#b18b55",.24,.86);
const railBar=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,15,20),railMat);
railBar.rotation.z=Math.PI/2;railBar.position.set(0,4.35,-.25);conveyor.add(railBar);
for(const x of [-7.2,7.2]){
 const post=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,4.4,16),railMat);post.position.set(x,2.2,-.25);conveyor.add(post);
 const foot=new THREE.Mesh(new THREE.CylinderGeometry(.32,.38,.12,24),mat("#28221b",.3,.45));foot.position.set(x,.08,-.25);conveyor.add(foot);
}
const movingPieces=[];
const palette=["#5b382d","#e1d8ca","#57524c","#91634d","#282522","#b7a58e","#6c493b","#d2c5b3"];
function hangingPiece(i){
 const root=new THREE.Group();root.position.set(-6.3+i*1.15,0,-.25);conveyor.add(root);
 const color=mat(palette[i%palette.length],.94);
 const hook=new THREE.Mesh(new THREE.TorusGeometry(.12,.018,8,18,Math.PI),railMat);hook.rotation.z=Math.PI;hook.position.y=4.12;root.add(hook);
 const stem=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.22,8),railMat);stem.position.y=3.98;root.add(stem);
 const hanger=new THREE.Mesh(new THREE.ConeGeometry(.34,.22,3),railMat);hanger.rotation.z=Math.PI;hanger.scale.set(1,.42,.22);hanger.position.y=3.82;root.add(hanger);
 const shape=i%4;
 if(shape===0){
  const bod=new THREE.Mesh(new THREE.CylinderGeometry(.23,.52,1.72,32,1,true),color);bod.position.y=2.75;root.add(bod);
  const top=new THREE.Mesh(new THREE.SphereGeometry(.25,18,12),color);top.scale.set(1,.55,.65);top.position.y=3.57;root.add(top);
 }else{
  const torso=new THREE.Mesh(new THREE.BoxGeometry(shape===2?.82:.78,1.22,.16),color);torso.position.y=3.05;root.add(torso);
  for(const side of [-1,1]){
   const sleeve=new THREE.Mesh(new THREE.BoxGeometry(.27,.72,.15),color);sleeve.position.set(side*.48,3.25,0);sleeve.rotation.z=side*.28;root.add(sleeve);
  }
  if(shape===2){const collar=new THREE.Mesh(new THREE.TorusGeometry(.13,.025,8,20),mat("#b18b55",.4,.5));collar.position.set(0,3.68,.09);root.add(collar)}
  if(shape===3){const lower=new THREE.Mesh(new THREE.CylinderGeometry(.34,.48,.55,24),color);lower.position.y=2.16;root.add(lower)}
 }
 movingPieces.push(root);
}
for(let i=0;i<13;i++)hangingPiece(i);
\nconst ambient=new THREE.HemisphereLight("#e9d8bd","#21170f",1.35);scene.add(ambient);const key=new THREE.SpotLight("#ffe0b0",180,35,Math.PI/5,.55,1.5);key.position.set(-5,8,6);key.target.position.set(0,1,0);key.castShadow=true;scene.add(key,key.target);const fill=new THREE.PointLight("#d4b17a",65,22);fill.position.set(5,4,1);scene.add(fill);const back=new THREE.PointLight("#8b6740",45,18);back.position.set(0,4,-6);scene.add(back);
const progress={v:0};
gsap.to(progress,{v:1,ease:"none",scrollTrigger:{trigger:"body",start:"top top",end:"bottom bottom",scrub:1.4}});
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}window.addEventListener("resize",resize);resize();
let pointerX=0,pointerY=0,dragging=false,lastX=0;
canvas.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener("pointerup",()=>dragging=false);canvas.addEventListener("pointercancel",()=>dragging=false);
canvas.addEventListener("pointermove",e=>{if(dragging){pointerX+=(e.clientX-lastX)*.006;lastX=e.clientX;pointerY=THREE.MathUtils.clamp((e.clientY/innerHeight-.5)*.4,-.2,.2)}},{passive:true});
function animate(){
 requestAnimationFrame(animate);
 const time=performance.now()*.00022;
 const p=progress.v;
 // The garments glide along the rail in a seamless loop.
 movingPieces.forEach((piece,i)=>{piece.position.x=(((-6.3+i*1.15+time*1.5+7.0)%15)+15)%15-7.0;piece.rotation.y=Math.sin(time*1.8+i*.7)*.045});
 const angle=time*.24+pointerX+p*.65;
 const radius=THREE.MathUtils.lerp(12.8,8.2,Math.sin(p*Math.PI));
 const zoom=THREE.MathUtils.lerp(39,31,Math.sin(p*Math.PI));
 camera.fov=zoom;camera.updateProjectionMatrix();
 camera.position.set(Math.sin(angle)*radius,3.15+Math.sin(time*.7)*.12+pointerY,Math.cos(angle)*radius);
 camera.lookAt(Math.sin(angle+.55)*.5,2.35,-.25);
 robe.rotation.y=Math.sin(time*1.4)*.035;
 renderer.render(scene,camera);
}
animate();
window.addEventListener("load",()=>setTimeout(()=>document.querySelector("#loader").classList.add("done"),700));