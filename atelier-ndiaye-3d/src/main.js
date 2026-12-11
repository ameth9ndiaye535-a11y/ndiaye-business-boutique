const products=[
 {name:"ROBE SIGNATURE",kind:"01 / COLLECTION FEMME",description:"Une silhouette fluide, une présence affirmée.",src:"https://cdn.mint.gg/owned-artifacts/4e606beab9d362d2e168044ae719814c7a24a24eb2efe9a469495f15ca1cadca",alt:"Robe longue noire 3D"},
 {name:"T-SHIRT ESSENTIEL",kind:"02 / LES ESSENTIELS",description:"Une coupe nette, un tombé naturel, un essentiel revisité.",src:"https://cdn.mint.gg/owned-artifacts/cbb2d83b9a9acd503f112b4db30610a09d88b076d9e725836ec780e280159620",alt:"T-shirt blanc sur cintre 3D"},
 {name:"PULL TEXTURÉ",kind:"03 / MAILLE & CONFORT",description:"Volume décontracté, capuche généreuse et détails de maille.",src:"https://cdn.mint.gg/owned-artifacts/7fdc203b233689a85f3f0ab14a696555c18b2040d152a119bb54bb93e9efc8e8",alt:"Sweat à capuche blanc 3D"},
 {name:"BODY SCULPTANT",kind:"04 / SILHOUETTE",description:"Une ligne ajustée et une coupe près du corps.",src:"https://cdn.mint.gg/owned-artifacts/a148074362f66b707b09d9fcd5e9e734dfb7c44937d320f3bff5160fc3f881b0",alt:"Haut ajusté blanc 3D"}
];
const viewer=document.querySelector("#garment-viewer");
const name=document.querySelector("#product-name");
const kicker=document.querySelector("#product-kicker");
const description=document.querySelector("#product-description");
const count=document.querySelector("#product-count");
const trackItems=[...document.querySelectorAll(".track-item")];
let active=0,locked=false;
function selectProduct(index){
 if(locked)return;
 active=(index+products.length)%products.length;
 const item=products[active];
 locked=true;
 viewer.classList.add("changing");
 window.setTimeout(()=>{
  viewer.src=item.src;
  viewer.alt=item.alt;
  name.textContent=item.name;
  kicker.textContent=item.kind;
  description.textContent=item.description;
  count.textContent=String(active+1).padStart(2,"0");
  trackItems.forEach((button,i)=>{button.classList.toggle("active",i===active);button.setAttribute("aria-pressed",i===active?"true":"false")});
  viewer.cameraOrbit="0deg 75deg 2.8m";
  viewer.fieldOfView="28deg";
  viewer.classList.remove("changing");
  locked=false;
 },180);
}
document.querySelector("#previous").addEventListener("click",()=>selectProduct(active-1));
document.querySelector("#next").addEventListener("click",()=>selectProduct(active+1));
trackItems.forEach(button=>button.addEventListener("click",()=>selectProduct(Number(button.dataset.index))));
window.addEventListener("keydown",event=>{if(event.key==="ArrowRight")selectProduct(active+1);if(event.key==="ArrowLeft")selectProduct(active-1)});
viewer.addEventListener("load",()=>{viewer.cameraTarget="auto";viewer.cameraOrbit="0deg 75deg auto";});
window.addEventListener("load",()=>window.setTimeout(()=>document.querySelector("#preloader").classList.add("hide"),650));
