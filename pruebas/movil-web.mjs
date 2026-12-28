// Taller como en un iPhone 13 y en un Android, emulados en Chromium: diseñar, exportar, compartir y trabajar sin conexión.
// Uso: node pruebas/movil-web.mjs   (necesita Playwright con Chromium; sin él termina con código 77, «omitida»)
// Emula pantalla, tacto e identificación del móvil, no Safari: la prueba en teléfonos reales de GUIA-FASE-C.md sigue haciendo falta.
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";

let chromium,devices;
try{({chromium,devices}=createRequire(import.meta.url)("playwright"))}
catch{console.log("Omitida: falta Playwright (npm i -g playwright y npx playwright install chromium).");process.exit(77)}

const raiz=resolve(".");
const tipos={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",".json":"application/json",".css":"text/css",".wasm":"application/wasm",".ttf":"font/ttf",".svg":"image/svg+xml",".png":"image/png"};
const servidor=createServer(async(req,res)=>{
 let camino=decodeURIComponent(new URL(req.url,"http://x").pathname);
 if(camino.endsWith("/"))camino+="index.html";
 const ruta=normalize(join(raiz,camino));
 if(!ruta.startsWith(raiz)){res.writeHead(403);res.end();return}
 try{const cuerpo=await readFile(ruta);res.writeHead(200,{"content-type":tipos[extname(ruta)]??"application/octet-stream"});res.end(cuerpo)}
 catch{res.writeHead(404);res.end()}
});
await new Promise(ok=>servidor.listen(0,"127.0.0.1",ok));
const origen="http://127.0.0.1:"+servidor.address().port+"/";
const navegador=await chromium.launch();

const envolvente=(p,texto)=>p.waitForFunction(t=>document.getElementById("envelope").textContent.trim()===t,texto,{timeout:60000})
 .catch(async()=>assert.fail("Envolvente esperada "+texto+", obtenida "+await p.textContent("#envelope")));
const cota=async(p,id,valor)=>{await p.fill("#f-"+id,String(valor));await p.press("#f-"+id,"Tab")};
async function descargar(p,nombre){
 const boton=p.getByRole("button",{name:nombre,exact:true});
 if(!await boton.isVisible())await p.locator("summary",{hasText:/^Más opciones$/}).tap();
 const [d]=await Promise.all([p.waitForEvent("download",{timeout:60000}),boton.tap()]);
 return readFile(await d.path());
}

try{
 for(const equipo of ["iPhone 13","Pixel 7"]){
  const contexto=await navegador.newContext({...devices[equipo],acceptDownloads:true});
  await contexto.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
  const p=await contexto.newPage(), errores=[];
  p.on("pageerror",e=>errores.push(e.message));
  await p.goto(origen);
  await p.getByRole("button",{name:/^Placa perforada/}).tap();
  await envolvente(p,"45 × 30 × 4 mm");
  const [ancho,visible]=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
  assert.ok(ancho<=visible,equipo+": la página se desborda ("+ancho+" > "+visible+")");
  const continuar=p.locator("#copiarMovilCAD");
  if(!await continuar.isVisible())await p.locator("#irFreeCAD").evaluate(e=>e.click());
  await continuar.waitFor({state:"visible",timeout:10000}).catch(()=>assert.fail(equipo+": falta el panel para continuar en el ordenador"));

  // Diseñar, exportar y compartir con conexión.
  await cota(p,"pitch",20);
  await envolvente(p,"60 × 40 × 4 mm");
  const tresMF=await descargar(p,"Descargar para imprimir");
  assert.equal(tresMF.subarray(0,2).toString(),"PK",equipo+": el 3MF no es un ZIP");
  const json=JSON.parse(await descargar(p,"JSON"));
  assert.match(JSON.stringify(json),/"pitch":20\b/,equipo+": el JSON no conserva el paso");
  const compartir=p.locator("summary",{hasText:/^Compartir diseño$/});
  if(!await p.locator("#makeShare").isVisible())await compartir.tap();
  await p.locator("#makeShare").tap();
  const enlace=await p.waitForFunction(()=>[...document.querySelectorAll("input,textarea,a")].map(e=>e.value||e.href||"").find(t=>/^https?:.*#./.test(t)&&t.length>60),null,{timeout:15000}).then(h=>h.jsonValue());
  const otro=await navegador.newContext(), ordenador=await otro.newPage();
  await ordenador.goto(origen+new URL(enlace).search+new URL(enlace).hash);
  await envolvente(ordenador,"60 × 40 × 4 mm");
  await otro.close();

  // Cerrar, quitar la conexión, volver a abrir y seguir trabajando.
  await p.evaluate(async()=>{await navigator.serviceWorker.ready;while(!navigator.serviceWorker.controller)await new Promise(ok=>setTimeout(ok,100))});
  await p.close();
  await contexto.setOffline(true);
  const q=await contexto.newPage();
  q.on("pageerror",e=>errores.push("sin conexión: "+e.message));
  await q.goto(origen);
  await q.getByRole("button",{name:/^Placa perforada/}).tap();
  await cota(q,"pitch",18);
  await envolvente(q,"54 × 36 × 4 mm");
  assert.match((await descargar(q,"JSON")).toString().replace(/\s/g,""),/"pitch":18\b/,equipo+": el JSON sin conexión no conserva el paso");
  assert.deepEqual(errores,[],equipo+": errores en la página");
  await contexto.close();
  console.log(equipo+": diseño, 3MF, JSON, enlace y trabajo sin conexión correctos.");
 }
}finally{await navegador.close();servidor.close()}
