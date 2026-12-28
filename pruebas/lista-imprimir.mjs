// Tarjeta «Lista para imprimir», «¿Cómo ha salido?», «Mi primera pieza» y modo de entrada, con las piezas del motor publicado.
// Uso: node pruebas/lista-imprimir.mjs
import assert from "node:assert/strict";
import {avisos} from "../js/arreglos.js";
import {seVe} from "../js/campos.js";
import {beds,sample,validateDesign} from "../js/interchange.js";
import {anadir} from "../js/libre.js";
import {enPalabras,gasto,pasosLaminador,tarjeta} from "../js/lista-imprimir.js";
import {medirDiseno,REGLAS} from "../js/postura.js";
import {preparada} from "../js/postura-textos.js";
import {cotaDeHolgura,PRACTICA,problemas} from "../js/resultado.js";
import {plantilla,templates} from "../js/templates.js";
import {modoInicial} from "../js/guia.js";

globalThis.self=globalThis;const {cargarMotorPublicado}=await import("./motor-publicado.mjs");await cargarMotorPublicado();
let r,rev=0;self.postMessage=d=>{r=d};const decir=console.log;console.log=console.warn=console.info=()=>{};await import("../js/engine.js");
const area=mallas=>mallas.reduce((s,{vertices:V,triangles:T})=>{for(let i=0;i<T.length;i+=3){const [a,b,c]=[0,1,2].map(k=>V.slice(3*T[i+k],3*T[i+k]+3)),u=b.map((x,k)=>x-a[k]),w=c.map((x,k)=>x-a[k]);s+=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])/2}return s},0);
const cache=new Map();
async function hacer(id,values={},resto={}){
 const s=sample(plantilla(id)),d=validateDesign({...s,...resto,...(resto.plate?{bed:beds[resto.plate]}:{}),values:{...s.values,...values}}),k=JSON.stringify([id,d.values]);
 if(!cache.has(k)){r=null;await self.onmessage({data:{type:"build",id,values:d.values,placements:d.placements,rev:++rev}});assert.equal(r.type,"mesh",r.message);cache.set(k,{medidos:medirDiseno(id,d.values,r.meshes),solido:{volumen:r.volume,superficie:area(r.meshes)}})}
 const {medidos,solido}=cache.get(k),q=preparada(medidos,d);return {d,q,solido,t:tarjeta(q,d,solido,avisos(d))};
}
const fila=(x,id)=>x.t.filas.find(f=>f.id===id),estados=x=>Object.fromEntries(x.t.filas.map(f=>[f.id,f.estado]));

// Las 19 plantillas y «Pieza nueva»: la tarjeta dice lo mismo que las medidas.
const resumen={bien:[],aviso:[],mal:[]};
for(const t of [...templates,plantilla("libre")]){
 const x=await hacer(t.id),medidas=x.q.cuerpos.map(c=>c.medidas.find(m=>m.clave===c.clave));resumen[x.t.estado].push(t.id);
 assert.deepEqual(x.t.filas.map(f=>f.id),["cabe","apoyo","soportes","borde","material"],t.id);
 assert(x.t.filas.every(f=>f.texto&&["bien","aviso","mal"].includes(f.estado)),t.id);
 const peor=x.t.filas.some(f=>f.estado==="mal")?"mal":x.t.filas.some(f=>f.estado==="aviso")?"aviso":"bien";assert.equal(x.t.estado,peor,t.id);
 // «No necesita» soportes solo si la medida lo respalda.
 if(fila(x,"soportes").texto==="no necesita")assert(medidas.every(m=>!m.pide&&m.luz<=REGLAS.puenteLibre+.01),t.id+": promete «no necesita»");
 if(medidas.some(m=>m.pide)&&t.id!=="puente")assert.match(fila(x,"soportes").texto,/actívalos/,t.id);
 assert.match(x.t.resumen,/^Unos (\d+ min|\d+ h( \d+ min)?) y (menos de 1|\d+) g, aproximados/,t.id);
 // «¿Cómo ha salido?»: cada botón lleva a una cota que existe y se ve.
 const p=problemas(x.d,x.t.filas);assert.deepEqual(p.map(q=>q.id),["despega","encaja","hilos","esquinas"]);
 for(const q of p){assert(q.causa&&q.cambios.length>=2,t.id+" "+q.id);for(const b of q.botones)if(b.hacer.tipo==="cota")assert(Object.hasOwn(x.d.values,b.hacer.cota)&&seVe(t.id,x.d.values,b.hacer.cota),t.id+": "+b.hacer.cota)}
}
assert.deepEqual(resumen.mal,[],"los valores de partida caben y se sostienen");
assert(resumen.bien.includes("llavero")&&resumen.bien.includes("casquillo"));

// Casos con respuesta conocida.
let x=await hacer("casquillo");assert.equal(x.t.titulo,"Lista para imprimir");assert.equal(fila(x,"cabe").texto,"en la X1 / P1");
const base=x;x=await hacer("casquillo",{},{material:"ABS/ASA"});assert.equal(x.t.estado,"aviso");assert.equal(fila(x,"borde").estado,"aviso");assert.match(fila(x,"borde").texto,/^ponlo/);assert.match(fila(x,"material").texto,/cerrada/);
x=await hacer("viga",{length:250},{plate:"A1 mini"});assert.equal(x.t.estado,"mal");assert.equal(x.t.titulo,"Todavía no se puede imprimir");assert.equal(fila(x,"cabe").texto,"no cabe en la A1 mini");
x=await hacer("casquillo",{outer:12,bore:6,height:110});assert.equal(fila(x,"borde").estado,"aviso");assert.equal(fila(x,"apoyo").estado,"aviso");assert(pasosLaminador(x.t,1).some(p=>/brim/.test(p)));
x=await hacer("garita");assert.equal(fila(x,"soportes").estado,"aviso");assert.match(fila(x,"soportes").texto,/actívalos en Bambu Studio \([\d.,]+ mm²\)/);assert.match(x.t.resumen,/sin contar los soportes/);assert(pasosLaminador(x.t,1).includes("Activa los soportes."));
x=await hacer("puente");assert.match(fila(x,"soportes").texto,/son el ensayo/);assert(!pasosLaminador(x.t,1).includes("Activa los soportes."));
// Una postura puesta a mano en la que se cae: rojo.
x=await hacer("casquillo",{outer:12,bore:6,height:110},{postura:[{cuerpo:base.q.cuerpos[0].nombre,arriba:"+X"}]});
if(!x.q.cuerpos[0].medidas.find(m=>m.clave==="+X").sostiene){assert.equal(fila(x,"apoyo").estado,"mal");assert.match(fila(x,"apoyo").texto,/se caería/)}
x=await hacer("caja",{wall:1.2},{nozzle:.8});assert.equal(x.t.filas[0].id,"medidas");assert.match(x.t.filas[0].texto,/^Pared de 1,2 mm/);
x=await hacer("placa",{cols:8,rows:8,pitch:30},{plate:"A1 mini"});assert.equal(estados(x).cabe,"mal");
assert.deepEqual(pasosLaminador(base.t,1).map(p=>p.slice(0,5)),["Abre ","Elige","Lamin"]);assert.match(pasosLaminador(base.t,2)[0],/cada placa/);

// Tiempo y gramos: la misma cuenta que Cálculos, con los datos que haya puesto allí el usuario.
const {d,solido}=base,altos=[d.values.height],g=gasto(d,{...solido,altos}),piel=Math.min(solido.volumen,solido.superficie*.4*3),plastico=piel+(solido.volumen-piel)*.2;
assert(Math.abs(g.gramos-plastico*1.24/1000)<1e-9&&Math.abs(g.minutos-(plastico/6+Math.ceil(d.values.height/.2)*2)/60)<1e-9,JSON.stringify(g));
assert(gasto({...d,analysis:{fill:"100"}},{...solido,altos}).gramos>g.gramos);assert.deepEqual(gasto({...d,analysis:{fill:"x",flow:"",loops:"900"}},{...solido,altos}),g,"un dato que no vale se cambia por el de partida");
assert.deepEqual([[.2,.3],[42.4,11.6],[59,3],[121,250]].map(([minutos,gramos])=>Object.values(enPalabras({minutos,gramos})).join(" · ")),["1 min · menos de 1 g","40 min · 12 g","1 h · 3 g","2 h · 250 g"]);

// Holgura: la cota que afloja el encaje de cada pieza.
const holgura=(id,v={})=>cotaDeHolgura({...sample(plantilla(id)),values:{...sample(plantilla(id)).values,...v}});
assert.deepEqual([holgura("caja"),holgura("caja",{closure:"Tornillos"}),holgura("casquillo"),holgura("engranaje"),holgura("llavero"),holgura("libre")],["gap",null,"bore","shaft",null,null]);
assert.equal(cotaDeHolgura({...sample(plantilla("libre")),values:anadir(sample(plantilla("libre")).values,"Taladro").values}),"op1_d");

// «Mi primera pieza»: cada paso se da por hecho cuando toca.
const pieza={...sample(plantilla("llavero")),values:PRACTICA.pieza()};validateDesign(pieza);
const e=(c={})=>({valido:true,d:pieza,estado:"bien",visto:new Set(),descargada:false,...c}),hechos=c=>PRACTICA.pasos.map(p=>p.hecho(e(c)));
assert.deepEqual(hechos(),[false,false,false,false]);assert.deepEqual(hechos({d:{...pieza,values:{...pieza.values,text:"JD"}},visto:new Set(["font",3]),descargada:true}),[true,true,true,true]);
assert.equal(hechos({visto:new Set([3]),estado:"mal"})[2],false);assert.equal(hechos({visto:new Set([3]),estado:undefined})[2],false);
x=await hacer("llavero",{text:"JD"});assert.equal(x.t.estado,"bien","la práctica termina en verde");assert(x.t.gasto.minutos<30&&x.t.gasto.gramos<5,"la práctica es corta");

// Modo de entrada: nuevo, con diseño guardado, elección recordada y navegador que no deja guardar.
const almacen=(o={})=>({o,getItem:k=>Object.hasOwn(o,k)?o[k]:null,setItem(k,v){o[k]=v}});
const nuevo=almacen();assert.equal(modoInicial(nuevo,"Cotas3D-design"),"guiado");nuevo.setItem("Cotas3D-design","{}");assert.equal(modoInicial(nuevo,"Cotas3D-design"),"guiado","sigue guiado después de guardar su primer diseño");
assert.equal(modoInicial(almacen({"Cotas3D-design":"{}"}),"Cotas3D-design"),"completo");assert.equal(modoInicial(almacen({"Cotas3D-modo":"completo"}),"Cotas3D-design"),"completo");assert.equal(modoInicial(almacen({"Cotas3D-modo":"<b>"}),"Cotas3D-design"),"guiado");
assert.equal(modoInicial({getItem(){throw Error("no")}},"Cotas3D-design"),"guiado");
decir("Tarjeta de 20 piezas: "+resumen.bien.length+" en verde ("+resumen.bien.join(", ")+") y "+resumen.aviso.length+" con avisos ("+resumen.aviso.join(", ")+"). Problemas, práctica y modo de entrada correctos.");
