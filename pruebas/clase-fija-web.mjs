// «Corregir»: lo que se carga va a la clase que estaba abierta al cargarlo, y se borra lo que decía la pregunta, aunque se cambie de clase entretanto.
// Uso: node pruebas/clase-fija-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as E from "../js/entrega.js";
import * as T from "../js/tarea.js";
import {enPantalla} from "./web-comun.mjs";

const C="ejemplos/ut-caja-sensor/",zip=readFileSync(C+"entregas-ficticias.zip"),profesor=readFileSync(C+"tarea-caja-para-un-sensor-profesor.json"),t=T.leerTextoTarea(profesor.toString());
const otraTarea=titulo=>T.leerTarea({...t,titulo}),entrega=(x,alias)=>JSON.stringify(E.montar({tarea:x,alias,respuestas:x.preguntas.map(()=>null),justificacion:"",diseno:T.conDatos(x,T.datos(x,alias)).diseno,vista:false,resultado:x.criterios.map(()=>null)},new Date("2027-01-10T09:00:00Z")));
await enPantalla(async({abrir,dar,equipo,espera,foto,ir,texto})=>{
 const p=await abrir();await ir(p,"Tareas");await p.locator("#aula>summary").click();await p.locator("#aula-zona").waitFor();
 // Leer cada archivo tarda, como un ZIP grande en un móvil: da tiempo a cambiar de clase.
 await p.evaluate(()=>{const leer=Blob.prototype.arrayBuffer;window.lento=0;Blob.prototype.arrayBuffer=async function(){await new Promise(r=>setTimeout(r,window.lento));return leer.call(this)}});
 const lento=ms=>p.evaluate(ms=>{window.lento=ms},ms),elegir=c=>p.locator("#aula-clase").selectOption({label:c}),clase=()=>p.locator("#aula-clase").evaluate(s=>s.selectedOptions[0].text);
 const quieto=()=>p.waitForFunction(()=>document.querySelector("#aula-progreso").hidden,null,{timeout:60000});
 // Cuántas entregas hay guardadas en cada clase, leído de la base por fuera de la app.
 const hay=()=>p.evaluate(async()=>{const g=r=>new Promise((ok,mal)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>mal(r.error)}),db=await g(indexedDB.open("Cotas3D-aula",1)),s=db.transaction("datos").objectStore("datos"),[k,v]=await Promise.all([g(s.getAllKeys()),g(s.getAll())]);db.close();
  const n={};k.forEach((x,i)=>{if(x.startsWith("c/"))n[x.slice(2)]=v[i].nombre});const r=Object.fromEntries(Object.values(n).map(x=>[x,0]));k.forEach((x,i)=>{if(x.startsWith("n/")){const c=n[x.split("/")[1]]??"sin clase";r[c]=(r[c]??0)+v[i].entregas.length}});return r});
 const nueva=async n=>{await p.locator("#aula-clase").selectOption("");await p.fill("#aula-nombre-campo",n);await p.keyboard.press("Enter");await p.waitForFunction(n=>document.querySelector("#aula-clase").selectedOptions[0].text===n,n)};
 await dar(p,"#aula-archivos",["profesor.json",profesor]);await espera(p,"#aula-mensaje","Tarea abierta");await nueva("1.º A");await nueva("1.º B");await elegir("Mi clase");

 // ---- Se carga en «Mi clase» y, mientras lee, se pasa a «1.º B».
 await lento(500);await dar(p,"#aula-archivos",["entregas.zip",zip]);await elegir("1.º B");await espera(p,"#aula-mensaje","3 entregas nuevas");await quieto();
 assert.deepEqual(await hay(),{"Mi clase":3,"1.º A":0,"1.º B":0},"van a la clase abierta al cargar");assert.equal(await clase(),"1.º B","no cambia la clase que se está mirando");
 assert.match(await texto(p,"#aula-mensaje"),/3 entregas nuevas\. Están en «Mi clase», la clase que tenías abierta al cargarlas\./);await foto(p,"1-otra-clase","#aula-mensaje");
 // Al volver a su clase están ahí, y se pueden rehacer.
 await elegir("Mi clase");await p.locator("#aula-rehacer").click();await quieto();assert.equal(await p.locator("#aula-rehacer").count(),0);assert.match(await texto(p,"#aula-cuenta"),/^3 entregas/);await elegir("1.º B");
 // Sin cambiar de clase, el mensaje es el de siempre.
 await lento(0);const suelta=JSON.stringify(E.montar({tarea:t,alias:"9",respuestas:t.preguntas.map(()=>null),justificacion:"",diseno:T.conDatos(t,T.datos(t,"9")).diseno,vista:false,resultado:t.criterios.map(()=>null)},new Date("2027-01-11T09:00:00Z")));
 await dar(p,"#aula-archivos",["9.json",suelta]);await espera(p,"#aula-mensaje","1 entrega nueva");await quieto();assert.equal((await texto(p,"#aula-mensaje")).trim(),"1 entrega nueva.");assert.equal((await hay())["1.º B"],1);

 // ---- Las que esperan la copia del profesor recuerdan su clase, y se dice cuál es.
 {const x=otraTarea("Otra caja");await dar(p,"#aula-archivos",["1.json",entrega(x,"1")],["2.json",entrega(x,"2")]);await p.locator("[data-duda]").waitFor();assert.doesNotMatch(await texto(p,"[data-duda]"),/Irán/);
  await elegir("Mi clase");assert.match(await texto(p,"[data-duda]"),/2 entregas son de una tarea que no está.*Irán a «1\.º B», la clase que tenías abierta al cargarlas\./s);await foto(p,"2-esperan","[data-duda]");
  await dar(p,"[data-duda] input",["copia.json",T.escribirTarea(x)]);await espera(p,"#aula-mensaje","2 entregas nuevas");await quieto();assert.deepEqual(await hay(),{"Mi clase":3,"1.º A":0,"1.º B":3});assert.equal(await clase(),"Mi clase");assert.match(await texto(p,"#aula-mensaje"),/Están en «1\.º B»/)}
 {const x=otraTarea("Tercera caja");await elegir("1.º A");await dar(p,"#aula-archivos",["1.json",entrega(x,"1")]);await p.locator("[data-duda]").waitFor();await elegir("Mi clase");await p.locator("[data-usar]").click();await espera(p,"#aula-mensaje","1 entrega nueva");await quieto();
  assert.deepEqual(await hay(),{"Mi clase":3,"1.º A":1,"1.º B":3});assert.equal(await clase(),"Mi clase");assert.match(await texto(p,"#aula-mensaje"),/1 entrega nueva\. Está en «1\.º A», la clase que tenías abierta al cargarla\./)}

 // ---- La pregunta de borrar es de una clase: al pasar a otra se quita, y los botones son los de la nueva.
 await p.locator("#aula-copias>summary").click();await elegir("1.º A");await p.locator("#aula-borrar-clase").click();assert.match(await texto(p,"#aula-copias .pregunta"),/Se borra «1\.º A» con 1 entrega\./);
 await elegir("1.º B");assert.equal(await p.locator("#aula-copias .pregunta").count(),0,"la pregunta de otra clase no se queda");await p.locator("#aula-borrar-clase").click();assert.match(await texto(p,"#aula-copias .pregunta"),/Se borra «1\.º B» con 3 entregas\./);await p.keyboard.press("Escape");

 // ---- La clase se borra mientras se leen los archivos: no aparece en otra, y se dice.
 await elegir("1.º A");await p.locator("#aula-borrar-clase").click();await lento(1500);await dar(p,"#aula-archivos",["entregas.zip",zip]);await p.getByRole("button",{name:"Sí, borrar la clase"}).click();
 await espera(p,"#aula-mensaje","Esa clase se ha borrado mientras se cargaban las entregas. No se ha guardado ninguna.");await quieto();assert.deepEqual(await hay(),{"Mi clase":3,"1.º B":3},equipo);
});
console.log("Clase fija en «Corregir», en ordenador y iPhone 13 emulado: lo cargado, lo que espera y lo que se borra son de la clase que toca. Correcto.");
