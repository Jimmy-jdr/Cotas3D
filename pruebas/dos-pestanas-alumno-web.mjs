// La misma tarea del alumno, y el mismo borrador del editor de tareas, abiertos en dos pestañas del navegador, en los dos sentidos.
// Uso: node pruebas/dos-pestanas-alumno-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {enPantalla} from "./web-comun.mjs";

const tarea=readFileSync("ejemplos/ut-caja-sensor/tarea-caja-para-un-sensor.json");
await enPantalla(async({equipo,abrir,ir,texto,espera,dar,foto,listo})=>{
 const guardado=(p,k)=>p.evaluate(k=>{const l=Object.keys(localStorage).filter(x=>x.startsWith(k));return l.length?JSON.parse(localStorage.getItem(l[0])):null},k),trabajo=p=>guardado(p,"Cotas3D-tarea/t/"),borrador=p=>guardado(p,"Cotas3D-tarea/borrador");
 const vale=(p,s,x)=>p.waitForFunction(([s,x])=>document.querySelector(s)?.value===x,[s,x]).catch(async()=>assert.fail(equipo+": "+s+" no llega a «"+x+"»: «"+await p.locator(s).inputValue()+"»"));
 const empezar=async()=>{const p=await abrir();await ir(p,"Tareas");await dar(p,"#tarea-archivo-alumno",["tarea.json",tarea]);await p.fill("#tarea-alias","5");await p.getByRole("button",{name:"Empezar"}).click();await p.locator("#tarea-justificacion").waitFor();return p};
 const cota=async(p,k,v)=>{await ir(p,"Diseño");await p.locator("#f-"+k).evaluate((n,v)=>{n.value=v;n.dispatchEvent(new Event("input",{bubbles:true}));n.dispatchEvent(new Event("change",{bubbles:true}))},v);await p.waitForFunction(([k,v])=>{const w=Object.keys(localStorage).find(x=>x.startsWith("Cotas3D-tarea/t/"));return JSON.parse(localStorage.getItem(w)).diseno.values[k]===Number(v)},[k,v])};

 // ---- El alumno: una respuesta en cada pestaña, y al revés.
 // La segunda pestaña entra sola en la tarea abierta.
 const a=await empezar(),b=await abrir();await ir(b,"Tareas");await b.locator("#tarea-justificacion").waitFor();
 await a.fill("#tarea-r0","41,5");await b.fill("#tarea-r2","Bajar la altura.");assert.deepEqual((await trabajo(b)).respuestas,["41,5",null,"Bajar la altura."],equipo+": las dos respuestas");await vale(a,"#tarea-r2","Bajar la altura.");await vale(b,"#tarea-r0","41,5");
 await b.fill("#tarea-justificacion","Porque pesa menos.");await a.locator('[data-pregunta="1"] input').first().check();{const w=await trabajo(a);assert.equal(w.justificacion,"Porque pesa menos.");assert.deepEqual(w.respuestas,["41,5",0,"Bajar la altura."])}
 await b.waitForFunction(()=>document.querySelector('[data-pregunta="1"] input').checked);await vale(a,"#tarea-justificacion","Porque pesa menos.");
 // La pieza cambia en una y se responde en la otra: valen las dos cosas y la pieza llega entera.
 await cota(b,"width","42");await a.fill("#tarea-r0","42");{const w=await trabajo(a);assert.equal(w.diseno.values.width,42,equipo+": la pieza de la otra pestaña");assert.equal(w.respuestas[0],"42")}
 await vale(a,"#f-width","42");await cota(a,"height","28");await vale(b,"#f-height","28");assert.equal((await trabajo(a)).diseno.values.width,42);
 // Una pieza recibida se puede deshacer, y no vuelve a escribirse sola.
 await Promise.all([listo(a),listo(b)]);const antes=await trabajo(a);await a.waitForTimeout(400);assert.deepEqual(await trabajo(a),antes,"ninguna de las dos escribe sin que se toque nada");
 // Entregar en una: la otra lo sabe.
 await ir(a,"Tareas");await ir(b,"Tareas");await b.locator("#tarea-entregar").click();await a.locator("#tarea-entregar").click();await Promise.all([a.waitForEvent("download"),a.locator("#tarea-descargar").click()]);await b.waitForFunction(()=>/Descargada/.test(document.querySelector("#tarea-entrega").textContent));
 // «Seguir» desde una lista que se dibujó antes de lo último que se ha escrito en la otra.
 await a.locator("#tarea-salir").click();await a.getByRole("button",{name:/^Seguir/}).waitFor();await b.fill("#tarea-r0","43");await a.getByRole("button",{name:/^Seguir/}).click();await vale(a,"#tarea-r0","43");assert.equal((await trabajo(a)).respuestas[0],"43",equipo+": «Seguir» no pisa lo último");
 // Borrado en una: la otra lo dice y no lo recupera al escribir.
 await a.locator("#tarea-borrar").click();await a.getByRole("button",{name:"Sí, borrar"}).click();await b.locator("#tarea-archivo-alumno").waitFor({state:"attached"});await espera(b,"#tarea-aviso","se ha borrado en otra pestaña");assert.equal(await trabajo(b),null);await foto(b,"trabajo-borrado","#tarea-aviso");
 // Probar una tarea como alumno sigue igual: en cada pestaña, la suya.
 assert.equal(await b.locator("#tarea-justificacion").count(),0);

 // ---- El borrador del editor: el título en una, el enunciado en la otra.
 for(const p of [a,b]){await ir(p,"Tareas");await p.locator("#tarea-editor>summary").click()}
 await a.fill("#tarea-titulo","Título de A");await b.fill("#tarea-enunciado","Enunciado de B");{const w=await borrador(a);assert.equal(w.titulo,"Título de A",equipo+": el título de la otra pestaña");assert.equal(w.enunciado,"Enunciado de B")}
 await vale(b,"#tarea-titulo","Título de A");await vale(a,"#tarea-enunciado","Enunciado de B");
 const criterios=p=>p.locator("#tarea-criterios>*").count(),preguntas=p=>p.locator("#tarea-preguntas>*").count(),nc=await criterios(a),np=await preguntas(a);
 await a.locator("#tarea-mas-criterio").click();await b.locator('#tarea-mas [data-tipo="abierta"]').click();for(const p of [a,b]){await p.waitForFunction(([c,q])=>document.querySelectorAll("#tarea-criterios>*").length===c&&document.querySelectorAll("#tarea-preguntas>*").length===q,[nc+1,np+1])}{const w=await borrador(a);assert.equal(w.criterios.length,nc+1);assert.equal(w.preguntas.length,np+1)}
 await b.locator("#tarea-solucion").check();await a.fill("#tarea-alumnos","22");{const w=await borrador(b);assert.equal(w.solucion,true);assert.equal(w.alumnos,22)}
 // Lo que llega de fuera no quita el cursor de donde se escribe.
 await a.locator("#tarea-titulo").focus();await b.fill("#tarea-enunciado","Otro enunciado");await vale(a,"#tarea-enunciado","Otro enunciado");assert.equal(await a.evaluate(()=>document.activeElement.id),"tarea-titulo");await a.keyboard.press("End");await a.keyboard.type(" bis");await vale(b,"#tarea-titulo","Título de A bis");
 // «Nueva» empieza de cero en las dos, y lo que se escriba después no trae lo de antes.
 await a.locator("#tarea-nueva").click();await a.getByRole("button",{name:"Sí, empezar otra"}).click();await vale(b,"#tarea-titulo","");await b.fill("#tarea-titulo","De cero");{const w=await borrador(b);assert.equal(w.titulo,"De cero");assert.equal(w.enunciado,"");assert.equal(w.criterios.length,0)}await vale(a,"#tarea-titulo","De cero");
});
console.log("El trabajo del alumno y el borrador del editor en dos pestañas, en ordenador y iPhone 13 emulado. Correcto.");
