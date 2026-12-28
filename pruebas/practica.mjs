// Práctica de ejemplo para una Unidad de Trabajo (UT): la guía dice lo mismo que la app.
// Uso: node pruebas/practica.mjs   (construye las piezas con el motor publicado)
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as A from "../js/aula.js";
import {num} from "../js/error-cota.js";
import {sample,validateDesign} from "../js/interchange.js";
import {medirDiseno} from "../js/postura.js";
import {preparada} from "../js/postura-textos.js";
import {plantilla} from "../js/templates.js";
import * as T from "../js/tarea.js";

const C="ejemplos/ut-caja-sensor/",leer=f=>readFileSync(C+f,"utf8"),guia=readFileSync("docs/practica-ut.html","utf8"),limpio=x=>x.replace(/<[^>]+>/g,"").trim(),f1=x=>num(Math.round(x*10)/10);
const t=T.leerTextoTarea(leer("tarea-caja-para-un-sensor-profesor.json")),h=T.huella(t);
// La copia del alumno es la misma tarea, sin la respuesta correcta; el enlace de la guía, también.
const delAlumno=T.leerTextoTarea(leer("tarea-caja-para-un-sensor.json"));assert.equal(T.huella(delAlumno),h);assert.equal(delAlumno.preguntas[1].correcta,undefined);assert.equal(t.preguntas[1].correcta,0);
assert.deepEqual(T.tareaDeEnlace(/index\.html(#t1=[^"]+)"/.exec(guia)[1]),delAlumno);assert.equal(T.total(t),10);assert(guia.includes(t.enunciado.replaceAll("\n","<br>")),"el enunciado es el de la tarea");
assert.equal([...guia.matchAll(/<td class="n">(\d+)<\/td><td>(?:La app|El docente)/g)].reduce((n,m)=>n+ +m[1],0),10,"los puntos de la guía suman 10");
// La masa la fija la tarea, y la guía dice con qué.
assert.equal(t.format,"cotas3d-tarea-2");assert.deepEqual(t.impresion,T.IMPRESION);assert.equal(guia.split(T.decirImpresion(t.impresion)).length,3,"la guía dice con qué se calcula la masa, en la tarea y en la solución");
// Quien repartió la práctica de la 1.4.0 corrige con su copia, que sigue en la guía. Es otra tarea.
{const f="tarea-caja-para-un-sensor-profesor-anterior.json",a=T.leerTextoTarea(leer(f));assert.equal(T.huella(a),"ee67f68e5eec8051");assert.notEqual(h,T.huella(a));assert.equal(a.preguntas[1].correcta,0,"con su respuesta");
 const {impresion,format,...igual}=t,{format:_,...suya}=a;assert.deepEqual(igual,suya,"solo cambia lo que fija la masa");assert.deepEqual(T.datos(a,"5"),T.datos(t,"5"));assert(guia.includes('href="../'+C+f+'"'));}
assert.equal(T.combinaciones(t),36n);assert.equal(new Set(Array.from({length:30},(_,i)=>T.datos(t,String(i+1)).slice(0,2).join())).size,30);

globalThis.self=globalThis;const {cargarMotorPublicado}=await import("./motor-publicado.mjs");await cargarMotorPublicado();
let r,rev=0;self.postMessage=d=>{r=d};const decir=console.log;console.log=console.warn=console.info=()=>{};await import("../js/engine.js");
const medir=async(d,impresion=t.impresion)=>{r=null;await self.onmessage({data:{type:"build",id:d.id,values:d.values,placements:d.placements,rev:++rev}});assert.equal(r.type,"mesh",r.message);return {...T.medir(d,{meshes:r.meshes,volumen:r.volume,medida:r.medida},impresion),...T.medirImpresion(preparada(medirDiseno(d.id,d.values,r.meshes),d))}};

// Las tres entregas ficticias dan la tabla que enseña la guía.
const l=[...A.leerCarga([{nombre:"entregas-ficticias.zip",bytes:new Uint8Array(readFileSync(C+"entregas-ficticias.zip"))}])];assert.deepEqual(l.map(x=>x.entrega?.alias),["3","7","8"]);
const tabla=A.tablaNueva("c1",h);
for(const {entrega:e} of l){
 assert.equal(T.huella(e.tarea),h);assert.match(e.justificacion,/^Entrega ficticia/);assert(!e.diseno.drawing,"sin autor ni grupo");A.anadir(t,tabla,e,1);tabla.entregas.at(-1).medidas=await medir(e.diseno);
}
const filas=A.filasDe(t,A.leerClase({id:"c1",nombre:"UT",alumnos:30}),tabla).filter(f=>f.x);
for(const f of filas){
 const [,n,criterios,nota,avisos]=/<tr data-alias="(\d+)"><td>\d+<\/td><td>(.*?)<\/td><td>(.*?)<\/td><td>(.*?)<\/td>/.exec(guia.slice(guia.indexOf('<tr data-alias="'+f.alias+'"')));
 assert.equal(n,f.alias);assert.equal(criterios,f.ev.cumplidos+" de "+f.ev.criterios);assert.equal(nota,num(f.ev.propuesta));assert.equal(avisos,f.avisos.map(a=>a.texto).join(". ")||"Nada");
}
assert.equal(limpio(/<strong id="motor3">.*?<\/strong>/.exec(guia)[0]),f1(filas[0].x.medidas.volumen)+" cm³");

// La solución de cada número: la caja más pequeña cumple los seis criterios y la cuenta a mano entra en el margen.
const solucion=[...guia.slice(guia.indexOf('id="solucion"')).matchAll(/<tr>((?:<td class="n">[^<]+<\/td>){6})<\/tr>/g)].map(m=>[...m[1].matchAll(/>([^<]+)</g)].map(x=>x[1]));assert.equal(solucion.length,30);
for(const [i,celdas] of solucion.entries()){
 const a=String(i+1),[L,e]=T.datos(t,a),s=sample(plantilla("caja")),d=validateDesign({...s,values:{...s.values,length:L,wall:e,width:30,height:25}}),m=await medir(d),mano=(L*30*25-(L-2*e)*(30-2*e)*(25-e)+L*30*e)/1000;
 assert(T.comprobar(t,a,d,m).every(c=>c.ok),"el "+a+" no puede cumplir");assert.equal(T.corregir(t,[mano.toFixed(1),0,null],m)[0].ok,true,"la cuenta a mano del "+a);
 assert.deepEqual(celdas,[a,num(L),num(e),f1(mano),f1(m.volumen),f1(m.masa)],"fila "+a);
}
// Los ajustes del alumno no la hacen cumplir: el 5, con 100 mm y pared de 2,8, no baja de 45 g cambiando el material.
{const s=sample(plantilla("caja")),d=validateDesign({...s,values:{...s.values,length:100,wall:2.8},analysis:{...s.analysis,density:"0.1",fill:"0",loops:"1"}}),c=T.comprobar(t,"5",d,await medir(d)).find(c=>c.que==="masa");assert.equal(c.ok,false);assert.match(c.ahora,/^50,35/)}
const cache=readFileSync("service-worker.js","utf8");for(const f of ["./docs/practica-ut.html","./"+C+"entregas-ficticias.zip","./"+C+"tarea-caja-para-un-sensor-profesor.json","./"+C+"tarea-caja-para-un-sensor-profesor-anterior.json"])assert(cache.includes('"'+f+'"'),f+" no está disponible sin conexión");
decir("Práctica de ejemplo: tarea, enlace, tres entregas ficticias y solución de 30 números, como dice la guía. Correcto.");
