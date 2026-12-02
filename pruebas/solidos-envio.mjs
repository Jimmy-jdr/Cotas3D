// Ejecutar desde la raíz del ZIP. Sólo usa Node y los recursos CAD publicados.
import assert from "node:assert/strict";
import {readFile,writeFile} from "node:fs/promises";
import {templates} from "../js/templates.js";
import {sample,readDesign} from "../js/interchange.js";
const root=new URL("../",import.meta.url);
globalThis.self=globalThis;
self.location=new URL("js/engine.js",root);
globalThis.fetch=async path=>new Response(await readFile(new URL(path,self.location)));
let reply,revision=0;
self.postMessage=data=>{reply=data};
await import("../js/engine.js");
async function request(data) {
  reply=undefined;
  await self.onmessage({data:{...data,rev:revision}});
  assert.equal(reply?.rev,revision); assert.notEqual(reply.type,"error",reply.message);
  return reply;
}
function close(a,b,abs,relative=0) {
  assert.ok(Math.abs(a-b)<=Math.max(abs,Math.abs(b)*relative),a+" frente a "+b);
}
async function measure(design) {
  revision++;
  const mesh=await request({type:"build",id:design.id,values:design.values,placements:design.placements});
  const {parts}=await request({type:"reference"});
  assert.equal(parts.length,mesh.meshes.length);
  for(const part of parts){
    assert.equal(part.solids,1,part.name);assert.equal(part.valid,true,part.name);
    assert.ok(part.volumeMm3>0 && part.boundsMm.flat().every(Number.isFinite));
  }
  close(parts.reduce((v,p)=>v+p.volumeMm3,0),mesh.volume,1e-6);
  return parts;
}
for (const plantilla of templates) {
 const diseno=sample(plantilla);
 const medidas=await measure(diseno);
 const {blob}=await request({type:"step"});
 const texto=await blob.text();
 assert.match(texto,/^ISO-10303-21;/);
 assert.match(texto,/END-ISO-10303-21;/);
 assert.ok(blob.size<64*1024*1024);
 console.log(plantilla.id,medidas.length,blob.size);
}
