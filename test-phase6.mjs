import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {templates,defaults,validate} from "./js/templates.js";
import {thermalDims} from "./js/advanced-designs.js";
import {features} from "./js/metrology.js";

async function motorDeDesarrollo() {
 const {default:init}=await import("./vendor/replicad_single.js");
 const {setOC,loadFont,measureVolume,exportSTEP}=await import("replicad");
 const {generate}=await import("./js/cad.js");
 const oc=await init({wasmBinary:await readFile(new URL("./vendor/replicad_single.wasm",import.meta.url))});
 setOC(oc);
 const font=await readFile(new URL("./vendor/DejaVuSans.ttf",import.meta.url));
 await loadFont(font.buffer.slice(font.byteOffset,font.byteOffset+font.byteLength));
 return {oc,generate,measureVolume,exportSTEP};
}
const {oc,generate,measureVolume,exportSTEP}=process.argv.includes("--fuentes")
 ? await motorDeDesarrollo()
 : await (await import("./pruebas/motor-publicado.mjs")).cargarMotorPublicado();

function model(id,changes={}){
 const t=templates.find(t=>t.id===id),v={...defaults(t),...changes};
 validate(t,v);
 return {values:v,parts:generate(id,v)};
}
for(const [id,changes] of [
 ["termica",{}],["termica",{grille:"Hexágonos",gland:"Pasacables",mark:"AULA 6",fasten:"A presión",mount:"Sin orejetas"}],
 ["termica",{grille:"Agujeros",opening:1.5,air:8}],["garita",{}],["garita",{count:2,dia:64,spacing:8}],
 ["carril",{}],["carril",{rail:34.5,gap:.1,spring:1.2}]
]){
 const {values,parts}=model(id,changes);
 assert.equal(parts.length,id==="garita"?values.count+2:id==="termica"?3:1);
 const meshes=parts.map(({name,shape})=>{
 const ex=new oc.TopExp_Explorer(shape.wrapped,oc.TopAbs_ShapeEnum.TopAbs_SOLID,oc.TopAbs_ShapeEnum.TopAbs_SHAPE);
 let solids=0;while(ex.More()){solids++;ex.Next()}ex.delete();assert.equal(solids,1,name+" debe ser un sólido continuo");
 const check=new oc.BRepCheck_Analyzer(shape.wrapped,true,false);assert.ok(check.IsValid(),name);check.delete();
 assert.ok(measureVolume(shape)>0);assert.ok(Math.abs(shape.boundingBox.bounds[0][2])<.001);
 return {name,...shape.mesh({tolerance:.08,angularTolerance:.25})};
 });
 if(id==="termica"){
 // Move the two print-oriented covers to their assembled position and check clearances.
 const {D,H}=thermalDims(values),t=values.wall;
 const upper=parts[1].shape.clone().translate(0,-D-13,0).rotate(180,[0,0,0],[1,0,0]).translate(0,D,H+t);
 const inner=parts[2].shape.clone().translate(0,-2*D-19,H-t-2);
 for(const [a,b] of [[parts[0].shape,upper],[parts[0].shape,inner],[inner,upper]]){
 const common=a.intersect(b);assert.ok(Math.abs(measureVolume(common))<1e-5,"Interferencia entre tapas y base");common.delete();
 }
 upper.delete();inner.delete();
 }
 assert.ok(features({id,values},meshes).every(f=>f.n>0&&meshes[f.part]));
 if(!Object.keys(changes).length)assert.match(await exportSTEP(parts).text(),/ISO-10303-21/);
 parts.forEach(p=>p.shape.delete());console.log(id,JSON.stringify(changes),parts.length+" sólidos válidos");
}
assert.throws(()=>model("garita",{spacing:8,skirt:8}),/ventilación/);
assert.throws(()=>model("termica",{opening:1}),/Revisa/);
