// Una tabla guardada que la app no entiende: no se sustituye sin apartar una copia, y ni la copia de seguridad ni «Restaurar» la pierden.
// Uso: node pruebas/tabla-danada-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {leerTextoTarea,huella} from "../js/tarea.js";
import {enPantalla} from "./web-comun.mjs";

const C="ejemplos/ut-caja-sensor/",zip=readFileSync(C+"entregas-ficticias.zip"),profesor=readFileSync(C+"tarea-caja-para-un-sensor-profesor.json"),h=huella(leerTextoTarea(profesor.toString()));
await enPantalla(async({equipo,abrir,ir,texto,dar,foto,bajar})=>{
 const enBase=(p,cambios)=>p.evaluate(async cambios=>{const g=r=>new Promise((ok,mal)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>mal(r.error)}),db=await g(indexedDB.open("Cotas3D-aula",1)),s=db.transaction("datos","readwrite").objectStore("datos");
  for(const [k,v] of cambios??[])await g(v===null?s.delete(k):s.put(v,k));const [k,v]=await Promise.all([g(s.getAllKeys()),g(s.getAll())]);db.close();return Object.fromEntries(k.map((x,i)=>[x,v[i]]))},cambios);
 const corregir=async()=>{const p=await abrir();await ir(p,"Tareas");await p.locator("#aula>summary").click();await p.locator("#aula-zona").waitFor();return p};
 const cargar=async(p,...l)=>{await dar(p,"#aula-archivos",...l);await p.waitForFunction(()=>/nueva|estaba/.test(document.getElementById("aula-mensaje").textContent)&&document.querySelector("#aula-progreso").hidden&&!document.querySelector("#aula-rehacer"),null,{timeout:60000})};
 const llave=async p=>Object.keys(await enBase(p)).find(k=>k.startsWith("n/")),aparte=async p=>Object.entries(await enBase(p)).filter(([k])=>k.startsWith("x/")).map(([,v])=>v);
 const hechas=async p=>Object.entries(await enBase(p)).filter(([k])=>k.startsWith("n/")).flatMap(([,b])=>b.entregas.map(x=>x.e.alias+" "+x.nota+" "+x.comentario)).sort(),nota=(p,a)=>p.locator('#aula-tabla tr[data-alias="'+a+'"] .c-nota').textContent();
 // Se cierra la pestaña, se estropea lo guardado por fuera de la app y se vuelve a abrir.
 const estropear=async(p,f)=>{const b=await enBase(p),c=f(b);await enBase(p,c);await p.close();return corregir()};
 let p=await corregir();await cargar(p,["profesor.json",profesor],["entregas.zip",zip]);const K=await llave(p);
 for(const [a,n,c] of [["3","7.5","Mira la pared."],["7","6","Repasa el volumen."]]){await p.locator('#aula-tabla [data-foco="'+a+'"]').click();await p.fill("#aula-nota",n);await p.fill("#aula-comentario",c);await p.locator("#aula-comentario").blur();await p.locator("#aula-volver").click()}
 await p.waitForTimeout(600);const SANA=(await enBase(p))[K],TRES=["3 7.5 Mira la pared.","7 6 Repasa el volumen.","8 null "];assert.deepEqual(await hechas(p),TRES);

 // ---- Una entrega dañada: las demás se ven con su nota, se dice cuál es y no se toca nada.
 const rota=b=>{const x=structuredClone(b[K]);x.entregas.find(y=>y.e.alias==="7").nota=15;return x};let ROTA;
 p=await estropear(p,b=>[[K,ROTA=rota(b)]]);await p.locator('#aula-tabla [data-foco="3"]').waitFor();assert.equal(await nota(p,"3"),"7,5");assert.equal(await p.locator('#aula-tabla [data-foco="7"]').count(),0);
 assert.match(await texto(p,"#aula-danados"),/▲ Hay 1 dato guardado que esta versión no entiende: la entrega del alumno 7 en «Caja para un sensor»\. Lo demás está bien\. Esto no se ha borrado\./);assert.deepEqual((await enBase(p))[K],ROTA);await foto(p,"danada","#aula-danados");
 // Al cargar otra vez las entregas se aparta una copia antes de escribir: las notas buenas siguen y lo dañado se puede leer.
 await cargar(p,["entregas.zip",zip]);assert.deepEqual(await hechas(p),["3 7.5 Mira la pared.","7 null ","8 null "]);{const l=await aparte(p);assert.equal(l.length,1);assert.equal(l[0].llave,K);assert.deepEqual(l[0].dato,ROTA)}
 assert.match(await texto(p,"#aula-danados"),/la entrega del alumno 7/);const {nombre,datos}=await bajar(p,()=>p.getByRole("button",{name:"Descargar lo que no se entiende"}).first().click());assert.match(nombre,/^cotas3d-aula-sin-entender-[\d-]+\.json$/);assert(datos.toString().includes("Repasa el volumen."));
 // Descargado ya no insiste, pero sigue en «Copia de seguridad y borrado», también después de recargar.
 assert.equal(await p.locator("#aula-danados button").count(),0);await p.close();p=await corregir();assert.equal(await p.locator("#aula-danados button").count(),0);await p.locator("#aula-copias>summary").click();await p.locator("#aula-copiar").waitFor();assert.match(await texto(p,"#aula-copias"),/La entrega del alumno 7 en «Caja para un sensor»\. Se conserva en este navegador y va en la copia de seguridad\./);await foto(p,"danada-copia","#aula-copias");
 // Escribir más no aparta más copias.
 await p.locator('#aula-tabla [data-foco="8"]').click();await p.fill("#aula-nota","4");await p.locator("#aula-nota").blur();await p.waitForTimeout(600);assert.equal((await aparte(p)).length,1);await p.locator("#aula-volver").click();

 // ---- La tabla entera dañada, que es lo que se sustituía: cargar de nuevo aparta la copia.
 const NADA=/las notas de «Caja para un sensor» en «Mi clase»/;let MALA;
 p=await estropear(p,b=>[...Object.keys(b).filter(k=>k.startsWith("x/")).map(k=>[k,null]),[K,MALA={...SANA,entregas:{0:SANA.entregas[0]}}]]);await p.locator("#aula-danados button").waitFor();assert.match(await texto(p,"#aula-danados"),NADA);
 await cargar(p,["entregas.zip",zip]);assert.deepEqual(await hechas(p),["3 null ","7 null ","8 null "]);assert.deepEqual((await aparte(p)).map(x=>[x.llave,x.dato]),[[K,MALA]]);

 // ---- La copia de seguridad lo lleva. «Restaurar» no lo pierde.
 await p.locator("#aula-copias").evaluate(n=>{n.open=true;return new Promise(ok=>setTimeout(ok,50))});const copia=await bajar(p,()=>p.locator("#aula-copiar").click());assert.match(await texto(p,"#aula-copia-aviso"),/La copia lleva también 1 dato que no se entiende/);
 p=await estropear(p,b=>[[K,ROTA]]);await p.locator("#aula-copias").evaluate(n=>{n.open=true;return new Promise(ok=>setTimeout(ok,50))});await dar(p,"#aula-restaurar",["copia.json",copia.datos]);assert.match(await texto(p,"#aula-copias .pregunta"),/Lo que no se entiende \(2 datos\) se guarda aparte/);
 await p.getByRole("button",{name:"Sí, restaurar"}).click();await p.waitForFunction(()=>/Copia restaurada/.test(document.querySelector("#aula-copia-aviso").textContent));assert.deepEqual(await hechas(p),["3 null ","7 null ","8 null "]);
 const orden=l=>l.map(x=>JSON.stringify([x.llave,x.dato])).sort();assert.deepEqual(orden(await aparte(p)),orden([{llave:K,dato:MALA},{llave:K,dato:ROTA}]),equipo+": lo que ya estaba y lo de la copia, sin repetir");assert.match(await texto(p,"#aula-danados"),/2 datos guardados/);

 // ---- Borrar lo dice antes: la tabla se lleva también lo suyo que no se entiende.
 await p.locator("#aula-borrar-tabla").click();assert.match(await texto(p,"#aula-copias .pregunta"),/También se borran 2 datos de aquí que no se entienden: descárgalos antes si los quieres/);await p.getByRole("button",{name:"Sí, borrar",exact:true}).click();await p.waitForFunction(()=>!document.querySelector('#aula-tabla tr[data-hay="si"]'));await p.waitForTimeout(200);assert.deepEqual(Object.keys(await enBase(p)).filter(k=>/^[nx]\//.test(k)),[]);assert.equal(await texto(p,"#aula-danados"),"");

 // ---- La tarea dañada: al volver a cargarla, sus notas reaparecen.
 p=await estropear(p,()=>[[K,SANA],["t/"+h,{huella:h,tarea:{},propia:true,creada:1}]]);await p.locator("#aula-danados button").waitFor();assert.match(await texto(p,"#aula-danados"),/2 datos guardados/);
 await dar(p,"#aula-archivos",["profesor.json",profesor]);await p.locator('#aula-tabla [data-foco="3"]').waitFor();assert.equal(await nota(p,"3"),"7,5");assert.deepEqual(await hechas(p),TRES);assert.deepEqual((await aparte(p)).map(x=>x.llave),["t/"+h]);
 // La clase dañada: se puede seguir trabajando en otra, y lo que se carga se guarda.
 const c=K.split("/")[1];p=await estropear(p,b=>[["c/"+c,{...b["c/"+c],alumnos:-1}]]);await p.locator("#aula-danados button").waitFor();assert.match(await texto(p,"#aula-danados"),/la clase «Mi clase»/);await cargar(p,["entregas.zip",zip]);
 {const b=await enBase(p),n=Object.keys(b).filter(k=>k.startsWith("n/")&&k!==K);assert.equal(n.length,1);assert.equal(b[n[0]].entregas.length,3);assert.deepEqual(b[K],SANA,"las notas de la clase dañada siguen donde estaban")}
 // «Borrar todo» también se lleva lo apartado, y lo dice.
 await p.locator("#aula-copias").evaluate(n=>{n.open=true;return new Promise(ok=>setTimeout(ok,50))});await p.locator("#aula-borrar-todo").click();assert.match(await texto(p,"#aula-copias .pregunta"),/También se borran \d datos/);await p.getByRole("button",{name:"Sí, borrar todo"}).click();await p.waitForFunction(()=>/Borrado/.test(document.querySelector("#aula-mensaje").textContent));assert.deepEqual(Object.keys(await enBase(p)).map(k=>k[0]),["c"]);
 // Con todo vacío, como en otro navegador, la copia devuelve las notas y lo que no se entendía.
 await dar(p,"#aula-restaurar",["copia.json",copia.datos]);await p.getByRole("button",{name:"Sí, restaurar"}).click();await p.locator("#aula-danados button").waitFor();assert.deepEqual(await hechas(p),["3 null ","7 null ","8 null "]);assert.deepEqual((await aparte(p)).map(x=>[x.llave,x.dato]),[[K,MALA]]);
});
console.log("Datos guardados que no se entienden, en ordenador y iPhone 13 emulado: aviso, copia aparte, descarga, copia de seguridad, restaurar y borrar. Correcto.");
