// Cada cota mal puesta trae un arreglo, y cada arreglo propuesto funciona: vale, cabe y no deja un aviso nuevo.
// Uso: node pruebas/arreglos.mjs
import assert from "node:assert/strict";
import {arreglos,avisos,paraQueQuepa} from "../js/arreglos.js";
import {seVe} from "../js/campos.js";
import {sample,validateDesign} from "../js/interchange.js";
import {CATALOGO,anadir,cambiarBase} from "../js/libre.js";
import {cabenTodas,maximo} from "../js/medidas.js";
import {plantilla,templates} from "../js/templates.js";

const de=(id,v={},resto={})=>{const s=sample(plantilla(id));return {...s,...resto,values:{...s.values,...v}}};
const libre=(...ops)=>{let v=de("libre").values;for(const [tipo,c={}] of ops){const r=anadir(v,tipo);v=r.values;for(const [k,x] of Object.entries(c))v["op"+r.n+"_"+k]=x}return {...de("libre"),values:v}};
const vale=d=>{try{validateDesign(d);return true}catch{return false}},error=d=>{try{validateDesign(d)}catch(e){return e}};
const textos=l=>l.map(a=>a.texto);

// Todas las cotas de todas las plantillas y operaciones, con valores pequeños, grandes, vacíos y contradictorios.
const casos=[...templates.map(t=>de(t.id)),...Object.keys(CATALOGO.operaciones).map(t=>libre([t])),...["Cilindro","Hexágono","Caja abierta","Perfil en L"].map(b=>({...de("libre"),values:cambiarBase(de("libre").values,b)}))];
let errores=0,lento=0;
for(const d of casos)for(const p of plantilla(d.id,d.values).params){
 if(typeof p.min!=="number"||!seVe(d.id,d.values,p.id))continue;
 for(const x of [p.min-1,p.min,(p.min+d.values[p.id])/2,d.values[p.id]*2,d.values[p.id]*4,maximo(p,d)+5,p.max,p.max+10,NaN]){
  const c=structuredClone(d);c.values[p.id]=x;const e=error(c);if(!e&&x<=maximo(p,d))continue;
  const donde=[d.id,p.id,x].join(" · "),antes=JSON.stringify(c),t=performance.now(),l=arreglos(c,e??{campos:[p.id]},p.id,d);lento=Math.max(lento,performance.now()-t);errores++;
  assert(l.length>0&&l.length<=2,donde+": "+l.length+" arreglos");assert.equal(JSON.stringify(c),antes,donde+": cambia el diseño");
  for(const a of l){
   assert(vale(a.diseno),donde+": «"+a.texto+"» no vale");const q=plantilla(d.id,a.diseno.values).params.find(q=>q.id===a.cota);
   if(typeof a.valor==="number")assert(a.valor<=maximo(q,a.diseno)+1e-9,donde+": «"+a.texto+"» no cabe");assert.equal(a.diseno.values[a.cota],a.valor);
  }
 }
}
assert(errores>700,"pocos errores probados: "+errores);

// Lo que dice cada botón.
const con=(d,k)=>textos(arreglos(d,error(d),k,de(d.id)));
assert.deepEqual(con(de("casquillo",{bore:30}),"bore"),["Poner 20,4 mm","Cambiar «Diámetro exterior» a 31,6 mm"]);
assert.deepEqual(con(de("placa",{sink:3}),"sink"),["Poner 4 mm","Cambiar «Diámetro del taladro» a 3 mm"]);
assert.deepEqual(con(de("placa",{cols:2.5}),"cols"),["Poner 3"]);
assert.deepEqual(con(de("llavero",{text:"Año 2026/27 ¡olé!"}),"text"),["Poner «Año 202627 o»"]);
assert.deepEqual(con(de("llavero",{text:""}),"text"),["Poner «FP»"]);
assert.deepEqual(con({...de("placa"),layer:3},"layer"),["Poner 0,6 mm"]);
assert.deepEqual(con(de("caja",{vent:"Texto",vent_text:"VENTILACION",ventSize:14}),"ventSize"),["Cambiar «Ventilación» a «Ranuras»"]);
assert.deepEqual(textos(arreglos(de("casquillo",{bore:NaN}),error(de("casquillo",{bore:NaN})),"bore",de("casquillo",{bore:7}))),["Poner 7 mm"],"un campo vacío vuelve a su último valor");

// Avisos: cada botón quita el suyo sin poner otro.
const pestana=libre(["Pestaña",{under:3}]),fina=libre(["Taladro",{place:"Desde los bordes",x:3.2,y:20}]);
const conAviso=[["pared",de("caja",{wall:1.2},{nozzle:.8}),"wall"],["corona",de("casquillo",{bore:21}),"bore"],["avellanados",de("placa",{pitch:8.5}),"sink"],["letra baja",de("llavero",{depth:.2},{layer:.3}),"depth"],
 ["pestaña",de("termica",{hold:"Pestañas",stand:3}),"tabHook"],["pestaña en TPU",de("termica",{hold:"Pestañas"},{material:"TPU"}),"tabHook"],["pestaña suelta",pestana,"op1_type"],["borde",fina,"op1_type"]];
for(const [nombre,d,cota] of conAviso){
 assert(vale(d),nombre+": "+error(d)?.message);const antes=avisos(d),a=antes.find(a=>a.cota===cota);assert(a,nombre+": sin aviso");assert(a.arreglos.length>0,nombre+": sin botón");
 for(const q of a.arreglos){assert(vale(q.diseno),nombre);const quedan=avisos(q.diseno,0);assert(quedan.length<antes.length&&!quedan.some(b=>b.cota===cota&&b.texto===a.texto),nombre+": «"+q.texto+"» no lo quita")}
}
for(const t of templates)assert.deepEqual(avisos(de(t.id)),[],t.id+": avisos en los valores de partida");
assert.match(avisos(conAviso[4][1])[0].texto,/se doblan un \d+,\d %/,"el porcentaje, con un decimal");

// No cabe: la cota que menos hay que cambiar.
const mini={plate:"A1 mini",bed:[180,180,180]};
for(const [d,k] of [[de("viga",{length:250},mini),"length"],[de("placa",{pitch:35,cols:6,rows:6},mini),"pitch"],[de("casquillo",{outer:200},mini),"outer"]]){
 assert(!cabenTodas(d));const a=paraQueQuepa(d);assert.equal(a?.cota,k);assert(cabenTodas(a.diseno)&&vale(a.diseno));assert.match(a.texto,/^Cambiar «.+» a [\d,]+ mm$/);
}
assert.equal(paraQueQuepa(de("placa")),null,"si cabe, no propone nada");
assert(lento<1500,"un arreglo ha tardado "+lento.toFixed(0)+" ms");
console.log(errores+" entradas mal puestas: todas con arreglo comprobado. "+conAviso.length+" avisos con su botón. El más lento, "+lento.toFixed(0)+" ms.");
