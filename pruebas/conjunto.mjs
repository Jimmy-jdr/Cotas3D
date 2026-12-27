// Genera las referencias por cuerpo con el motor exacto que utiliza el taller.
import assert from "node:assert/strict";
import {readFile,writeFile} from "node:fs/promises";
import {templates} from "../js/templates.js";
import {readDesign} from "../js/interchange.js";
const root=new URL("../",import.meta.url);
globalThis.self=globalThis;
self.location=new URL("js/engine.js",root);
globalThis.fetch=async p=>new Response(await readFile(new URL(p,self.location)));
let reply,rev=0;
self.postMessage=r=>reply=r;
await import("../js/engine.js");
async function pedir(data){
 reply=null;await self.onmessage({data:{...data,rev}});assert.equal(reply?.rev,rev);assert.notEqual(reply.type,"error",reply.message);return reply;
}
const catalogo={};
const ediciones={escuadra:["length",2],carril:["width",2],bisagra:["leaf",2],corredera:["length",2],caja:["length",2],
 termica:["boardL",2],garita:["spacing",1],engranaje:["height",2],llavero:["height",1],calibre:["height",1],carcasa:["margin",1]};
for(const t of templates){
 const d=readDesign(await readFile(new URL("ejemplos/intercambio/"+t.id+".json",root),"utf8"));
 const variantes=[["nominal",{}]]; // El máximo es el que había al registrar las referencias: esas piezas no pueden cambiar.
 if(ediciones[t.id]){
  const [k,inc]=ediciones[t.id],p=t.params.find(x=>x.id===k);
  variantes.push(["edicion",{[k]:d.values[k]+inc}],["minimo",{[k]:p.min}],["maximo",{[k]:p.antes??p.max}]);
 }
 if(t.id==="caja")variantes.push(["presion",{closure:"Pestañas",mount:"Orejetas",pcb:"Cuatro postes",window:10}],["insertos",{closure:"Tornillos",insert:"Inserto térmico",mount:"Bocallaves"}]);
 catalogo[t.id]=[];
 for(const [caso,cambios] of variantes){
  const values={...d.values,...cambios};
  readDesign(JSON.stringify({...d,values}));
  rev++;await pedir({type:"build",id:t.id,values,placements:d.placements});
  const {parts}=await pedir({type:"reference"});assert(parts.every(p=>p.solids===1&&p.valid&&p.volumeMm3>0));
  // Las referencias son anteriores a algunas cotas: con sus valores de partida, la pieza debe ser la misma.
  for(const p of t.params)if(p.nueva)delete values[p.id];
  catalogo[t.id].push({caso,values,parts,...(d.placements?{placements:d.placements}:{})});
 }
}
const f=new URL("intercambio/ensayos-1.1.4.json",root);
if(process.argv.includes("--registrar"))await writeFile(f,JSON.stringify(catalogo,null,2));
else {
 const esperado=JSON.parse(await readFile(f));
 // Solo el último redondeo del volumen varía entre motores JS y arquitecturas.
 // Todas las demás propiedades y las envolventes conservan la igualdad exacta.
 for(const [id,casos] of Object.entries(catalogo)){
   for(const [i,caso] of casos.entries())for(const [j,parte] of caso.parts.entries()){
     const ref=esperado[id][i].parts[j].volumeMm3;
     assert.ok(Math.abs(parte.volumeMm3-ref)<=4*Number.EPSILON*Math.max(1,Math.abs(ref)),id+" · "+caso.caso+" · volumen "+j);
     parte.volumeMm3=ref;
   }
 }
 assert.deepEqual(catalogo,esperado);
}
console.log(rev+" casos de la PWA verificados por cuerpo.");
