// Medidas hasta la cama de la impresora elegida: límites de cada cota y piezas construidas con ellos.
// Uso: node pruebas/medidas.mjs
import assert from "node:assert/strict";
import {beds,readDesign,sample,validateDesign} from "../js/interchange.js";
import {plantilla,templates} from "../js/templates.js";
import {motivoCama,maximo,pasaDeAntes,recorrido,tamanos} from "../js/medidas.js";
import {cota,diseno,grande,libreGrande} from "./medidas-casos.mjs";
import {cargarMotorPublicado} from "./motor-publicado.mjs";

const max=(id,k,cambios,plate,giro)=>{const d=diseno(id,cambios,plate,giro);return maximo(cota(id,k,d),d)};

// El caso que lo motivó: una abrazadera de 100 mm, y hasta la altura de cada impresora.
validateDesign(diseno("abrazadera",{width:100}));
assert.deepEqual(Object.keys(beds).map(p=>max("abrazadera","width",{},p)),[256,256,180,325]);
// Una pieza larga se gira en la cama: en diagonal, L + A = 256·√2. El giro elegido ya no cambia el máximo.
const diagonal=(a,b)=>Math.floor((a*Math.SQRT2-b)+1e-6);
assert.equal(max("caja","length"),diagonal(256,40));assert.equal(max("caja","length",{mount:"Orejetas"}),diagonal(256,56));
assert.equal(max("viga","length"),diagonal(256,20));for(const g of [0,45,90])assert.equal(max("viga","length",{},"X1 / P1",g),342);
// Un cuadrado no gana nada al girar, y un prisma también puede ir de pie sobre un lado.
assert.equal(max("caja","length",{width:256}),256);assert.equal(max("libre","height",{length:60,width:40}),diagonal(256,40));assert.equal(max("libre","height",{base:"Cilindro",outer:30}),256);
assert.match(motivoCama(diseno("caja")),/girando la pieza si hace falta/);
assert.equal(max("casquillo","outer",{},"X1 / P1",45),256,"lo redondo no cambia al girar");
// Una cota ajena no baja porque otra ya se salga; las que no dan tamaño conservan su límite.
assert.equal(max("caja","height",{length:400}),256);
assert.equal(max("caja","wall"),4);assert.equal(max("calibre","height"),8);assert.equal(max("puente","span"),60);
// Lo que depende del encaje no cambia: holguras, ganchos, dientes y pestañas.
for(const [id,k,m] of [["caja","gap",.8],["termica","tabHook",1],["engranaje","module",3],["engranaje","teeth",50],["carril","catch",1.8],["bisagra","pin",9]])
 assert.equal(cota(id,k,diseno(id)).max,m,id+" "+k);
// La barra de una cota interior acaba en la propia pieza.
{const d=diseno("libre"),v={...d.values};assert.equal(cota("libre","length",d).max,1000);assert.equal(maximo(cota("libre","length",d),d),diagonal(256,Math.min(d.values.width,d.values.height)));
 const p=plantilla("libre",v).params.find(p=>/_d$/.test(p.id));if(p){const r=recorrido(p,d,p.max,v[p.id]);assert(r.max<=100&&r.max>=v[p.id],JSON.stringify(r))}}
// Un diseño que no cabe se abre igual: lo guardado no se pierde al cambiar de impresora.
assert.equal(readDesign(JSON.stringify(diseno("viga",{length:300},"A1 mini"))).values.length,300);
assert.throws(()=>validateDesign(diseno("viga",{length:1001})),/20 a 1000/);
assert(!pasaDeAntes(diseno("abrazadera",{width:25}))&&pasaDeAntes(diseno("abrazadera",{width:25.1})));
for(const t of [...templates,plantilla("libre")])assert(!pasaDeAntes(sample(t)),t.id);

// Cada plantilla con todo lo que da tamaño al máximo: se construye, cabe y mide lo previsto.
const {generate,oc}=await cargarMotorPublicado();void oc;
let n=0;
for(const plate of ["A1 mini","X1 / P1","H2D · una boquilla"])for(const t of [...templates,plantilla("libre")]){
 const d=t.id==="libre"?libreGrande(plate):grande(t.id,plate);
 const inicio=Date.now(),partes=generate(t.id,d.values,d.placements),segundos=(Date.now()-inicio)/1000;
 const real=partes.map(({shape})=>{const b=shape.boundingBox;return [b.width,b.height,b.depth]}),previsto=tamanos(t.id,d.values,d.placements);
 if(t.id==="bisagra"){const c=partes.map(({shape})=>shape.boundingBox.bounds);real.splice(0,2,[0,1,2].map(k=>Math.max(...c.map(b=>b[1][k]))-Math.min(...c.map(b=>b[0][k]))))}
 const detalle=()=>t.id+" en "+plate+": "+JSON.stringify(real.map(x=>x.map(y=>+y.toFixed(2))))+" y se preveía "+JSON.stringify(previsto.map(x=>x.s));
 previsto.forEach((p,i)=>{const r=t.id==="garita"?real[real.length-2]:real[i];p.s.forEach((x,k)=>assert(r[k]<x+.02&&r[k]>x-(t.id==="engranaje"?.6:.02),detalle()))});
 for(const r of real)assert(r.every((x,k)=>x<=d.bed[k]+.02),detalle());
 assert(segundos<30,t.id+" tarda "+segundos+" s");
 if(process.argv.includes("--tiempos"))console.log(plate,t.id,segundos.toFixed(1)+" s",JSON.stringify(real[0].map(x=>+x.toFixed(1))));
 partes.forEach(p=>p.shape.delete());n++;
}
console.log(n+" piezas al máximo de tres camas, con el tamaño previsto. Límites, giro, diseños guardados y avisos correctos.");
