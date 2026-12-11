import * as THREE from "three";
import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js";

const canvas=document.querySelector("#showroom"),scene=new THREE.Scene();
scene.background=new THREE.Color("#100d0a");scene.fog=new THREE.Fog("#100d0a",15,42);
const camera=new THREE.PerspectiveCamera(34,1,.1,100);camera.position.set(0,3.2,12);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
const mat=(c,r=.78,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:THREE.DoubleSide});
function makeFabricTexture(){
 const c=document.createElement("canvas");c.width=128;c.height=128;
 const ctx=c.getContext("2d");ctx.fillStyle="#b8b0a4";ctx.fillRect(0,0,128,128);
 for(let y=0;y<128;y+=4){ctx.fillStyle="rgba(255,255,255,.16)";ctx.fillRect(0,y,128,1);ctx.fillStyle="rgba(20,15,10,.10)";ctx.fillRect(0,y+2,128,1)}
 for(let x=0;x<128;x+=4){ctx.fillStyle="rgba(255,255,255,.10)";ctx.fillRect(x,0,1,128);ctx.fillStyle="rgba(20,15,10,.08)";ctx.fillRect(x+2,0,1,128)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,3);t.colorSpace=THREE.SRGBColorSpace;return t;
}
const fabricTexture=makeFabricTexture();
const gold=mat("#b9955b",.28,.78),floor=mat("#28221c",.42,.22);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(40,40),floor);ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;scene.add(ground);
for(let x=-12;x<=12;x+=3){const line=new THREE.Mesh(new THREE.BoxGeometry(.018,.018,18),gold);line.position.set(x,.01,-2);scene.add(line)}
const back=new THREE.Mesh(new THREE.PlaneGeometry(36,12),mat("#17120e"));back.position.set(0,5,-6);scene.add(back);
for(let x=-14;x<=14;x+=2.8){const strip=new THREE.Mesh(new THREE.BoxGeometry(.025,9,.03),gold);strip.position.set(x,4.5,-5.92);scene.add(strip)}
const ambient=new THREE.HemisphereLight("#f5e6d0","#21170f",1.65);scene.add(ambient);
const key=new THREE.SpotLight("#ffe1b5",230,36,Math.PI/5,.55,1.3);key.position.set(-3,9,7);key.target.position.set(0,2,0);key.castShadow=true;scene.add(key,key.target);
const fill=new THREE.PointLight("#d5ad72",90,22);fill.position.set(5,4,3);scene.add(fill);
const rim=new THREE.PointLight("#b98a53",75,24);rim.position.set(0,5,-4);scene.add(rim);
const track=new THREE.Group();scene.add(track);
const rail=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,23,20),gold);rail.rotation.z=Math.PI/2;rail.position.set(0,4.55,0);track.add(rail);
for(let x=-11;x<=11;x+=.5){const hanger=new THREE.Group();hanger.position.set(x,4.48,0);track.add(hanger);const hook=new THREE.Mesh(new THREE.TorusGeometry(.105,.018,8,20,Math.PI),gold);hook.rotation.z=Math.PI;hook.position.y=-.12;hanger.add(hook);const stem=new THREE.Mesh(new THREE.CylinderGeometry(.014,.014,.18,8),gold);stem.position.y=-.25;hanger.add(stem);const bar=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.62,8),gold);bar.rotation.z=Math.PI/2;bar.position.y=-.36;hanger.add(bar)}
const looks=[
 {name:"ROBE SIGNATURE",kind:"dress",color:"#604536"},
 {name:"T-SHIRT ESSENTIEL",kind:"tee",color:"#d9d0c3"},
 {name:"PULL TEXTURÉ",kind:"sweater",color:"#55504a"},
 {name:"BODY SCULPTANT",kind:"body",color:"#956b56"}
];
const items=[];
function makeClothing(item,index){
 const group=new THREE.Group();group.position.x=index*4.6;track.add(group);
 const cloth=new THREE.MeshStandardMaterial({color:item.color,map:fabricTexture,roughness:.94,metalness:0,side:THREE.DoubleSide});
 const seam=mat("#bca17d",.92),shadowSeam=mat("#342a21",.96);
 const hanger=new THREE.Mesh(new THREE.ConeGeometry(.36,.22,3),gold);hanger.rotation.z=Math.PI;hanger.scale.set(1,.4,.22);hanger.position.y=3.95;group.add(hanger);
 const hook=new THREE.Mesh(new THREE.TorusGeometry(.12,.018,8,20,Math.PI),gold);hook.rotation.z=Math.PI;hook.position.y=4.15;group.add(hook);
 function panel(w,h,y,shape){
  const s=new THREE.Shape();shape(s,w,h);
  const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.035,bevelThickness:.035,curveSegments:16}),cloth);
  mesh.position.y=y;mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);return mesh;
 }
 const shirtShape=(s,w,h)=>{s.moveTo(-w*.28,h*.5);s.lineTo(-w*.48,h*.36);s.lineTo(-w*.62,h*.08);s.lineTo(-w*.43,-h*.02);s.lineTo(-w*.34,h*.17);s.lineTo(-w*.34,-h*.5);s.lineTo(w*.34,-h*.5);s.lineTo(w*.34,h*.17);s.lineTo(w*.43,-h*.02);s.lineTo(w*.62,h*.08);s.lineTo(w*.48,h*.36);s.lineTo(w*.28,h*.5);s.quadraticCurveTo(0,h*.33,-w*.28,h*.5)};
 if(item.kind==="dress"){
  panel(1.35,2.45,1.05,(s,w,h)=>{s.moveTo(-.25,h*.5);s.lineTo(.25,h*.5);s.lineTo(.34,h*.22);s.lineTo(w*.48,-h*.5);s.lineTo(-w*.48,-h*.5);s.lineTo(-.34,h*.22);s.closePath()});
  const waist=new THREE.Mesh(new THREE.BoxGeometry(.7,.045,.14),gold);waist.position.set(0,2.55,.09);group.add(waist);
 }else if(item.kind==="body"){
  panel(1.25,1.95,1.35,(s,w,h)=>{s.moveTo(-.28,h*.5);s.lineTo(.28,h*.5);s.lineTo(.42,h*.25);s.lineTo(.32,-h*.1);s.lineTo(.2,-h*.5);s.lineTo(.05,-h*.5);s.lineTo(0,-h*.22);s.lineTo(-.05,-h*.5);s.lineTo(-.2,-h*.5);s.lineTo(-.32,-h*.1);s.lineTo(-.42,h*.25);s.closePath()});
 }else{
  panel(item.kind==="sweater"?1.55:1.48,item.kind==="sweater"?1.72:1.5,item.kind==="sweater"?1.75:1.85,(s,w,h)=>shirtShape(s,w,h));
  if(item.kind==="sweater"){const cuff=mat("#393631",.95);for(const x of [-.57,.57]){const c=new THREE.Mesh(new THREE.BoxGeometry(.28,.16,.17),cuff);c.position.set(x,1.18,.02);group.add(c)}}
  const collar=new THREE.Mesh(new THREE.TorusGeometry(.19,.035,8,28),seam);collar.position.set(0,item.kind==="sweater"?2.63:2.63,.11);group.add(collar);
 }
 // Fine stitched vertical accents and a discreet brand tab.
 for(const x of [-.22,.22]){const stitch=new THREE.Mesh(new THREE.BoxGeometry(.012, item.kind==="dress"?1.7:1.05,.012),seam);stitch.position.set(x,item.kind==="dress"?2.05:2.05,.145);group.add(stitch)}
 // Visible hem, side seams and discreet woven neck label.
 const hemY=item.kind==="dress"?-.12:(item.kind==="body"?.48:(item.kind==="sweater"?1.0:1.1));
 const hem=new THREE.Mesh(new THREE.BoxGeometry(item.kind==="dress"?.88:1.02,.025,.018),shadowSeam);hem.position.set(0,hemY,.19);group.add(hem);
 for(const x of [-.39,.39]){const side=new THREE.Mesh(new THREE.BoxGeometry(.012,item.kind==="dress"?1.95:1.25,.018),seam);side.position.set(x,item.kind==="dress"?1.55:1.85,.19);group.add(side)}
 if(item.kind==="sweater"){for(let y=1.05;y<1.24;y+=.045){const rib=new THREE.Mesh(new THREE.BoxGeometry(.94,.012,.02),seam);rib.position.set(0,y,.19);group.add(rib)}}
 if(item.kind==="tee"){const pocket=new THREE.Mesh(new THREE.BoxGeometry(.22,.27,.025),seam);pocket.position.set(.31,2.12,.2);group.add(pocket)}
 if(item.kind==="dress"){const beltLine=new THREE.Mesh(new THREE.BoxGeometry(.68,.025,.025),gold);beltLine.position.set(0,2.55,.2);group.add(beltLine)}
 const label=new THREE.Mesh(new THREE.BoxGeometry(.22,.12,.025),gold);label.position.set(0,1.55,.2);group.add(label);
 const plinth=new THREE.Mesh(new THREE.CylinderGeometry(.48,.52,.12,48),mat("#211b15",.28,.45));plinth.position.y=.05;group.add(plinth);
 const halo=new THREE.Mesh(new THREE.TorusGeometry(.5,.018,8,48),gold);halo.rotation.x=Math.PI/2;halo.position.y=.12;group.add(halo);
 return group;
}
looks.forEach((item,i)=>items.push(makeClothing(item,i)));
const nameEl=document.querySelector("#look-name"),indexEl=document.querySelector("#look-index");
let active=0,yaw=0,pitch=0,radius=9.2,dragging=false,startX=0,startY=0,lastX=0,lastY=0,gestureMoved=false;
const target={x:0,y:2.35,z:0};
function showLook(next){
 active=(next+looks.length)%looks.length;
 const destination=active*4.6;
 gsap.to(track.position,{x:-destination,duration:.95,ease:"power3.inOut"});
 gsap.to(target,{x:0,y:2.35,z:0,duration:.95,ease:"power3.inOut"});
 gsap.to(camera,{fov:29,duration:.55,ease:"power2.out",onUpdate:()=>camera.updateProjectionMatrix()});
 gsap.to({v:yaw},{v:0,duration:.8,ease:"power2.out",onUpdate:function(){yaw=this.targets()[0].v}});
 nameEl.textContent=looks[active].name;indexEl.textContent=String(active+1).padStart(2,"0")+" / 04";
 items.forEach((it,i)=>gsap.to(it.scale,{x:i===active?1.12:.78,y:i===active?1.12:.78,z:i===active?1.12:.78,duration:.65,ease:"power2.out"}));
}
document.querySelector("#look-prev").addEventListener("click",()=>showLook(active-1));
document.querySelector("#look-next").addEventListener("click",()=>showLook(active+1));
function pointerDown(e){dragging=true;gestureMoved=false;startX=lastX=e.clientX;startY=lastY=e.clientY;canvas.setPointerCapture(e.pointerId)}
function pointerMove(e){if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;if(Math.abs(e.clientX-startX)+Math.abs(e.clientY-startY)>8)gestureMoved=true;if(Math.abs(dx)>Math.abs(dy)){yaw+=dx*.012}else{pitch=THREE.MathUtils.clamp(pitch+dy*.008,-.42,.42)}}
function pointerUp(e){if(!dragging)return;dragging=false;const dx=e.clientX-startX;if(Math.abs(dx)>55)showLook(active+(dx<0?1:-1))}
canvas.addEventListener("pointerdown",pointerDown);canvas.addEventListener("pointermove",pointerMove);canvas.addEventListener("pointerup",pointerUp);canvas.addEventListener("pointercancel",()=>dragging=false);
canvas.addEventListener("wheel",e=>{e.preventDefault();radius=THREE.MathUtils.clamp(radius+e.deltaY*.008,6.8,13.5)},{passive:false});
let pinchStart=0,pinchRadius=radius;
canvas.addEventListener("touchstart",e=>{if(e.touches.length===2){pinchStart=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);pinchRadius=radius}},{passive:true});
canvas.addEventListener("touchmove",e=>{if(e.touches.length===2&&pinchStart){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);radius=THREE.MathUtils.clamp(pinchRadius*pinchStart/Math.max(d,1),6.8,13.5)}},{passive:true});
canvas.addEventListener("touchend",()=>{pinchStart=0},{passive:true});
window.addEventListener("keydown",e=>{if(e.key==="ArrowRight")showLook(active+1);if(e.key==="ArrowLeft")showLook(active-1)});
function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}window.addEventListener("resize",resize);resize();
function animate(){requestAnimationFrame(animate);const time=performance.now()*.001;const a=yaw+Math.sin(time*.12)*.025;camera.position.set(target.x+Math.sin(a)*radius,3.0+pitch,target.z+Math.cos(a)*radius);camera.lookAt(target.x,target.y,target.z);items.forEach((it,i)=>{it.rotation.y=THREE.MathUtils.lerp(it.rotation.y,i===active?yaw*.12:0,.08)});renderer.render(scene,camera)}
showLook(0);animate();
window.addEventListener("load",()=>setTimeout(()=>document.querySelector("#loader").classList.add("done"),700));
