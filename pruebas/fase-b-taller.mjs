import assert from "node:assert/strict";
import {iniciarConexion} from "../js/taller-local.js";
const nodos={},eventos={};
function nodo(){return {hidden:false,dataset:{},value:"",childNodes:[],addEventListener(n,f){this[n]=f},replaceChildren(...v){this.childNodes=v},append(...v){this.childNodes.push(...v)}}}
globalThis.document={getElementById(id){return nodos[id]??=nodo()},createElement:nodo,addEventListener(n,f){eventos[n]=f},hidden:false};
globalThis.location={origin:"https://jimmy-jdr.github.io"};
const store=()=>{const m=new Map();return {getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
globalThis.sessionStorage=store();globalThis.localStorage=store();
globalThis.window={addEventListener(){},prompt:()=>"Mi Mac",confirm:()=>true};
let siguiente;
globalThis.setTimeout=(f,n)=>{if(n===350||n===10000)siguiente=f;return n};
globalThis.clearTimeout=()=>{};
let s={id:"arandela",pieza_id:"id",revision_cad:2,values:{outer:30},cotas_cad:{outer:22}}, remoto=28,rev=3,escrituras=0;
let forzado=false;
const taller={actual:()=>s,aceptar:(id,d,antes,forzar)=>{if(!forzar&&s.values.outer!==d.valores_taller.outer)return false;forzado=forzar;s.values={...d.valores_taller};s.revision_cad=d.revision;return true;}};
globalThis.fetch=async (url,opt)=>{
 let d;if(url.endsWith("/estado"))d={version:"1.3.7",parametricas:["arandela"],emparejamiento:true};
 else if(url.endsWith("/emparejar"))d={credencial:"p1_"+"a".repeat(43)};
 else {
  const orden=JSON.parse(opt.body);
  if(orden.accion==="enviar"){assert.equal(orden.revision,rev);remoto=orden.diseno.values.outer;rev++;escrituras++;}
  d={protocolo:"1.0",revision:rev,pieza_id:s.pieza_id,valores_taller:{outer:remoto}};
 }
 return {ok:true,json:async()=>d};
};
iniciarConexion(()=>JSON.stringify(s),()=>{},taller);
nodos.codigoFreeCAD.value="sesion";await siguiente();
assert.equal(nodos.conflictoCAD?.hidden,false);
assert.equal(escrituras,0);
await nodos.conservarTaller.onclick();assert.equal(escrituras,1);assert.equal(remoto,30);
remoto=35;rev++;s.values={outer:32};eventos.visibilitychange();await siguiente();
await nodos.usarFreeCAD.onclick();assert.equal(s.values.outer,35);assert.equal(forzado,true);
await nodos.recordarTaller.onclick();
assert.match(nodos.codigoFreeCAD.value,/^p1_/);globalThis.sessionStorage=store();
iniciarConexion(()=>JSON.stringify(s),()=>{},taller);assert.match(nodos.codigoFreeCAD.value,/^p1_/);
nodos.olvidarTaller.onclick();assert.equal(nodos.codigoFreeCAD.value,"");
console.log("Conflicto en la revisión, dos elecciones, retorno a la pestaña, emparejar, reiniciar y olvidar el perfil.");
