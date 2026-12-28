// Lo que mide cada cuerpo de una pieza, con su nombre. Uso: node pruebas/cuerpos.mjs
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {conjunto,medidasDeCuerpos,decirNombres} from "../js/cuerpos.js";
import {plantilla,templates} from "../js/templates.js";
import {sample} from "../js/interchange.js";
import {comprobar,leerTarea,medir} from "../js/tarea.js";
import {cambiarBase,nueva} from "../js/libre.js";

const raiz=new URL("../",import.meta.url);globalThis.self=globalThis;self.location=new URL("js/engine.js",raiz);globalThis.fetch=async p=>new Response(await readFile(new URL(p,self.location)));
let r,rev=0;self.postMessage=d=>{r=d};await import("../js/engine.js");
const pieza=async(id,cambios={},giro=0)=>{const d=id==="libre"?{...sample(plantilla(id)),values:cambios}:sample(templates.find(t=>t.id===id));Object.assign(d.values,cambios);await self.onmessage({data:{type:"build",rev:++rev,id,values:d.values,placements:d.placements,giro}});assert.equal(r.type,"mesh",r.message);return {d,solido:{meshes:r.meshes,volumen:r.volume,medida:r.medida}}};
const dice=meshes=>medidasDeCuerpos(meshes).map(x=>decirNombres(x.nombres)+": "+x.tam.join(" × "));

{const {d,solido}=await pieza("caja");assert.deepEqual(dice(solido.meshes),["Base: 60 × 40 × 30","Tapa: 60 × 40 × 4"]);
 // Girada en la placa se mide como se ve. El criterio de las tareas mide el conjunto.
 assert.deepEqual(dice((await pieza("caja",{},90)).solido.meshes),["Base: 40 × 60 × 30","Tapa: 40 × 60 × 4"]);assert.deepEqual(conjunto(solido.meshes),[132,40,30]);const m=medir(d,solido);assert.deepEqual([m.x,m.y,m.z],[132,40,30]);}
assert.deepEqual(dice((await pieza("termica")).solido.meshes),["Base de dos cámaras: 101.4 × 67 × 28","Tapa superior ventilada: 101.4 × 50 × 2","Tapa interior ESP32: 59.4 × 45.4 × 3.7"]);
// Los que miden lo mismo van juntos: seis renglones no caben en un móvil.
{const l=dice((await pieza("garita")).solido.meshes);assert.equal(l.length,2);assert.match(l[1],/^Plato 1, Plato 2, Plato 3, Plato 4 y Techo: /)}
assert.deepEqual(dice((await pieza("placa")).solido.meshes),["Placa: 45 × 30 × 4"]);
// Lo redondo se mide en el sólido, no en su malla, que se queda unas centésimas corta. También girado.
assert.deepEqual(dice((await pieza("casquillo")).solido.meshes),["casquillo: 22 × 22 × 12"]);
for(const giro of [30,45,90])assert.deepEqual(dice((await pieza("casquillo",{},giro)).solido.meshes),["casquillo: 22 × 22 × 12"]);
assert.deepEqual(dice((await pieza("viga",{},45)).solido.meshes).map(x=>x.replace(/.*: /,"")),["98.99 × 98.99 × 10"]);
assert.deepEqual(dice((await pieza("garita")).solido.meshes).map(x=>x.replace(/.*: /,"")),["56 × 56 × 4.2","72 × 72 × 10"]);
assert.ok(dice((await pieza("calibre")).solido.meshes).some(x=>x.endsWith("5 × 5 × 11")));
assert.deepEqual(conjunto((await pieza("libre",cambiarBase(nueva(),"Cilindro"))).solido.meshes).slice(0,2),[50,50]);
// Los criterios «Medida total» miden el sólido sin girar, con dos decimales, en todas las tareas: lo mismo que dice la tarjeta.
for(const t of templates)for(const giro of [0,30]){const {d,solido}=await pieza(t.id,t.id==="libre"?{...nueva(),...cambiarBase(nueva(),"Hexágono")}:{},giro),recta=giro?(await pieza(t.id,t.id==="libre"?{...nueva(),...cambiarBase(nueva(),"Hexágono")}:{})).solido:solido,m=medir(d,solido);
 assert.deepEqual([m.x,m.y,m.z],conjunto(recta.meshes),t.id+", girada "+giro+"°");for(const k of ["x","y","z"])assert.equal(m[k],Math.round(m[k]*100)/100,t.id+": dos decimales");
 // La malla nunca mide más, y solo se queda corta lo que permite su tolerancia.
 const malla=[0,1,2].map(k=>{let a=1/0,b=-1/0;for(const {vertices:v} of recta.meshes)for(let i=k;i<v.length;i+=3){if(v[i]<a)a=v[i];if(v[i]>b)b=v[i]}return b-a});["x","y","z"].forEach((k,j)=>assert(m[k]>=malla[j]-.006&&m[k]<=malla[j]+.11,t.id+" en "+k+": "+m[k]+" y la malla "+malla[j]))}
{const {d,solido}=await pieza("casquillo"),m=medir(d,solido);assert.deepEqual([m.x,m.y,m.z],[22,22,12]);
 const t=(op,valor)=>comprobar(leerTarea({format:"cotas3d-tarea-1",titulo:"Casquillo",enunciado:"Mide el casquillo.",pieza:"casquillo",criterios:[{tipo:"medida",que:"y",op,valor,puntos:1}],preguntas:[]}),"1",d,{...m,soporte:0,cabe:true})[0];
 assert.deepEqual([t(">=",22).ok,t("<=",22).ok,t("=",22).ok,t("<=",21.99).ok],[true,true,true,false]);assert.match(t(">=",22).ahora,/^22.mm$/)}
{const {d,solido}=await pieza("libre",cambiarBase(nueva(),"Hexágono"));assert.equal(medir(d,solido).x,46.19)}
console.log("Medida exacta de cada cuerpo con su nombre, girado como en la vista, y la misma en los criterios de las tareas. Correcto.");
