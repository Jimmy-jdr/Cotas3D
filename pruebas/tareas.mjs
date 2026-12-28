// Tareas del profesor: formato, datos de cada alumno, enlace, alias, criterios y preguntas, con piezas construidas de verdad.
// Uso: node pruebas/tareas.mjs
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {assigned,checkChallenge} from "../js/challenges.js";
import {beds,sample} from "../js/interchange.js";
import {anadir,cambiarBase,nueva} from "../js/libre.js";
import {medirDiseno} from "../js/postura.js";
import {preparada} from "../js/postura-textos.js";
import {plantilla,templates} from "../js/templates.js";
import * as T from "../js/tarea.js";

const base="https://ejemplo.test/Cotas3D/",copia=x=>structuredClone(x),leer=x=>T.leerTarea(copia(x));
const reto=async n=>JSON.parse(await readFile(new URL("../ejemplos/reto-"+n+".json",import.meta.url)));

// --- Los retos repartidos antes de esta edición dan los mismos datos. ---
const antes={nano:{7:[1.6,.5,20],"07":[1.4000000000000001,.5,20],"STI-07":[1.6,.5,20],Aula:[1.8,.5,20],"ñandú":[1.6,.5,20]},viga:{7:[2,23],"07":[2.2,25],"STI-07":[2,27],Aula:[2,23],"ñandú":[1.8,25]}};
for(const [n,casos] of Object.entries(antes)){const r=checkChallenge(await reto(n));for(const [codigo,v] of Object.entries(casos))assert.deepEqual(assigned(r,codigo).map(x=>x.value),v,n+" "+codigo)}

// --- La tarea se lee, se escribe y viaja en un enlace sin cambiar. ---
const E=leer(T.ejemplo);
assert.deepEqual(T.leerTextoTarea(T.escribirTarea(E)),E);assert.deepEqual(leer(E),E);
{const {alumnos,...sin}=E,url=T.enlaceTarea(E,base);assert(url.startsWith(base+"#t1=")&&/^[\w-]+$/.test(url.split("#t1=")[1]));assert.deepEqual(T.tareaDeEnlace(new URL(url).hash),sin);assert.equal(T.tareaDeEnlace("#d1=abc"),null);assert.equal(T.tareaDeEnlace(""),null);}
// Las respuestas del cuestionario solo salen si el alumno puede ver la solución. La identidad de la tarea no depende de ellas.
const Q=leer({...T.ejemplo,preguntas:[{tipo:"opcion",texto:"¿Qué cota fija el roscado?",opciones:["La M","El paso","Las dos"],correcta:2,porque:"M y paso definen la rosca.",puntos:1},...T.ejemplo.preguntas]});
for(const solucion of [false,true]){
 const t=leer({...Q,solucion}),a=T.tareaDeEnlace(new URL(T.enlaceTarea(t,base)).hash);
 assert.equal("correcta" in a.preguntas[0],solucion);assert.equal("porque" in a.preguntas[0],solucion);assert(!("alumnos" in a));
 assert.equal(T.huella(a),T.huella(t));assert.equal(T.huella({...t,alumnos:12}),T.huella(t));
 for(let i=1;i<40;i++)assert.deepEqual(T.datos(a,String(i)),T.datos(t,String(i)));
}
assert.notEqual(T.huella(leer({...E,enunciado:"Otro."})),T.huella(E));
assert.equal(T.faltaEn(Q),"");{const t=copia(Q);delete t.preguntas[0].correcta;assert.match(T.faltaEn(leer(t)),/Pregunta 1: marca cuál es la correcta/)}
assert.match(T.faltaEn(leer({...E,criterios:[{tipo:"soportes",puntos:0}],preguntas:[]})),/Pon puntos/);assert.equal(T.total(E),10);

// --- Datos de cada alumno. Estos valores no pueden cambiar entre ediciones: hay tareas repartidas con ellos. ---
assert.deepEqual(["1","2","7","30","36","37","lobo"].map(a=>T.datos(E,a).slice(0,2)),[[90,2.4],[70,2],[60,2.4],[95,1.6],[65,1.6],[90,2.4],[60,1.6]]);
assert.deepEqual(T.datos(E,T.leerAlias("07")),T.datos(E,"7"));assert.equal(T.leerAlias("007"),"7");
assert.deepEqual(T.valores({min:1.6,max:2.8,paso:.4}),[1.6,2,2.4,2.8]);assert.deepEqual(T.valores({min:1,max:2,paso:.3}),[1,1.3,1.6,1.9]);
// Ninguna combinación se repite entre números seguidos hasta agotarlas, con intervalos de cualquier tamaño.
{let semilla=7;const azar=n=>(semilla=(semilla*48271)%2147483647)%n;
 for(let v=0;v<150;v++){
  const criterios=["length","width","height","wall"].slice(0,1+azar(4)).map((cota,i)=>{const min=[30,20,16,1.2][i],paso=[1,2,1,.1][i];return {tipo:"cota",cota,op:"=",min,max:min+paso*(1+azar(i===3?28:60)),paso,puntos:1}});
  const t=leer({...E,titulo:"Tarea "+v,criterios}),N=T.combinaciones(t),n=N<400n?Number(N):400,desde=1+azar(500);
  assert.equal(new Set(Array.from({length:n},(_,i)=>JSON.stringify(T.datos(t,String(desde+i))))).size,n,"tarea "+v+" con "+N+" combinaciones");
 }
 // Y cada valor sale parecido número de veces: con 9 × 7 valores, en 63 alumnos cada uno sale las que le tocan.
 const t=leer({...E,criterios:[{tipo:"cota",cota:"length",op:"=",min:50,max:90,paso:5,puntos:1},{tipo:"cota",cota:"width",op:"=",min:40,max:70,paso:5,puntos:1}]}),x={},y={};
 for(let i=1;i<=63;i++){const [a,b]=T.datos(t,String(i));x[a]=(x[a]||0)+1;y[b]=(y[b]||0)+1}
 assert(Object.values(x).every(n=>n===7)&&Object.values(y).every(n=>n===9));
 // En una clase de 30 tampoco se amontonan en un valor.
 const z={};for(let i=1;i<=30;i++){const [,b]=T.datos(t,String(i));z[b]=(z[b]||0)+1}assert(Object.keys(z).length===7&&Math.max(...Object.values(z))<=7,JSON.stringify(z));
 // Con más combinaciones de las que caben en un número normal también salen todas distintas.
 const g=leer({...E,criterios:Array.from({length:12},(_,i)=>({tipo:"cota",cota:"length",op:">=",min:30,max:229,paso:1,puntos:1}))});assert(T.combinaciones(g)===200n**12n);
 assert.equal(new Set(Array.from({length:300},(_,i)=>JSON.stringify(T.datos(g,String(i+1))))).size,300);
}

// --- Número de lista o alias, nunca el nombre. ---
for(const [x,y] of [["7","7"],[" 07 ","7"],["999","999"],["Lobo","lobo"],["lobo7","lobo7"],["ÑANDÚ","ñandú"],["n\u0303andu","ñandu"]])assert.equal(T.leerAlias(x),y);
for(const [x,m] of [["",/Escribe tu número/],["0",/del 1 al 999/],["1000",/del 1 al 999/],["Ana Pérez",/Parece un nombre/],["perez, ana",/Parece un nombre/],["juan.perez",/Parece un nombre/],["JuanPerez",/Parece un nombre/],["Lucía",/Parece un nombre/],["MARIA",/Parece un nombre/],
 ["12345678Z",/documento/],["x1234567l",/documento/],["ana@centro.es",/correo/],["a",/2 a 16/],["<b>x</b>",/2 a 16/],["abcdefghijklmnopq",/2 a 16/],["lobo 7",/una sola palabra/]])assert.throws(()=>T.leerAlias(x),m,x);
for(const a of ["07","0","1000","Lobo","a","","<b>",7,null,"lobo gris"])assert(!T.aliasValido(a),String(a));

// --- Lo que no vale se rechaza con un mensaje claro. ---
const cota=E.criterios[0],mal=[
 [{format:"cotas3d-tarea-3"},/versión más nueva/],[{format:"otro"},/no es una tarea/],[{titulo:""},/Título/],[{titulo:7},/Título/],[{titulo:"x".repeat(101)},/máximo es 100/],[{enunciado:" \n "},/Enunciado/],[{pieza:"nada"},/Plantilla desconocida/],[{pieza:"__proto__"},/Plantilla desconocida/],
 [{pieza:"libre",base:"constructor"},/base/],[{fecha:"2027-02-30"},/fecha/],[{fecha:"15/02/2027"},/fecha/],[{alumnos:0},/alumnos/],[{alumnos:2.5},/entero/],[{criterios:[],preguntas:[]},/al menos un/],[{criterios:"x"},/hasta 20/],[{criterios:[null]},/hasta 20/],[{criterios:Array(21).fill(cota)},/hasta 20/],
 ...[[{tipo:"x"},/tipo desconocido/],[{cota:"nada"},/no es de la pieza/],[{cota:"closure"},/no es de la pieza/],[{op:"<"},/condición/],[{puntos:-1},/puntos/],[{puntos:"2"},/puntos/],[{puntos:101},/puntos/],[{min:10},/mínimo/],[{max:60},/mayor que el mínimo/],[{paso:0},/paso/],[{paso:.001},/más de 200/],[{paso:41},/paso/],[{min:null},/mínimo/],[{max:1e9},/máximo/]].map(([c,m])=>[{criterios:[{...cota,...c}]},m]),
 ...[[{tipo:"opcion",cota:"closure",valor:"Pegamento",puntos:1},/opción/],[{tipo:"medida",que:"maciza",op:"<=",valor:3,puntos:1},/qué se mide/],[{tipo:"medida",que:"masa",op:"=",valor:3,puntos:1},/condición/],[{tipo:"cabe",impresora:"Otra",puntos:1},/impresora/],[{tipo:"operaciones",operacion:"Taladro",cuantas:4,puntos:1},/Pieza nueva/],[{tipo:"componente",componente:"nano",puntos:1},/componente/]].map(([c,m])=>[{criterios:[c]},m]),
 ...[[{tipo:"x",texto:"a",puntos:1},/tipo desconocido/],[{tipo:"abierta",puntos:1},/texto/],[{tipo:"calculo",texto:"a",que:"edad",tolerancia:2,puntos:1},/qué se calcula/],[{tipo:"calculo",texto:"a",que:"masa",tolerancia:0,puntos:1},/margen/],[{tipo:"opcion",texto:"a",opciones:["b"],puntos:1},/de 2 a 6/],[{tipo:"opcion",texto:"a",opciones:["b","c"],correcta:2,puntos:1},/correcta/],[{tipo:"opcion",texto:"a",opciones:["b",3],puntos:1},/opción 2/]].map(([c,m])=>[{preguntas:[c]},m])
];
for(const [x,m] of mal)assert.throws(()=>leer({...E,...x}),e=>{assert.match(e.message,m,JSON.stringify(x));assert(e.constructor===Error,e.stack);return true});
for(const x of [null,1,"x",[],{}])assert.throws(()=>T.leerTarea(x),/no es una tarea/);
assert.throws(()=>T.leerTextoTarea('{"format":'),/dañado/);assert.throws(()=>T.leerTextoTarea("x".repeat(100001)),/100 kB/);
// Solo pasa lo conocido, y el texto sigue siendo texto.
{const t=leer({...E,titulo:"<img src=x onerror=alert(1)>\u202e",extra:1,criterios:[{...cota,extra:2}]});assert(!("extra" in t)&&!("extra" in t.criterios[0]));assert.equal(t.titulo,"<img src=x onerror=alert(1)>");}
// Enlaces cortados o cambiados: o se rechazan con un mensaje o dan una tarea válida, nunca otra cosa.
{const h=new URL(T.enlaceTarea(Q,base)).hash;let malos=0;
 for(let i=5;i<h.length;i+=3)for(const x of [h.slice(0,i),h.slice(0,i)+(h[i]==="A"?"B":"A")+h.slice(i+1)])try{leer(T.tareaDeEnlace(x))}catch(e){assert(e.constructor===Error&&/^[A-ZÁÉÍÓÚ]/.test(e.message),x+" "+e.stack);malos++}
 assert(malos>h.length/3);assert.throws(()=>T.tareaDeEnlace("#t1="+"A".repeat(13000)),/tamaño/);}
// Un enlace muy comprimido que se abre en un texto enorme se rechaza sin agotar la memoria.
{const {deflateSync}=await import("node:zlib"),z=deflateSync(Buffer.alloc(8e6,32),{level:9}).subarray(2,-4);assert.throws(()=>T.tareaDeEnlace("#t1="+z.toString("base64url")),/tamaño|100 kB/)}
// La tarea más larga que se admite no cabe en un enlace: se dice y queda el archivo.
{let s=1;const letras=n=>Array.from({length:n},()=>String.fromCharCode(97+(s=(s*48271)%2147483647)%26)).join("");
 const t=leer({...E,enunciado:letras(2000),preguntas:Array.from({length:20},()=>({tipo:"opcion",texto:letras(300),opciones:Array.from({length:6},()=>letras(200)),correcta:0,porque:letras(300),puntos:1}))});
 assert.throws(()=>T.enlaceTarea(t,base),/Reparte el archivo/);assert.deepEqual(T.leerTextoTarea(T.escribirTarea(t)),t);assert(T.escribirTarea(t).length<T.TOPE.bytes);}

// --- Todas las cotas y opciones de todas las piezas sirven de criterio, y la pieza de partida las tiene. ---
let probadas=0;
for(const pieza of [...templates.map(t=>({pieza:t.id})),...["Placa","Cilindro","Hexágono","Perfil en L","Caja abierta"].map(base=>({pieza:"libre",base}))]){
 for(const p of T.cotas(pieza)){
  const c=p.choices?{tipo:"opcion",cota:p.id,valor:p.choices.at(-1)}:{tipo:"cota",cota:p.id,op:">=",min:p.min,max:p.max,paso:Math.max(p.step,Math.ceil((p.max-p.min)/40)||1)<p.max-p.min?Math.max(p.step,Math.ceil((p.max-p.min)/40)):p.step};
  const t=leer({...E,...pieza,criterios:[{...c,puntos:1}],preguntas:[]}),d=T.conDatos(t,T.datos(t,"3")).diseno,[r]=T.comprobar(t,"3",d);
  assert.equal(r.ok,true,JSON.stringify([pieza,r]));assert(r.texto.startsWith(p.label+": "),r.texto);probadas++;
 }
 const d=T.inicial(leer({...E,...pieza,criterios:[{tipo:"soportes",puntos:1}]}));assert.equal(d.id,pieza.pieza);if(pieza.base)assert.equal(d.values.base,pieza.base);else assert.deepEqual(d.values,sample(plantilla(pieza.pieza)).values);
}

// --- Revisión de la tarea: combinaciones que no se pueden construir y criterios que se contradicen. ---
assert.deepEqual(T.revisar(E),{N:36n,probadas:36,todas:true,malas:0,ejemplo:"",choque:null});
{const t=leer({...E,criterios:[{tipo:"opcion",cota:"pcb",valor:"Cuatro postes",puntos:1},{tipo:"cota",cota:"length",op:"=",min:30,max:60,paso:10,puntos:1}]}),r=T.revisar(t);assert.equal(r.malas,1);assert.match(r.ejemplo,/^Longitud: 30 mm: El paso X/);}
{const t=leer({...E,criterios:[{tipo:"cota",cota:"length",op:">=",valor:80,puntos:1},{tipo:"soportes",puntos:1},{tipo:"cota",cota:"length",op:"<=",valor:50,puntos:1}]}),r=T.revisar(t);assert.deepEqual(r.choque,[1,3]);}
{const g=leer({...E,criterios:[{tipo:"cota",cota:"length",op:"=",min:30,max:229,paso:1,puntos:1},{tipo:"cota",cota:"width",op:"=",min:20,max:219,paso:1,puntos:1}]}),i=Date.now(),r=T.revisar(g);assert.equal(r.probadas,1000);assert.equal(r.todas,false);assert(Date.now()-i<5000)}

// --- Retos antiguos copiados a una tarea nueva. ---
{const {tarea,fuera}=T.deReto(await reto("nano")),t=leer(tarea);assert.deepEqual(fuera,[]);const lista=t.criterios.map(c=>T.decir(t,c,T.valores(c)?.[0]??c.valor));
 assert.match(lista[0],/: al menos 1,4 mm$/);assert.match(lista[1],/: 0,5 mm$/);assert.deepEqual(lista.slice(2),["Masa estimada: como mucho 20 g","Lleva la ficha «Arduino Nano clásico»","Cierre: Labio"]);}
{const {tarea,fuera}=T.deReto(await reto("viga"));assert.deepEqual(fuera,["el coeficiente de seguridad"]);assert.equal(leer(tarea).criterios.length,1);}

// --- Piezas construidas con el motor de la app: medidas, criterios y preguntas. ---
globalThis.self=globalThis;self.location=pathToFileURL(resolve("js/engine.js"));globalThis.fetch=async u=>new Response(await readFile(new URL(u,self.location)));
let respuesta;self.postMessage=d=>{respuesta=d};const {log,warn}=console;console.log=console.warn=()=>{};await import(self.location.href);
let rev=0;async function construir(d){await self.onmessage({data:{type:"build",rev:++rev,id:d.id,values:d.values,placements:d.placements}});assert.equal(respuesta.type,"mesh",respuesta.message);
 const r=preparada(medirDiseno(d.id,d.values,respuesta.meshes),{...d});return {...T.medir(d,{meshes:respuesta.meshes,volumen:respuesta.volume,medida:respuesta.medida}),...T.medirImpresion(r)}}
const lineas=(t,a,d,m)=>T.comprobar(t,a,d,m).map(c=>c.ok);
// Una placa lisa de 100 × 50 × 4 mm: 20 cm³.
{const v={...nueva(),length:100,width:50,height:4},t=leer({format:T.FORMATO,titulo:"Placa",enunciado:"Hazla.",pieza:"libre",base:"Placa",criterios:[
  {tipo:"medida",que:"x",op:"=",valor:100,puntos:1},{tipo:"medida",que:"z",op:"<=",valor:4,puntos:1},{tipo:"medida",que:"volumen",op:">=",valor:20.1,puntos:1},{tipo:"operaciones",operacion:"Taladro",cuantas:4,valor:5,puntos:1},{tipo:"soportes",puntos:1},{tipo:"cabe",impresora:"A1 mini",puntos:1},{tipo:"cabe",impresora:"",puntos:1}],
  preguntas:[{tipo:"calculo",texto:"Volumen",que:"volumen",tolerancia:2,puntos:1},{tipo:"calculo",texto:"Masa maciza",que:"maciza",tolerancia:2,puntos:1}]});
 let d={...T.inicial(t),values:v},m=await construir(d);
 assert(Math.abs(m.volumen-20)<1e-6&&Math.abs(m.maciza-24.8)<1e-6&&m.masa>5&&m.masa<24.8,JSON.stringify(m));assert.deepEqual([m.x,m.y,m.z],[100,50,4]);
 assert.deepEqual(lineas(t,"1",d,m),[true,true,false,false,true,false,true]);assert.deepEqual(T.comprobar(t,"1",d,m).slice(2,4).map(c=>[c.texto,c.ahora]),[["Volumen de la pieza: al menos 20,1 cm³","20 cm³"],["Al menos 4 taladros de 5 mm","0"]]);assert.equal(T.comprobar(t,"1",d,m)[5].ahora,"X1 / P1");
 // Mientras se calcula la pieza no se da nada por bueno ni por malo.
 assert.deepEqual(lineas(t,"1",d,null),[null,null,null,false,null,false,null]);
 assert.deepEqual(T.corregir(t,["20,3","25"],m).map(c=>[c.ok,c.esperado]),[[true,"20 cm³"],[true,"24,8 g"]]);assert.deepEqual(T.corregir(t,["20,5","26"],m).map(c=>c.ok),[false,false]);assert.deepEqual(T.corregir(t,[null,"x"],m).map(c=>[c.respondida,c.ok]),[[false,false],[false,false]]);
 // Cuatro taladros en las esquinas son una sola operación, y cuentan como cuatro.
 const con=anadir(v,"Taladro").values;d={...d,values:{...con,op1_place:"En las esquinas"},plate:"A1 mini",bed:beds["A1 mini"]};m=await construir(d);assert.deepEqual(lineas(t,"1",d,m),[true,true,false,true,true,true,true]);
 assert.equal(T.comprobar(t,"1",{...d,values:{...d.values,op1_d:6}},m)[3].ok,false);
 // Con otra base o con una plantilla no se cumple nada.
 for(const otra of [{...d,values:cambiarBase(d.values,"Cilindro")},sample(templates[0])])assert(T.comprobar(t,"1",otra,m).every(c=>c.ok===false&&c.ahora==="la pieza abierta es otra"));
 // El TPU se corrige con la densidad de la tarjeta de impresión, 1,21 g/cm³; con la suya, si la ha puesto.
 const tpu={...d,material:"TPU"};const m0=await construir(tpu),m1=await construir({...tpu,analysis:{...d.analysis,density:"1.21",designMaterial:"TPU"}});assert(m0.masa>0);assert.equal(m0.masa,m1.masa);assert.equal(m0.maciza,m1.maciza);assert.equal(T.corregir(t,["1","1"],m0)[1].ok,false);
}
// La tarea de ejemplo se puede cumplir entera en los extremos de sus datos. En el mayor hay que estrechar la caja para no pasarse de masa.
for(const [L,p] of [[60,1.6],[60,2.8],[100,1.6],[100,2.8]]){const i=Array.from({length:36},(_,i)=>String(i+1)).find(a=>{const x=T.datos(E,a);return x[0]===L&&x[1]===p}),d=T.conDatos(E,T.datos(E,i)).diseno;let m=await construir(d);
 if(L===100&&p===2.8){assert.deepEqual(lineas(E,i,d,m),[true,true,false,true]);d.values.width=32;m=await construir(d)}
 assert.deepEqual(lineas(E,i,d,m),[true,true,true,true],L+" × "+p+": "+JSON.stringify(m))}
// Los soportes se cuentan en la postura elegida: la garita los pide y ninguna postura los evita.
{const t=leer({...E,pieza:"garita",criterios:[{tipo:"soportes",puntos:1}],preguntas:[]}),d=T.inicial(t),[r]=T.comprobar(t,"1",d,await construir(d));assert.equal(r.ok,false);assert.match(r.ahora,/^\d+ mm² con soporte$/)}
// Arduino Nano: solo cuenta la ficha con sus medidas.
{const t=leer(T.deReto(await reto("nano")).tarea),d=T.inicial(t),{catalog}=await import("../js/catalog.js"),nano=copia(catalog.find(c=>c.id==="nano"));assert.equal(T.comprobar(t,"1",d)[3].ok,false);
 d.placements=[{component:nano,x:0,y:0,turn:0}];assert.equal(T.comprobar(t,"1",d)[3].ok,true);nano.w=30;assert.equal(T.comprobar(t,"1",d)[3].ok,false)}
console.log=log;console.warn=warn;
console.log("Tareas: "+mal.length+" errores rechazados, "+probadas+" cotas y opciones como criterio, datos sin repetir, enlace, alias, retos anteriores y piezas construidas. Correcto.");
