// Pantalla «Corregir» en Chromium, en ordenador y en móvil: cargar, rehacer, puntuar, exportar, seguir, copiar y borrar.
// Uso: node pruebas/corregir-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";
import {strToU8,unzipSync,zipSync} from "fflate";
import {sample} from "../js/interchange.js";
import {plantilla} from "../js/templates.js";
import * as T from "../js/tarea.js";
import * as E from "../js/entrega.js";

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

// ---- Una clase ficticia. Los archivos dicen siempre «cumple todo»: la app no puede fiarse.
const tarea=T.leerTarea({...T.ejemplo,fecha:"2027-02-15",alumnos:9,preguntas:[...T.ejemplo.preguntas,{tipo:"opcion",texto:"¿Qué sube al bajar la capa?",opciones:["El tiempo","La <b>masa</b>"],correcta:0,puntos:0}]});
const bien=(t,a)=>T.conDatos(t,T.datos(t,a)).diseno;
const pdf=async(alias,{t=tarea,diseno=bien(t,alias),respuestas=["1","Bajaría la altura.",0],just="Apoyada en el fondo no pide soportes.",dia="2027-02-10T09:32:00Z",...mas}={})=>{
 const e=E.montar({tarea:t,alias,respuestas:t.preguntas.map((_,i)=>respuestas[i]??null),justificacion:just,diseno,vista:false,resultado:t.criterios.map(()=>true),...mas},new Date(dia));
 return new Uint8Array(await E.pdfEntrega(e,T.comprobar(t,alias,diseno,{x:1,y:1,z:1,volumen:1,masa:1,maciza:1,soporte:0,cabe:true,seCae:false})).arrayBuffer())};
const mala=bien(tarea,"3");mala.values.wall=1.2;
const carpeta=n=>"Apellido Nombre_"+(4000+n)+"_assignsubmission_file_/";
const zip=Buffer.from(zipSync({[carpeta(1)+"e.pdf"]:await pdf("1"),[carpeta(2)+"e.pdf"]:await pdf("2",{diseno:bien(tarea,"6")}),[carpeta(3)+"e.pdf"]:await pdf("3",{diseno:mala,just:"<img src=x onerror=alert(1)>"}),
 [carpeta(6)+"e.pdf"]:await pdf("6",{dia:"2027-02-17T10:00:00Z"}),[carpeta(7)+"e.pdf"]:await pdf("7"),[carpeta(7)+"otra.pdf"]:await pdf("7",{dia:"2027-02-11T10:00:00Z",just:"Segunda versión."}),[carpeta(8)+"rota.pdf"]:(await pdf("8")).slice(0,1500),"__MACOSX/._x":strToU8("x")}));
const placa=T.leerTarea({...tarea,titulo:"Placa",pieza:"libre",base:"Placa",criterios:[{tipo:"soportes",puntos:3},{tipo:"cabe",impresora:"",puntos:1}],preguntas:[]}),dePlaca=async a=>Buffer.from(await pdf(a,{t:placa,diseno:T.inicial(placa)}));
const propio=JSON.stringify(sample(plantilla("casquillo"))),copiaProfesor=Buffer.from(T.escribirTarea(tarea));

const equipos={ordenador:{viewport:{width:1280,height:900}},movil:playwright.devices["iPhone 13"]};
try{await Promise.all(Object.entries(equipos).map(async([equipo,{defaultBrowserType,...opciones}])=>{
 const errores=[],fuera=[],ctx=await navegador.newContext({...opciones,serviceWorkers:"block",acceptDownloads:true,locale:"es-ES",timezoneId:"Europe/Madrid"});ctx.setDefaultTimeout(15000);
 await ctx.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
 ctx.on("request",r=>{if(!r.url().startsWith(origen)&&!/^(data|blob):/.test(r.url()))fuera.push(r.url())});
 await ctx.addInitScript(x=>{if(!localStorage.getItem("Cotas3D-design"))localStorage.setItem("Cotas3D-design",x)},propio);
 const listo=p=>p.waitForFunction(()=>!document.getElementById("makeShare").disabled&&document.getElementById("paraImprimir").getAttribute("aria-busy")==="false",null,{timeout:30000});
 const abrir=async()=>{const p=await ctx.newPage();p.on("pageerror",e=>errores.push(e.message));p.on("dialog",d=>{errores.push("diálogo: "+d.message());d.dismiss()});await p.goto(origen);await listo(p);await p.evaluate(()=>{document.getElementById("nav-Aula y descargas").click();document.getElementById("tabTareas").click()});return p};
 const corregir=async p=>{await p.locator("#aula>summary").click();await p.locator("#aula-zona").waitFor()};
 const dar=(p,sitio,name,buffer)=>p.locator(sitio).setInputFiles({name,mimeType:"application/octet-stream",buffer});
 const bajar=async(p,sitio)=>{const [d]=await Promise.all([p.waitForEvent("download"),p.locator(sitio).click()]);return {nombre:d.suggestedFilename(),datos:await readFile(await d.path())}};
 const texto=(p,s)=>p.locator(s).innerText(),espera=(p,s,x)=>p.waitForFunction(([s,x])=>document.querySelector(s)?.textContent.includes(x),[s,x]);
 const rehecho=p=>p.waitForFunction(()=>document.querySelector("#aula-progreso").hidden&&!document.querySelector("#aula-rehacer")&&document.querySelector("#aula-tabla tbody"),null,{timeout:60000});
 const fila=async(p,a)=>p.locator('#aula-tabla tr[data-alias="'+a+'"]').evaluate(r=>({criterios:r.querySelector(".c-criterios").textContent,nota:r.querySelector(".c-nota").textContent,avisos:[...r.querySelectorAll("[data-aviso]")].map(x=>x.dataset.aviso)}));
 const pieza=p=>p.waitForFunction(()=>/mm ·/.test(document.querySelector("#aula-pieza")?.textContent),null,{timeout:30000}),guardado=p=>espera(p,"#aula-guardado-uno","Guardado");
 const foto=async(p,n,sitio)=>{if(capturas)await p.locator(sitio).screenshot({path:join(capturas,equipo+"-corregir-"+n+".png")})};
 const total=p=>p.evaluate(()=>new Promise((ok,mal)=>{const r=indexedDB.open("Cotas3D-aula",1);r.onerror=mal;r.onsuccess=()=>{const q=r.result.transaction("datos").objectStore("datos").getAll();q.onsuccess=()=>{r.result.close();ok(JSON.stringify(q.result))}}}));

 // ---- Sin la copia del profesor la app pregunta; con ella, corrige.
 let p=await abrir();await corregir(p);await dar(p,"#aula-archivos","entregas.zip",zip);await p.locator("[data-duda]").waitFor();assert.match(await texto(p,"[data-duda]"),/6 entregas son de una tarea que no está/);
 assert.match(await texto(p,"#aula-malos"),/Apellido Nombre_4008.*rota\.pdf/s);assert.equal(await p.locator("#aula-tabla tbody tr").count(),0);
 await dar(p,"[data-duda] input","copia.json",Buffer.from(T.escribirTarea({...tarea,enunciado:"Otra versión."})));await espera(p,"#aula-mensaje","no es la tarea de las entregas");
 await dar(p,"[data-duda] input","copia.json",copiaProfesor);await espera(p,"#aula-mensaje","6 entregas nuevas");await rehecho(p);assert.equal(await p.locator("[data-duda]").count(),0);assert.match(await texto(p,"#aula-malos"),/rota\.pdf/,"la lista de archivos malos sigue");
 assert.equal(await p.inputValue("#aula-alumnos"),"9","la clase nueva toma los alumnos de la tarea");assert.equal(await p.locator("#aula-tabla tbody tr").count(),9);assert.match(await texto(p,"#aula-cuenta"),/5 entregas · faltan 4/);
 // El archivo decía que cumplía todo, pero cuenta lo que sale de la pieza.
 assert.deepEqual(await fila(p,"1"),{criterios:"4 de 4",nota:"6",avisos:["por valorar"]});
 const f3=await fila(p,"3");assert.equal(f3.criterios,"3 de 4");assert(f3.avisos.includes("resultado distinto"));const f2=await fila(p,"2");assert.equal(f2.criterios,"2 de 4");assert(f2.avisos.includes("datos de otro")&&f2.avisos.includes("idéntico"));
 assert((await fila(p,"6")).avisos.includes("tarde"));assert((await fila(p,"7")).avisos.includes("repetida"));assert.deepEqual((await fila(p,"4")).avisos,["sin entrega"]);await foto(p,"1-tabla","#aula");
 // La pieza abierta en el Taller ni se entera.
 assert.equal(await p.evaluate(()=>localStorage.getItem("Cotas3D-design")),propio);

 // ---- Una entrega: teclado, pieza, puntos, comentario y nota.
 await p.locator('[data-foco="1"]').focus();await p.keyboard.press("Enter");await espera(p,"#aula-detalle h3","Alumno 1");assert.equal(await p.evaluate(()=>document.activeElement.tagName),"H3");await pieza(p);
 assert.match(await texto(p,"#aula-pieza"),/^\d+ × 40 × 30\s?mm · [\d,]+\s?cm³ · [\d,]+\s?g con lo que fija la tarea · PLA · X1 \/ P1/);assert(await p.locator(".aula-vista canvas").evaluate(c=>{const x=document.createElement("canvas");x.width=x.height=60;const g=x.getContext("2d");g.drawImage(c,0,0,60,60);const d=g.getImageData(0,0,60,60).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i+1]-d[i]>50)n++;return n>20}),"la pieza se ve");
 const esperados=await p.locator(".aula-puntos td[data-que=Esperado]").allTextContents();assert.equal(esperados[0].replace("\u00a0"," "),T.datos(tarea,"1")[0]+" mm");
 assert.equal(await p.inputValue("#aula-p5"),"","una abierta sin valorar no pone un cero");await p.fill("#aula-p5","3");assert.match(await texto(p,"#aula-mal5"),/De 0 a 2/);assert.match(await texto(p,"#aula-suma"),/^6 de 10 puntos/);
 await p.fill("#aula-p5","1.5");await espera(p,"#aula-suma","7,5 de 10 puntos");await p.fill("#aula-comentario","Bien.\nMide otra vez <b>el volumen</b>.");await p.fill("#aula-nota","11");assert.match(await texto(p,"#aula-nota-mal"),/De 0 a 10/);await p.fill("#aula-nota","8");await guardado(p);await foto(p,"2-entrega","#aula-detalle");
 {const d=await bajar(p,"#aula-pdf-uno");assert.equal(d.nombre,"comentarios-caja-para-sensor-01.pdf");assert(d.datos.toString("latin1").startsWith("%PDF-1.4"))}
 await p.locator("#aula-despues").click();await espera(p,"#aula-detalle h3","Alumno 2");await p.locator("#aula-despues").click();await espera(p,"#aula-detalle h3","Alumno 3");assert.equal(await p.locator("#aula-detalle img").count(),0);assert.match(await texto(p,"#aula-detalle .cita"),/<img src=x/,"lo que escribe el alumno se ve como texto");
 await pieza(p);await p.locator("#aula-volver").click();assert.equal(await p.evaluate(()=>document.activeElement.dataset.foco),"3");assert.deepEqual(await fila(p,"1"),{criterios:"4 de 4",nota:"8",avisos:[]});
 // Dos entregas: cuenta la última y se puede elegir la otra.
 await p.locator('[data-foco="7"]').click();assert.match(await texto(p,"#aula-detalle .cita"),/Segunda versión/);await p.locator("#aula-version").selectOption({index:0});await p.waitForFunction(()=>!/Segunda/.test(document.querySelector("#aula-detalle .cita").textContent));await guardado(p);await p.locator("#aula-volver").click();

 // ---- Exportar.
 {const d=await bajar(p,"#aula-csv"),l=d.datos.toString("utf8").split("\r\n");assert.equal(d.nombre,"notas-mi-clase-caja-para-sensor.csv");assert.deepEqual([...d.datos.subarray(0,3)],[239,187,191]);assert(l[0].startsWith("\uFEFFAlias;Entregado;Fecha;Nota;"));assert(l[1].startsWith("1;sí;2027-02-10;8;7,5;10;4;4;"),l[1]);assert.match(await texto(p,"#aula-mensaje"),/sin valorar/)}
 {const d=await bajar(p,"#aula-pdf"),z=unzipSync(d.datos);assert.equal(d.nombre,"comentarios-mi-clase-caja-para-sensor.zip");assert.equal(Object.keys(z).length,5)}

 // ---- Recargar: todo sigue, sin rehacer nada, y volver a cargar el mismo ZIP no cambia nada.
 await p.reload();await listo(p);await p.evaluate(()=>{document.getElementById("nav-Aula y descargas").click();document.getElementById("tabTareas").click()});await corregir(p);await p.locator("#aula-tabla tbody tr").first().waitFor();assert.equal((await fila(p,"1")).nota,"8");assert.equal(await p.locator("#aula-rehacer").count(),0);
 await p.locator('[data-foco="7"]').click();assert(!/Segunda/.test(await texto(p,"#aula-detalle .cita")),"la versión elegida se recuerda");await p.locator("#aula-volver").click();
 await dar(p,"#aula-archivos","entregas.zip",zip);await espera(p,"#aula-mensaje","6 ya estaban cargadas");assert.equal((await fila(p,"1")).nota,"8");
 // Los nombres de las carpetas de Moodle solo se ven en pantalla.
 assert.match(await texto(p,"#aula-malos"),/Apellido/);assert(!(await total(p)).includes("Apellido"));assert(!JSON.stringify(await p.evaluate(()=>({...localStorage}))).includes("Apellido"));await p.locator("#aula-quitar-malos").click();assert.equal(await p.locator("#aula-malos li").count(),0);

 // ---- Otra clase con los mismos números no se mezcla. Una tarea que solo traen las entregas y una pieza que no se puede construir.
 await p.locator("#aula-clase").selectOption("");await p.fill("#aula-nombre-campo"," ");await p.keyboard.press("Enter");await espera(p,"#aula-nombre .field-error","Escribe un nombre");await p.fill("#aula-nombre-campo","1.º B");await p.keyboard.press("Enter");await p.waitForFunction(()=>document.querySelector("#aula-clase").selectedOptions[0].text==="1.º B");assert.equal(await p.locator("#aula-tabla tbody tr").count(),0);
 await dar(p,"#aula-archivos","1.pdf",await dePlaca("1"));await p.locator("[data-usar]").click();await espera(p,"#aula-mensaje","1 entrega nueva");await rehecho(p);await espera(p,"#aula-tabla","no de tu copia");assert.deepEqual(await fila(p,"1"),{criterios:"2 de 2",nota:"10",avisos:["sin cambios"]});
 // Un motor que no puede hacer la pieza (aquí, uno de mentira que siempre falla): cuenta como no cumplido y se dice por qué.
 {const q=await abrir();await q.route("**/js/engine.js",x=>x.fulfill({contentType:"text/javascript",body:'self.onmessage=e=>postMessage({type:"error",rev:e.data.rev,message:"Hueco 1: parte la pieza en trozos."})'}));await corregir(q);await dar(q,"#aula-archivos","2.pdf",await dePlaca("2"));await rehecho(q);const r=await fila(q,"2");assert.equal(r.criterios,"0 de 2");assert.deepEqual(r.avisos,["sin pieza","sin cambios"]);
  await q.locator('[data-foco="2"]').click();await espera(q,"#aula-pieza","parte la pieza");await q.locator("#aula-volver").click();await q.close();}
 // El motor no se abre: no se inventa nada, y se puede seguir después.
 {const q=await abrir();await q.route("**/js/engine.js",x=>x.abort());await corregir(q);await dar(q,"#aula-archivos","5.pdf",await dePlaca("5"));await espera(q,"#aula-mensaje","núcleo CAD");assert((await fila(q,"5")).avisos.includes("sin rehacer"));await q.unroute("**/js/engine.js");await q.locator("#aula-rehacer").click();await rehecho(q);assert.equal((await fila(q,"5")).nota,"10");
  // Con el motor bueno, la que fallaba se corrige al abrirla, y se dice que la nota cambia.
  await q.locator('[data-foco="2"]').click();await pieza(q);await espera(q,"#aula-pieza","pasa de 0 a 10");await q.close();}
 // Parar y seguir.
 {const q=await abrir();await q.route("**/js/engine.js",async x=>{await new Promise(r=>setTimeout(r,3000));await x.continue().catch(()=>{})});await corregir(q);await dar(q,"#aula-archivos","6.pdf",await dePlaca("6"));await q.locator("#aula-parar").click();await espera(q,"#aula-mensaje","Parado");await q.unroute("**/js/engine.js");await q.locator("#aula-rehacer").click();await rehecho(q);assert.equal((await fila(q,"6")).nota,"10");await q.close();}
 // La otra pestaña se entera al volver a ella.
 await p.bringToFront();await p.evaluate(()=>document.dispatchEvent(new Event("visibilitychange")));await p.locator('#aula-tabla tr[data-alias="6"] button').waitFor();

 // ---- Seguimiento y copia: descargar, borrar con confirmación, restaurar y copias dañadas.
 await p.locator("#aula-clase").selectOption({label:"Mi clase"});await p.locator("#aula-tarea").selectOption({index:await p.locator("#aula-tarea option").evaluateAll(l=>l.findIndex(o=>o.text.startsWith("Caja para sensor · 5")))});await p.locator("#aula-seguimiento>summary").click();await espera(p,"#aula-seguimiento","Lo que más falla");
 assert.equal(await p.locator("#aula-seguimiento tbody tr").count(),5);assert.match(await texto(p,"#aula-seguimiento"),/Volumen de tu pieza.*falla en 5 de 5/s);await foto(p,"3-seguimiento","#aula-seguimiento");
 await p.locator("#aula-copias>summary").click();assert.match(await texto(p,"#aula-ultima"),/ninguna/);const copia=await bajar(p,"#aula-copiar");assert.match(copia.nombre,/^cotas3d-aula-\d{4}-\d\d-\d\d\.json$/);assert(!/ninguna/.test(await texto(p,"#aula-ultima")));assert(!copia.datos.includes("Apellido"));
 const antes=await total(p);await p.locator("#aula-borrar-todo").click();assert.match(await texto(p,"#aula-copias .pregunta"),/2 clases y 10 entregas/);await p.keyboard.press("Escape");assert.equal(await total(p),antes,"Escape no borra");
 for(const [x,m] of [[copia.datos.subarray(0,900),/dañada/],[Buffer.from(copia.datos.toString().replace("Bien.","Mal.")),/dañada o se ha cambiado/],[copiaProfesor,/no es una copia/]]){await dar(p,"#aula-restaurar","x.json",x);await p.waitForFunction(m=>new RegExp(m).test(document.querySelector("#aula-copia-aviso").textContent),m.source);assert.equal(await total(p),antes,"una copia dañada no toca nada")}
 await p.locator("#aula-borrar-todo").click();await p.getByRole("button",{name:"Sí, borrar todo"}).click();await espera(p,"#aula-mensaje","Borrado");assert.equal(await p.locator("#aula-tabla tbody tr").count(),0);assert(!(await total(p)).includes("cotas3d-tarea"));
 await dar(p,"#aula-restaurar","copia.json",copia.datos);await espera(p,"#aula-copias .pregunta","2 clases y 10 entregas");await p.getByRole("button",{name:"Sí, restaurar"}).click();await espera(p,"#aula-copia-aviso","Copia restaurada");await p.locator("#aula-clase").selectOption({label:"Mi clase"});await p.locator("#aula-tarea").selectOption({index:await p.locator("#aula-tarea option").evaluateAll(l=>l.findIndex(o=>o.text.startsWith("Caja para sensor · 5")))});assert.deepEqual(await fila(p,"1"),{criterios:"4 de 4",nota:"8",avisos:[]});
 // Borrar una entrega, la tabla y la clase: cada cosa, y solo esa.
 await p.locator('[data-foco="3"]').click();await p.locator("#aula-borrar-una").click();await p.getByRole("button",{name:"Sí, borrar",exact:true}).click();await espera(p,"#aula-mensaje","Entrega borrada");assert.match(await texto(p,"#aula-cuenta"),/4 entregas · faltan 5/);
 await p.locator("#aula-borrar-tabla").click();await p.getByRole("button",{name:"Sí, borrar",exact:true}).click();await espera(p,"#aula-tabla","Aún no hay entregas");
 // Se borra lo que decía la pregunta, aunque se cambie de clase nada más confirmar, antes de que acabe de guardarse.
 const siYCambia=(si,otra)=>p.evaluate(([si,otra])=>{[...document.querySelectorAll("#aula-copias button")].find(b=>b.textContent===si).click();const s=document.querySelector("#aula-clase");s.value=[...s.options].find(o=>o.text===otra).value;s.dispatchEvent(new Event("change"))},[si,otra]);
 const llaves=()=>p.evaluate(()=>new Promise((ok,no)=>{const r=indexedDB.open("Cotas3D-aula");r.onerror=()=>no(r.error);r.onsuccess=()=>{const b=r.result,t=b.transaction([...b.objectStoreNames]),l=[...b.objectStoreNames].map(n=>t.objectStore(n).getAllKeys());t.oncomplete=()=>{b.close();ok(l.flatMap(x=>x.result).map(String))}}}));
 const clases=()=>p.locator("#aula-clase option").evaluateAll(l=>l.map(o=>o.text)),quedan=async(que,n)=>{for(let i=0;i<60&&(await llaves()).filter(k=>k.startsWith(que)).length!==n;i++)await p.waitForTimeout(50);await p.waitForTimeout(100);return (await llaves()).filter(k=>k.startsWith(que)).length};
 const tareas=(await llaves()).filter(k=>k.startsWith("t/")).length;await p.locator("#aula-borrar-tarea").click();await siYCambia("Sí, quitar","1.º B");assert.equal(await quedan("t/",tareas-1),tareas-1);assert.equal(await quedan("n/",1),1,"se quita la tarea de la pregunta, no la de la otra clase");await espera(p,"#aula-cuenta","4 entregas");
 await p.locator("#aula-borrar-clase").click();assert.match(await texto(p,"#aula-copias .pregunta"),/Se borra «1\.º B» con 4 entregas/);await siYCambia("Sí, borrar la clase","Mi clase");assert.equal(await quedan("c/",1),1);await p.waitForFunction(()=>document.querySelector("#aula-clase").options.length===2);assert.equal((await clases())[0],"Mi clase","se borra la clase de la pregunta, no la que se elige después");assert.equal(await quedan("n/",0),0);

 // ---- La tarea que se reparte desde el editor queda lista para corregir. Soltar archivos vale lo mismo que elegirlos.
 await p.locator("#tarea-editor>summary").click();await p.locator("#tarea-titulo").waitFor();await p.fill("#tarea-titulo","Desde el editor");await p.waitForTimeout(400);await p.locator("#tarea-compartir").click();await p.waitForFunction(()=>[...document.querySelector("#aula-tarea").options].some(o=>o.text.startsWith("Desde el editor")));
 const nuevaTarea=T.leerTarea({...T.ejemplo,titulo:"Desde el editor"}),uno=[...await pdf("2",{t:nuevaTarea})];await p.evaluate(b=>{const d=new DataTransfer();d.items.add(new File([new Uint8Array(b)],"e.pdf"));document.querySelector("#aula-zona").dispatchEvent(new DragEvent("drop",{dataTransfer:d,bubbles:true,cancelable:true}))},uno);await espera(p,"#aula-mensaje","1 entrega nueva");await rehecho(p);assert.equal((await fila(p,"2")).criterios,"4 de 4");

 // ---- De punta a punta: el alumno entrega con la app y el profesor la carga. Las dos cuentas coinciden.
 for(const [pieza,criterios] of [["caja",T.ejemplo.criterios],["carcasa",[{tipo:"cota",cota:"wall",op:"=",min:2,max:3,paso:.2,puntos:1},{tipo:"medida",que:"masa",op:"<=",valor:80,puntos:1},{tipo:"soportes",puntos:1}]]]){
  const t=T.leerTarea({...T.ejemplo,titulo:"De verdad "+pieza,pieza,criterios}),q=await ctx.newPage();q.on("pageerror",e=>errores.push(e.message));await q.goto(origen+new URL(T.enlaceTarea(t,origen)).hash);await q.fill("#tarea-alias","4");await q.keyboard.press("Enter");await listo(q);
  await q.fill("#tarea-r0","12,5");await q.fill("#tarea-r1","Porque sí.");await q.locator("#tarea-entregar").click();await q.waitForFunction(()=>document.querySelector("#tarea-descargar")?.disabled===false);const d=await bajar(q,"#tarea-descargar");await q.close();
  await p.locator("#aula-archivos").setInputFiles([{name:"t.json",mimeType:"application/json",buffer:Buffer.from(T.escribirTarea(t))},{name:d.nombre,mimeType:"application/pdf",buffer:d.datos}]);await espera(p,"#aula-mensaje","Tarea abierta: «"+t.titulo);await rehecho(p);
  const f=await fila(p,"4"),e=E.leerArchivo(d.datos);assert.deepEqual(f.avisos,["sin cambios","por valorar"],pieza);assert.equal(f.criterios,e.resultado.filter(Boolean).length+" de "+criterios.length,pieza);
 }

 // ---- Tamaños, identificadores y nada hacia fuera.
 const mal=await p.evaluate(()=>{const ids=[...document.querySelectorAll("[id]")].map(n=>n.id);return {repetidos:ids.filter((x,i)=>ids.indexOf(x)!==i),bajos:[...document.querySelectorAll("#aula button,#aula select,#aula input:not([hidden]),#aula .button")].filter(n=>n.offsetParent&&n.getBoundingClientRect().height<43.5).map(n=>n.id||n.textContent),ancho:document.documentElement.scrollWidth-innerWidth}});
 assert.deepEqual(mal.repetidos,[]);assert.deepEqual(mal.bajos,[]);assert(mal.ancho<=0,"sobra ancho: "+mal.ancho);assert.equal(await p.evaluate(()=>localStorage.getItem("Cotas3D-design")),propio);
 assert.deepEqual(errores,[]);assert.deepEqual(fuera,[],"peticiones a otros sitios");await ctx.close();
}));}finally{await navegador.close();servidor.close()}
console.log("Corregir en ordenador e iPhone 13 emulado: cargar, rehacer, avisos, puntos, versiones, clases, CSV, comentarios, seguimiento, copia y borrado. Correcto.");
