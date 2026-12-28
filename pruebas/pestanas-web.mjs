// Pestañas de «Pieza nueva» en ordenador y en iPhone 13 emulado. Uso: node pruebas/pestanas-web.mjs [CARPETA DE CAPTURAS]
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
 await p.locator("#cards .card").first().click();await ver("80 × 50 × 5 mm");
 await poner("base","Caja abierta");await poner("length",66);await poner("width",34);await poner("height",28);await ver("66 × 34 × 28 mm");
 const v=async()=>(await diseño()).values;
 // Cuatro apoyos de 6 mm para una placa de 50 × 26.
 await p.getByRole("button",{name:"Añadir saliente"}).click();
 for(const [k,x] of [["form","Cilíndrico"],["d",4],["rise",6],["place","Desde los bordes"],["x",7],["y",8],["cols",2],["px",42],["rows",2],["py",18]])await poner("op1_"+k,x);
 // La pestaña no pregunta la cara: en la caja solo puede ir en el suelo.
 await p.getByRole("button",{name:"Añadir pestaña"}).click();
 assert.equal((await v()).op2_face,"Suelo");assert.equal(await p.locator("#f-op2_face").count(),0);
 for(const [k,x] of [["place","Desde los bordes"],["x",54],["y",8],["rows",2],["py",18]])await poner("op2_"+k,x);
 await ver("66 × 34 × 28 mm");
 assert.match(await p.locator('label[for="f-op2_x"]').locator("..").textContent(),/hasta el borde de la placa/);
 assert.match(await p.locator('[data-operacion="2"] small').first().textContent(),/gancho hacia la izquierda · placa de 1,6 a 6 mm de alto · ancho 4 · 1 × 2/);
 await foto("1-caja");
 // Una pestaña corta y gruesa se partiría: no se admite. Una algo rígida solo avisa.
 await p.locator("#f-op2_tt").fill("4");
 assert.match(await p.locator("#error-op2_tt").textContent(),/^Pestaña 2\. La pestaña se doblaría un .* y se partiría/);await foto("2-limite");
 await poner("op2_tt",1.4);assert.match(await p.locator(".avisos-libre").textContent(),/Pestaña 2: se dobla un 1,8 % .* En PLA conviene no pasar del 1,5 %/);
 await poner("op2_tt",1);assert.doesNotMatch(await p.locator(".avisos-libre").textContent(),/se dobla/);
 await poner("op2_look","Derecha");assert.equal((await v()).op2_look,"Derecha");await p.locator("#undo").click();assert.equal((await v()).op2_look,"Izquierda");
 if(equipo==="movil"){await p.locator("#verVista").click();await p.waitForTimeout(400);await foto("3-vista")}
 assert.deepEqual(errores,[]);
 console.log(equipo+": pestañas de la pieza nueva");
 await ctx.close();
}));console.log("Pestañas de «Pieza nueva» en ordenador y móvil: colocación, límites, avisos y deshacer.")}
finally{await navegador.close();servidor.close()}
