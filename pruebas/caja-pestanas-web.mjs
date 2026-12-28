// Caja ESP32 + DHT22 en Chromium, en ordenador y en móvil: elegir pestañas, subir la altura, avisos, compartir y recargar.
// Uso: node pruebas/caja-pestanas-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";

let playwright;
try{playwright=createRequire(import.meta.url)("playwright")}
catch{console.log("Omitida: falta Playwright (npm i -g playwright y npx playwright install chromium).");process.exit(77)}
const raiz=resolve("."),capturas=process.argv[2];
const tipos={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",".json":"application/json",".css":"text/css",".wasm":"application/wasm",".svg":"image/svg+xml",".png":"image/png"};
const servidor=createServer(async(req,res)=>{
 let camino=decodeURIComponent(new URL(req.url,"http://x").pathname);if(camino.endsWith("/"))camino+="index.html";
 const ruta=normalize(join(raiz,camino));if(!ruta.startsWith(raiz)){res.writeHead(403);res.end();return}
 try{const cuerpo=await readFile(ruta);res.writeHead(200,{"content-type":tipos[extname(ruta)]??"application/octet-stream"});res.end(cuerpo)}catch{res.writeHead(404);res.end()}
});
await new Promise(ok=>servidor.listen(0,"127.0.0.1",ok));
const origen="http://127.0.0.1:"+servidor.address().port+"/",navegador=await playwright.chromium.launch();
const equipos={ordenador:{viewport:{width:1280,height:900}},movil:playwright.devices["iPhone 13"]};
try{await Promise.all(Object.entries(equipos).map(async([equipo,opciones])=>{
 const {defaultBrowserType,...o}=opciones,ctx=await navegador.newContext({...o,serviceWorkers:"block",acceptDownloads:true}),p=await ctx.newPage(),errores=[];
 await ctx.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
 ctx.setDefaultTimeout(30000);
 p.on("pageerror",e=>errores.push(e.message));
 const ver=async(t)=>p.waitForFunction(t=>document.getElementById("envelope").textContent===t,t,{timeout:60000}).catch(async()=>{throw Error(equipo+": se esperaba "+t+" y hay "+JSON.stringify(await p.evaluate(()=>["pieceName","envelope","status","draftState"].map(i=>document.getElementById(i).textContent)))+" "+errores)});
 const foto=async n=>{if(capturas)await p.screenshot({path:join(capturas,equipo+"-"+n+".png")})};
 const poner=async(id,x)=>{const c=p.locator("#f-"+id);if(await c.evaluate(e=>e.tagName)==="SELECT")await c.selectOption(x);else{await c.fill(String(x));await c.press("Enter")}};
 // Botones que están en otras secciones de la página.
 const pulsar=id=>p.evaluate(id=>document.getElementById(id).click(),id);
 const diseño=()=>p.evaluate(()=>JSON.parse(localStorage.getItem("Cotas3D-design")));
 await p.goto(origen);
 await p.locator("#cards .card",{hasText:"Caja ESP32"}).click();await ver("101,4 × 175,2 × 28 mm");
 // El campo muestra la altura real, no el valor guardado.
 assert.equal(await p.locator("#f-boxH").inputValue(),"28");assert.equal((await diseño()).values.boxH,24);
 assert.equal(await p.locator("#f-tabT").count(),0);await foto("1-inicio");
 await poner("hold","Pestañas");await ver("101,4 × 175,2 × 28 mm");
 for(const id of ["boardT","tabW","tabT","tabHook"])assert.equal(await p.locator("#f-"+id).count(),1,id);
 assert.equal(await p.locator("#avisoPestana").count(),0);
 await poner("boxH",42);await ver("101,4 × 175,2 × 42 mm");
 assert.match(await p.locator("#hint-boxH").textContent(),/Ahora los apoyos miden 9 mm/);await foto("2-alta");
 // Por debajo de lo que necesita la placa no se admite, y volver a esa altura la deja otra vez en automático.
 await p.locator("#f-boxH").fill("20");
 assert.match(await p.locator("#error-boxH").textContent(),/Intervalo permitido: 28 a 256/);
 await poner("boxH",28);await ver("101,4 × 175,2 × 28 mm");assert.equal((await diseño()).values.boxH,24);
 // Una pestaña rígida avisa; una que se partiría no se admite.
 await poner("tabT",1.6);assert.match(await p.locator("#avisoPestana").textContent(),/se doblan un 2,/);await foto("3-aviso");
 await poner("tabHook",.9);
 await p.locator("#f-stand").fill("4");
 assert.match(await p.locator(".field-error:not(:empty)").textContent(),/partirían/);
 assert.equal((await diseño()).values.stand,6);await p.locator("#f-stand").fill("6");await p.locator("#f-stand").press("Enter");
 await p.waitForFunction(()=>!document.getElementById("makeShare").disabled);
 await pulsar("makeShare");const enlace=await p.locator("#shareURL").inputValue(),antes=(await diseño()).values;
 await p.goto("about:blank");await p.goto(enlace);await ver("101,4 × 175,2 × 28 mm");
 assert.deepEqual((await diseño()).values,antes);
 // Un diseño guardado por la edición anterior se abre igual.
 await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem("Cotas3D-design"));for(const k of ["boxH","hold","boardT","tabW","tabT","tabHook"])delete s.values[k];localStorage.setItem("Cotas3D-design",JSON.stringify(s))});
 await p.goto("about:blank");await p.goto(origen);await p.waitForFunction(()=>JSON.parse(localStorage.getItem("Cotas3D-design")).values.hold==="Bridas");
 assert.equal((await diseño()).id,"termica");
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,"desborda en "+equipo);
 assert.deepEqual(errores,[]);await ctx.close();
}));console.log("Caja ESP32 en ordenador y móvil: pestañas, altura, avisos, enlace y diseño anterior.")}
finally{await navegador.close();servidor.close()}
