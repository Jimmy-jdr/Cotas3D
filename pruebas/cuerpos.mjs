// Lo que mide cada cuerpo de una pieza, con su nombre. Uso: node pruebas/cuerpos.mjs
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {conjunto,medidasDeCuerpos,decirNombres} from "../js/cuerpos.js";
import {plantilla,templates} from "../js/templates.js";
import {sample} from "../js/interchange.js";
import {medir} from "../js/tarea.js";
import {cambiarBase,nueva} from "../js/libre.js";

const raiz=new URL("../",import.meta.url);globalThis.self=globalThis;self.location=new URL("js/engine.js",raiz);globalThis.fetch=async p=>new Response(await readFile(new URL(p,self.location)));
let r,rev=0;self.postMessage=d=>{r=d};await import("../js/engine.js");
const pieza=async(id,cambios={},giro=0)=>{const d=id==="libre"?{...sample(plantilla(id)),values:cambios}:sample(templates.find(t=>t.id===id));Object.assign(d.values,cambios);await self.onmessage({data:{type:"build",rev:++rev,id,values:d.values,placements:d.placements,giro}});assert.equal(r.type,"mesh",r.message);return {d,solido:{meshes:r.meshes,volumen:r.volume,medida:r.medida}}};
const dice=meshes=>medidasDeCuerpos(meshes).map(x=>decirNombres(x.nombres)+": "+x.tam.join(" × "));

{const {d,solido}=await pieza("caja");assert.deepEqual(dice(solido.meshes),["Base: 60 × 40 × 30","Tapa: 60 × 40 × 4"]);
 // Girada en la placa se mide como se ve. El criterio de tareas ya repartidas sigue midiendo el conjunto.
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
// Los criterios «Medida total» siguen midiendo lo mismo que antes: la malla, y en «Pieza nueva» el sólido sin girar.
{const {d,solido}=await pieza("casquillo"),m=medir(d,solido);assert.equal(solido.medida,undefined);assert.deepEqual([m.x,m.y,m.z],[22,21.978,12]);
 const l=await pieza("libre",{...nueva(),length:70,width:30},90);assert.deepEqual(l.solido.medida.map(x=>Math.round(x*1e4)/1e4).slice(0,2),[70,30])}
console.log("Medida de cada cuerpo con su nombre, girado como en la vista, sin cambiar lo que miden las tareas. Correcto.");
