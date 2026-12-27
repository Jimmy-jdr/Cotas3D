import assert from "node:assert/strict";
import {iniciarConexion,textoPropias} from "../js/taller-local.js";
assert.equal(textoPropias({envolvente_mm:[1,2,3]}),"");assert.equal(textoPropias(undefined),"");
assert.equal(textoPropias({operaciones_propias:["Pocket"],cuerpos_propios:["Tapa"]})," · Se conserva lo añadido en FreeCAD: Pocket, Tapa");
const nodos=Object.fromEntries(["enviarFreeCAD","codigoFreeCAD","resultadoFreeCAD","conexionCad","estadoFreeCAD","conexionCabecera","recuperarCAD"].map(id=>[id,{dataset:{},value:"",addEventListener(n,f){this[n]=f;}}]));
globalThis.document={getElementById:id=>nodos[id],addEventListener(){},hidden:false};
globalThis.location={origin:"https://jimmy-jdr.github.io"};
globalThis.sessionStorage={getItem:()=>null,setItem(){},removeItem(){}};
let sondeo;globalThis.setTimeout=(f,n)=>{if(n===350||n===10000)sondeo=f;return n;};globalThis.clearTimeout=()=>{};
let s={id:"placa",values:{pitch:15}},recibidas=0;
globalThis.fetch=async (dir,opt)=>{
 assert.equal(opt.headers.Authorization,"Bearer prueba");
 if(dir.endsWith("/estado"))return {ok:true,json:async()=>({version:"1.2.4"})};
 const req=JSON.parse(opt.body);assert.equal(req.pieza_id,s.pieza_id);assert.equal(req.protocolo,"1.0");assert.equal(req.cad,"freecad");
 if(req.accion==="enviar")assert.equal(req.diseno.values.pitch,15);
 else assert.equal(req.accion,"leer");
 return {ok:true,json:async()=>({protocolo:"1.0",cad:"freecad",pieza_id:req.pieza_id,revision:req.accion==="leer"?1:0,medidas:{envolvente_mm:[45,30,4]}})};
};
iniciarConexion(()=>JSON.stringify(s),()=>{},{
 actual:()=>s,identificar:()=>s.pieza_id="245d1541-9b26-49e4-a646-0044cd720a31",
 aceptar:(id,d)=>{assert.equal(id,s.pieza_id);s.revision_cad=d.revision;recibidas++;return true;}
});
nodos.codigoFreeCAD.value="prueba";await sondeo();await nodos.enviarFreeCAD.onclick();await sondeo();
assert.equal(recibidas,2);assert.equal(s.revision_cad,1);
console.log("Envío identificado y recepción de la revisión del adaptador correctos.");
s={id:"termica",values:{}};
await nodos.enviarFreeCAD.onclick();
assert.match(nodos.resultadoFreeCAD.textContent,/Instala el banco/);
globalThis.window={confirm:texto=>{assert.match(texto,/STEP/);return true;}};
let envios=0;
globalThis.fetch=async (url,opt)=>{
 if(url.endsWith("/estado"))return {ok:true,json:async()=>({version:"1.3.2",envio_solidos:true})};
 assert.ok(url.endsWith("/solido"));assert.equal(opt.headers["Content-Type"],"application/step");
 assert.equal(await opt.body.text(),"ISO-10303-21;");envios++;
 return {ok:true,json:async()=>({documento:"Cotas3D",solidos:3,pieza_id:"245d1541-9b26-49e4-a646-0044cd720a31"})};
};
iniciarConexion(()=>JSON.stringify(s),()=>{},{actual:()=>s,step:async()=>new Blob(["ISO-10303-21;"])});
nodos.codigoFreeCAD.value="prueba";await nodos.enviarFreeCAD.onclick();
assert.equal(envios,1);assert.match(nodos.resultadoFreeCAD.textContent,/Sólidos recibidos: 3/);

assert.match(nodos.resultadoFreeCAD.textContent,/UUID: 245d1541/);
let paso="enviar", relecturas=0;
const uuidTermica="b3f53bc1-3182-457b-b2aa-f30adf631944";
s={id:"termica",values:{wall:2,mark:""}};
globalThis.fetch=async (url,opt)=>{
 if(url.endsWith("/estado"))return {ok:true,json:async()=>({version:"1.3.3",envio_solidos:true,parametricas:["arandela","termica","placa"]})};
 assert.ok(url.endsWith("/contrato"));
 const req=JSON.parse(opt.body);assert.equal(req.pieza_id,uuidTermica);assert.equal(req.accion,paso);
 if(paso==="enviar")assert.equal(req.diseno.values.wall,2);else relecturas++;
 return {ok:true,json:async()=>({protocolo:"1.0",pieza_id:uuidTermica,revision:paso==="enviar"?0:1,valores_taller:{wall:paso==="enviar"?2:3,mark:""},medidas:{envolvente_mm:[105.4,180.2,31]}})};
};
iniciarConexion(()=>JSON.stringify(s),()=>{},{
 actual:()=>s, identificar:()=>s.pieza_id=uuidTermica,aceptar:(id,d)=>{s.values=d.valores_taller;s.revision_cad=d.revision;return true;}
});
nodos.codigoFreeCAD.value="prueba";await nodos.enviarFreeCAD.onclick();assert.equal(s.revision_cad,0);
paso="leer";await sondeo();assert.equal(relecturas,1);assert.equal(s.values.wall,3);
