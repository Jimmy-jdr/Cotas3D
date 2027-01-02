// Traer los datos de la dirección antigua: por mensaje desde su página de mudanza o con un archivo, sin sustituir lo que ya haya.
// Las dos direcciones se simulan dentro del navegador: no toca nada publicado.
// Uso: node pruebas/traer-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {existsSync,readFileSync,statSync} from "node:fs";
import {extname,join,resolve} from "node:path";
import {ejemplo,enlaceTarea} from "../js/tarea.js";

let playwright;try{playwright=createRequire(import.meta.url)("playwright")}
catch{console.log("Omitida: falta Playwright (npm i -g playwright y npx playwright install chromium).");process.exit(77)}
const ANTIGUA="https://jimmy-jdr.github.io/Cotas3D/",NUEVA="https://cotas3d.jaimakes.com/",UT="ejemplos/ut-caja-sensor/",capturas=process.argv[2],raiz=resolve(".");
const tipos={".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".wasm":"application/wasm"};
const {traer,esInicial}=await import("../js/traer.js");assert.equal(typeof traer,"function");

// Página de la dirección antigua que envía los datos como lo hará la página de mudanza.
const EMISOR=`<!doctype html><meta charset="utf-8"><button id="llevar">Llevar</button><script>
const destino="${new URL(NUEVA).origin}";llevar.onclick=()=>{window.respuesta=null;const w=open("${NUEVA}traer.html","_blank");
addEventListener("message",e=>{if(e.origin!==destino||e.source!==w)return;if(e.data?.mudanza==="listo")w.postMessage(window.copia,destino);else window.respuesta=e.data})}</script>`;

const navegador=await playwright.chromium.launch(),ordenador={viewport:{width:1280,height:900}},{defaultBrowserType,...movil}=playwright.devices["iPhone 13"];
const servir=base=>async r=>{
 const f=decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(base).pathname.length))||"index.html",ruta=join(raiz,f);
 if(f==="emisor.html")return r.fulfill({contentType:"text/html",body:EMISOR});
 return existsSync(ruta)&&statSync(ruta).isFile()?r.fulfill({headers:{"content-type":tipos[extname(f)]??"application/octet-stream"},body:readFileSync(ruta)}):r.fulfill({status:404,body:""});
};
const datos=p=>p.evaluate(async()=>{
 const local=Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])),aula={};
 if((await indexedDB.databases()).some(x=>x.name==="Cotas3D-aula")){
  const db=await new Promise(ok=>{const q=indexedDB.open("Cotas3D-aula");q.onsuccess=()=>ok(q.result)}),s=db.transaction("datos").objectStore("datos"),llaves=s.getAllKeys(),valores=s.getAll();
  await new Promise(ok=>{valores.onsuccess=ok});db.close();llaves.result.forEach((k,i)=>{aula[k]=valores.result[i]});
 }
 return {local,aula};
});
const suyos=d=>({local:Object.fromEntries(Object.entries(d.local).filter(([k])=>k.startsWith("Cotas3D-"))),aula:d.aula});
const copiaDe=d=>({formato:"cotas3d-mudanza",v:1,local:d.local,aula:Object.entries(d.aula)});
const listo=p=>p.waitForFunction(()=>document.getElementById("makeShare")?.disabled===false&&document.getElementById("paraImprimir")?.getAttribute("aria-busy")==="false",null,{timeout:45000});
const aTareas=async p=>{await p.evaluate(()=>{document.getElementById("nav-Aula y descargas").click();document.getElementById("tabTareas").click()})};
const corregir=async p=>{await aTareas(p);await p.locator("#aula>summary").click()};
const notas=p=>p.$$eval("#aula-tabla tbody tr",l=>l.map(f=>f.innerText.replace(/\s+/g," ")));
const estado=(p,re)=>p.waitForFunction(t=>new RegExp(t).test(document.getElementById("estado").textContent),re.source);
const archivo=(p,x,nombre="datos.json")=>p.setInputFiles("#archivo",{name:nombre,mimeType:"application/json",buffer:Buffer.from(typeof x==="string"?x:JSON.stringify(x))});
// La batería pasa un archivo .json a las pruebas de su categoría: no es una carpeta de capturas.
const foto=async(p,n)=>{if(capturas&&!capturas.endsWith(".json"))await p.screenshot({path:join(capturas,"traer-"+n+".png"),fullPage:true})};

async function caso(nombre,equipo,prueba,{modo="completo"}={}){
 const ctx=await navegador.newContext({...equipo,serviceWorkers:"block",acceptDownloads:true,locale:"es-ES"}),errores=[],fuera=[];ctx.setDefaultTimeout(20000);
 await ctx.route("**/*",r=>{fuera.push(r.request().url());return r.abort()});await ctx.route(ANTIGUA+"**",servir(ANTIGUA));await ctx.route(NUEVA+"**",servir(NUEVA));
 if(modo)await ctx.addInitScript(m=>{try{if(!/traer|emisor/.test(location.pathname))localStorage.getItem("Cotas3D-modo")??localStorage.setItem("Cotas3D-modo",m)}catch{}},modo);
 ctx.on("page",p=>p.on("pageerror",e=>errores.push(e.message)));
 try{await prueba(ctx,await ctx.newPage());assert.deepEqual(errores,[]);assert.deepEqual(fuera,[])}catch(e){e.message=nombre+": "+e.message;throw e}finally{await ctx.close()}
}
// Llena la dirección antigua como un profesor que además prueba una tarea de alumno.
async function llenar(p,{clase=true}={}){
 await p.goto(ANTIGUA);await listo(p);let tabla=[];
 if(clase){
  await corregir(p);await p.locator("#aula input[type=file][multiple]").first().setInputFiles([UT+"tarea-caja-para-un-sensor-profesor.json",UT+"entregas-ficticias.zip"]);
  await p.waitForFunction(()=>document.querySelectorAll("#aula-tabla tbody tr").length>=3&&document.querySelector("#aula-progreso").hidden,null,{timeout:60000});await p.waitForTimeout(600);tabla=await notas(p);
 }
 await p.goto("about:blank");await p.goto(ANTIGUA+new URL(enlaceTarea(ejemplo,ANTIGUA)).hash);await p.locator("#tarea-alias").fill("7");await p.getByRole("button",{name:"Empezar"}).click();await p.waitForTimeout(900);
 await p.evaluate(()=>{
  const d=JSON.parse(localStorage.getItem("Cotas3D-design"));d.values.height=15;localStorage.setItem("Cotas3D-design",JSON.stringify(d));
  localStorage.setItem("Cotas3D-metrologia/"+crypto.randomUUID(),JSON.stringify({type:"dimension",date:"2026-12-01T10:00:00.000Z",profile:"X1",template:"placa",parameters:{},note:"Ñ"}));
  localStorage.setItem("Cotas3D-componentes-v1",JSON.stringify([{name:"Mi sensor",source:"propia",w:20,d:10,h:5,port:0,portH:0,portY:0,portZ:0,keep:0}]));
  localStorage.setItem("Cotas3D-tarea/x/mjx0/Cotas3D-tarea/borrador","{dañado");
  localStorage.setItem("cotas3d-taller-recordado-v1","p1_secreto");localStorage.setItem("otra-app","no tocar");
 });
 return tabla;
}
async function llevar(ctx,p,copia){
 await p.goto("about:blank");await p.goto(ANTIGUA+"emisor.html");await p.evaluate(c=>{window.copia=c},copia);
 const [w]=await Promise.all([ctx.waitForEvent("page"),p.click("#llevar")]);await p.waitForFunction(()=>window.respuesta);return {w,respuesta:await p.evaluate(()=>window.respuesta)};
}

await Promise.all([
 caso("profesor y alumno, por mensaje",ordenador,async(ctx,p)=>{
  const tabla=await llenar(p),antes=await datos(p);assert(tabla.length>=3);
  // Aunque llegaran, ni la credencial de FreeCAD ni lo de otra app se guardan.
  const {w,respuesta}=await llevar(ctx,p,copiaDe(antes));assert.equal(respuesta.mudanza,"hecho");assert.equal(respuesta.choques,0);
  assert.match(await w.textContent("#estado"),/^Listo\. Se han traído \d+ datos\.$/);assert.deepEqual(await datos(w),suyos(antes));assert.deepEqual(await datos(p),antes);await foto(w,"listo");
  await w.click("#abrir");await listo(w);await aTareas(w);assert(await w.locator("#tarea-salir").isVisible(),"la tarea del alumno sigue abierta");await w.locator("#tarea-salir").click();
  await w.locator("#aula>summary").click();await w.waitForFunction(()=>document.querySelectorAll("#aula-tabla tbody tr").length>=3);await w.waitForTimeout(500);assert.deepEqual(await notas(w),tabla);
  // Repetirlo después de haber trabajado allí no añade, no quita y no vuelve a abrir la tarea.
  const despues=await datos(w),otra=await llevar(ctx,p,copiaDe(antes));assert.doesNotMatch(await otra.w.textContent("#estado"),/Se ha/);assert.deepEqual(await datos(otra.w),despues);
 }),
 caso("iPhone, con un archivo y la app ya abierta",movil,async(ctx,p)=>{
  await llenar(p,{clase:false});const antes=await datos(p);
  await p.goto(NUEVA);await listo(p);await p.click("#guiaTraer");await p.waitForURL(NUEVA+"traer.html");await foto(p,"iphone");
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"no se sale de ancho");
  for(const b of await p.locator("main button:visible,main a.boton:visible").all())assert((await b.boundingBox()).height>=44,"botón pequeño: "+await b.textContent());
  await archivo(p,copiaDe(antes));await estado(p,/^Listo/);const ahora=await datos(p);
  for(const [k,t] of Object.entries(suyos(antes).local))if(k!=="Cotas3D-modo")assert.equal(ahora.local[k],t,k);
  assert(!("cotas3d-taller-recordado-v1" in ahora.local)&&!("otra-app" in ahora.local));
  await p.locator(".volver-app").click();await listo(p);assert.equal(new URL(p.url()).hash,"");assert(await p.locator("#inicio").isVisible(),"vuelve al inicio");
 },{modo:"guiado"}),
 caso("la dirección nueva ya tiene trabajo",ordenador,async(ctx,p)=>{
  await llenar(p);const antes=await datos(p),q=await ctx.newPage();await q.goto(NUEVA);await listo(q);await corregir(q);await q.waitForTimeout(800);
  await q.evaluate(()=>{const d=JSON.parse(localStorage.getItem("Cotas3D-design"));d.values.height=9;localStorage.setItem("Cotas3D-design",JSON.stringify(d));localStorage.setItem("Cotas3D-componentes-v1",JSON.stringify([{name:"Otro",source:"x",w:1,d:1,h:1,port:0,portH:0,portY:0,portZ:0,keep:0}]))});
  const habia=await datos(q);await q.close();const {w,respuesta}=await llevar(ctx,p,copiaDe(antes));assert.equal(respuesta.choques,1);const ahora=await datos(w),leer=async d=>readFileSync(await (await d).path(),"utf8"),baja=s=>Promise.all([w.waitForEvent("download"),w.click(s)]).then(([d])=>leer(d));
  assert.equal(ahora.local["Cotas3D-design"],habia.local["Cotas3D-design"],"el diseño de aquí no se pisa");assert.match(await w.textContent("#detalle"),/diseño/);await foto(w,"choque");
  assert.deepEqual(JSON.parse(ahora.local["Cotas3D-componentes-v1"]).map(c=>c.name),["Otro","Mi sensor"]);
  for(const k in habia.aula)assert.deepEqual(ahora.aula[k],habia.aula[k]);for(const k in antes.aula)assert.deepEqual(ahora.aula[k],antes.aula[k]);
  assert.equal(await baja("#choques"),antes.local["Cotas3D-design"]);
  // Puede quedarse con los antiguos: los de aquí se guardan antes en un archivo, y se puede volver a ellos.
  assert.equal(JSON.parse(await baja("#cambiar")).local["Cotas3D-design"],habia.local["Cotas3D-design"]);await estado(w,/^Cambiado/);assert.equal((await datos(w)).local["Cotas3D-design"],antes.local["Cotas3D-design"]);
  assert.match(await w.textContent("#cambiar"),/los que había aquí/);await w.click("#cambiar");await estado(w,/^Recuperado/);assert.deepEqual(await datos(w),ahora);
  // Con los antiguos puestos, abrir otro archivo empieza de nuevo: el botón vuelve a ofrecer los de ese archivo.
  await Promise.all([w.waitForEvent("download"),w.click("#cambiar")]);await estado(w,/^Cambiado/);await archivo(w,copiaDe(habia));await estado(w,/^No se ha añadido/);assert.match(await w.textContent("#cambiar"),/^Usar los de la dirección antigua/);assert(await w.isVisible("#choques"));
 }),
 caso("lo que la app guarda sola no es trabajo de nadie",ordenador,async(ctx,p)=>{
  // Si la app cambia el diseño o la tarea con que arranca, hay que añadirlos a INICIALES, aquí y en la página de mudanza.
  for(const [base,ve] of [[ANTIGUA,false],[NUEVA,true]]){
   await p.goto(base);await listo(p);await corregir(p);await p.waitForTimeout(600);const d=await datos(p);
   for(const k of ["Cotas3D-design","Cotas3D-tarea/borrador"])assert(d.local[k]===undefined||esInicial(k,d.local[k]),k+" inicial sin reconocer: "+d.local[k]);assert("Cotas3D-design" in d.local);
   await p.evaluate(()=>{document.getElementById("tabDescargas").click()});assert.equal(await p.locator("#traerDatos").isVisible(),ve,base);
   await p.evaluate(()=>{document.getElementById("nav-Taller").click();document.getElementById("tabInicio").click()});await p.click("#modoGuiado");await p.waitForFunction(()=>!document.getElementById("enlacesGuia").hidden);assert.equal(await p.locator("#guiaTraer").isVisible(),ve,base+" guiado");
  }
 }),
 caso("sin espacio",ordenador,async(ctx,p)=>{
  await llenar(p);const antes=await datos(p);await ctx.addInitScript(()=>{if(!/jaimakes/.test(location.host))return;const f=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(/metrologia/.test(k))throw new DOMException("lleno","QuotaExceededError");return f.call(this,k,v)}});
  const {w,respuesta}=await llevar(ctx,p,copiaDe(antes));assert.equal(respuesta.mudanza,"fallo");assert.match(await w.textContent("#estado"),/No hay sitio.*No se ha cambiado nada/);assert.deepEqual(await datos(w),{local:{},aula:{}});
 }),
 caso("archivos raros y mensajes de otra web",ordenador,async(ctx,p)=>{
  await p.goto(NUEVA+"traer.html");
  for(const [x,re] of [["{}",/no es de la mudanza/],["[1",/no es de la mudanza/],[{formato:"cotas3d-mudanza",v:2,local:{},aula:[]},/más nueva/],[{formato:"cotas3d-mudanza",v:1,local:[],aula:3},/dañado/]]){await archivo(p,x);await estado(p,re);assert.deepEqual(await datos(p),{local:{},aula:{}})}
  await ctx.route("https://malo.example/**",r=>r.fulfill({contentType:"text/html",body:'<button id="b">x</button><script>b.onclick=()=>{const w=open("'+NUEVA+'traer.html");setInterval(()=>w.postMessage({formato:"cotas3d-mudanza",v:1,local:{"Cotas3D-design":"malo"},aula:[]},"*"),200)}</script>'}));
  await p.goto("https://malo.example/");const [w]=await Promise.all([ctx.waitForEvent("page"),p.click("#b")]);await w.waitForTimeout(1500);assert.deepEqual(await datos(w),{local:{},aula:{}});
 }),
 caso("app instalada en el iPhone",movil,async(ctx,p)=>{
  // Allí un archivo descargado ocuparía la ventana: se entrega con la hoja de compartir.
  await ctx.addInitScript(()=>{Object.defineProperty(navigator,"standalone",{value:true});navigator.canShare=()=>true;navigator.share=async x=>{window.compartido=[x.files[0].name,await x.files[0].text()]}});
  await p.goto(NUEVA);await listo(p);const d=JSON.parse((await datos(p)).local["Cotas3D-design"]),con=h=>JSON.stringify({...d,values:{...d.values,height:h}});await p.evaluate(x=>localStorage.setItem("Cotas3D-design",x),con(9));
  await p.goto(NUEVA+"traer.html");await archivo(p,{formato:"cotas3d-mudanza",v:1,local:{"Cotas3D-design":con(15)},aula:[]});await p.click("#cambiar");await estado(p,/^Cambiado/);
  const [nombre,texto]=await p.evaluate(()=>window.compartido);assert.match(nombre,/antes-del-cambio/);assert.equal(JSON.parse(texto).local["Cotas3D-design"],con(9));assert.equal((await datos(p)).local["Cotas3D-design"],con(15));
 }),
]).finally(()=>navegador.close());
console.log("Datos de la dirección antigua: por mensaje y con archivo, sin perder ni pisar nada, sin espacio, archivos ajenos y app instalada en el iPhone.");
