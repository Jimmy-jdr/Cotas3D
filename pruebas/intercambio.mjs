import assert from "node:assert/strict";
import {readFile,readdir} from "node:fs/promises";
import {templates} from "../js/templates.js";
import {readDesign,writeDesign,validateDesign,cadInput,unitOf,sample} from "../js/interchange.js";
const root=new URL("../",import.meta.url);
const load=path=>readFile(new URL(path,root),"utf8");
let limits=0;
for(const t of templates){
 const d=readDesign(await load("ejemplos/intercambio/"+t.id+".json"));
 assert.deepEqual(d,sample(t));
 const legacy=structuredClone(d);delete legacy.units;delete legacy.templateRevision;
 const current=readDesign(writeDesign(legacy));
 assert.deepEqual(cadInput(current),cadInput(legacy));
 assert.equal(current.units,"mm");assert.equal(current.templateRevision,1);
 for(const p of t.params){
   const invalid=structuredClone(d);
   delete invalid.values[p.id];
   // Las cotas añadidas después faltan en los diseños antiguos: toman su valor de partida.
   if(p.nueva)assert.equal(validateDesign(invalid).values[p.id],p.value);
   else assert.throws(()=>validateDesign(invalid),/Falta/);
   if(typeof p.value === "number"){
     for(const bad of [p.min-1,p.max+1,String(p.value),null]){
       invalid.values[p.id]=bad;assert.throws(()=>validateDesign(invalid));limits++;
     }
   }else if(p.choices){
     invalid.values[p.id]="opción no admitida";assert.throws(()=>validateDesign(invalid));
   }
 }
}
for(const name of ["carcasa-esp32.json","caja-esp32-dht22.json"]){
 const d=readDesign(await load("ejemplos/"+name));
 const next=readDesign(writeDesign(d));
 assert.deepEqual(next,{...d,units:"mm",templateRevision:1});
}
for(const name of ["reto-viga.json","reto-nano.json"]){
 const input=await load("ejemplos/"+name);assert.throws(()=>readDesign(input),/reto docente/);
}
for(const name of await readdir(new URL("pruebas/invalidos/",root))){
 const input=await load("pruebas/invalidos/"+name);
 assert.throws(()=>readDesign(input));
}
const plate=sample(templates.find(t=>t.id==="placa"));
const make=id=>sample(templates.find(t=>t.id===id));
assert.throws(()=>readDesign("{"),/JSON válido/);
assert.throws(()=>readDesign(" ".repeat(100001)),/100 kB/);
assert.throws(()=>validateDesign({...plate,plate:["A1"]}),/plate/);
assert.throws(()=>validateDesign({...plate,templateRevision:9}),/Revisión/);
assert.throws(()=>validateDesign({...plate,id:"inexistente"}),/Plantilla/);
for(const val of [null,[],false,13]) assert.throws(()=>validateDesign(val),/objeto/);
const custom={...plate,plate:"Personalizada",bed:[199,203,208],rotation:85,
  drawing:{author:"Docente",scale:"auto"},qualityProfile:{printer:"Aula"},analysis:{L:"100"},extra:{a:1}};
assert.deepEqual(readDesign(writeDesign(custom)),custom);
assert.deepEqual(cadInput(custom),cadInput(plate));
assert.deepEqual(readDesign("\uFEFF"+writeDesign(plate)),plate);
for(const [id,changes] of [
 ["casquillo",{outer:6,bore:6}],["garita",{spacing:8,skirt:8}],
 ["termica",{stand:3,usbZ:1,usbH:10}],["llavero",{mode:"Grabado",height:1,depth:1}],
 ["caja",{pcb:"Cuatro postes",pitchX:130}],["caja",{window:50}],
 ["engranaje",{teeth:12}],["engranaje",{key:"Eje en D",keyD:2,shaft:3}]]){
 const d=make(id);Object.assign(d.values,changes);assert.throws(()=>validateDesign(d));
}
const c=make("carcasa");const p=c.placements[0];
for(const turn of [0,90,180,270]){
 p.turn=turn;p.x=-12;p.component.id="medido";p.component.name="Mi placa";p.component.w=54;
 assert.deepEqual(readDesign(writeDesign(c)).placements,c.placements);
}
for(const v of [[],[null],[{...p,turn:45}],[{...p,component:{...p.component,holes:[[500,2]]}}],Array(13).fill(p)])
 assert.throws(()=>validateDesign({...c,placements:v}));
assert.equal(unitOf(makeParam("engranaje","pressure")),"deg");
function makeParam(id,key){return templates.find(t=>t.id===id).params.find(p=>p.id===key)}
console.log("19 idas y vueltas, dos diseños 1.0.8, retos, "+limits+" entradas numéricas inválidas y relaciones geométricas verificados.");
