// Simulación de los eventos reales del service worker. No requiere abrir un puerto.
import vm from "node:vm";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const root=new URL("../",import.meta.url), scope="https://aula.example/Cotas3D/";
const cachesByName=new Map(), handlers={};
let online=true,networkReads=0;
async function fetchResource(req){
 if(!online)throw Error("Sin red");
 networkReads++;
 const path=new URL(req.url).pathname.slice(new URL(scope).pathname.length)||"index.html";
 return new Response(await readFile(new URL(path,root)));
}
class ScopeRequest extends Request{constructor(path,options){super(new URL(path,scope),options)}}
const caches={
 async keys(){return [...cachesByName.keys()]},
 async delete(name){return cachesByName.delete(name)},
 async open(name){
  if(!cachesByName.has(name))cachesByName.set(name,new Map());
  const entries=cachesByName.get(name);
  return {
   async addAll(requests){for(const req of requests)entries.set(req.url,await fetchResource(req))},
   async match(req){const key=typeof req==="string"?new URL(req,scope).href:req.url;return entries.get(key)?.clone()}
  };
 }
};
await caches.open("cotas-pwa-/Cotas3D/-1.0.8-old");
await caches.open("otra-aplicacion");
let activaciones=0;
const self={skipWaiting:async()=>{activaciones++},registration:{scope},clients:{claim:async()=>{}},addEventListener:(key,fn)=>handlers[key]=fn};
vm.runInNewContext(await readFile(new URL("service-worker.js",root),"utf8"),{self,caches,Request:ScopeRequest,URL,fetch:fetchResource});
async function lifecycle(name){let work;handlers[name]({waitUntil:p=>work=p});await work}
online=false;await assert.rejects(lifecycle("install"));assert.equal(activaciones,0);assert.ok(cachesByName.has("cotas-pwa-/Cotas3D/-1.0.8-old"));
online=true;await lifecycle("install");assert.equal(activaciones,1);await lifecycle("activate");
assert.ok(cachesByName.has("otra-aplicacion"));assert.ok(!cachesByName.has("cotas-pwa-/Cotas3D/-1.0.8-old"));
const {PROJECT}=await import("../js/config.js");
const key=(await caches.keys()).find(k=>k.startsWith("cotas-pwa-/Cotas3D/-"+PROJECT.version+"-"));assert.ok(key);
online=false;
async function get(path,navigation=false){
 let work;handlers.fetch({request:{method:"GET",url:new URL(path,scope).href,mode:navigation?"navigate":"cors"},respondWith:p=>work=p});
 const reply=await work;assert.ok(reply?.ok,path);return reply;
}
const before=networkReads;
for(const url of cachesByName.get(key).keys())await get(url);
const page=await (await get("./",true)).text();assert.match(page,/Para usuarios avanzados/);
const schema=await (await get("intercambio/design-1.schema.json")).json();assert.equal(schema.oneOf.length,20);
for(const file of ["vendor/replicad_single.wasm","docs/manual.pdf","descargas/Cotas3D-Actualizador-escritorio.zip","descargas/Cotas3D-FreeCAD-1.5.0.zip","descargas/Cotas3D-MCP-1.5.0.zip","docs/freecad.html","traer.html","traer.js","ejemplos/intercambio/placa.json"])assert.ok((await (await get(file)).arrayBuffer()).byteLength>0);
// Fusion y SOLIDWORKS están archivados desde la fase 1: no deben quedar en la caché sin conexión.
assert.deepEqual([...cachesByName.get(key).keys()].filter(u=>/fusion|solidworks|\/archivo\//i.test(u)),[]);
assert.equal(before,networkReads);console.log(cachesByName.get(key).size+" recursos accesibles sin red en la simulación; actualización y aislamiento de caché correctos.");
