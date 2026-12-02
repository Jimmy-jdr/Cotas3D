import assert from "node:assert/strict";
import {iniciarConexion} from "../js/taller-local.js";
const elementos = {};
for (const id of ["enviarFreeCAD","codigoFreeCAD","resultadoFreeCAD","conexionCad","estadoFreeCAD","conexionCabecera"]) {
  elementos[id]={dataset:{},open:true,value:"",addEventListener(nombre,fn){this[nombre]=fn;}};
}
globalThis.document={getElementById:id=>elementos[id],addEventListener(){}};
globalThis.location={origin:"https://jimmy-jdr.github.io"};
const almacen=new Map([["cotas3d-freecad-sesion","prueba"]]);
globalThis.sessionStorage={getItem:k=>almacen.get(k),setItem:(k,v)=>almacen.set(k,v),removeItem:k=>almacen.delete(k)};
let resultado=200, solicitudes=0;
globalThis.fetch=async (url,opciones)=>{
  solicitudes++;
  assert(url.endsWith("/estado") && !opciones.method);
  return {ok:resultado===200,status:resultado};
};
let proximo;
globalThis.setTimeout=(fn,ms)=>{if(ms!==4000) proximo=fn; return ms;};
globalThis.clearTimeout=()=>{};
iniciarConexion(()=>{throw Error("El diagnóstico intentó enviar una placa");});
await proximo();
assert.equal(elementos.estadoFreeCAD.dataset.estado,"activa");
resultado=401;
await proximo();
assert(!almacen.size && elementos.estadoFreeCAD.dataset.estado==="error");
resultado=200;
elementos.codigoFreeCAD.value="nuevo";
elementos.codigoFreeCAD.input();
await proximo();
assert.equal(almacen.get("cotas3d-freecad-sesion"),"nuevo");
const previas=solicitudes;
elementos.conexionCad.open=false;
elementos.conexionCad.toggle();await proximo();
assert.equal(solicitudes,previas+1);assert.equal(elementos.conexionCabecera.textContent,"FreeCAD · Conectado");
console.log("Correcto: diagnóstico, restauración de pestaña, caducidad y recuperación sin reenvíos.");
