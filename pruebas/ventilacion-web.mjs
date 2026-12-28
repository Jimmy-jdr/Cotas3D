// Ventilación en Chromium, en ordenador y en móvil: ranuras giradas, texto calado, límites, paso de aire y enlace.
// Uso: node pruebas/ventilacion-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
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
 const esta=async(id,n)=>assert.equal(await p.locator("#f-"+id).count(),n,equipo+": "+id);
 const aire=()=>p.locator("#pasoAire").textContent(),error=async(id,patron)=>assert.match(await p.locator("#error-"+id).textContent(),patron);
 await p.goto(origen);
 await p.locator("#cards .card",{hasText:"Caja ESP32"}).click();await ver("101,4 × 175,2 × 28 mm");
 await p.locator("summary",{hasText:"Ventilación"}).click();
 // Ranuras: ángulo libre en la tapa y hasta 45° en las paredes, con el motivo.
 await esta("ventA",1);await esta("wallA",1);await esta("vent_text",0);
 const recto=await aire();assert.match(recto,/^Paso de aire: \d+ mm² en la tapa y \d+ mm² en las paredes\.$/);
 await poner("ventA",30);assert.notEqual(await aire(),recto);
 await p.locator("#f-wallA").fill("60");await error("wallA",/-45 a 45\. En una pared.*se descolgaría/);assert.equal((await diseño()).values.wallA,0);
 await poner("wallA",45);assert.equal((await diseño()).values.wallA,45);await foto("1-giradas");
 // Texto calado: aparecen sus cotas, y si no cabe se dice cuánto cabe.
 await poner("grille","Texto");for(const [id,n] of [["ventA",0],["opening",0],["vent_text",1],["ventSize",1]])await esta(id,n);
 await poner("vent_text","ESP32");await p.locator("#f-ventSize").fill("60");await error("ventSize",/no cabe calado en la tapa\. El tamaño máximo es/);
 await poner("ventSize",9);assert.equal((await diseño()).values.ventSize,9);await foto("2-texto");
 await p.waitForFunction(()=>!document.getElementById("makeShare").disabled,null,{timeout:40000});
 await pulsar("makeShare");const enlace=await p.locator("#shareURL").inputValue(),antes=(await diseño()).values;
 await p.goto("about:blank");await p.goto(enlace);await ver("101,4 × 175,2 × 28 mm");assert.deepEqual((await diseño()).values,antes);
 // Caja con tapa.
 await p.goto("about:blank");await p.goto(origen);await p.locator("#cards .card",{hasText:"Caja con tapa configurable"}).click();
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem("Cotas3D-design")).id==="caja");
 assert.match(await aire(),/^Paso de aire: \d+ mm² en la tapa\.$/);await poner("vent","Texto");await esta("vent_text",1);await foto("3-caja");
 await poner("vent","Cerrada");await esta("ventA",0);await esta("vent_text",0);assert.equal(await p.locator("#pasoAire").isVisible(),false);
 // «Pieza nueva».
 await p.goto("about:blank");await p.goto(origen);await p.locator("#cards .card").first().click();await ver("80 × 50 × 5 mm");
 await poner("base","Caja abierta");await ver("80 × 50 × 30 mm");
 await p.getByRole("button",{name:"Añadir rejilla",exact:true}).click();
 const k="op"+Math.max(...Object.keys((await diseño()).values).map(k=>+(/^op(\d+)_type$/.exec(k)?.[1]||0)));
 await poner(k+"_face","Frontal");await esta(k+"_dir",0);
 await p.locator("#f-"+k+"_ang").fill("50");await error(k+"_ang",/-45 a 45.*se descolgaría/);await poner(k+"_ang",45);await foto("4-pieza-nueva");
 await poner(k+"_mesh","Texto");await esta(k+"_ang",0);await esta(k+"_text",1);await poner(k+"_text","AULA 3");assert.equal((await diseño()).values[k+"_text"],"AULA 3");await foto("5-pieza-nueva-texto");
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,"desborda en "+equipo);
 assert.deepEqual(errores,[]);await ctx.close();
}));console.log("Ventilación en ordenador y móvil: ángulo, texto calado, límites, paso de aire y enlace.")}
finally{await navegador.close();servidor.close()}
