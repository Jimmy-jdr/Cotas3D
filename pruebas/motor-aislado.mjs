// Construye diseños con un motor concreto en un proceso aislado.
// Uso: node pruebas/motor-aislado.mjs ruta/a/js/engine.js < casos.json
// Cada caso es {id, values, placements?}. Escribe en la salida estándar un JSON con una medida por caso.
// El motor necesita ../vendor/ junto a su carpeta js/, como en la web y en el banco de FreeCAD.
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
if(!process.argv[2])throw Error("Indica la ruta de js/engine.js.");
let entrada="";
for await(const bloque of process.stdin)entrada+=bloque;
const casos=JSON.parse(entrada);
globalThis.self=globalThis;
self.location=pathToFileURL(resolve(process.argv[2]));
globalThis.fetch=async url=>new Response(await readFile(new URL(url,self.location)));
let respuesta;
self.postMessage=d=>{respuesta=d};
// El motor escribe avisos de la fuente y de OpenCascade; la salida estándar queda para el JSON.
const escribir=process.stdout.write.bind(process.stdout);
process.stdout.write=()=>true;
console.log=console.warn=console.info=()=>{};
await import(self.location.href);
let rev=0;
async function pedir(datos){
 respuesta=undefined;
 await self.onmessage({data:datos});
 return respuesta;
}
const medidas=[];
for(const caso of casos){
 rev++;
 const construccion=await pedir({...caso,rev,type:"build"});
 if(construccion.type==="error"){medidas.push({error:construccion.message});continue;}
 const referencia=await pedir({type:"reference",rev});
 if(referencia.type==="error"){medidas.push({error:referencia.message});continue;}
 medidas.push({parts:referencia.parts.map(({name,solids,valid,volumeMm3,boundsMm})=>({name,solids,valid,volumeMm3,boundsMm}))});
}
escribir(JSON.stringify(medidas));
