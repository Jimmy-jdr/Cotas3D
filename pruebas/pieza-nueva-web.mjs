// «Pieza nueva» en Chromium, en ordenador y en móvil: crear, añadir, editar, avisar, quitar, deshacer, compartir y exportar.
// Uso: node pruebas/pieza-nueva-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";
import {readDesign} from "../js/interchange.js";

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
 const ver=async(t)=>p.waitForFunction(t=>document.getElementById("envelope").textContent===t,t,{timeout:60000}).catch(async()=>{throw Error(equipo+": se esperaba "+t+" y hay "+JSON.stringify(await p.evaluate(()=>["pieceName","envelope","status","draftState"].map(i=>document.getElementById(i).textContent)))+" "+errores)});
 const foto=async n=>{if(capturas)await p.screenshot({path:join(capturas,equipo+"-"+n+".png")})};
 const poner=async(id,x)=>{const c=p.locator("#f-"+id);if(await c.evaluate(e=>e.tagName)==="SELECT")await c.selectOption(x);else{await c.fill(String(x));await c.press("Enter")}};
 // Botones que están en otras secciones de la página.
 const pulsar=id=>p.evaluate(id=>document.getElementById(id).click(),id);
 const diseño=()=>p.evaluate(()=>JSON.parse(localStorage.getItem("Cotas3D-design")));
 await p.goto(origen);
 await p.locator("#cards .card").first().click();await ver("80 × 50 × 5 mm");
 assert.equal(await p.locator("#pieceName").textContent(),"Pieza nueva");await foto("1-inicio");
 await poner("corner","Redondeo");await poner("cornerR",6);await poner("top","Chaflán");await ver("80 × 50 × 5 mm");
 await p.getByRole("button",{name:"Añadir taladro"}).click();
 assert.equal(await p.evaluate(()=>document.activeElement.id),"f-op1_face");
 await poner("op1_place","En las esquinas");
 assert.equal(await p.locator("#f-op1_x").count(),0);assert.equal(await p.locator("#f-op1_margin").count(),1);
 // Una cota que no cabe avisa en su campo y no toca la pieza.
 await p.locator("#f-op1_margin").fill("2");
 assert.match(await p.locator("#error-op1_margin").textContent(),/^Taladro 1\. No cabe en la cara/);
 assert.equal((await diseño()).values.op1_margin,8);await foto("2-aviso");
 await poner("op1_margin",9);assert.equal((await diseño()).values.op1_margin,9);
 await p.getByRole("button",{name:"Añadir rejilla"}).click();await ver("80 × 50 × 5 mm");
 assert.equal(await p.locator(".operaciones>li").count(),2);
 assert.match(await p.locator('[data-operacion="1"] small').first().textContent(),/Ø 5 · 4 esquinas, a 9 mm/);
 await foto("3-rejilla");
 if(equipo==="movil"){await p.locator("#verVista").click();await p.waitForTimeout(300);await foto("4-vista");await p.locator("#verCotas").click()}
 await p.getByRole("button",{name:"Quitar Rejilla 2"}).click();assert.equal(await p.locator(".operaciones>li").count(),1);
 await p.getByRole("button",{name:"Añadir hueco o ranura"}).click();
 assert.ok("op3_type" in (await diseño()).values,"El número de una operación quitada no se reutiliza");
 await p.locator("#undo").click();await p.locator("#undo").click();await ver("80 × 50 × 5 mm");
 assert.deepEqual((await diseño()).values.op2_type,"Rejilla");
 // Enlace y archivo.
 const antes=(await diseño()).values;
 await pulsar("makeShare");const url=await p.locator("#shareURL").inputValue();assert.ok(url.length<2500,"El enlace debe caber en un QR: "+url.length);
 const q=await ctx.newPage();await q.goto(url);await q.waitForFunction(()=>document.getElementById("envelope").textContent==="80 × 50 × 5 mm");
 assert.deepEqual((await q.evaluate(()=>JSON.parse(localStorage.getItem("Cotas3D-design")))).values,antes);await q.close();
 for(const formato of ["STL","3MF","STEP","JSON"]){
  const b=p.locator('#exports [data-format="'+formato+'"]');if(!await b.isVisible())await p.locator("#moreExports summary").click();
  const [d]=await Promise.all([p.waitForEvent("download"),b.click()]);const texto=await readFile(await d.path());assert.ok(texto.length>500,formato);
  if(formato==="JSON")assert.deepEqual(readDesign(texto.toString()).values,antes);
 }
 const [ficha]=await Promise.all([p.waitForEvent("download"),pulsar("ficha")]);assert.ok((await readFile(await ficha.path())).length>5000);
 // Cambiar de base conserva las operaciones.
 await poner("base","Cilindro");await ver("50 × 50 × 5 mm");assert.equal((await diseño()).values.op1_place,"Centrado");
 assert.equal(await p.locator("#f-corner").count(),0);
 // Las demás bases, con operaciones en otras caras, salientes y texto.
 const anadir=nombre=>p.getByRole("button",{name:"Añadir "+nombre,exact:true}).click(),n=async()=>Math.max(...Object.keys((await diseño()).values).map(k=>+(/^op(\d+)_type$/.exec(k)?.[1]??0)));
 await poner("base","Caja abierta");await ver("80 × 50 × 30 mm");assert.equal((await diseño()).values.op1_face,"Suelo");assert.equal(await p.locator("#f-top").count(),0);
 await anadir("saliente");let k=await n();await poner("op"+k+"_bore","Con taladro");await poner("op"+k+"_place","En las esquinas");await poner("op"+k+"_form","Cilíndrico");
 await anadir("texto");k=await n();await poner("op"+k+"_face","Frontal");await poner("op"+k+"_text","Lucía 3");await ver("80 × 50,8 × 30 mm");await foto("5-caja");
 // Al cambiar de cara, los campos y sus ayudas son los de la cara nueva.
 {const v=(await diseño()).values;for(const c of ["x","y"])if(await p.locator("#f-op"+k+"_"+c).count())assert.equal(Number(await p.locator("#f-op"+k+"_"+c).inputValue()),v["op"+k+"_"+c]);
  assert.match(await p.locator("#hint-op"+k+"_y").textContent(),/cara inferior/)}
 // Con el teclado, el foco sigue en la opción que se acaba de cambiar.
 await p.locator("#f-op"+k+"_face").focus();await poner("op"+k+"_face","Trasera");assert.equal(await p.evaluate(()=>document.activeElement.id),"f-op"+k+"_face");await poner("op"+k+"_face","Frontal");
 await p.locator("#f-op"+k+"_text").fill("¿?");assert.match(await p.locator("#error-op"+k+"_text").textContent(),/letras, cifras, espacios o guiones/);assert.equal((await diseño()).values["op"+k+"_text"],"Lucía 3");
 await poner("op"+k+"_text","Lucía 3");await poner("op"+k+"_mode","Grabado");await ver("80 × 50 × 30 mm");
 if(equipo==="movil"){await p.locator("#verVista").click();await p.waitForTimeout(300);await foto("6-caja-vista");await p.locator("#verCotas").click()}
 {const b=p.locator('#exports [data-format="3MF"]');if(!await b.isVisible())await p.locator("#moreExports summary").click();const [d]=await Promise.all([p.waitForEvent("download"),b.click()]);assert.ok((await readFile(await d.path())).length>5000,"3MF de la caja")}
 await poner("base","Perfil en L");await ver("80 × 50 × 40 mm");await poner("inner","Redondeo");await poner("innerR",5);await p.locator("[data-operacion=\"1\"] button").first().click();await poner("op1_face","Ala vertical");await ver("80 × 50 × 40 mm");await foto("7-perfil");
 await poner("base","Hexágono");await p.waitForFunction(()=>/^46,19 × 40/.test(document.getElementById("envelope").textContent),null,{timeout:60000});await foto("8-hexagono");
 {const [d]=await Promise.all([p.waitForEvent("download"),pulsar("ficha")]);assert.ok((await readFile(await d.path())).length>5000)}
 // Avellanado por las dos caras: opcional, con un solo diámetro, solo en un taladro pasante y con su arreglo cuando no cabe.
 {const q=await ctx.newPage();q.on("pageerror",e=>errores.push(e.message));const boton=id=>q.locator("#arreglo-"+id+" button"),valores=()=>q.evaluate(()=>JSON.parse(localStorage.getItem("Cotas3D-design")).values),libre=()=>q.waitForFunction(()=>!document.getElementById("makeShare").disabled,null,{timeout:60000});
  await q.goto(origen);await q.evaluate(()=>localStorage.removeItem("Cotas3D-design"));await q.goto("about:blank");await q.goto(origen);await q.locator("#cards .card").first().click();await libre();
  await q.getByRole("button",{name:"Añadir taladro"}).click();await libre();assert.equal(await q.locator("#f-op1_seat").inputValue(),"Sin avellanar");assert.equal(await q.locator("#f-op1_sink").count(),0);
  assert.deepEqual(await q.locator("#f-op1_seat option").allInnerTexts(),["Sin avellanar","Avellanado","Avellanado por las dos caras"]);
  await q.locator("#f-op1_seat").selectOption("Avellanado por las dos caras");await libre();assert.equal(await q.locator("#f-op1_sink").count(),1);assert.equal((await valores()).op1_seat,"Avellanado por las dos caras");if(capturas)await q.screenshot({path:join(capturas,equipo+"-9-dos-caras.png")});
  // Ciego no puede ser: lo dice en su campo y ofrece volver.
  await q.locator("#f-op1_end").selectOption("Ciego");assert.match(await q.locator("#error-op1_end").textContent(),/^Taladro 1\. El avellanado por las dos caras necesita un taladro pasante/);assert.equal((await valores()).op1_end,"Pasante");
  assert.deepEqual(await boton("op1_end").allInnerTexts(),["Poner «Pasante»"]);await boton("op1_end").click();await libre();assert.equal(await q.locator("#f-op1_end").inputValue(),"Pasante");
  // Si los dos conos se tocan, propone uno que quepa.
  await q.locator("#f-op1_sink").fill("10.5");assert.match(await q.locator("#error-op1_sink").textContent(),/^Taladro 1\. Los dos avellanados suman 5,5 mm de profundidad y deben quedar por debajo de los 5 mm/);
  await boton("op1_sink").first().click();await libre();assert.equal((await valores()).op1_sink,9.9);
  await q.evaluate(()=>document.getElementById("makeShare").click());const url=await q.locator("#shareURL").inputValue(),r=await ctx.newPage();await r.goto(url);await r.waitForFunction(()=>document.getElementById("envelope").textContent==="80 × 50 × 5 mm");
  assert.equal((await r.evaluate(()=>JSON.parse(localStorage.getItem("Cotas3D-design")))).values.op1_seat,"Avellanado por las dos caras");await r.close();await q.close()}
 // El resto de la aplicación sigue funcionando con la pieza abierta y al volver a una plantilla.
 for(const area of await p.locator("nav button").all()){await area.click();await p.waitForTimeout(80)}
 await p.goto(origen);await p.locator("#cards .card",{hasText:"Placa perforada"}).click();await ver("45 × 30 × 4 mm");
 assert.deepEqual(errores,[]);
 if(equipo==="movil")assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Desborda a lo ancho");
 await ctx.close();console.log("Pieza nueva en "+equipo+": correcta");
}));
 // Con un banco simulado: Taller avisa junto a los botones de exportar de lo que solo existe en FreeCAD.
 const ctx=await navegador.newContext({serviceWorkers:"block"}),p=await ctx.newPage(),errores=[];let medidas={},revision=0,valores;
 await ctx.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
 ctx.setDefaultTimeout(8000);p.on("pageerror",e=>errores.push(e.message));
 await ctx.route("https://jimmy-jdr.github.io/**",async r=>{const camino=new URL(r.request().url()).pathname.replace("/Cotas3D/","")||"index.html";
  try{await r.fulfill({body:await readFile(join(raiz,camino)),contentType:tipos[extname(camino)]??"application/octet-stream"})}catch{await r.fulfill({status:404,body:""})}});
 await ctx.route("http://127.0.0.1:49321/**",async r=>{
  const cors={"access-control-allow-origin":"*","access-control-allow-headers":"*"};if(r.request().method()==="OPTIONS")return r.fulfill({status:204,headers:cors});
  const datos=r.request().postDataJSON?.();if(datos?.diseno){valores=datos.diseno.values;revision++}
  await r.fulfill({headers:cors,json:r.request().url().endsWith("/estado")?{version:"1.4.0",envio_solidos:true,parametricas:["libre"],emparejamiento:true}:
   {protocolo:"1.0",pieza_id:datos.pieza_id,revision,valores_taller:valores,medidas:{envolvente_mm:[80,50,5],...medidas}}});
 });
 await p.goto("https://jimmy-jdr.github.io/Cotas3D/");await p.locator("#cards .card").first().click();await p.waitForFunction(()=>document.getElementById("envelope").textContent==="80 × 50 × 5 mm");
 const enviar=async()=>{const r=revision;await p.evaluate(()=>{const c=document.getElementById("codigoFreeCAD");c.value="s_prueba";document.getElementById("enviarFreeCAD").click()});
  await p.waitForFunction(n=>document.getElementById("resultadoFreeCAD").textContent.includes("Revisión "+n),r+1)};
 const aviso=p.locator("#avisoFreeCAD");await enviar();assert.equal(await aviso.isVisible(),false);
 medidas={operaciones_modificadas:["Hueco o ranura 2"],operaciones_propias:["Pocket"]};await enviar();
 assert.equal(await aviso.textContent(),"Estos archivos no llevan lo que has cambiado en FreeCAD: «Hueco o ranura 2», «Pocket». Para imprimirlo, usa en FreeCAD Cotas3D → Exportar para imprimir.");
 assert.match(await p.locator("#resultadoFreeCAD").textContent(),/Se conserva lo añadido en FreeCAD: Pocket · Se conserva lo cambiado en FreeCAD: Hueco o ranura 2/);
 if(capturas)await p.screenshot({path:join(capturas,"aviso-freecad.png")});
 await p.reload();await p.getByRole("button",{name:"Diseño",exact:true}).click();await aviso.waitFor();
 // Otra pieza no hereda el aviso, y desaparece al quitar los cambios.
 await p.evaluate(()=>[...document.querySelectorAll("#cards .card")][1].click());await aviso.waitFor({state:"hidden"});
 await p.evaluate(()=>document.querySelector("#cards .card").click());await p.waitForTimeout(1500);await enviar();assert.equal(await aviso.isVisible(),true);medidas={};await enviar();assert.equal(await aviso.isVisible(),false);
 assert.deepEqual(errores,[]);await ctx.close();console.log("Aviso de cambios que solo están en FreeCAD: correcto");
}finally{await navegador.close();servidor.close()}
