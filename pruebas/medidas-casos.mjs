// Cada plantilla con todo lo que le da tamaño al máximo de una impresora. Lo usan medidas.mjs y medidas.py.
// Uso: node pruebas/medidas-casos.mjs IMPRESORA   (escribe los diseños en JSON)
import {pathToFileURL} from "node:url";
import {beds,sample,validateDesign} from "../js/interchange.js";
import {anadir} from "../js/libre.js";
import {maximo,tamanos} from "../js/medidas.js";
import {plantilla,templates} from "../js/templates.js";

export const diseno=(id,cambios={},plate="X1 / P1",rotation=0)=>{const s=sample(plantilla(id));return {...s,plate,bed:beds[plate],rotation,values:{...s.values,...cambios}}};
export const cota=(id,k,d)=>plantilla(id,d.values).params.find(p=>p.id===k);
const INTERIORES={caja:{pitchX:200,pitchY:200,stand:40,window:100,windowH:60},casquillo:{bore:200},placa:{cols:8,rows:8,bore:12,sink:20},hex:{bore:150},carcasa:{stand:30},organizador:{cols:8,rows:7}};
const TAMANO=["outer","flat","pitch","length","width","height","tube","margin","headroom","leaf","boxH","dia","font"];
// Mayor valor sin girar la pieza: llena la cama en los dos ejes, en vez de cruzarla en diagonal.
function alineado(p,d){
 const cabe=x=>tamanos(d.id,{...d.values,[p.id]:x},d.placements).every(q=>q.s.every((m,k)=>m<=d.bed[k]+1e-6));
 let x=maximo(p,d);while(x>p.min&&!cabe(x))x=Math.round((x-p.step)*1e6)/1e6;return x;
}
export function grande(id,plate){
 let d=diseno(id,plate==="A1 mini"?{}:INTERIORES[id],plate);
 for(const p of plantilla(id,d.values).params)if(p.antes!==undefined&&TAMANO.includes(p.id))d={...d,values:{...d.values,[p.id]:alineado(p,d)}};
 return validateDesign(d);
}
// Una «Pieza nueva» del tamaño de la cama con operaciones lejos del origen.
export function libreGrande(plate){
 let d=diseno("libre",{},plate),[x,y]=d.bed,v={base:"Caja abierta"};
 for(const p of plantilla("libre",v).params.slice(1))v[p.id]=p.value;
 Object.assign(v,{length:x,width:y,height:d.bed[2],wall:3,floor:3});
 v=anadir(v,"Taladro").values;Object.assign(v,{op1_place:"En las esquinas",op1_margin:40,op1_d:12});
 v=anadir(v,"Hueco").values;Object.assign(v,{op2_face:"Frontal",op2_w:x-60,op2_l:60,op2_place:"Desde los bordes",op2_x:x/2,op2_y:d.bed[2]-60});
 return validateDesign({...d,values:v});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 console.log(JSON.stringify([...templates.map(t=>grande(t.id,process.argv[2])),libreGrande(process.argv[2])]));
