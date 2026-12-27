// Diseños al azar de «Pieza nueva» con lo que responde el Taller, para comparar con el banco de FreeCAD.
// Uso: node pruebas/pieza-nueva-casos.mjs SEMILLA SECUENCIAS PASOS REGLAS
import {execFileSync} from "node:child_process";
import * as L from "../js/libre.js";
import {validate,plantilla} from "../js/templates.js";
const [semilla,secuencias,pasos,reglas]=process.argv.slice(2).map(Number);
let h=semilla>>>0;const azar=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const entre=(a,b)=>Math.round((a+azar()*(b-a))*10)/10,uno=l=>l[Math.floor(azar()*l.length)];
export const mensaje=v=>{try{validate(plantilla("libre",v),v);return null}catch(e){return e.message}};
const agitar=(v,p)=>p.choices?uno(p.choices):p.step===1?Math.round(p.min+azar()*(Math.min(p.max,6)-p.min)):entre(p.min,p.id==="height"?20:Math.min(p.max,/depth|sink|_d$|R$/.test(p.id)?8:/opening|bar/.test(p.id)?6:60));
function base(){
 const v=L.cambiarBase(L.nueva(),uno(["Placa","Placa","Cilindro"]));
 for(const k of ["length","width","outer"])if(k in v)v[k]=entre(20,120);
 v.height=entre(1,15);
 for(const k of ["corner","top","bottom"])if(k in v){const previo={...v};v[k]=uno(["Sin borde","Redondeo","Chaflán"]);v[k+"R"]=entre(.3,k==="corner"?10:4);if(mensaje(v))Object.assign(v,previo)}
 return v;
}
function variar(v){
 const n=L.numeros(v),que=azar();
 if(que<.3&&n.length<5)return L.anadir(v,uno(["Taladro","Taladro","Hueco","Rejilla"])).values;
 if(que<.4&&n.length)return L.quitar(v,uno(n));
 if(que<.45)return L.cambiarBase(v,v.base==="Placa"?"Cilindro":"Placa");
 const nuevo={...v};
 for(const p of [...L.parametros(v)].filter(p=>p.id!=="base"&&!p.id.endsWith("_type")&&L.interviene(v,p.id)).sort(()=>azar()-.5).slice(0,1+Math.floor(azar()*3)))nuevo[p.id]=agitar(v,p);
 return nuevo;
}
// Lleva una cota de los bordes a su máximo, que es donde se rompería la pieza.
function apurar(v){
 const libres=["corner","top","bottom"].filter(k=>v[k]&&v[k]!=="Sin borde");if(!libres.length)return v;
 const k=uno(libres)+"R";let x={...v};
 for(let r=v[k];r<=60;r=Math.round((r+.1)*10)/10){const y={...v,[k]:r};if(mensaje(y))break;x=y}
 return x;
}
// Todas las opciones deben salir a menudo: la mitad de las veces, una operación nueva llega con las suyas al azar.
function sortear(v){
 const n=L.numeros(v).at(-1);if(!n||azar()<.5)return v;
 const x={...v};for(const p of L.parametros(v))if(p.id.startsWith("op"+n+"_")&&p.choices&&!p.id.endsWith("_type"))x[p.id]=uno(p.choices);
 // Medidas pequeñas y posiciones dentro de la cara, para que quepa en cualquier colocación.
 const pon=(id,a,b)=>{const c="op"+n+"_"+id;if(c in x)x[c]=entre(a,b)},[lx,ly]=v.base==="Placa"?[v.length,v.width]:[0,0];
 const amplio=v.base==="Placa"?0:v.outer*.25;
 pon("d",2,6);pon("sink",6.5,9);pon("depth",.4,v.height);pon("margin",5,12);pon("w",3,12);pon("l",3,12);pon("opening",.8,3);pon("bar",.8,3);
 pon("x",amplio?-amplio:lx*.2,amplio||lx*.8);pon("y",amplio?-amplio:ly*.2,amplio||ly*.8);pon("pcd",v.base==="Cilindro"?v.outer*.4:20,v.base==="Cilindro"?v.outer*.7:30);
 return x;
}
const valida=v=>{for(let i=0;i<400;i++){const x=sortear(variar(v));if(JSON.stringify(x)!==JSON.stringify(v)&&!mensaje(x)&&L.totalAgujeros(x)<=60)return x}return v};
// Cada secuencia empieza con una combinación asignada, y se sortean medidas hasta que cabe.
const combos=[["Placa","Taladro","Centrado"],["Placa","Hueco","En las esquinas"],["Cilindro","Taladro","En círculo"],["Placa","Rejilla","Desde los bordes"],["Cilindro","Hueco","Desde el centro"],["Placa","Taladro","En las esquinas"],
 ["Cilindro","Rejilla","Desde el centro"],["Placa","Hueco","Desde los bordes"],["Cilindro","Taladro","Desde el centro"],["Placa","Rejilla","Centrado"],["Placa","Taladro","Desde los bordes"],["Cilindro","Hueco","Centrado"],["Cilindro","Rejilla","Centrado"]];
function arranque(i){
 const [b,tipo,place]=combos[i%combos.length];
 for(let k=0;k<20000;k++){
  let v=base();if(v.base!==b)continue;
  v=L.anadir(v,tipo).values;let x;do x=sortear(v);while(x===v);
  const n=L.numeros(x).at(-1);x["op"+n+"_place"]=place;
  // Las opciones de dos valores se alternan, para que ninguna dependa de la suerte.
  L.CATALOGO.operaciones[tipo].filter(p=>p.choices&&p.id!=="place").forEach((p,j)=>x["op"+n+"_"+p.id]=p.choices[(i+(semilla>>j))%p.choices.length]);
  for(const c of ["cols","rows"])if("op"+n+"_"+c in x&&azar()<.4){x["op"+n+"_"+c]=2+Math.floor(azar()*2);x["op"+n+"_p"+(c==="cols"?"x":"y")]=entre(10,18)}
  if(!mensaje(x)&&L.totalAgujeros(x)<=60)return x;
 }
 throw Error("Sin medidas válidas para "+combos[i%combos.length]);
}
const listas=Array.from({length:secuencias},(_,i)=>{
 let v=i%4===3?apurar(arranque(i)):arranque(i);
 const lista=[v];for(let i=1;i<pasos;i++)lista.push(v=valida(v));return lista});
const casos=listas.flat().map(values=>({id:"libre",values}));
const medidas=casos.length?JSON.parse(execFileSync(process.execPath,["pruebas/motor-aislado.mjs","js/engine.js"],{input:JSON.stringify(casos),maxBuffer:1e8})):[];
let v=base();
const revisar=Array.from({length:reglas},()=>{let x=variar(v);if(azar()<.3)x=variar(x);
 if(azar()<.04){const p=uno(L.parametros(x).filter(p=>!p.choices));x={...x,[p.id]:uno([p.min-1,p.max+1,p.step===1?2.5:p.min-.1])}}const m=mensaje(x);if(!m||azar()<.02)v=m?base():x;return {values:x,mensaje:m}});
// Con bastantes diseños, ninguna opción puede quedarse sin probar.
if(secuencias*pasos>=60){
 const vistas=new Set(listas.flat().flatMap(v=>L.parametros(v).filter(p=>p.choices&&L.interviene(v,p.id)).map(p=>p.id.replace(/^op\d+_/,v["op"+p.n+"_type"]+".")+"="+v[p.id])));
 const faltan=[["Taladro",["Centrado","Desde los bordes","Desde el centro","En las esquinas","En círculo"]],["Hueco",["Centrado","Desde los bordes","Desde el centro","En las esquinas"]],["Rejilla",["Centrado","Desde los bordes","Desde el centro"]]].flatMap(([t,l])=>l.map(x=>t+".place="+x))
  .concat(Object.entries(L.CATALOGO.operaciones).flatMap(([t,ps])=>ps.filter(p=>p.choices&&p.id!=="place").flatMap(p=>p.choices.map(c=>t+"."+p.id+"="+c)))).filter(x=>!vistas.has(x));
 if(faltan.length)throw Error("Opciones sin probar: "+faltan.join(", "));
}
console.log(JSON.stringify({listas,medidas,reglas:revisar}));
