// Página «Tareas» en Chromium, en ordenador y en móvil: crear, repartir, hacer, guardar y entregar.
// Uso: node pruebas/tareas-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";
import {sample} from "../js/interchange.js";
import {plantilla} from "../js/templates.js";
import {leerArchivo} from "../js/entrega.js";
import {comprobar,datos,ejemplo,enlaceTarea,escribirTarea,leerTarea,paraAlumno,tareaDeEnlace} from "../js/tarea.js";

let playwright;
try{playwright=createRequire(import.meta.url)("playwright")}
catch{console.log("Omitida: falta Playwright (npm i -g playwright y npx playwright install chromium).");process.exit(77)}
const raiz=resolve("."),capturas=process.argv[2]?.endsWith(".json")?undefined:process.argv[2];
const tipos={".html":"text/html",".js":"text/javascript",".json":"application/json",".css":"text/css",".wasm":"application/wasm",".svg":"image/svg+xml",".png":"image/png"};
const servidor=createServer(async(req,res)=>{
 let camino=decodeURIComponent(new URL(req.url,"http://x").pathname);if(camino.endsWith("/"))camino+="index.html";
 const ruta=normalize(join(raiz,camino));if(!ruta.startsWith(raiz)){res.writeHead(403);res.end();return}
 try{const cuerpo=await readFile(ruta);res.writeHead(200,{"content-type":tipos[extname(ruta)]??"application/octet-stream"});res.end(cuerpo)}catch{res.writeHead(404);res.end()}
});
await new Promise(ok=>servidor.listen(0,"127.0.0.1",ok));
const origen="http://127.0.0.1:"+servidor.address().port+"/",navegador=await playwright.chromium.launch();
const tarea=leerTarea({...ejemplo,solucion:true,fecha:"2027-02-15",preguntas:[...ejemplo.preguntas,{tipo:"opcion",texto:"¿Qué sube al bajar la altura de capa?",opciones:["El tiempo","La <b>masa</b>"],correcta:0,porque:"Hay más capas.",puntos:1}]});
const propio={...sample(plantilla("casquillo"))},buf=x=>Buffer.from(typeof x==="string"?x:JSON.stringify(x));
const reto=await readFile("ejemplos/reto-nano.json");

const equipos={ordenador:{viewport:{width:1280,height:900}},movil:playwright.devices["iPhone 13"]};
try{await Promise.all(Object.entries(equipos).map(async([equipo,{defaultBrowserType,...opciones}])=>{
 const errores=[],fuera=[];
 const ctx=await navegador.newContext({...opciones,serviceWorkers:"block",acceptDownloads:true,locale:"es-ES"});ctx.setDefaultTimeout(8000);
 await ctx.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
 // Nada del alumnado sale del equipo: se anota cualquier petición a otro sitio.
 ctx.on("request",r=>{if(!r.url().startsWith(origen)&&!/^(data|blob):/.test(r.url()))fuera.push(r.url())});
 const listo=p=>p.waitForFunction(()=>!document.getElementById("makeShare").disabled&&document.getElementById("paraImprimir").getAttribute("aria-busy")==="false",null,{timeout:20000});
 const abrir=async(hash="")=>{const p=await ctx.newPage();p.on("pageerror",e=>errores.push(e.message));await p.goto(origen+hash);await listo(p);return p};
 const tareas=p=>p.evaluate(()=>{document.getElementById("nav-Aula y descargas").click();document.getElementById("tabTareas").click()});
 const almacen=(p,k)=>p.evaluate(k=>localStorage.getItem(k),k),claves=p=>p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith("Cotas3D-tarea/t/")));
 const foto=async(p,n,sitio)=>{if(!capturas)return;if(sitio)await p.locator(sitio).scrollIntoViewIfNeeded();await p.screenshot({path:join(capturas,equipo+"-"+n+".png")})};
 const bajar=async(p,accion)=>{const [d]=await Promise.all([p.waitForEvent("download"),accion()]);return {nombre:d.suggestedFilename(),datos:await readFile(await d.path())}};
 const dar=(p,sitio,name,x)=>p.locator(sitio).setInputFiles({name,mimeType:"application/octet-stream",buffer:x});
 const texto=(p,s)=>p.locator(s).innerText(),espera=(p,s,x)=>p.waitForFunction(([s,x])=>document.querySelector(s)?.innerText.includes(x),[s,x]);
 const cota=async(p,id,v)=>{await p.locator("#f-"+id).fill(String(v));await p.locator("#f-"+id).blur();await listo(p)};
 // El diseño propio, para comprobar que la tarea no lo toca.
 let p=await ctx.newPage();await p.goto(origen);await p.evaluate(e=>localStorage.setItem("Cotas3D-design",e),JSON.stringify(propio));await p.close();

 // ---- Profesor: el ejemplo de partida, una tarea nueva desde cero y sus avisos.
 p=await abrir();const antes=await almacen(p,"Cotas3D-design");await tareas(p);await p.locator("#tarea-editor>summary").click();
 await espera(p,"#tarea-revision","36 combinaciones distintas");assert.match(await texto(p,"#tarea-total"),/10 puntos/);await foto(p,"1-editor","#tarea-criterios");
 await p.locator("#tarea-tabla>summary").click();await p.locator("#tarea-tabla tbody tr").first().waitFor();assert.equal(await p.locator("#tarea-tabla tbody tr").count(),30);
 assert.equal(new Set(await p.locator("#tarea-tabla tbody tr").evaluateAll(l=>l.map(r=>[...r.querySelectorAll("td")].map(c=>c.textContent).join("|")))).size,30,"30 alumnos, 30 combinaciones");
 await p.locator("#tarea-nueva").click();await p.keyboard.press("Escape");assert.equal(await p.inputValue("#tarea-titulo"),ejemplo.titulo,"Escape conserva el borrador");
 await p.locator("#tarea-nueva").click();await p.getByRole("button",{name:"Sí, empezar otra"}).click();assert.equal(await p.inputValue("#tarea-titulo"),"");
 await p.locator("#tarea-compartir").click();assert(await p.locator("#tarea-reparto").isHidden(),"sin título no se reparte");assert.equal(await p.evaluate(()=>document.activeElement.id),"tarea-titulo");
 await p.fill("#tarea-titulo","Soporte con taladros");await p.fill("#tarea-enunciado","Diseña una placa.\n<img src=x onerror=alert(1)>");await p.selectOption("#tarea-pieza","libre:Placa");
 await p.locator("#tarea-mas-criterio").click();const f=n=>p.locator('[data-fila="'+n+'"]');
 await f("Criterio 1").getByLabel("Para quién").selectOption("propio");await f("Criterio 1").getByLabel("Desde").fill("40");await f("Criterio 1").getByLabel("De cuánto").fill("5");await f("Criterio 1").getByLabel("Hasta").fill("30");
 await p.locator('[data-fila="Criterio 1"][data-mal]').waitFor();assert.match(await texto(p,"#tarea-revision"),/✗ Criterio 1/);
 await f("Criterio 1").getByLabel("Hasta").fill("60");await espera(p,"#tarea-revision","5 combinaciones para 30 alumnos");
 await p.locator("#tarea-mas-criterio").click();await f("Criterio 2").getByLabel("Qué se pide").selectOption("operaciones:Taladro");await f("Criterio 2").getByLabel("Cuántos").fill("2");
 await p.locator('#tarea-mas [data-tipo="opcion"]').click();await f("Pregunta 1").locator("textarea").fill("¿Cuál?");await f("Pregunta 1").getByLabel("Opción 1",{exact:true}).fill("Sí");await f("Pregunta 1").getByLabel("Opción 2",{exact:true}).fill("No");
 await espera(p,"#tarea-revision","correcta");await f("Pregunta 1").getByLabel("La correcta es la opción 2").check();await p.waitForFunction(()=>!document.querySelector(".fila-tarea[data-mal]"));
 // El borrador sigue al recargar. La copia del profesor se vuelve a abrir igual y un archivo dañado no la toca.
 const borrador=await almacen(p,"Cotas3D-tarea/borrador");await p.reload();await listo(p);await tareas(p);if(!await p.locator("#tarea-titulo").isVisible())await p.locator("#tarea-editor>summary").click();
 assert.equal(await p.inputValue("#tarea-titulo"),"Soporte con taladros");
 const copia=await bajar(p,()=>p.locator("#tarea-copia").click());assert.equal(copia.nombre,"tarea-soporte-con-taladros-profesor.json");assert.equal(JSON.parse(copia.datos).preguntas[0].correcta,1);
 for(const [malo,dice] of [["{roto",/no/i],['{"format":"cotas3d-tarea-9"}',/versión más nueva/],[JSON.stringify({...tarea,pieza:"nada"}),/Plantilla desconocida/]]){
  await dar(p,"#tarea-abrir","x.json",buf(malo));await p.waitForFunction(()=>document.getElementById("tarea-mensaje").textContent);assert.match(await texto(p,"#tarea-mensaje"),dice);assert.equal(await p.inputValue("#tarea-titulo"),"Soporte con taladros");assert.equal(await almacen(p,"Cotas3D-tarea/borrador"),borrador,"un archivo dañado no borra el borrador");
 }
 // Repartir: enlace, QR y archivo llevan la misma tarea, sin la respuesta.
 await dar(p,"#tarea-abrir","copia.json",copia.datos);await espera(p,"#tarea-mensaje","Tarea abierta");await p.locator("#tarea-compartir").click();
 const enlace=await p.inputValue("#tarea-enlace");assert(enlace.startsWith(origen+"#t1="));const deEnlace=tareaDeEnlace(new URL(enlace).hash);assert(!("correcta" in deEnlace.preguntas[0]),"el enlace no lleva la respuesta");
 assert(await p.locator("#tarea-qr").evaluate(c=>c.width>50));const arch=await bajar(p,()=>p.locator("#tarea-archivo").click());assert.equal(arch.nombre,"tarea-soporte-con-taladros.json");assert.deepEqual(JSON.parse(arch.datos),deEnlace);await foto(p,"2-repartir","#tarea-qr");
 // Demasiado larga para un enlace: lo dice y ofrece el archivo. El ruido no se comprime.
 let azar=1;const ruido=n=>Array.from({length:n},()=>String.fromCharCode(0x4e00+(azar=azar*48271%2147483647)%9000)).join(""),larga=leerTarea({...ejemplo,enunciado:ruido(1500),preguntas:Array.from({length:12},()=>({tipo:"abierta",texto:ruido(300),puntos:1}))});
 await dar(p,"#tarea-abrir","larga.json",buf(escribirTarea(larga)));await espera(p,"#tarea-mensaje","Tarea abierta");await p.locator("#tarea-compartir").click();assert.match(await texto(p,"#tarea-reparto"),/Reparte el archivo/);assert.equal(await p.locator("#tarea-enlace").count(),0);
 // Un reto anterior se copia al editor y dice qué no ha podido copiar.
 {await dar(p,"#tarea-abrir","reto.json",reto);await espera(p,"#tarea-mensaje","Reto copiado");assert.equal(await p.inputValue("#tarea-titulo"),JSON.parse(reto).title)}
 // Probar como alumno usa un hueco propio y vuelve al editor.
 await dar(p,"#tarea-abrir","t.json",buf(escribirTarea(tarea)));await espera(p,"#tarea-mensaje","Tarea abierta");await p.fill("#tarea-numero","7");await p.locator("#tarea-probar").click();await listo(p);
 assert.match(await texto(p,"#tarea-alumno h2"),/^Prueba · Caja para sensor · alumno 7/);assert(await p.locator("#tarea-editor").isHidden());assert.deepEqual(await claves(p),[]);
 await p.locator("#tarea-salir").click();await listo(p);assert(await p.locator("#tarea-probar").isVisible());assert.equal(await almacen(p,"Cotas3D-tarea/prueba"),null,"la prueba se borra al salir");assert.equal(await almacen(p,"Cotas3D-design"),antes,"probar no toca el diseño propio");await p.close();

 // ---- Alumno: enlace, alias, datos propios y lista de lo que falta.
 p=await abrir(new URL(enlaceTarea(tarea,origen)).hash);assert.equal(await p.evaluate(()=>document.activeElement.id),"tarea-alias");assert.match(await texto(p,"#tarea-alumno"),/hasta el .*2027/);await foto(p,"3-alias");
 for(const [malo,dice] of [["Ana García",/una sola palabra|nombre/i],["",/./],["0",/1 al 999/],["a@b.es",/./]]){await p.fill("#tarea-alias",malo);await p.locator('#tarea-alumno button[type="submit"]').click();assert.match(await texto(p,"#tarea-alias-error"),dice);assert.deepEqual(await claves(p),[])}
 await p.fill("#tarea-alias","07");await p.keyboard.press("Enter");await listo(p);
 assert.equal(new URL(p.url()).hash,"","el enlace se retira de la dirección");const [clave]=await claves(p);assert.match(clave,/\/7$/);
 const suyos=datos(tarea,"7"),largo=suyos[0],pared=suyos[1];assert((await texto(p,"#tarea-lista")).includes("Longitud: "+largo));assert.match(await texto(p,"#tarea-cuenta"),/Te falta: \d de 7/);
 assert.equal(await p.locator("#tarea-lista b").count()+await p.locator("#tarea-alumno b").count(),0,"las opciones se muestran como texto");assert((await texto(p,"#tarea-alumno")).includes("La <b>masa</b>"));await foto(p,"4-tarea");
 // «Ir a la cota» lleva al campo, y al cambiarlo se actualiza la lista sin perder el foco.
 const falta=p.locator('#tarea-lista [data-foco="c1"]');if(await falta.count()){await falta.click();assert.equal(await p.evaluate(()=>document.activeElement.id),"f-wall");
  assert(await p.evaluate(()=>{const r=document.activeElement.getBoundingClientRect(),n=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return n===document.activeElement}),"la cota no queda tapada")}else await p.locator("#tarea-ir").click();
 await cota(p,"wall",pared);await cota(p,"length",largo);await cota(p,"width",32);assert.equal(await p.locator('#tareaBarra li[data-ok="false"]').count(),0,await texto(p,"#tareaBarra .cuenta"));
 if(equipo==="movil"){await p.locator("#f-wall").scrollIntoViewIfNeeded();const c=p.locator("#tareaCuenta");assert(await c.isVisible());assert.equal(await c.textContent(),"Faltan 3");await foto(p,"5-diseno");await c.click();assert(await p.locator("#tareaBarra details").evaluate(d=>d.open))}else{await p.evaluate(()=>scrollTo(0,0));await foto(p,"5-diseno")}
 // Otra pieza avisa y se puede volver. «Deshacer» sigue funcionando dentro de la tarea.
 await p.evaluate(()=>{document.getElementById("undo").click()});await listo(p);assert.notEqual(await p.inputValue("#f-width"),"32");await p.evaluate(()=>document.getElementById("redo").click());await listo(p);assert.equal(await p.inputValue("#f-width"),"32");
 // Lo que se pregunta no se enseña resuelto en Cálculos.
 assert.equal(await p.locator("#usage").evaluate(n=>getComputedStyle(n).display),"none");
 await p.locator("#tareaBarra").getByRole("button",{name:"Ver la tarea y entregar"}).click();
 await p.fill("#tarea-r0","veinte");await p.locator("#tarea-r0").blur();assert.match(await texto(p,"#tarea-r0-mal"),/solo el número/);assert.match(await texto(p,"#tarea-cuenta"),/Te falta: 3 de 7/);
 await p.fill("#tarea-r0","12,5");await p.fill("#tarea-r1","Bajaría el relleno.\nY endstream <script>");await p.getByLabel("El tiempo").check();await p.fill("#tarea-justificacion","Porque sí, €.");await espera(p,"#tarea-cuenta","Todo hecho: 7 de 7");
 // Todo sigue al recargar, sin pasos previos y con el diseño propio intacto.
 await p.reload();await listo(p);await tareas(p);assert.match(await texto(p,"#tarea-cuenta"),/Todo hecho: 7 de 7/);assert.equal(await p.inputValue("#tarea-r0"),"12,5");assert.equal(await p.inputValue("#tarea-justificacion"),"Porque sí, €.");assert(await p.getByLabel("El tiempo").isChecked());assert.equal(await almacen(p,"Cotas3D-design"),antes);
 // Entregar: un PDF que se vuelve a leer, con la pieza y los criterios que calcula Node por su cuenta.
 await p.locator("#tarea-entregar").click();await foto(p,"6-entregar","#tarea-descargar");assert.match(await texto(p,"#tarea-entrega"),/Súbelo a la tarea del aula virtual/);assert(!/faltan?/.test(await texto(p,"#tarea-entrega")));
 const pdf=await bajar(p,()=>p.locator("#tarea-descargar").click());assert.equal(pdf.nombre,"entrega-caja-para-sensor-07.pdf");const e=leerArchivo(new Uint8Array(pdf.datos));
 assert.equal(e.alias,"7");assert.deepEqual(e.tarea,paraAlumno(tarea));assert.equal(e.respuestas[1],"Bajaría el relleno.\nY endstream <script>");assert.equal(e.justificacion,"Porque sí, €.");assert.equal(e.vista,false);assert.deepEqual(e.resultado,[true,true,true,true]);
 assert.equal(e.diseno.values.width,32);assert(comprobar(tarea,"7",e.diseno,null).slice(0,2).every(c=>c.ok));assert(pdf.datos.includes("/DCTDecode"),"lleva la imagen de la pieza");if(capturas&&equipo==="ordenador")await (await import("node:fs/promises")).writeFile(join(capturas,"entrega.pdf"),pdf.datos);
 // La solución aparece después de entregar, y verla queda dicho en la entrega siguiente.
 assert.equal(await p.locator("#tarea-resuelta").innerText(),"");await p.locator("#tarea-ver-solucion").click();assert.match(await texto(p,"#tarea-resuelta"),/Respuesta: [\d,]+ cm³/);assert.match(await texto(p,"#tarea-resuelta"),/El tiempo.*Hay más capas/);await foto(p,"7-solucion","#tarea-resuelta");
 await p.fill("#tarea-justificacion","Otra.");await espera(p,"#tarea-entrega","Has hecho cambios después");const segunda=leerArchivo(new Uint8Array((await bajar(p,()=>p.locator("#tarea-descargar").click())).datos));assert.equal(segunda.vista,true);assert.equal(segunda.justificacion,"Otra.");

 // ---- La entrega como copia: pregunta antes de sustituir y «No» conserva lo guardado.
 await dar(p,"#import",pdf.nombre,pdf.datos);await p.getByRole("button",{name:"No, conservar el guardado"}).click();assert.equal(await p.inputValue("#tarea-justificacion"),"Otra.");
 await dar(p,"#import",pdf.nombre,pdf.datos);await p.getByRole("button",{name:"Sí, usar la copia"}).click();await listo(p);assert.equal(await p.inputValue("#tarea-justificacion"),"Porque sí, €.");
 // Archivos dañados: mensaje claro y nada cambia.
 const guardado=JSON.parse(await almacen(p,clave)).respuestas;
 for(const [n,x] of [["cortado.pdf",pdf.datos.subarray(0,pdf.datos.length/2)],["otro.pdf",buf("%PDF-1.4\n1 0 obj<<>>endobj")],["raro.json",buf('{"format":"cotas3d-entrega-1"}')],["tarea.json",buf('{"format":"cotas3d-tarea-1"}')],["basura.json",Buffer.from([0,255,1,2])]]){
  await p.evaluate(()=>{document.getElementById("status").textContent=""});await dar(p,"#import",n,x);await p.waitForFunction(()=>document.getElementById("status").textContent);assert(!/undefined|token|null|not valid/i.test(await p.textContent("#status")),n+": "+await p.textContent("#status"));assert.deepEqual(JSON.parse(await almacen(p,clave)).respuestas,guardado);
 }
 // Un diseño compartido se abre como propio: la tarea se guarda y no se mezcla.
 await p.evaluate(()=>document.getElementById("makeShare").click());const compartido=new URL(await p.inputValue("#shareURL")).hash;await p.goto(origen+compartido);await listo(p);assert(await p.locator("#tareaBarra").isHidden());assert.equal(JSON.parse(await almacen(p,"Cotas3D-design")).id,"caja");assert(JSON.parse(await almacen(p,clave)).diseno);
 // Desde «Tareas» se sigue donde estaba, y al borrar no queda nada de la tarea.
 await tareas(p);await p.getByRole("button",{name:/^Seguir «Caja para sensor»/}).click();await listo(p);assert.equal(await p.inputValue("#tarea-r0"),"12,5");
 await p.locator("#tarea-borrar").click();await p.getByRole("button",{name:"No",exact:true}).click();assert.equal((await claves(p)).length,1);await p.locator("#tarea-borrar").click();await p.getByRole("button",{name:"Sí, borrar"}).click();await listo(p);assert.deepEqual(await claves(p),[]);assert.equal(await almacen(p,"Cotas3D-tarea/activa"),null);
 // El mismo archivo en otro dispositivo limpio recupera el trabajo entero.
 await dar(p,"#tarea-archivo-alumno",pdf.nombre,pdf.datos);await listo(p);await espera(p,"#tarea-cuenta","Todo hecho: 7 de 7");
 // Con una tarea empezada, el enlace de otra abre la otra; al cancelar, la empezada sigue igual.
 await p.goto(origen+"?z"+new URL(enlaceTarea({...tarea,titulo:"Segunda tarea"},origen)).hash);await listo(p);await espera(p,"#tarea-alumno h2","Segunda tarea");assert(await p.locator("#tarea-alias").isVisible());await p.getByRole("button",{name:"Cancelar"}).click();await espera(p,"#tarea-cuenta","Todo hecho: 7 de 7");
 // Un enlace dañado avisa y no abre nada.
 await p.locator("#tarea-salir").click();await p.goto(origen+"?x#t1=AAAA");await listo(p);await espera(p,"#tarea-aviso","enlace");assert(await p.locator("#tareas").isVisible());assert.equal(new URL(p.url()).hash,"");
 await p.goto(origen+"?y#d1=AAAA");await listo(p);assert.match(await p.textContent("#status"),/Enlace de diseño no válido/);
 // Los retos anteriores se abren en Ejercicios como siempre.
 {await dar(p,"#import","reto.json",reto);await p.waitForFunction(()=>!document.getElementById("ejercicios").hidden);assert.match(await texto(p,"#reto-message"),/Reto abierto/)}
 const repetidos=()=>p.evaluate(()=>{const v=new Set(),r=[];for(const n of document.querySelectorAll("[id]")){if(v.has(n.id))r.push(n.id);v.add(n.id)}return r});assert.deepEqual(await repetidos(),[],"identificadores repetidos");
 // Ningún elemento se sale por el lado de la pantalla.
 await tareas(p);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"desborde horizontal");
 assert.deepEqual(errores,[]);assert.deepEqual(fuera,[],"peticiones a otros sitios");await ctx.close();
}));
console.log("Tareas en el navegador: crear, repartir, alias, guardado, entrega, solución, copia, archivos dañados y retos anteriores, en ordenador y móvil. Correcto.");
}finally{await navegador.close();servidor.close()}
