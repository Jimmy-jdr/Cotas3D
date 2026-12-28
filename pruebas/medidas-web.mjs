// Medidas hasta la cama en Chromium, en ordenador y en móvil: topes, impresora elegida, avisos y exportación.
// Uso: node pruebas/medidas-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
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
 ctx.setDefaultTimeout(8000);
 p.on("pageerror",e=>errores.push(e.message));
 const foto=async n=>{if(capturas)await p.screenshot({path:join(capturas,equipo+"-"+n+".png")})};
 const poner=async(id,x)=>{const c=p.locator("#f-"+id);if(await c.evaluate(e=>e.tagName)==="SELECT")await c.selectOption(x);else{await c.fill(String(x));await c.press("Enter")}};
 // Botones que están en otras secciones de la página.
 const pulsar=id=>p.evaluate(id=>document.getElementById(id).click(),id);
 const diseño=()=>p.evaluate(()=>JSON.parse(localStorage.getItem("Cotas3D-design")));
 const error=async(id,patron)=>assert.match(await p.locator("#error-"+id).textContent(),patron);
 const listo=()=>p.waitForFunction(()=>!document.getElementById("makeShare").disabled&&document.getElementById("paraImprimir").getAttribute("aria-busy")==="false",null,{timeout:20000}).catch(async()=>{throw Error(equipo+" no termina: "+JSON.stringify(await p.evaluate(()=>["pieceName","envelope","draftState","status","avisoCama"].map(i=>document.getElementById(i).textContent).concat([...document.querySelectorAll(".field-error")].map(e=>e.textContent).filter(Boolean)))))});
 const boton3MF=()=>p.evaluate(()=>document.querySelector('[data-format="3MF"]').disabled),aviso=()=>p.locator("#avisoCama");
 const topes=id=>p.locator("#f-"+id).evaluate(e=>[e.max,e.parentElement.querySelector("[type=range]").max]);
 await p.goto(origen);
 // La abrazadera llega a 100 mm, y se avisa de que es alta y estrecha.
 await p.locator("#cards .card",{hasText:"Abrazadera para tubo"}).click();await listo();
 assert.deepEqual(await topes("width"),["256","256"]);assert.equal(await aviso().isVisible(),false);
 await poner("width",100);await listo();assert.equal((await diseño()).values.width,100);assert.match(await aviso().textContent(),/alta y estrecha/);
 assert.match(await p.locator("#envelope").textContent(),/× 100 mm$/);await foto("1-abrazadera");
 // Más que la cama no se admite, y se dice cuál es el máximo.
 await p.locator("#f-width").fill("300");await error("width",/El máximo es 256\. Es lo que cabe en la cama de la X1 \/ P1, de 256 × 256 × 256 mm/);
 await foto("2-limite");await p.locator("#f-width").press("Enter");assert.equal((await diseño()).values.width,100);await poner("width",100);
 // Con otra impresora cambia el máximo; si la pieza ya no cabe, se avisa y no se pierde.
 const impresora=x=>p.locator("#f-plate").evaluate((e,x)=>{e.value=x;e.dispatchEvent(new Event("change"))},x);
 await impresora("H2D · una boquilla");await listo();assert.deepEqual(await topes("width"),["325","325"]);await poner("width",300);await listo();assert.equal(await boton3MF(),false);
 await impresora("A1 mini");await listo();assert.equal((await diseño()).values.width,300);assert.equal(await boton3MF(),true);
 assert.match(await aviso().textContent(),/no cabe en la cama de 180 × 180 × 180 mm/);assert.equal((await topes("width"))[0],"180");await poner("width",20);await listo();assert.equal(await boton3MF(),false);
 // Una caja grande: base y tapa por separado, y las cotas interiores con la barra a su medida.
 await p.goto("about:blank");await p.goto(origen);await p.locator("#cards .card",{hasText:"Caja con tapa configurable"}).click();await listo();
 await poner("length",170);await listo();assert.equal(await aviso().isVisible(),false,"base y tapa caben juntas al recolocarlas");
 const antes=(await topes("window"))[1];await poner("width",150);await listo();assert.match(await aviso().textContent(),/se reparten en 2 placas/);assert.equal(await boton3MF(),false);await foto("3-caja");assert.deepEqual([antes,(await topes("window"))[1]],["170","170"]);
 // «Pieza nueva»: la base llega a la cama y la barra de un taladro, a la pieza.
 await p.goto("about:blank");await p.goto(origen);await p.locator("#cards .card").first().click();await listo();
 assert.deepEqual(await topes("length"),["249.5","249.5"]);await p.getByRole("button",{name:"Añadir taladro",exact:true}).click();await listo();
 const d=await p.locator("[id^=f-op][id$=_d]").first().evaluate(e=>e.parentElement.querySelector("[type=range]").max);assert.equal(d,"80");
 await poner("length",170);await listo();assert.equal((await diseño()).values.length,170);await foto("4-pieza-nueva");
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,"desborda en "+equipo);
 assert.deepEqual(errores,[]);await ctx.close();
}));console.log("Medidas en ordenador y móvil: topes según la cama, cambio de impresora, avisos y exportación.")}
finally{await navegador.close();servidor.close()}
