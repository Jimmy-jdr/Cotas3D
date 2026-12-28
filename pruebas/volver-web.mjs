// Desde cualquier página que abre la app se puede volver, también en la app instalada en un iPhone, que no tiene botón de atrás.
// Uso: node pruebas/volver-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {enPantalla} from "./web-comun.mjs";

await enPantalla(async({equipo,ctx,origen,abrir,ir,texto,foto,bajar,listo})=>{
 const movil=equipo==="movil";
 // El iPhone instalado: ni barra ni atrás, y la hoja de compartir del sistema. Lo compartido se apunta en la sesión.
 if(movil)await ctx.addInitScript(()=>{Object.defineProperty(navigator,"standalone",{value:true});const l=()=>JSON.parse(sessionStorage.getItem("compartido")||"[]");
  navigator.canShare=d=>!!d?.files?.length;navigator.share=async d=>{const falla=sessionStorage.getItem("falla");if(falla){sessionStorage.removeItem("falla");throw new DOMException("no",falla)}const f=d.files[0];sessionStorage.setItem("compartido",JSON.stringify([...l(),[f.name,f.size,f.type]]))}});
 const compartido=p=>p.evaluate(()=>JSON.parse(sessionStorage.getItem("compartido")||"[]")),enlaces=p=>p.evaluate(()=>[...document.querySelectorAll("a[href]")].map(a=>({u:a.href,baja:a.hasAttribute("download"),de:location.pathname})));

 // ---- Todo lo que se alcanza desde la app: o es una página de la que se vuelve, o es un archivo que se descarga.
 let p=await abrir();const cola=await enlaces(p),vistas=new Set(),paginas=[];await p.close();p=await ctx.newPage();
 while(cola.length){
  const {u,baja,de}=cola.shift(),url=new URL(u);if(url.origin!==new URL(origen).origin||["/","/index.html"].includes(url.pathname))continue;
  const ruta=decodeURIComponent(url.pathname).slice(1);assert(existsSync(ruta),de+" enlaza "+ruta+", que no existe");
  if(!ruta.endsWith(".html")){assert(baja,equipo+": "+de+" abre "+ruta+" en la ventana de la app, sin salida");continue}
  const clave=ruta+(ruta==="texto.html"?url.hash:"");if(vistas.has(clave))continue;vistas.add(clave);paginas.push(clave);
  await p.goto("about:blank");await p.goto(u);const v=p.locator(".volver-app"),aLaVista=()=>v.evaluate(n=>{const r=n.getBoundingClientRect(),x=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.height>=44&&r.top>=0&&r.bottom<=innerHeight&&n.contains(x)});
  assert.equal(await v.count(),1,equipo+": "+clave+" no tiene botón de volver");assert.equal(await v.innerText(),"← Volver a Cotas3D");
  for(const y of [0,.5,1]){await p.evaluate(y=>scrollTo(0,y*document.documentElement.scrollHeight),y);assert(await aLaVista(),equipo+": en "+clave+" el botón no está a la vista al "+y*100+" %")}
  // Un apartado abierto desde un enlace no queda debajo del botón.
  for(const id of await p.evaluate(()=>[...document.querySelectorAll("section[id],dt[id],h2[id]")].slice(0,4).map(n=>n.id))){await p.evaluate(id=>{location.hash="";location.hash=id},id);assert(await p.evaluate(id=>{const n=document.getElementById(id),v=document.querySelector(".volver-app").getBoundingClientRect(),t=(n.querySelector("h2,h1,b")??n).getBoundingClientRect();return t.top>=v.bottom-1||t.left>=v.right||innerHeight+scrollY>=document.documentElement.scrollHeight-2},id),equipo+": "+clave+"#"+id+" queda tapado")}
  await p.emulateMedia({media:"print"});assert(!await v.isVisible(),clave+": el botón no se imprime");await p.emulateMedia({media:null});
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1||!document.querySelector("meta[name=viewport]")),equipo+": "+clave+" se sale de ancho");
  cola.push(...await enlaces(p));
 }
 assert(paginas.length>=20,"páginas alcanzadas: "+paginas.length);for(const x of ["docs/manual.html","licenses/licencia.html","texto.html#CHANGELOG.md","texto.html#licenses/index.txt","intercambio/ia-1.2.5.html","intercambio/actualizar-1.4.0.html"])assert(paginas.includes(x),x);
 // El texto se lee entero y solo se abre lo de la propia app.
 await p.goto("about:blank");await p.goto(origen+"texto.html#CHANGELOG.md");await p.waitForFunction(()=>document.querySelector("pre").textContent.length>2000);assert.equal(await p.locator("pre").textContent(),readFileSync("CHANGELOG.md","utf8"));await foto(p,"historial");
 for(const malo of ["https://example.com/a.txt","//example.com/a.txt","../x.md","js/ui.js"]){await p.goto("about:blank");await p.goto(origen+"texto.html#"+malo);await p.waitForFunction(()=>/No se puede abrir/.test(document.querySelector("pre").textContent))}
 await p.close();

 // ---- Se vuelve a donde se estaba.
 p=await abrir();const vuelve=async()=>{await p.locator(".volver-app").click();await p.locator("#listaImprimir").waitFor({state:"attached"});await listo(p);assert.equal(new URL(p.url()).hash,"")};
 await p.evaluate(()=>document.getElementById("nav-Acerca de").click());await p.getByRole("link",{name:/^Licencia completa/}).click();await foto(p,"licencia");await vuelve();assert(await p.locator("#acerca").isVisible(),equipo+": vuelve a «Acerca de»");
 await p.getByRole("link",{name:"Historial completo"}).click();await vuelve();assert(await p.locator("#acerca").isVisible());
 await p.getByRole("link",{name:"Ayuda del Taller"}).click();assert.match(p.url(),/manual\.html#crear$/);await foto(p,"manual");await vuelve();assert(await p.locator("#acerca").isVisible());
 for(const [pagina,nav,enlace] of [["Diseño","Taller","conexion"],["Ejercicios","Aula y descargas","glosario"]]){await ir(p,pagina,nav);await p.locator("#"+pagina.toLowerCase()+' a[href*="'+enlace+'"]').first().evaluate(a=>a.click());await p.waitForURL(new RegExp(enlace));await vuelve();assert(await p.locator("#"+pagina.toLowerCase()).isVisible(),equipo+": vuelve a "+pagina)}
 // De una guía a otra y vuelta.
 await ir(p,"Tareas");await p.getByRole("link",{name:/^Práctica de ejemplo/}).click();await p.waitForURL(/practica-ut/);await vuelve();assert(await p.locator("#tareas").isVisible());

 // ---- Las descargas no se llevan por delante la app.
 const manual=()=>p.locator("#manualPDF").click();await p.evaluate(()=>{document.getElementById("tabDescargas").click()});const tam=readFileSync("docs/manual.pdf").length;
 if(!movil){const {nombre,datos}=await bajar(p,manual);assert.equal(nombre,"manual.pdf");assert.equal(datos.length,tam);return}
 let bajadas=0;p.on("download",()=>bajadas++);const hay=n=>p.waitForFunction(n=>JSON.parse(sessionStorage.getItem("compartido")||"[]").length===n,n),aqui=p.url();
 await manual();await hay(1);assert.deepEqual(await compartido(p),[["manual.pdf",tam,"application/octet-stream"]]);
 // Lo que hace la app: la pieza para imprimir.
 await ir(p,"Diseño");await listo(p);await p.getByRole("button",{name:"Descargar para imprimir"}).click();await hay(2);assert.match((await compartido(p))[1][0],/\.3mf$/);
 // Si el sistema pide otro toque, se ofrece; si el usuario cancela, no se insiste.
 await p.evaluate(()=>sessionStorage.setItem("falla","AbortError"));await p.getByRole("button",{name:"Descargar para imprimir"}).click();await p.waitForFunction(()=>!sessionStorage.getItem("falla"));await p.waitForTimeout(200);assert.equal(await p.locator("dialog[open]").count(),0);
 await p.evaluate(()=>sessionStorage.setItem("falla","NotAllowedError"));await p.getByRole("button",{name:"Descargar para imprimir"}).click();await p.locator("dialog[open]").waitFor();assert.match(await texto(p,"dialog[open]"),/\.3mf está listo/);await foto(p,"archivo-listo");
 await p.getByRole("button",{name:"Guardar o compartir"}).click();await hay(3);assert.equal(await p.locator("dialog[open]").count(),0);
 assert.equal(p.url(),aqui);assert.equal(bajadas,0,"ninguna descarga ocupa la ventana");
 // También desde las guías.
 await p.goto(origen+"docs/practica-ut.html");await p.getByRole("link",{name:/^Tres entregas/}).click();await hay(4);assert.equal((await compartido(p))[3][0],"entregas-ficticias.zip");assert.match(p.url(),/practica-ut/);assert.equal(bajadas,0);
 // Un iPhone que no sabe compartir archivos descarga como siempre.
 await p.goto(origen);await listo(p);await p.evaluate(()=>{navigator.canShare=undefined;document.getElementById("nav-Aula y descargas").click();document.getElementById("tabDescargas").click()});assert.equal((await bajar(p,manual)).nombre,"manual.pdf");
});
console.log("Volver a la app desde todas sus páginas, y descargas sin perderla en el iPhone instalado, en ordenador y iPhone 13 emulado. Correcto.");
