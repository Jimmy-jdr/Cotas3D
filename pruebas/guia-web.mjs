// Modo guiado en Chromium, en ordenador y en un iPhone 13 emulado: de no saber nada a descargar la pieza.
// Uso: node pruebas/guia-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";
import {sample} from "../js/interchange.js";
import {shareURL} from "../js/sharing.js";
import {plantilla} from "../js/templates.js";
import {datos,ejemplo,enlaceTarea,leerTarea} from "../js/tarea.js";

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
const de=(id,v={},r={})=>{const s=sample(plantilla(id));return {...s,...r,values:{...s.values,...v}}};

const equipos={ordenador:{viewport:{width:1280,height:900}},movil:playwright.devices["iPhone 13"]};
try{await Promise.all(Object.entries(equipos).map(async([equipo,{defaultBrowserType,...opciones}])=>{
 const errores=[],movil=equipo==="movil";
 const contexto=async(siembra={})=>{const ctx=await navegador.newContext({...opciones,serviceWorkers:"block",acceptDownloads:true,locale:"es-ES"});ctx.setDefaultTimeout(10000);
  await ctx.addInitScript(e=>{if(!localStorage.getItem("sembrado")){localStorage.setItem("sembrado","1");for(const [k,v] of Object.entries(e))localStorage.setItem(k,v)}},siembra);return ctx};
 const listo=p=>p.waitForFunction(()=>!document.getElementById("makeShare").disabled&&document.getElementById("paraImprimir").getAttribute("aria-busy")==="false"&&document.getElementById("listaImprimir").getAttribute("aria-busy")==="false",null,{timeout:20000});
 const abrir=async(ctx,hash="")=>{const p=await ctx.newPage();p.on("pageerror",e=>errores.push(e.message));p.on("dialog",d=>{errores.push("diálogo: "+d.message());d.dismiss()});await p.goto(origen+hash);await listo(p);return p};
 const foto=async(p,n)=>{if(capturas){await p.waitForTimeout(250);await p.screenshot({path:join(capturas,equipo+"-"+n+".png")})}};
 const boton=(p,name)=>p.getByRole("button",{name}),texto=(p,s)=>p.locator(s).innerText(),valor=(p,k)=>p.inputValue("#f-"+k),se=(p,s)=>p.locator(s).isVisible();
 const paso=p=>p.evaluate(()=>+document.querySelector("#pasosGuia [aria-current=step]")?.dataset.paso||0),modo=p=>p.evaluate(()=>localStorage.getItem("Cotas3D-modo")),foco=p=>p.evaluate(()=>document.activeElement.id);
 const bajar=async(p,accion)=>{const [d]=await Promise.all([p.waitForEvent("download"),accion()]);return {nombre:d.suggestedFilename(),datos:await readFile(await d.path())}};
 // El ancho no se desborda, no hay dos elementos con el mismo id y nada fijo tapa el control que se usa.
 const cabe=async(p,donde)=>{const m=await p.evaluate(()=>{const ids=[...document.querySelectorAll("[id]")].map(n=>n.id);return {sobra:document.documentElement.scrollWidth-innerWidth,repetidos:ids.filter((x,i)=>ids.indexOf(x)!==i)}});assert(m.sobra<=0,donde+": sobra ancho "+m.sobra);assert.deepEqual(m.repetidos,[],donde)};
 const despejado=(p,s)=>p.locator(s).evaluate(n=>{const r=n.getBoundingClientRect(),q=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return n===q||n.contains(q)});
 // Cuántos puntos del visor llevan el color de la marca.
 const marcados=p=>p.evaluate(()=>{const c=document.querySelector("#viewport canvas"),t=document.createElement("canvas");t.width=c.width;t.height=c.height;const x=t.getContext("2d");x.drawImage(c,0,0);const d=x.getImageData(0,0,t.width,t.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>110&&d[i+1]<75&&d[i+2]<45)n++;return n});

 // ---- Quien entra por primera vez: modo guiado, solo lo necesario.
 let ctx=await contexto(),p=await abrir(ctx);
 assert.equal(await modo(p),"guiado");assert.equal(await paso(p),1);assert(!await se(p,"nav"));assert(!await se(p,"#conexionCabecera"));assert(await se(p,"#primeraPieza"));assert.equal(await texto(p,"#estadoUpdate").catch(()=>""),"","sin novedades para quien es nuevo");
 assert.deepEqual(await p.locator("#pasosGuia .nombre").allInnerTexts(),["Elige","Pon tus medidas","Comprueba","Imprime"]);await cabe(p,"paso 1");await foto(p,"1-elige");
 // 1 → 2: el foco va al título, y los campos de impresión no estorban.
 await boton(p,/^Placa perforada/).click();await listo(p);assert.equal(await paso(p),2);assert.equal(await p.evaluate(()=>document.getElementById("exports").hidden),true);for(const s of ["#ajustes","#paraImprimir","#listaImprimir",".pasos","#views"])assert(!await se(p,s),s);
 // Al tocar una cota se marca en la pieza, y la pieza se ve a la vez que el campo.
 const antes=await marcados(p);await p.locator("#f-sink").click();await p.waitForTimeout(200);assert.equal(await texto(p,"#queMide"),"Diámetro de avellanado · 8 mm");assert(await marcados(p)>antes+30,"no se ve la marca");
 assert(await despejado(p,"#f-sink"),"el campo queda tapado");assert(await p.evaluate(()=>{const r=document.getElementById("viewport").getBoundingClientRect();return r.bottom>60&&r.top<innerHeight-60&&r.top>=-1}),"la pieza no se ve al tocar la cota");await cabe(p,"paso 2");await foto(p,"2-cota");
 // La barra también señala, aunque no reciba el foco.
 await p.locator("#f-pitch").locator("xpath=following-sibling::input[@type='range']").dispatchEvent("pointerdown");assert.match(await texto(p,"#queMide"),/^Paso entre centros · 15 mm$/);

 // ---- Una cota mala: dice qué pasa, no deja seguir y un botón la corrige al primer clic.
 await p.locator("#f-sink").fill("20");assert.match(await texto(p,"#error-sink"),/20 mm debe ser menor que el paso de 15 mm/);assert.deepEqual(await p.locator("#arreglo-sink button").allInnerTexts(),["Poner 11,9 mm"]);await foto(p,"3-error");
 await boton(p,/^Siguiente/).click();assert.equal(await paso(p),2,"con un error no se avanza");assert.equal(await foco(p),"f-sink");
 await p.locator("#f-sink").fill("20.5");await p.locator("#arreglo-sink button").first().click();await listo(p);assert.equal(await valor(p,"sink"),"11.9");assert.equal(await p.locator("#arreglo-sink button").count(),0);assert.match(await texto(p,"#status"),/^Corregido: ahora es 11,9 mm\. Puedes deshacerlo\. Sólido listo/);
 await p.locator("#undo").click();await listo(p);assert.equal(await valor(p,"sink"),"8");
 // Con el teclado, el foco vuelve a la cota corregida.
 await p.locator("#f-sink").fill("3");await p.locator("#arreglo-sink button").first().focus();await p.keyboard.press("Enter");await listo(p);assert.equal(await valor(p,"sink"),"4");assert.equal(await foco(p),"f-sink");await p.locator("#undo").click();await listo(p);
 // Un aviso, que no es un error, también trae el suyo y no impide seguir.
 await p.locator("#f-pitch").fill("8.5");await p.locator("#f-pitch").blur();await listo(p);assert.match(await texto(p,".aviso-campo"),/pared más fina que dos pasadas/);

 // ---- 2 → 3: impresora, material y tarjeta.
 await boton(p,"Siguiente: Comprueba").click();assert.equal(await paso(p),3);assert.equal(await foco(p),"tituloDiseno");assert(await se(p,"#f-plate"));assert(!await se(p,"#f-sink"));assert(!await se(p,"#f-layer"));
 assert.match(await texto(p,"#listaImprimir"),/^▲ Se puede imprimir, con avisos/);assert(await p.locator('#listaImprimir [data-fila=medidas] button').count()>0);await foto(p,"4-aviso");
 await p.locator('#listaImprimir [data-fila=medidas] button').first().click();await listo(p);assert.match(await texto(p,"#listaImprimir"),/^✓ Lista para imprimir/);
 await p.selectOption("#f-material","ABS/ASA");await listo(p);assert.match(await texto(p,"#listaImprimir [data-fila=borde]"),/ponlo/);await p.selectOption("#f-material","PLA");await listo(p);
 assert.deepEqual(await p.locator("#listaImprimir li").evaluateAll(l=>l.map(n=>n.dataset.fila)),["cabe","apoyo","soportes","borde","material"]);assert.match(await texto(p,"#listaImprimir .gasto"),/^Unos .+ y .+, aproximados/);
 // La tarjeta y Cálculos hacen la misma cuenta.
 const [tarjeta,cuenta]=await p.evaluate(()=>[document.querySelector("#listaImprimir .gasto").textContent,document.getElementById("usage").textContent]);assert(Math.abs(Number(/([\d,.]+) g/.exec(cuenta)[1].replace(",","."))-Number(/([\d]+) g/.exec(tarjeta)?.[1]))<=.5,tarjeta+" | "+cuenta);
 await cabe(p,"paso 3");await foto(p,"5-lista");

 // ---- 3 → 4: un solo botón principal y lo demás en «Más opciones».
 await boton(p,"Siguiente: Imprime").click();assert.equal(await paso(p),4);assert(await se(p,"#exports"));assert.equal(await p.locator("#exports button.primary").count(),1);
 let d=await bajar(p,()=>boton(p,"Descargar para imprimir").click());assert.equal(d.nombre,"placa.3mf");assert.equal(d.datos.subarray(0,2).toString(),"PK");assert.match(await texto(p,"#trasDescargar"),/Abre el archivo en Bambu Studio/);
 await p.locator("#moreExports summary").click();assert.deepEqual(await p.locator("#moreExports button").allInnerTexts(),["STL","STEP","JSON","ZIP","FreeCAD"]);await cabe(p,"paso 4");await foto(p,"6-imprime");
 d=await bajar(p,()=>boton(p,"JSON").click());assert.equal(JSON.parse(d.datos).id,"placa");if(!await p.locator("#moreExports").evaluate(n=>n.open))await p.locator("#moreExports summary").click();
 await p.locator("#aFreeCAD").click();assert(await p.locator("#conexionCad").evaluate(n=>n.open)&&await se(p,"#conexionCad"));await p.evaluate(()=>{document.getElementById("conexionCad").open=false});

 // ---- «¿Cómo ha salido?»: lleva a la galga y a la cota, y se puede volver.
 await p.locator("#comoHaSalido>summary").click();assert.deepEqual(await p.locator("#comoHaSalido details>summary").allInnerTexts(),["Se despega de la cama","No encaja o queda floja","Tiene hilos finos","Se levantan las esquinas"]);
 await p.locator('[data-problema=encaja]>summary').click();assert.match(await texto(p,"[data-problema=encaja]"),/Causa probable:.*galga/s);assert.match(await texto(p,"#comoHaSalido .nota"),/a criterio de la app/);await foto(p,"7-como-ha-salido");
 await boton(p,"Cambiar «Diámetro del taladro»").click();assert.equal(await paso(p),2);assert.equal(await foco(p),"f-bore");assert(await despejado(p,"#f-bore"));
 await p.locator('#pasosGuia [data-paso="4"]').click();await boton(p,"Abrir la galga de holguras").click();await listo(p);assert.equal(await texto(p,"#pieceName"),plantilla("calibre").name);assert.match(await texto(p,"#status"),/^Tu pieza no se ha perdido: pulsa «Deshacer»/);
 await p.locator("#undo").click();await listo(p);assert.equal(await texto(p,"#pieceName"),"Placa perforada");

 // ---- Una pieza que no cabe: rojo, sin descarga y con el botón que la hace caber.
 await p.locator('#pasosGuia [data-paso="1"]').click();assert.equal(await paso(p),1);await boton(p,/^Probeta de flexión/).click();await listo(p);await p.locator("#f-length").fill("250");await p.locator("#f-length").blur();await listo(p);await boton(p,"Siguiente: Comprueba").click();await p.selectOption("#f-plate","A1 mini");await listo(p);
 assert.match(await texto(p,"#listaImprimir"),/^✗ Todavía no se puede imprimir/);assert.match(await texto(p,"#listaImprimir [data-fila=cabe]"),/no cabe en la A1 mini/);await foto(p,"8-no-cabe");assert(await p.locator('[data-format="3MF"]').isDisabled());
 await p.locator("#listaImprimir [data-fila=cabe] button").click();await listo(p);assert.match(await texto(p,"#listaImprimir"),/^✓ Lista para imprimir/);assert(Number(await valor(p,"length"))>200);

 // ---- En el inicio hay dos enlaces discretos, «Tareas» y «Manual». El profesor crea y corrige sin cambiar de modo.
 {const c=await contexto(),q=await abrir(c);assert(await se(q,"#enlacesGuia"));assert.deepEqual(await q.locator("#enlacesGuia :is(a,button)").allInnerTexts(),["Tareas","Manual","Traer mis datos de la dirección antigua"]);assert.equal(await q.locator("#inicio button.primary:visible").count(),1);assert.equal(await q.locator("#pasosGuia li").count(),4);
  const [mia,suyos]=await q.evaluate(()=>["#primeraPieza","#enlacesGuia"].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return {y:r.top,fin:r.bottom,alto:r.height}}));assert(suyos.y>=mia.fin&&suyos.fin<=q.viewportSize().height,"debajo de «Mi primera pieza» y sin bajar la página: "+JSON.stringify([mia,suyos]));await cabe(q,"enlaces");await foto(q,"9-enlaces");
  await boton(q,/^Placa perforada/).click();await listo(q);assert(!await se(q,"#enlacesGuia"),"solo en el inicio");await q.locator('#pasosGuia [data-paso="1"]').click();
  await q.locator("#guiaTareas").click();assert(await se(q,"#tareas"));assert.equal(await q.evaluate(()=>document.activeElement.textContent),"Tareas");assert.equal(await paso(q),0);assert(!await se(q,"nav"));await cabe(q,"Tareas en modo guiado");await foto(q,"9-tareas-guiado");
  // Crear, repartir y probar como alumno.
  await q.locator("#tarea-editor>summary").click();await q.locator("#tarea-compartir").click();await q.locator("#tarea-enlace").waitFor();await q.locator("#tarea-probar").click();await q.locator("#tarea-salir").waitFor();await q.locator("#tarea-salir").click();await q.locator("#tarea-compartir").waitFor();
  // Corregir las tres entregas de la práctica.
  await q.locator("#aula>summary").click();await q.locator("#aula-zona").waitFor();await q.locator("#aula-archivos").setInputFiles(["ejemplos/ut-caja-sensor/tarea-caja-para-un-sensor-profesor.json","ejemplos/ut-caja-sensor/entregas-ficticias.zip"]);
  await q.waitForFunction(()=>document.querySelectorAll('#aula-tabla tr[data-hay="si"]').length===3&&document.querySelector("#aula-progreso").hidden&&!document.querySelector("#aula-rehacer"),null,{timeout:60000});await q.locator('#aula-tabla [data-foco="3"]').click();await q.fill("#aula-nota","8");await q.locator("#aula-volver").click();
  assert.equal(await modo(q),"guiado");await q.locator('#pasosGuia [data-paso="1"]').click();assert.equal(await paso(q),1);assert(await se(q,"#enlacesGuia"));
  // El manual se abre y se vuelve al inicio, no a una página sin menú. Desde la práctica de la UT se vuelve a «Tareas».
  await q.getByRole("link",{name:"Manual",exact:true}).click();await q.waitForURL(/docs\/manual\.html/);await q.locator(".volver-app").click();await q.locator("#listaImprimir").waitFor({state:"attached"});await listo(q);assert.equal(await modo(q),"guiado");assert.equal(await paso(q),1);
  await q.locator("#guiaTareas").click();await q.getByRole("link",{name:/^Práctica de ejemplo/}).click();await q.waitForURL(/practica-ut/);await q.locator(".volver-app").click();await q.locator("#listaImprimir").waitFor({state:"attached"});await listo(q);assert(await se(q,"#tareas"));
  // Abierto en otra pestaña, el enlace también lleva a «Tareas».
  {const o=await abrir(c,"#tareas");assert(await se(o,"#tareas"));assert.equal(new URL(o.url()).hash,"");await o.close()}
  await boton(q,"Modo completo").click();await q.locator("#nav-Taller").click();await q.locator("#tabInicio").click();assert(!await se(q,"#enlacesGuia"),"en el completo ya están en el menú");await c.close();}

 // ---- El modo completo queda a un clic y se recuerda.
 await boton(p,"Modo completo").click();assert.equal(await modo(p),"completo");assert(await se(p,"nav"));assert(!await se(p,"#pasosGuia"));assert(await se(p,"#exports"));await cabe(p,"modo completo");await p.reload();await listo(p);assert(await se(p,"nav"));assert(!await se(p,"#modoCompleto"));
 // También en el completo: la cota se señala con la pieza a la vista, y el error trae su botón.
 await p.locator("#tabDiseño").click();await p.locator("#f-height").click();await p.waitForTimeout(200);assert.match(await texto(p,"#queMide"),/^(Altura|Canto) · /);assert(await despejado(p,"#f-height"));assert(await p.evaluate(()=>{const r=document.getElementById("viewport").getBoundingClientRect();return r.height>90&&r.bottom>60&&r.top<innerHeight-90}),"en el completo no se ve la pieza");await foto(p,"9-completo");
 // «Mi primera pieza» usa el guiado sin cambiar la elección.
 await p.locator("#tabInicio").click();await boton(p,"Mi primera pieza").click();await listo(p);assert.equal(await modo(p),"completo");assert(!await se(p,"nav"));assert.equal(await paso(p),2);assert.match(await texto(p,"#practica [aria-current]"),/Pon tus iniciales · 1 de 4/);await foto(p,"10-practica");
 await p.locator("#f-text").fill("JD");await p.locator("#f-text").press("Enter");await listo(p);assert.match(await texto(p,"#practica [aria-current]"),/2 de 4/);await p.locator("#f-font").click();assert.match(await texto(p,"#practica [aria-current]"),/3 de 4/);assert.match(await texto(p,"#practica"),/Pulsa «Siguiente: Comprueba»/);
 await boton(p,"Siguiente: Comprueba").click();assert.match(await texto(p,"#practica [aria-current]"),/4 de 4/);await boton(p,"Siguiente: Imprime").click();d=await bajar(p,()=>boton(p,"Descargar para imprimir").click());assert.equal(d.nombre,"llavero.3mf");
 assert.match(await texto(p,"#practica"),/¡Hecho!/);await foto(p,"11-practica-hecha");await p.locator("#practica").getByRole("button",{name:"¿Cómo ha salido?"}).click();assert(await p.locator("#comoHaSalido").evaluate(n=>n.open));await boton(p,"Terminar").click();assert(!await se(p,"#practica"));assert(await se(p,"nav"),"al terminar vuelve al modo elegido");
 // Volver al guiado, desde Inicio.
 await p.locator("#tabInicio").click();await boton(p,"Modo guiado").click();assert.equal(await modo(p),"guiado");assert.equal(await paso(p),1);await ctx.close();

 // ---- Quien ya tenía un diseño sigue en el completo, con su diseño.
 ctx=await contexto({"Cotas3D-design":JSON.stringify(de("casquillo",{outer:33}))});p=await abrir(ctx);assert.equal(await modo(p),"completo");assert(await se(p,"nav"));await p.locator("#tabDiseño").click();assert.equal(await valor(p,"outer"),"33");await ctx.close();
 // Un enlace no decide el modo: en un navegador nuevo se abre en el guiado, con la misma pieza.
 const enlace=new URL(shareURL(de("placa",{pitch:21}),origen)).hash;ctx=await contexto();p=await abrir(ctx,enlace);assert.equal(await modo(p),"guiado");assert.equal(await paso(p),2);assert.equal(await valor(p,"pitch"),"21");await ctx.close();
 // Una tarea se hace entera en el modo guiado: «Ir a» abre el paso donde está la cota.
 const tarea=leerTarea(ejemplo);ctx=await contexto();p=await abrir(ctx,new URL(enlaceTarea(tarea,origen)).hash);assert.equal(await modo(p),"guiado");await p.fill("#tarea-alias","7");await p.keyboard.press("Enter");await listo(p);
 const [largo,pared]=datos(tarea,"7");const ir=p.locator('#tarea-lista [data-foco="c1"]');if(await ir.count())await ir.click();else await p.locator("#tarea-ir").click();assert.equal(await paso(p),2);
 await p.locator("#f-wall").fill(String(pared));await p.locator("#f-wall").blur();await listo(p);await p.locator("#f-length").fill(String(largo));await p.locator("#f-length").blur();await listo(p);await cabe(p,"tarea");await foto(p,"12-tarea");
 assert(await se(p,"#tareaBarra"));if(!await p.locator("#tareaBarra details").evaluate(n=>n.open))await p.locator("#tareaBarra summary").click();await boton(p,"Ver la tarea y entregar").click();assert(await se(p,"#tarea-alumno"));assert(await se(p,"#pasosGuia"));assert.equal(await paso(p),0);await cabe(p,"entregar");await ctx.close();
 assert.deepEqual(errores,[],equipo);
}))}finally{await navegador.close();servidor.close()}
console.log("Modo guiado en ordenador e iPhone 13 emulado: primera vez, cota señalada, errores con botón, tarjeta, descarga, práctica, «¿Cómo ha salido?», cambio de modo, enlaces y tareas. Correcto.");
