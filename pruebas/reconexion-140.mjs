import assert from "node:assert/strict";
import {iniciarConexion} from "../js/taller-local.js";
const nodos = new Map(), temporizadores = new Map();
const perfil = "p1_" + "a".repeat(43);
let proximo = 0, intentos = 0;
globalThis.setTimeout = (f,ms) => {temporizadores.set(++proximo,{f,ms}); return proximo};
globalThis.clearTimeout = id => temporizadores.delete(id);
globalThis.localStorage = {getItem:()=>perfil};
globalThis.sessionStorage = {getItem:()=>"caducada",removeItem(){}};
globalThis.location = {origin:"https://jimmy-jdr.github.io"};
globalThis.window = {addEventListener(){}};
globalThis.document = {hidden:false,addEventListener(){},getElementById(id){
  if (!nodos.has(id)) nodos.set(id,{dataset:{},addEventListener(){},value:""});
  return nodos.get(id);
}};
globalThis.fetch = async (url,opt) => {
  intentos++;
  if (intentos===1) return {ok:false,status:401};
  assert.equal(opt.headers.Authorization,"Bearer "+perfil);
  if(intentos<=3) throw Error("Corte simulado");
  return {ok:true};
};
iniciarConexion(()=>"{}",()=>{});
for (const espera of [350,2000,5000,10000]){
 const item=[...temporizadores].find(([,t])=>t.ms===espera);
 assert.ok(item);temporizadores.delete(item[0]);await item[1].f();
}
assert.equal(nodos.get("codigoFreeCAD").value,perfil);
assert.equal(nodos.get("estadoFreeCAD").dataset.estado,"activa");
console.log("Perfil recuperado tras expirar el código. Reconexión con espera creciente correcta.");
