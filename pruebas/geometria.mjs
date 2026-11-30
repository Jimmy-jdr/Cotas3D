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
const record={};
for(const t of templates){
 const d=readDesign(await readFile(new URL("ejemplos/intercambio/"+t.id+".json",root),"utf8"));
 const parts=await measure(d);
 record[t.id]=parts;
 console.log(t.id,parts.length,parts.map(p=>p.volumeMm3.toFixed(4)).join(" + "));
}
const legacy=JSON.parse(await readFile(new URL("intercambio/base-1.0.8.json",root),"utf8"));
for(const [id,parts] of Object.entries(record)){
 const original=legacy.templates[id];assert.deepEqual(parts.map(p=>p.name),original.names);
 close(parts.reduce((sum,p)=>sum+p.volumeMm3,0),original.volumeMm3,.000001);
}
const refURL=new URL("intercambio/referencias.json",root);
if(process.argv.includes("--registrar"))await writeFile(refURL,JSON.stringify(record,null,2)+"\n");
else {
 const reference=JSON.parse(await readFile(refURL,"utf8"));
 assert.deepEqual(Object.keys(record).sort(),Object.keys(reference).sort());
 for(const [id,parts] of Object.entries(record)){
   assert.equal(parts.length,reference[id].length);
   parts.forEach((p,i)=>{
     const expected=reference[id][i];assert.equal(p.name,expected.name);
     close(p.volumeMm3,expected.volumeMm3,.01,.00001);
     p.boundsMm.flat().forEach((n,j)=>close(n,expected.boundsMm.flat()[j],.001));
   });
 }
}
const nominal=id=>sample(templates.find(t=>t.id===id));
close(record.viga[0].volumeMm3,120*20*10,.000001);
close(record.casquillo[0].volumeMm3,Math.PI*(11**2-3**2)*12,.000001);
close(record.hex[0].volumeMm3,(Math.sqrt(3)/2*12**2-Math.PI*3**2)*12,.000001);
for (const [rows,cols,pitch,sink] of [[2,3,15,8],[2,3,20,8],[1,1,15,4],[1,6,35,8],[6,1,15,8]]){
 const d=nominal("placa");Object.assign(d.values,{rows,cols,pitch,sink});
 const [part]=await measure(d);const {height,bore}=d.values;
 const [r,R]=[bore/2,sink/2],depth=R-r;
 const removed=Math.PI*r*r*(height-depth)+Math.PI*depth*(r*r+r*R+R*R)/3;
 close(part.volumeMm3,rows*cols*(pitch*pitch*height-removed),.00001);
 const [lo,hi]=part.boundsMm;
 [cols*pitch,rows*pitch,height].forEach((n,i)=>close(hi[i]-lo[i],n,.001));
}
// Dos límites compatibles por plantilla. Se mantiene el resto de cotas en su valor nominal.
const extremes={casquillo:["height",1,70],arandela:["height",1,70],hex:["height",1,70],
 placa:["cols",1,6],llavero:["font",4,15],viga:["length",20,300],puente:["angle",15,65],
 escuadra:["slot",2,6],abrazadera:["tube",6,50],organizador:["cols",1,6],corredera:["gap",.1,.8],
 caja:["length",30,160],carcasa:["margin",3,25],bisagra:["height",15,50],
 engranaje:["height",3,20],termica:["air",1.5,8],garita:["count",2,7],carril:["rail",34.5,35.5],
 calibre:["height",2,8]};
for(const [id,[key,lo,hi]] of Object.entries(extremes)){
 for(const value of [lo,hi]){
  const design=nominal(id);design.values[key]=value;
  const parts=await measure(readDesign(JSON.stringify(design)));
  if(id==="garita")assert.equal(parts.length,value+2);
 }
}
console.log("38 extremos geométricos válidos.");
for (const file of ["ejemplos/carcasa-esp32.json","ejemplos/caja-esp32-dht22.json"]) {
 const d=readDesign(await readFile(new URL(file,root),"utf8")); await measure(d);
}
const step=await request({type:"step"});assert.match(await step.blob.text(),/ISO-10303-21/);
console.log("Topología y referencias verificadas. Placas analíticas, diseños heredados y exportación STEP correctos.");
