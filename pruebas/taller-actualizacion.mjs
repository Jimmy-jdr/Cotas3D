import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {NOVEDADES,iniciarActualizacion} from "../js/taller-local.js";
import {PROJECT} from "../js/config.js";
const html=await readFile(new URL("../index.html",import.meta.url),"utf8");
assert.doesNotMatch(html,/id="update"|Buscar actualizaci[oó]n/);
const turno=()=>new Promise(r=>setImmediate(r));
for(const controlada of [true,false]){
 const eventos=()=>({addEventListener(nombre,fn){this[nombre]=fn}});
 const nodos={estadoUpdate:{},offline:{}};
 const doc=Object.assign(eventos(),{hidden:false,getElementById:k=>nodos[k]});
 let busquedas=0,activaciones=0,recargas=0,seguro=false;
 const reg={update:async()=>{busquedas++},waiting:{postMessage:m=>{assert.equal(m,"activate");activaciones++}}};
 const sw=Object.assign(eventos(),{controller:controlada?{}:null,ready:Promise.resolve(),register:async()=>reg});
 const nav={onLine:true,serviceWorker:sw};
 Object.assign(globalThis,{document:doc,window:eventos(),location:{reload(){recargas++}},localStorage:{getItem:()=>null,setItem(){}}});
 Object.defineProperty(globalThis,"navigator",{value:nav,configurable:true});
 iniciarActualizacion(()=>seguro);await turno();
 assert.equal(busquedas,1);assert(activaciones>=1);
 if(!controlada){sw.controllerchange();assert.equal(recargas,0);}
 nav.onLine=false;window.online();assert.equal(busquedas,1);
 nav.onLine=true;window.online();await turno();assert.equal(busquedas,2);
 doc.hidden=true;doc.visibilitychange();assert.equal(busquedas,2);
 sw.controllerchange();assert.equal(recargas,0);
 doc.hidden=false;doc.visibilitychange();assert.match(nodos.estadoUpdate.textContent,/terminar/);
 seguro=true;doc.visibilitychange();sw.controllerchange();assert.equal(recargas,1);
}
// Las novedades salen una vez a quien ya usaba la app, y nunca a quien entra por primera vez.
assert(NOVEDADES.marca.startsWith(PROJECT.version),"las novedades son de esta versión");
for(const [antes,nuevo,sale] of [["1.4.0",false,true],["1.3.7",false,true],[null,false,true],[null,true,false],[NOVEDADES.marca,false,false]]){
 const guardado=new Map(antes===null?[]:[["Cotas3D-version-vista",antes]]),nodos={estadoUpdate:{textContent:""},offline:{}};
 Object.assign(globalThis,{document:{addEventListener(){},getElementById:k=>nodos[k]},window:{addEventListener(){}},localStorage:{getItem:k=>guardado.get(k)??null,setItem:(k,v)=>guardado.set(k,v)}});
 iniciarActualizacion(()=>true,nuevo);assert.equal(nodos.estadoUpdate.textContent,sale?NOVEDADES.texto:"",antes+" "+nuevo);assert.equal(guardado.get("Cotas3D-version-vista"),NOVEDADES.marca);await turno();
}
console.log("Inicio, novedades, red, retorno, espera de edición y una sola recarga por versión.");
