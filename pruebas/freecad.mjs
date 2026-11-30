// Compara las entradas del complemento FreeCAD con el motor OpenCascade de la PWA.
import assert from "node:assert/strict";
import {readFile,readdir} from "node:fs/promises";
import {readDesign} from "../js/interchange.js";
const root=new URL("../",import.meta.url);
const cad=new URL("complementos/freecad/Cotas3D/",root);
async function leer(url){return readFile(url,"utf8")}
const mediciones={};
const referencia=JSON.parse(await leer(new URL("pruebas/referencia.json",cad)));
assert.equal(await leer(new URL("cotas3d_fc/design-1.schema.json",cad)),await leer(new URL("intercambio/design-1.schema.json",root)));
globalThis.self=globalThis;
self.location=new URL("js/engine.js",root);
globalThis.fetch=async path=>new Response(await readFile(new URL(path,self.location)));
let respuesta,rev=0;
self.postMessage=dato=>respuesta=dato;
await import("../js/engine.js");
async function pedir(data){
 respuesta=null;await self.onmessage({data:{...data,rev}});assert.equal(respuesta?.rev,rev);assert.notEqual(respuesta.type,"error",respuesta.message);return respuesta;
}
function volumen(id,v){
 if(id==="abrazadera"){
  const r=v.tube/2+v.gap,R=r+v.wall,a=.55*r;
  const franja=q=>q*q*Math.asin(a/q)+a*Math.sqrt(q*q-a*a);
  return v.width*(Math.PI*(R**2-r**2)-franja(R)+franja(r));
 }
 if(id==="puente")return 10*((8+v.span)*(v.height+4)-v.span*v.height+v.height*Math.tan(v.angle*Math.PI/180)*(2+v.height/2));
 if(id==="organizador"){
  const libre=(l,n)=>Array.from({length:n},(_,i)=>Math.max(0,l/n-(i===0?v.wall:v.wall/2)-(i+1===n?v.wall:v.wall/2))).reduce((a,b)=>a+b,0);
  return v.length*v.width*v.height-libre(v.length,v.cols)*libre(v.width,v.rows)*(v.height-v.wall);
 }
 if(id==="viga")return v.length*v.width*v.height;
 const r=v.bore/2;
 if(id==="placa"){
  const R=v.sink/2,z=R-r;
  return v.cols*v.rows*(v.pitch**2*v.height-Math.PI*(r*r*(v.height-z)+z*(R*R+R*r+r*r)/3));
 }
 const area=id==="hex"?Math.sqrt(3)*v.flat**2/2:Math.PI*v.outer**2/4;
 return (area-Math.PI*r*r)*v.height;
}
for(const sub of ["ejemplos","pruebas/extremos"]){
 const dir=new URL(sub+"/",cad);
 for(const file of await readdir(dir)){
  const datos=await leer(new URL(file,dir)), d=readDesign(datos), v=d.values;
  const anterior=JSON.parse(datos);delete anterior.units;delete anterior.templateRevision;
  assert.deepEqual(readDesign(JSON.stringify(anterior)).values,v);
  rev++;await pedir({type:"build",id:d.id,values:v});
  const {parts}=await pedir({type:"reference"});
  assert.equal(parts.length,1);assert.equal(parts[0].valid,true);assert.equal(parts[0].solids,1);
  mediciones[file]={volumen:parts[0].volumeMm3,envolvente:parts[0].boundsMm};
  const vol=volumen(d.id,v),tol=Math.max(.01,vol*.00001);
  assert.ok(Math.abs(parts[0].volumeMm3-vol)<=tol,file);
  if(sub==="ejemplos")assert.ok(Math.abs(referencia[file.slice(0,-5)]-vol)<=tol,file);
 }
}
for(const file of await readdir(new URL("pruebas/invalidos/",cad))){
 const s=await leer(new URL("pruebas/invalidos/"+file,cad));assert.throws(()=>readDesign(s));
}
console.log(rev+" sólidos PWA válidos, volúmenes, 2 generaciones de JSON y entradas erróneas comprobados.");

const medidas=new URL("pruebas/medidas-pwa.json",cad);
if(process.argv.includes("--registrar")){
 const {writeFile}=await import("node:fs/promises");
 await writeFile(medidas,JSON.stringify(mediciones,null,2)+"\n");
}else assert.deepEqual(mediciones,JSON.parse(await leer(medidas)));
