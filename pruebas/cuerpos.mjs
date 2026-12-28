// Lo que mide cada cuerpo de una pieza, con su nombre. Uso: node pruebas/cuerpos.mjs
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {medidasDeCuerpos,decirNombres} from "../js/cuerpos.js";
import {templates} from "../js/templates.js";
import {sample} from "../js/interchange.js";
import {medir} from "../js/tarea.js";

const raiz=new URL("../",import.meta.url);globalThis.self=globalThis;self.location=new URL("js/engine.js",raiz);globalThis.fetch=async p=>new Response(await readFile(new URL(p,self.location)));
let r,rev=0;self.postMessage=d=>{r=d};await import("../js/engine.js");
const pieza=async(id,cambios={})=>{const d=sample(templates.find(t=>t.id===id));Object.assign(d.values,cambios);await self.onmessage({data:{type:"build",rev:++rev,id,values:d.values,placements:d.placements}});assert.equal(r.type,"mesh",r.message);return {d,solido:{meshes:r.meshes,volumen:r.volume,medida:r.medida}}};
const dice=(meshes,giro)=>medidasDeCuerpos(meshes,giro).map(x=>decirNombres(x.nombres)+": "+x.tam.join(" × "));

{const {d,solido}=await pieza("caja");assert.deepEqual(dice(solido.meshes),["Base: 60 × 40 × 30","Tapa: 60 × 40 × 4"]);
 // Girada en la placa se mide como se ve. El criterio de tareas ya repartidas sigue midiendo el conjunto.
 assert.deepEqual(dice(solido.meshes,90),["Base: 40 × 60 × 30","Tapa: 40 × 60 × 4"]);const m=medir(d,solido);assert.deepEqual([m.x,m.y,m.z],[132,40,30]);}
assert.deepEqual(dice((await pieza("termica")).solido.meshes),["Base de dos cámaras: 101.4 × 67 × 28","Tapa superior ventilada: 101.4 × 50 × 2","Tapa interior ESP32: 59.4 × 45.4 × 3.7"]);
// Los que miden lo mismo van juntos: seis renglones no caben en un móvil.
{const l=dice((await pieza("garita")).solido.meshes);assert.equal(l.length,2);assert.match(l[1],/^Plato 1, Plato 2, Plato 3, Plato 4 y Techo: /)}
assert.deepEqual(dice((await pieza("placa")).solido.meshes),["Placa: 45 × 30 × 4"]);
console.log("Medida de cada cuerpo con su nombre, girado como en la vista, sin cambiar lo que miden las tareas. Correcto.");
