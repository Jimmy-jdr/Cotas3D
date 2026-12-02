import assert from "node:assert/strict";
import {templates} from "../js/templates.js";
import {sample,validateDesign} from "../js/interchange.js";
import {checkComponent,firstPlacement} from "../js/catalog.js";
function rechazo(id,cambios,campos,patron){
 const d=sample(templates.find(t=>t.id===id));Object.assign(d.values,cambios);
 assert.throws(()=>validateDesign(d),e=>campos.every(k=>e.campos?.includes(k))&&patron.test(e.message));
}
for(const t of templates)for(const p of t.params){
 if(typeof p.value==="number"){
  rechazo(t.id,{[p.id]:p.max+1},[p.id],/intervalo/);rechazo(t.id,{[p.id]:NaN},[p.id],/número/);
  if(p.step===1)rechazo(t.id,{[p.id]:p.min+.5},[p.id],/entero/);
 }else if(p.choices)rechazo(t.id,{[p.id]:"?"},[p.id],/Elige/);
}
for(const args of [
 ["placa",{sink:3},["sink","bore"],/3 mm.*4 mm/],["placa",{sink:15},["sink","pitch"],/15 mm/],
 ["placa",{sink:12},["sink","height"],/4 mm.*4 mm/],["casquillo",{bore:22},["bore","outer"],/22 mm/],
 ["hex",{bore:12},["bore","flat"],/12 mm/],["llavero",{text:"?"},["text"],/1 a 12/],
 ["llavero",{height:1,depth:1,mode:"Grabado"},["depth","height"],/1 mm/],
 ["termica",{mark:"!"},["mark"],/12/],["termica",{stand:3,usbZ:1,usbH:10},["usbH","stand"],/0,8/],
 ["garita",{spacing:8,skirt:8},["spacing","skirt"],/ventilación/],
 ["caja",{pcb:"Cuatro postes",pitchX:100},["pitchX"],/100 mm/],
 ["caja",{pcb:"Cuatro postes",pitchY:80},["pitchY"],/80 mm/],
 ["caja",{pcb:"Cuatro postes",height:16,stand:12},["stand"],/17 mm/],
 ["caja",{window:45},["window"],/45 mm/],["caja",{window:10,windowH:25},["windowH"],/25 mm/],
 ["engranaje",{teeth:12},["teeth"],/12 dientes/],["engranaje",{key:"Eje en D",shaft:3,keyD:2},["keyD"],/1,5 mm/],
 ["engranaje",{module:.8,teeth:18,shaft:12},["shaft"],/radio/]
])rechazo(...args);
for(const [clave,valor] of [["w",0],["port",80],["portY",0],["portH",0],["portZ",100],["holes",[[500,2]]]]){
 const c=firstPlacement().component;c[clave]=valor;assert.throws(()=>checkComponent(c),e=>e.campos.includes(clave));
}
console.log("Límites de las 19 plantillas y relaciones geométricas correctos.");
