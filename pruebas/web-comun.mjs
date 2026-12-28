// Lo común de las pruebas de pantalla: servidor local, equipos, errores y peticiones que salen del equipo. No es una prueba.
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";

const tipos={".html":"text/html",".js":"text/javascript",".json":"application/json",".css":"text/css",".wasm":"application/wasm",".svg":"image/svg+xml",".png":"image/png"};
// Ejecuta «prueba» en cada equipo a la vez, cada uno con su navegador limpio. Sin Playwright termina con código 77, «omitida».
export async function enPantalla(prueba,{capturas=process.argv[2],equipos=["ordenador","movil"]}={}){
 let playwright;try{playwright=createRequire(import.meta.url)("playwright")}
 catch{console.log("Omitida: falta Playwright (npm i -g playwright y npx playwright install chromium).");process.exit(77)}
 const raiz=resolve("."),servidor=createServer(async(q,r)=>{
  let c=decodeURIComponent(new URL(q.url,"http://x").pathname);if(c.endsWith("/"))c+="index.html";const ruta=normalize(join(raiz,c));if(!ruta.startsWith(raiz)){r.writeHead(403);r.end();return}
  try{const b=await readFile(ruta);r.writeHead(200,{"content-type":tipos[extname(ruta)]??"application/octet-stream"});r.end(b)}catch{r.writeHead(404);r.end()}});
 await new Promise(ok=>servidor.listen(0,"127.0.0.1",ok));
 const origen="http://127.0.0.1:"+servidor.address().port+"/",navegador=await playwright.chromium.launch(),EQUIPOS={ordenador:{viewport:{width:1280,height:900}},movil:playwright.devices["iPhone 13"]};
 try{await Promise.all(equipos.map(async equipo=>{
  const {defaultBrowserType,...opciones}=EQUIPOS[equipo],ctx=await navegador.newContext({...opciones,serviceWorkers:"block",acceptDownloads:true,locale:"es-ES"}),errores=[],fuera=[];ctx.setDefaultTimeout(10000);
  await ctx.addInitScript(()=>{try{localStorage.getItem("Cotas3D-modo")??localStorage.setItem("Cotas3D-modo","completo")}catch{}});
  ctx.on("request",r=>{if(!r.url().startsWith(origen)&&!/^(data|blob):/.test(r.url()))fuera.push(r.url())});
  const listo=p=>p.waitForFunction(()=>!document.getElementById("makeShare").disabled&&document.getElementById("paraImprimir").getAttribute("aria-busy")==="false",null,{timeout:30000});
  const u={equipo,ctx,origen,listo,
   abrir:async(hash="",{espera=true}={})=>{const p=await ctx.newPage();p.on("pageerror",e=>errores.push(e.message));p.on("dialog",d=>d.accept().catch(()=>{}));await p.goto(origen+hash);if(espera)await listo(p);return p},
   ir:(p,tab,nav)=>p.evaluate(([t,n])=>{if(n)document.getElementById("nav-"+n)?.click();document.getElementById("tab"+t).click()},[tab,nav??{"Diseño":"Taller","Cálculos":"Ingeniería","Tareas":"Aula y descargas"}[tab]]),
   foto:async(p,n,sitio)=>{if(!capturas||capturas.endsWith(".json"))return;if(sitio)await p.locator(sitio).first().scrollIntoViewIfNeeded();await p.screenshot({path:join(capturas,equipo+"-"+n+".png")})},
   bajar:async(p,accion)=>{const [d]=await Promise.all([p.waitForEvent("download"),accion()]);return {nombre:d.suggestedFilename(),datos:await readFile(await d.path())}},
   dar:(p,sitio,...l)=>p.locator(sitio).setInputFiles(l.map(([name,x])=>({name,mimeType:"application/octet-stream",buffer:Buffer.from(x)}))),
   texto:async(p,s)=>(await p.locator(s).innerText()).replaceAll("\u00a0"," "),espera:(p,s,x)=>p.waitForFunction(([s,x])=>document.querySelector(s)?.innerText.replaceAll("\u00a0"," ").includes(x),[s,x])};
  await prueba(u);
  if(errores.length)throw Error(equipo+": error en la página: "+errores.join(" | "));if(fuera.length)throw Error(equipo+": peticiones a otro sitio: "+fuera.join(" "));
  await ctx.close();
 }))}finally{await navegador.close();servidor.close()}
}
