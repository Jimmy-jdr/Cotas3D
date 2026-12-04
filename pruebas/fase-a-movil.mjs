import assert from "node:assert/strict";
import {esMovilCAD} from "../js/taller-local.js";
for(const [userAgent,platform,maxTouchPoints,esperado] of [
 ["Mozilla/5.0 (iPhone)","iPhone",5,true],["Mozilla/5.0 (Linux; Android)","Linux",5,true],
 ["Mozilla/5.0 (Macintosh)","MacIntel",5,true],["Mozilla/5.0 (Windows NT)","Win32",10,false],
 ["Mozilla/5.0 (Macintosh)","MacIntel",0,false]
])assert.equal(esMovilCAD({userAgent,platform,maxTouchPoints}),esperado);
console.log("Detección móvil: iPhone, Android, iPad con agente de escritorio, Windows táctil y Mac.");
const {iniciarConexion}=await import("../js/taller-local.js");
import {readFile} from "node:fs/promises";
const pagina=await readFile("index.html","utf8");
const ids=[...pagina.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
const nodos=Object.fromEntries(ids.map(id=>[id,{dataset:{},hidden:false,addEventListener(){},click(){this.clicks=(this.clicks||0)+1;this.onclick?.();},scrollIntoView(){}}]));
const panel=nodos.conexionCad;
const resumen={};panel.querySelector=()=>resumen;
const compartir={};nodos.makeShare.closest=()=>compartir;
const json={click(){this.usado=true;}};
globalThis.document={getElementById:id=>nodos[id],querySelector:()=>json,addEventListener(){}};
Object.defineProperty(globalThis,"navigator",{configurable:true,value:{userAgent:"iPhone",platform:"iPhone"}});
globalThis.sessionStorage={getItem:()=>""};
globalThis.setTimeout=()=>0;
iniciarConexion(()=>"",()=>{},{});
assert.equal(nodos.accionesLocalCAD.hidden,true);
assert.equal(nodos.guiaIAEquipo.hidden,true);
assert.equal(nodos.accionesMovilCAD.hidden,false);
nodos.qrMovilCAD.click();assert.equal(nodos.makeShare.clicks,1);
nodos.copiarMovilCAD.click();assert.equal(nodos.copyShare.clicks,1);
nodos.jsonMovilCAD.click();assert.equal(json.usado,true);
console.log("Panel móvil: oculta controles locales y activa enlace, QR y exportación JSON.");
