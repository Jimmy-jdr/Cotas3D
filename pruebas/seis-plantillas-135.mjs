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
const {execFileSync}=await import("node:child_process");
const {fileURLToPath}=await import("node:url");
const casos=JSON.parse(execFileSync(process.env.PYTHON || "python3",["-B",fileURLToPath(new URL("./seis-plantillas-135.py",import.meta.url))]));
for(const c of casos){
 const parts=await measure({...sample(templates.find(t=>t.id===c.id)),values:c.values});
 assert.equal(parts.length,c.esperado.solidos);
 close(parts[0].volumeMm3,c.esperado.volumen_mm3,.01,.00001);
 const union=[0,1,2].map(i=>Math.max(...parts.map(p=>p.boundsMm[1][i]))-Math.min(...parts.map(p=>p.boundsMm[0][i])));
 union.forEach((v,i)=>close(v,c.esperado.envolvente_mm[i],.01));
 parts.forEach((p,j)=>p.boundsMm[1].forEach((v,i)=>close(v-p.boundsMm[0][i],c.esperado.cuerpos_mm[j][i],.01)));
 console.log(c.id,union.map(n=>n.toFixed(2)).join(" × "),parts.length+" cuerpos");
}
