// Caja ESP32 + DHT22: pestañas que fijan la placa y altura de la caja con apoyos proporcionales, en el Taller.
// Uso: node pruebas/caja-pestanas.mjs
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {tabNotice,thermalDims,thermalTabs} from "../js/advanced-designs.js";
import {readDesign,sample,validateDesign} from "../js/interchange.js";
import {shareURL,sharedState} from "../js/sharing.js";
import {defaults,plantilla,validate} from "../js/templates.js";

const t=plantilla("termica"),caja=cambios=>({...defaults(t),...cambios});
const cerca=(a,b,texto)=>assert(Math.abs(a-b)<1e-6,texto+": "+a+" y se esperaba "+b);

// La altura propia de la caja manda hasta que se pide más; entonces los apoyos crecen en la misma proporción.
for(const boxH of [24,28])cerca(thermalDims(caja({boxH})).H,28,"altura propia");
const alta=thermalDims(caja({boxH:42}));
cerca(alta.H,42,"altura pedida");cerca(alta.stand,9,"apoyos de una caja 1,5 veces más alta");
const baja=thermalTabs(caja({hold:"Pestañas"})),subida=thermalTabs(caja({hold:"Pestañas",boxH:42}));
const gancho=p=>[p.profile[1][0]-p.profile[2][0],p.profile[4][1]-p.profile[1][1]];
gancho(subida).forEach((x,i)=>cerca(x,gancho(baja)[i],"el gancho no crece con la caja"));
cerca(subida.profile[2][1]-baja.profile[2][1],3,"la pestaña sube con los apoyos");

// Reglas y avisos.
assert.throws(()=>validate(t,caja({hold:"Pestañas",stand:3,usbZ:4,tabT:2})),/partirían.*4 %/);
validate(t,caja({stand:3,usbZ:4,tabT:2})); // Con bridas, las cotas de la pestaña no cuentan.
validate(t,caja({hold:"Pestañas",stand:3,usbZ:4,tabT:2,boxH:70}));
for(const [k,v] of [["boxH",23.9],["boxH",1001],["boardT",.7],["tabW",9],["tabT",.7],["tabHook",1.1],["hold","Cola"]])
 assert.throws(()=>validate(t,caja({hold:"Pestañas",[k]:v})),Error,k+" "+v);
assert.equal(tabNotice(caja({}),"PLA"),"");
assert.equal(tabNotice(caja({hold:"Pestañas"}),"PLA"),"","los valores de partida no dan aviso en PLA");
assert.match(tabNotice(caja({hold:"Pestañas",tabT:1.6}),"PLA"),/sube los apoyos/);
assert.equal(tabNotice(caja({hold:"Pestañas",tabT:1.6}),"PETG"),"");
assert.match(tabNotice(caja({hold:"Pestañas"}),"TPU"),/bridas/);

// Un JSON o un enlace anteriores no traen estas cotas: toman las de partida y no se pierde nada al volver a compartir.
const nuevas=t.params.filter(p=>p.nueva).map(p=>p.id);
assert.deepEqual(nuevas,["boxH","hold","boardT","tabW","tabT","tabHook","ventA","vent_text","ventSize","wallA"]);
const viejo=sample(t);for(const k of nuevas)delete viejo.values[k];viejo.values.wall=3;
assert.deepEqual(readDesign(JSON.stringify(viejo)).values,caja({wall:3}));
assert.throws(()=>validateDesign({...viejo,values:{...viejo.values,stand:undefined}}));
const base="https://jimmy-jdr.github.io/Cotas3D/";
for(const cambios of [{},{hold:"Pestañas",boxH:42,tabW:5}]){
 const s={...sample(t),values:caja(cambios)};
 assert.deepEqual(sharedState(new URL(shareURL(s,base)).hash,sample,validateDesign).values,s.values);
}

// Sólidos. La placa se mete en su sitio como un bloque: el gancho la pisa y nada más la toca.
const casos=[caja({}),caja({hold:"Pestañas"}),caja({hold:"Pestañas",boxH:42}),caja({boxH:42}),
 caja({hold:"Pestañas",boxH:100,boardW:20,tabW:8,gap:.7,tabHook:1,boardT:2.4,fasten:"A presión",mount:"Sin orejetas"}),
 caja({hold:"Pestañas",stand:3,boardH:5,sensorH:5,wall:3.2,tabT:.8,tabHook:.3,gland:"Pasacables",usbZ:4})];
const medidas=JSON.parse(execFileSync(process.execPath,["pruebas/motor-aislado.mjs","js/engine.js"],
 {input:JSON.stringify(casos.map(values=>({id:"termica",values}))),maxBuffer:1<<26}));
medidas.forEach((m,i)=>{
 assert.equal(m.error,undefined,"caso "+i);
 assert.equal(m.parts.length,3);
 for(const p of m.parts)assert(p.valid&&p.solids===1,"caso "+i+" "+p.name);
 cerca(m.parts[0].boundsMm[1][2],thermalDims(casos[i]).H,"altura del caso "+i);
});
// Área del perfil por el ancho de las dos pestañas, más los dos pasos de brida que dejan de abrirse.
const area=p=>Math.abs(p.reduce((s,[x,y],i)=>{const [u,w]=p[(i+1)%p.length];return s+x*w-u*y},0))/2;
const extra=medidas[1].parts[0].volumeMm3-medidas[0].parts[0].volumeMm3;
assert(Math.abs(extra-(2*4*area(baja.profile)+2*4*1.5*2))<.01,"volumen de las pestañas: "+extra);
console.log("Caja ESP32: altura proporcional, pestañas, avisos, diseños anteriores y "+casos.length+" cajas construidas.");
