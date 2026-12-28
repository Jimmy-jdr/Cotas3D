// «Corregir» abierto en dos pestañas del mismo navegador, en los dos sentidos: cargar, puntuar, comentar, elegir versión, borrar y clases.
// Uso: node pruebas/dos-pestanas-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as A from "../js/aula.js";
import * as E from "../js/entrega.js";
import * as T from "../js/tarea.js";
import {enPantalla} from "./web-comun.mjs";

const C="ejemplos/ut-caja-sensor/",zip=readFileSync(C+"entregas-ficticias.zip"),profesor=readFileSync(C+"tarea-caja-para-un-sensor-profesor.json"),t=T.leerTextoTarea(profesor.toString()),h=T.huella(t);
const otra=(alias,dia="10",just="")=>JSON.stringify(E.montar({tarea:t,alias,respuestas:t.preguntas.map(()=>null),justificacion:just,diseno:T.conDatos(t,T.datos(t,alias)).diseno,vista:false,resultado:t.criterios.map(()=>null)},new Date("2027-01-"+dia+"T09:00:00Z")));
await enPantalla(async({abrir,bajar,dar,equipo,foto,ir,texto})=>{
 // Lo guardado, leído de la base por fuera de la app.
 const base=p=>p.evaluate(async()=>{const g=r=>new Promise((ok,mal)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>mal(r.error)}),db=await g(indexedDB.open("Cotas3D-aula",1)),s=db.transaction("datos").objectStore("datos"),[k,v]=await Promise.all([g(s.getAllKeys()),g(s.getAll())]);db.close();return Object.fromEntries(k.map((x,i)=>[x,v[i]]))});
 const entregas=async(p,clase)=>{const b=await base(p);return Object.entries(b).filter(([k])=>k.startsWith("n/")&&(!clase||k.startsWith("n/"+clase+"/"))).flatMap(([,x])=>x.entregas.map(y=>({...y,alias:y.e.alias,elegida:x.elegida[y.e.alias]===y.id})))},alias=async p=>(await entregas(p)).map(x=>x.alias).sort().join(),una=async(p,a)=>(await entregas(p)).filter(x=>x.alias===a);
 // Espera a que lo guardado cumpla algo. Nada se da por bueno por tiempo: si no llega, falla con lo que hay.
 const hasta=async(p,que,f)=>{let v;for(let i=0;i<60;i++){v=await f();if(v===true)return;await p.waitForTimeout(100)}assert.fail(equipo+": "+que+". Hay: "+JSON.stringify((await entregas(p)).map(x=>[x.alias,x.nota,x.comentario,x.elegida]))+" → "+JSON.stringify(v))};
 const corregir=async()=>{const p=await abrir();await ir(p,"Tareas");await p.locator("#aula>summary").click();await p.locator("#aula-zona").waitFor();return p};
 const quieto=p=>p.waitForFunction(()=>document.querySelector("#aula-progreso").hidden&&!document.querySelector("#aula-rehacer"),null,{timeout:60000});
 const cargar=async(p,...l)=>{if(await p.locator("#aula-volver").isVisible())await volver(p);await dar(p,"#aula-archivos",...l);await p.waitForFunction(()=>/nueva|estaba/.test(document.getElementById("aula-mensaje").textContent));await quieto(p)};
 const ver=(p,a)=>p.locator('#aula-tabla [data-foco="'+a+'"]').click(),volver=p=>p.locator("#aula-volver").click(),pieza=p=>p.waitForFunction(()=>/mm ·/.test(document.querySelector("#aula-pieza")?.textContent),null,{timeout:30000});
 const escribir=async(p,s,x)=>{await p.fill(s,x);await p.locator(s).blur()},nota=(p,x)=>escribir(p,"#aula-nota",x),comentar=(p,x)=>escribir(p,"#aula-comentario",x),borrarUna=async p=>{await p.locator("#aula-borrar-una").click();await p.getByRole("button",{name:"Sí, borrar"}).click()};
 const a=await corregir();await cargar(a,["profesor.json",profesor],["entregas.zip",zip]);const b=await corregir();await b.locator('#aula-tabla [data-foco="8"]').waitFor();

 // ---- Cargar en una mientras se comenta en la otra: el fallo que perdía la cuarta entrega. Y al revés.
 await ver(a,"3");await pieza(a);await cargar(b,["cuarta.json",otra("9")]);await comentar(a,"uno");await hasta(a,"la cuarta entrega y el comentario",async()=>await alias(a)==="3,7,8,9"&&(await una(a,"3"))[0].comentario==="uno");
 await ver(b,"7");await pieza(b);await cargar(a,["quinta.json",otra("10")]);await nota(b,"6");await hasta(b,"la quinta entrega y la nota",async()=>await alias(b)==="10,3,7,8,9"&&(await una(b,"7"))[0].nota===6);
 // La tabla de cada una enseña lo que ha llegado de la otra, sin recargar.
 await volver(b);for(const p of [a,b])await p.waitForFunction(()=>document.querySelectorAll('#aula-tabla tr[data-hay="si"]').length===5);await a.waitForFunction(()=>document.querySelector('#aula-tabla tr[data-alias="7"] .c-nota').textContent==="6");

 // ---- Puntuar y comentar la misma entrega, cada cosa en una pestaña.
 await ver(a,"3");await ver(b,"3");await Promise.all([pieza(a),pieza(b)]);await nota(b,"7.5");await a.waitForFunction(()=>document.querySelector("#aula-nota").value==="7.5");await comentar(a,"dos");await hasta(a,"la nota de una y el comentario de la otra",async()=>{const [x]=await una(a,"3");return x.nota===7.5&&x.comentario==="dos"});
 await b.waitForFunction(()=>document.querySelector("#aula-comentario").value==="dos");await a.fill("#aula-p0","0.5");await b.fill("#aula-p1","0");await hasta(a,"los puntos de las dos",async()=>{const [x]=await una(a,"3");return x.puntos[0]===.5&&x.puntos[1]===0&&x.nota===7.5});
 await a.waitForFunction(()=>document.querySelector("#aula-p1").value==="0");await b.waitForFunction(()=>document.querySelector("#aula-p0").value==="0.5");
 // Rehacer una pieza en una pestaña no borra lo escrito en la otra.
 await volver(a);await ver(a,"3");await comentar(b,"tres");await pieza(a);await hasta(a,"el comentario escrito mientras la otra rehacía la pieza",async()=>(await una(a,"3"))[0].comentario==="tres");

 // ---- Las dos cambian lo mismo: se conserva lo guardado, lo de aquí no se pierde y se pregunta.
 await a.locator("#aula-nota").focus();await nota(b,"9");await hasta(b,"la nota de la otra",async()=>(await una(b,"3"))[0].nota===9);await a.waitForTimeout(250);assert.equal(await a.inputValue("#aula-nota"),"7.5","no se toca el campo que se está escribiendo");
 await nota(a,"8");const choque=p=>p.locator("[data-choque]");await choque(a).waitFor();assert.match(await texto(a,"[data-choque]"),/En otra pestaña has puesto un 9\. Aquí, un 8\./);assert.match(await texto(a,"#aula-guardado-uno"),/Sin guardar/);assert.equal((await una(a,"3"))[0].nota,9);await foto(a,"choque-nota","[data-choque]");
 // Si se sale de la entrega, la pregunta sigue a la vista y dice de quién es.
 await volver(a);assert.match(await texto(a,"#aula-choques"),/Alumno 3.*has puesto un 9\. Aquí, un 8\./s);await foto(a,"choque-tabla","#aula-choques");await bajar(a,()=>a.locator("#aula-csv").click());assert.match(await texto(a,"#aula-mensaje"),/Hay 1 cambio sin decidir: sale lo que hay guardado\./);await ver(a,"3");assert.equal(await a.inputValue("#aula-nota"),"8");
 await choque(a).getByRole("button",{name:"Dejar el 8"}).click();await hasta(a,"la nota elegida",async()=>(await una(a,"3"))[0].nota===8);assert.equal(await choque(a).count(),0);await b.waitForFunction(()=>document.querySelector("#aula-nota").value==="8");
 // Al revés, quedándose con la de la otra.
 await b.locator("#aula-nota").focus();await nota(a,"5");await hasta(a,"la nota",async()=>(await una(a,"3"))[0].nota===5);await b.waitForTimeout(250);await nota(b,"4");await choque(b).getByRole("button",{name:"Usar el 5"}).click();assert.equal(await b.inputValue("#aula-nota"),"5");await b.waitForTimeout(600);assert.equal((await una(b,"3"))[0].nota,5);
 // Un comentario se puede juntar.
 await a.locator("#aula-comentario").focus();await comentar(b,"Mira la pared.");await hasta(b,"el comentario",async()=>(await una(b,"3"))[0].comentario==="Mira la pared.");await a.waitForTimeout(250);await comentar(a,"Buen trabajo.");await choque(a).waitFor();assert.match(await texto(a,"[data-choque]"),/«Mira la pared\.»/);await foto(a,"choque-comentario","[data-choque]");
 await choque(a).getByRole("button",{name:"Juntar los dos"}).click();await hasta(a,"los dos comentarios",async()=>(await una(a,"3"))[0].comentario==="Mira la pared.\nBuen trabajo.");await b.waitForFunction(()=>document.querySelector("#aula-comentario").value==="Mira la pared.\nBuen trabajo.");

 // ---- Elegir versión en una y escribir en la otra.
 await cargar(b,["segunda.json",otra("3","12","Segunda.")]);await a.locator("[data-version-nueva]").waitFor();assert.match(await texto(a,"[data-version-nueva]"),/ha cambiado la entrega que cuenta/);await foto(a,"version","[data-version-nueva]");await a.locator("[data-version-nueva] button").click();await a.waitForFunction(()=>document.querySelector("#aula-version")?.options.length===2&&document.querySelector("#aula-version").selectedIndex===1);
 await ver(b,"3");await b.selectOption("#aula-version",{index:0});await hasta(b,"la versión elegida",async()=>(await una(b,"3"))[0].elegida);await comentar(a,"cuatro");await hasta(a,"la versión elegida y el comentario de la otra",async()=>{const [x,y]=await una(a,"3");return x.elegida&&y.comentario==="cuatro"});
 await volver(a);await ver(a,"3");await a.selectOption("#aula-version",{index:1});await hasta(a,"volver a la última",async()=>(await una(a,"3")).every(x=>!x.elegida));await comentar(b,"cinco");await hasta(b,"el comentario en la primera",async()=>{const l=await una(b,"3");return l.every(x=>!x.elegida)&&l[0].comentario==="cinco"});

 // ---- Borrar en una y escribir en la otra: lo borrado no vuelve.
 await volver(a);await volver(b);await ver(a,"7");await ver(b,"8");await borrarUna(b);await hasta(b,"borrar la 8",async()=>(await una(b,"8")).length===0);await comentar(a,"seis");await hasta(a,"el comentario, sin que vuelva la 8",async()=>(await una(a,"7"))[0].comentario==="seis"&&(await una(a,"8")).length===0);
 // Borrar justo la que la otra tiene abierta: lo dice, conserva el texto en pantalla y no la recupera.
 await ver(b,"7");await pieza(a);await borrarUna(b);await a.locator("[data-borrada]").waitFor();assert.match(await texto(a,"[data-borrada]"),/se ha borrado en otra pestaña/);await comentar(a,"siete");await a.waitForTimeout(700);assert.equal((await una(a,"7")).length,0);assert.equal(await a.inputValue("#aula-comentario"),"siete");await foto(a,"borrada","[data-borrada]");
 await volver(a);assert.equal(await a.locator('#aula-tabla [data-foco="7"]').count(),0);
 // Solo vuelve al cargar otra vez el archivo, limpia.
 await cargar(a,["entregas.zip",zip]);await hasta(a,"las que se cargan otra vez",async()=>(await una(a,"7")).length===1&&(await una(a,"8")).length===1&&(await una(a,"7"))[0].comentario==="");await b.waitForFunction(()=>document.querySelectorAll('#aula-tabla tr[data-hay="si"]').length===5);

 // ---- La clase: el nombre en una y el número de alumnos en la otra.
 const clases=async p=>Object.entries(await base(p)).filter(([k])=>k.startsWith("c/")).map(([,c])=>c.nombre+" "+c.alumnos).sort().join();
 await ver(a,"9");await b.locator("#aula-renombrar").click();await b.fill("#aula-nombre-campo","1.º A");await b.keyboard.press("Enter");await hasta(b,"el nombre",async()=>/^1\.º A/.test(await clases(b)));await volver(a);assert.equal(await a.locator("#aula-clase option:checked").textContent(),"1.º A");
 await a.fill("#aula-alumnos","24");await a.locator("#aula-alumnos").blur();await hasta(a,"nombre de una y alumnos de la otra",async()=>await clases(a)==="1.º A 24"||await clases(a));
 // Una clase borrada no deja una tabla suelta por escribir en la otra.
 await b.selectOption("#aula-clase","");await b.fill("#aula-nombre-campo","2.º B");await b.keyboard.press("Enter");await a.waitForFunction(()=>document.querySelector("#aula-clase").options.length===3);await ver(a,"9");
 await b.selectOption("#aula-clase",{label:"1.º A"});await b.locator("#aula-copias>summary").click();await b.locator("#aula-borrar-clase").click();await b.getByRole("button",{name:"Sí, borrar la clase"}).click();await hasta(b,"borrar la clase",async()=>await clases(b)==="2.º B 30"||await clases(b));
 await a.locator("[data-borrada]").waitFor();await comentar(a,"ocho");await a.waitForTimeout(700);assert.deepEqual(Object.keys(await base(a)).filter(k=>k.startsWith("n/")),[],"sin tablas de una clase que no está");await volver(a);assert.equal(await a.locator("#aula-clase option:checked").textContent(),"2.º B");

 // ---- Borrar o restaurar con una cuenta vieja: si ha llegado algo, no se borra y se vuelve a preguntar.
 await cargar(a,["entregas.zip",zip]);await a.locator("#aula-copias").evaluate(d=>{d.open=true});await a.locator("#aula-borrar-tabla").click();assert.match(await texto(a,"#aula-copias .pregunta"),/borran 3 entregas/);
 await cargar(b,["cuarta.json",otra("9")]);await a.getByRole("button",{name:"Sí, borrar",exact:true}).click();await a.waitForFunction(()=>/borran 4 entregas/.test(document.querySelector("#aula-copias .pregunta")?.textContent));assert.equal((await entregas(a)).length,4,"no se ha borrado nada");assert.match(await texto(a,"#aula-copia-aviso"),/otra pestaña/);
 const [copia]=await Promise.all([a.waitForEvent("download"),a.locator("#aula-copiar").click()]);await dar(a,"#aula-restaurar",["copia.json",readFileSync(await copia.path())]);await a.getByRole("button",{name:"Sí, restaurar"}).waitFor();await cargar(b,["quinta.json",otra("10")]);
 await a.getByRole("button",{name:"Sí, restaurar"}).click();await a.waitForFunction(()=>/5 entregas/.test(document.querySelector("#aula-copias .pregunta")?.textContent));assert.equal((await entregas(a)).length,5);await a.getByRole("button",{name:"Sí, restaurar"}).click();await hasta(a,"la copia, ahora sí",async()=>await alias(a)==="3,7,8,9");await b.waitForFunction(()=>document.querySelectorAll('#aula-tabla tr[data-hay="si"]').length===4);
 await a.locator("#aula-borrar-tabla").click();await a.getByRole("button",{name:"Sí, borrar",exact:true}).click();await hasta(a,"borrar la tabla",async()=>(await entregas(a)).length===0);await b.waitForFunction(()=>document.querySelectorAll('#aula-tabla tr[data-hay="si"]').length===0);

 // ---- Una pestaña de fondo puede no recibir el aviso de la otra (el iPhone las congela): al volver a ella, se mira lo guardado.
 {const c=await abrir();await ir(c,"Tareas");await c.evaluate(()=>{window.BroadcastChannel=class{postMessage(){}close(){}}});await c.locator("#aula>summary").click();await c.locator("#aula-tabla").waitFor();await cargar(a,["quinta.json",otra("10")]);await c.evaluate(()=>document.dispatchEvent(new Event("visibilitychange")));await c.locator('#aula-tabla [data-foco="10"]').waitFor();await c.close();await ver(a,"10");await borrarUna(a)}

 // ---- Lo último que se escribe se guarda aunque se cierre la pestaña enseguida.
 await cargar(a,["cuarta.json",otra("9")]);await ver(a,"9");await a.fill("#aula-comentario","adiós");await a.close({runBeforeUnload:true});await hasta(b,"lo escrito justo antes de cerrar",async()=>(await una(b,"9"))[0].comentario==="adiós");
});
console.log("«Corregir» en dos pestañas: cargar, puntuar, comentar, versión, borrar, clases y copia, en los dos sentidos, en ordenador y iPhone 13 emulado. Correcto.");
