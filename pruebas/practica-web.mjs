// Práctica de ejemplo en Chromium, en ordenador y en un iPhone 13 emulado: de la página «Tareas» a la tabla corregida, y sin conexión.
// Uso: node pruebas/practica-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";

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
const C="ejemplos/ut-caja-sensor/";
const equipos={ordenador:{viewport:{width:1280,height:900}},movil:playwright.devices["iPhone 13"]};
try{await Promise.all(Object.entries(equipos).map(async([equipo,{defaultBrowserType,...opciones}])=>{
 // Sin bloquear el modo sin conexión: también se comprueba.
 const errores=[],ctx=await navegador.newContext({...opciones,acceptDownloads:true,locale:"es-ES"}),p=await ctx.newPage();ctx.setDefaultTimeout(20000);p.on("pageerror",e=>errores.push(e.message));
 await ctx.addInitScript(()=>{try{localStorage.getItem("Cotas3D-modo")||localStorage.setItem("Cotas3D-modo","completo")}catch{}});
 const foto=async n=>{if(capturas)await p.screenshot({path:join(capturas,equipo+"-"+n+".png")})},sobra=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 const listo=()=>p.waitForFunction(()=>document.getElementById("makeShare")?.disabled===false);
 await p.goto(origen);await listo();await p.waitForFunction(()=>navigator.serviceWorker.ready.then(r=>!!r.active&&caches.keys().then(l=>l.length>0)),null,{timeout:60000});
 // Sin red. En Descargas está con los demás ejemplos, y en Tareas, a la vista del profesor.
 await ctx.setOffline(true);await p.evaluate(()=>{document.getElementById("nav-Aula y descargas").click();document.getElementById("tabDescargas").click()});
 await p.locator("#descargas summary").click();assert(await p.locator("#descargas").getByRole("link",{name:"Práctica de ejemplo para una UT"}).isVisible());await p.locator("#tabTareas").click();await p.getByRole("link",{name:"Práctica de ejemplo para una Unidad de Trabajo (UT)"}).click();await p.locator("h1").waitFor();assert.equal(await p.locator("h1").innerText(),"Caja para un sensor");assert(await sobra()<=0,equipo+": la guía se desborda");await foto("1-guia");
 const bajar=async nombre=>{const [d]=await Promise.all([p.waitForEvent("download"),p.getByRole("link",{name:nombre}).click()]);return {name:d.suggestedFilename(),mimeType:"application/octet-stream",buffer:await readFile(await d.path())}};
 const copia=await bajar("Tarea, copia del profesor"),zip=await bajar("Tres entregas ficticias (ZIP)");assert.equal(copia.name,"tarea-caja-para-un-sensor-profesor.json");assert(zip.buffer.equals(await readFile(C+"entregas-ficticias.zip")));
 const esperado=await p.locator("#esperado tr[data-alias]").evaluateAll(l=>l.map(r=>[...r.cells].map(c=>c.textContent)));
 // El profesor carga los dos archivos a la vez y sale la tabla de la guía.
 await p.locator(".volver-app").click();await p.locator("#nav-Aula\\ y\\ descargas").click();await p.locator("#tabTareas").click();await listo();
 const ejemplo=p.getByRole("link",{name:"Práctica de ejemplo para una Unidad de Trabajo (UT)"});assert(await ejemplo.isVisible());
 await p.locator("#aula>summary").click();await p.locator('#aula input[type=file][multiple]').first().setInputFiles([copia,zip]);
 for(const [alias,criterios,nota,avisos] of esperado){
  const fila='#aula tr[data-alias="'+alias+'"]';
  await p.waitForFunction(([s,x])=>document.querySelector(s)?.innerText.replace(/\s+/g," ").includes(x),[fila,criterios],{timeout:60000}).catch(async()=>assert.fail(equipo+", alumno "+alias+": "+await p.locator("#aula").innerText()));
  const t=(await p.locator(fila).innerText()).replace(/\s+/g," ");
  assert(t.includes(nota),t);for(const x of avisos==="Nada"?[]:avisos.split(". "))assert(t.includes(x),t+" | "+x);
 }
 assert(await sobra()<=0);await p.locator('#aula tr[data-alias="3"]').scrollIntoViewIfNeeded();await foto("2-corregida");
 // «Hacerla como alumno» abre la tarea y pide el número.
 await ejemplo.click();await p.getByRole("link",{name:"Hacerla como alumno"}).click();await p.locator("#tarea-alias").waitFor();assert.match(await p.locator("#tarea-alumno").innerText(),/Caja para un sensor/);await p.fill("#tarea-alias","3");await p.keyboard.press("Enter");await listo();
 assert.match(await p.locator("#tarea-lista").innerText(),/Longitud: 65\s*mm/);await foto("3-alumno");
 assert(!await ejemplo.isVisible(),"con una tarea abierta no se enseña el enlace a la solución");assert.deepEqual(errores,[],equipo);await ctx.close();
}))}finally{await navegador.close();servidor.close()}
console.log("Práctica de ejemplo en ordenador e iPhone 13 emulado, sin conexión: guía, archivos, tarea y tabla corregida. Correcto.");
