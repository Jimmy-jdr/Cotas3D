// La masa que fija la tarea, en pantalla: el profesor la ve y la cambia, el alumno la ve y sus ajustes no cuentan. En ordenador y iPhone 13 emulado.
// Uso: node pruebas/masa-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {leerArchivo} from "../js/entrega.js";
import * as T from "../js/tarea.js";
import {enPantalla} from "./web-comun.mjs";

// La práctica de la UT que ya está repartida.
const REPARTIDA="#t1=jVRNTxRBEP0rlTkPk2X5iJmohIA3YzAaL-ihmOndbdLTPfQHshJ-DEcPHgw3LyTsH_NVzy4LCtHDpLumq16_qnrVl8XE-Y5jUReNixy22o3IXvHGZlEWUcdkHI4O-JSpZ8-ULAVlg_M4VjbZRnMrHoc6qMVPOWdqxLtxliL3f4ZRqyiqrleeY_Jc0RtDhv3UkbqIymt4zEkZUqFXS3cAqJaC4KVALUcXKjoS1LOk5MMliBjwS6ANBDotsYCYJFxGbKhT1gXaGlHXCS7bZuZw23hn9cNEV9H-aQqRyTj86hbXYUjAOqyBM6HtHZrKevR2v_ps921UoKVI2ejVlEGhYdMk8AAJRiDInTuTcH3OPg385ihR1y-uPeMqqRYWSQh5I4PEtnWSi-56rzsOFQrea_WNpVOIhzlRzUxMbAPwG-1sUU_YBFUWjde5nKGojy_RyF6aJB2Gc17qwig7jTPYrof1CptOA2B3hA1fFPXmCDskjcgdbJJF4fH3qnwG7ysb8xfaZrW7hBtXL1Zwo2r7vwB1u-b3WiDPUStf1FtC7J_hM6Wns_hU_PiZfDrV6lYQ0Acx0fBV-MsH4dvPhAcHuUEM0qn74y8wIAvY_LgXWSNOpgzKlz-f1hrpDYQXdSMavBeMaCSkPFQlxEZNd3dT0QFwFr-MiGiQWz14r5U_yH6WVONKyoqGrARFJDVkupSnkHEGMTLWj7o-fpCm67PS1sQ_aDrBlRkXM4SxFtqNDD_WUTkGs1G5iSkr6e72LC2-k5Gxhs4xZ4PEVdCLG7uXyy3wqGJ9XHxk3yIB4TyHZ8igAaOOeYxsh9QQs_TLic5pynmA5QmI3D6qJ3zfYdq4O9GYaW5RSRRKxg7uebyGdwPV7HToXCHte6LVfKKVz2JbFeHu9r0kNkD7xQ_QzA9HJuOX3NZ9DdrmaV-9VrhbUpA6hKik_nt0qOEimMgVaUlHxc4vwVpfV78B",antigua=T.tareaDeEnlace(REPARTIDA);
const nueva=T.paraRepartir({...structuredClone(antigua),impresion:T.IMPRESION});
await enPantalla(async({equipo,ctx,abrir,ir,listo,texto,espera,dar,bajar,foto})=>{
 const masa=p=>p.locator("#tarea-masa"),campo=(p,n)=>masa(p).getByLabel(n),deEnlace=async p=>T.tareaDeEnlace(new URL(await p.inputValue("#tarea-enlace")).hash);

 // ---- El profesor: el ejemplo ya trae los valores, y elegir otro material pone su densidad.
 let p=await abrir();await ir(p,"Tareas");await p.locator("#tarea-editor>summary").click();
 await masa(p).waitFor();assert.deepEqual([await campo(p,"Material").inputValue(),await campo(p,"Densidad").inputValue(),await campo(p,"Relleno").inputValue(),await campo(p,"Perímetros").inputValue(),await campo(p,"Boquilla").inputValue()],["PLA","1.24","20","3","0.4"]);await foto(p,"masa-editor","#tarea-masa");
 await campo(p,"Material").selectOption("TPU");assert.equal(await campo(p,"Densidad").inputValue(),"1.21");assert.match(await masa(p).innerText(),/criterio de la app/);
 await campo(p,"Densidad").fill("9");await p.locator('#tarea-masa[data-mal]').waitFor();assert.match(await texto(p,"#tarea-revision"),/✗ Masa de la tarea, densidad: 9 no vale/);
 await p.locator("#tarea-compartir").click();assert(await p.locator("#tarea-reparto").isHidden(),"con un dato malo no se reparte");assert(await masa(p).evaluate(n=>n.contains(document.activeElement)));
 await campo(p,"Densidad").fill("1.2");await campo(p,"Perímetros").fill("2");await p.locator("#tarea-masa:not([data-mal])").waitFor();
 await p.locator("#tarea-compartir").click();await p.locator("#tarea-enlace").waitFor();assert.deepEqual((await deEnlace(p)).impresion,{material:"TPU",densidad:1.2,relleno:20,paredes:2,boquilla:.4});
 assert.match(await texto(p,"#tarea-reparto"),/versión más nueva.*abra otra vez el enlace/s,"se dice qué hacer con una app sin actualizar");await foto(p,"masa-reparto","#tarea-reparto");
 // Lo escrito se recupera al volver.
 await p.reload();await listo(p);await ir(p,"Tareas");await p.locator("#tarea-editor>summary").click();assert.equal(await campo(p,"Densidad").inputValue(),"1.2");
 // Sin masa en la tarea, el bloque sobra y el enlace es el de siempre.
 await p.locator('[data-fila="Criterio 3"] .quitar').click();assert(await masa(p).isHidden());
 await p.locator("#tarea-compartir").click();await p.locator("#tarea-enlace").waitFor();{const t=await deEnlace(p);assert.equal(t.format,"cotas3d-tarea-1");assert(!("impresion" in t));}assert(!/versión más nueva/.test(await texto(p,"#tarea-reparto")));

 // ---- Una tarea antigua abierta en el editor no cambia sola.
 await dar(p,"#tarea-abrir",["antigua.json",T.escribirTarea({...antigua,preguntas:antigua.preguntas.map(q=>q.tipo==="opcion"?{...q,correcta:0}:q)})]);await espera(p,"#tarea-mensaje","Tarea abierta");
 assert.match(await masa(p).innerText(),/versión anterior.*ajustes de cada alumno/s);await p.locator("#tarea-compartir").click();await p.locator("#tarea-enlace").waitFor();assert.equal(T.huella(await deEnlace(p)),"ee67f68e5eec8051","sigue siendo la que está repartida");await foto(p,"masa-antigua","#tarea-masa");
 await p.reload();await listo(p);await ir(p,"Tareas");await p.locator("#tarea-editor>summary").click();assert.match(await masa(p).innerText(),/versión anterior/,"tampoco cambia al recuperar el borrador");
 await masa(p).getByRole("button",{name:"Fijar los valores"}).click();assert.equal(await campo(p,"Densidad").inputValue(),"1.24");await espera(p,"#tarea-mensaje","otra tarea");
 await p.locator("#tarea-compartir").click();await p.locator("#tarea-enlace").waitFor();assert.deepEqual(await deEnlace(p),T.paraAlumno(nueva));await p.close();

 let linea;
 // ---- El alumno 5, con 100 mm y pared de 2,8: ve con qué se calcula, y sus ajustes no la cambian.
 // La práctica pregunta el volumen, y por eso esconde el consumo. Sin esa pregunta, los gramos del diseño y los de la tarea se ven a la vez.
 const vista=T.paraRepartir({...nueva,preguntas:nueva.preguntas.filter(q=>q.tipo!=="calculo")});p=await abrir(new URL(T.enlaceTarea(vista,"https://x.test/")).hash);await p.fill("#tarea-alias","5");await p.keyboard.press("Enter");await listo(p);
 linea=()=>p.locator("#tarea-lista li").filter({hasText:"Masa estimada"}).innerText();
 assert.match(await texto(p,"#tarea-lista"),/La masa se calcula con PLA de 1,24 g\/cm³, 20 % de relleno, 3 perímetros y boquilla de 0,4 mm/);await foto(p,"masa-alumno","#tarea-lista");
 await ir(p,"Diseño");if(equipo==="movil")await p.evaluate(()=>document.getElementById("verCotas")?.click());
 for(const [k,v] of [["length","100"],["wall","2.8"]]){await p.locator("#f-"+k).fill(v);await p.locator("#f-"+k).blur();await listo(p)}
 const notas=()=>p.locator("[data-masa-tarea]").evaluateAll(l=>l.filter(n=>!n.hidden).map(n=>n.textContent));assert.deepEqual(await notas(),[],"con los ajustes de la tarea no hace falta decir nada");
 await ir(p,"Cálculos");await p.locator("#density").fill("0.1");await p.locator("#density").blur();await p.waitForFunction(()=>[...document.querySelectorAll("[data-masa-tarea]")].some(n=>!n.hidden));
 assert.match(await texto(p,"#usage"),/≈ 4,/);assert.deepEqual([...new Set(await notas())].map(x=>x.replace(/\u00a0/g," ")),["Para la tarea cuentan 50,35 g: la masa se calcula con lo que fija ella."]);await foto(p,"masa-calculos","#usage");
 await ir(p,"Tareas");assert.match((await linea()).replace(/\u00a0/g," "),/✗[^]*ahora 50,35 g/);
 await p.locator("#tarea-entregar").click();const {datos}=await bajar(p,()=>p.locator("#tarea-descargar").click()),e=leerArchivo(new Uint8Array(datos));assert.equal(e.diseno.analysis.density,"0.1");assert.equal(e.resultado[vista.criterios.findIndex(c=>c.que==="masa")],false);
 await p.locator("#tarea-salir").click();assert.deepEqual(await notas(),[],"fuera de la tarea no queda la nota");await p.close();

 // Si la tarea pregunta el volumen, el consumo no se ve y la nota tampoco.
 p=await abrir(new URL(T.enlaceTarea(nueva,"https://x.test/")).hash);await p.fill("#tarea-alias","5");await p.keyboard.press("Enter");await listo(p);await ir(p,"Cálculos");await p.locator("#density").fill("0.1");await p.locator("#density").blur();await p.waitForTimeout(300);
 assert(await p.locator("#usage").isHidden());assert.equal(await p.locator("[data-masa-tarea]:visible").count(),0);await p.close();

 // ---- La tarea antigua sigue igual para el alumno: cuentan sus ajustes y no se dice otra cosa.
 p=await abrir(REPARTIDA);await p.fill("#tarea-alias","5");await p.keyboard.press("Enter");await listo(p);assert(!/La masa se calcula con/.test(await texto(p,"#tarea-lista")));
 // Con TPU, los gramos del criterio son los de la tarjeta «Lista para imprimir». La práctica esconde el consumo en pantalla, así que se lee del documento.
 await ir(p,"Diseño");await p.evaluate(()=>{const n=document.getElementById("f-material");n.value="TPU";n.dispatchEvent(new Event("input",{bubbles:true}));n.dispatchEvent(new Event("change",{bubbles:true}))});await listo(p);await ir(p,"Tareas");
 const tarjeta=/([\d,]+) g/.exec(await p.locator("#listaImprimir .gasto").first().textContent())?.[1],suya=/ahora ([\d,]+) g/.exec((await linea()).replace(/\u00a0/g," "))?.[1];assert(suya&&Math.abs(parseFloat(suya.replace(",","."))-parseFloat(tarjeta.replace(",",".")))<=.5,"TPU: el criterio dice "+(await linea())+" y la tarjeta "+tarjeta);await p.close();
});
console.log("Masa de la tarea en pantalla: editor, tarea antigua, reparto y alumno, en ordenador y iPhone 13 emulado. Correcto.");
