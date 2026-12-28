// Lo que se ve al empezar: la medida de cada cuerpo, la pieza y las cotas con una tarea abierta, y «Acerca de».
// Uso: node pruebas/primera-vista-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {enlaceTarea,leerTarea,leerTextoTarea} from "../js/tarea.js";
import {enPantalla} from "./web-comun.mjs";

const caja=leerTextoTarea(readFileSync("ejemplos/ut-caja-sensor/tarea-caja-para-un-sensor-profesor.json","utf8"));
// Esta tarea pregunta la medida total: no puede verse resuelta en la app.
const conPregunta=leerTarea({...caja,titulo:"Mide la caja",preguntas:[{tipo:"calculo",que:"x",texto:"¿Cuánto mide en X?",tolerancia:5,puntos:1}]});
// El texto de la ficha va en octal dentro del PDF.
const textoPDF=b=>b.toString("latin1").replace(/\\(\d{3})/g,(_,o)=>String.fromCharCode(parseInt(o,8)));
await enPantalla(async({equipo,ctx,abrir,listo,ir,texto,foto,bajar})=>{
 const movil=equipo==="movil",modo=(p,m)=>p.evaluate(m=>localStorage.setItem("Cotas3D-modo",m),m),elegir=async(p,n)=>{await ir(p,"Inicio","Taller");await p.locator("#cards .card",{hasText:n}).first().click();await listo(p)};
 const cuerpos=p=>p.locator("#cuerpos li").evaluateAll(l=>l.map(n=>n.innerText.replace(/\s+/g," ").trim())),cota=async(p,k,v)=>{const n=p.locator("#f-"+k);await n.fill(String(v));await n.blur();await listo(p)};

 // ---- Con varios cuerpos, cada uno con su nombre. El conjunto queda al lado, dicho como es.
 {const p=await abrir();await elegir(p,"Caja con tapa configurable");assert.equal(await p.locator("#dims h3").textContent(),"Medidas de cada pieza");assert.deepEqual(await cuerpos(p),["Base 60 × 40 × 30 mm","Tapa 60 × 40 × 4 mm"]);
  assert.match((await texto(p,"#conjunto")).replace(/\s+/g," "),/^Todo junto, como se ve 132 × 40 × 30 mm$/);assert.doesNotMatch(await p.locator("body").innerText(),/Envolvente de la pieza/);await foto(p,"1-cuerpos","#dims");
  if(movil){const alto=(await p.locator("#dims").boundingBox()).height;assert(alto<=75,"en el móvil la tarjeta va fija arriba y no puede tapar la pieza: "+alto)}
  await cota(p,"length",70);assert.deepEqual(await cuerpos(p),["Base 70 × 40 × 30 mm","Tapa 70 × 40 × 4 mm"]);assert.equal(await p.locator("#delta").textContent(),"Base y Tapa: Largo 60 → 70 mm");
  // La ficha dice lo mismo.
  await p.evaluate(()=>{document.getElementById("nav-Aula y descargas").click();document.getElementById("tabDescargas").click()});const {datos}=await bajar(p,()=>p.evaluate(()=>document.getElementById("ficha").click()));assert(textoPDF(datos).includes("Medidas de cada pieza: Base 70 × 40 × 30 mm; Tapa 70 × 40 × 4 mm. Todo"),"la ficha dice lo mismo");
  // Con un cuerpo, su medida y nada más.
  await elegir(p,"Placa perforada");assert.equal(await texto(p,"#dims h3"),"Medidas de la pieza");assert.equal(await p.locator("#envelope").textContent(),"45 × 30 × 4 mm");assert(await p.locator("#cuerpos").isHidden());assert.doesNotMatch(await texto(p,"#dims"),/Todo junto/);
  await cota(p,"pitch",18);assert.equal(await p.locator("#delta").textContent(),"Largo 45 → 54 mm · Ancho 30 → 36 mm");
  // Una pieza redonda enseña lo que mide de verdad, también girada en la placa, y no las centésimas que le faltan a su dibujo.
  await elegir(p,"Casquillo");assert.equal(await p.locator("#envelope").textContent(),"22 × 22 × 12 mm");const girar=async x=>{await p.evaluate(x=>{const n=document.getElementById("f-rotation");n.value=x;for(const e of ["input","change"])n.dispatchEvent(new Event(e,{bubbles:true}))},x);await listo(p);assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem("Cotas3D-design")).rotation),x)};for(const giro of [30,45,90]){await girar(giro);assert.equal(await p.locator("#envelope").textContent(),"22 × 22 × 12 mm","girada "+giro+"°")}await girar(0);
  await elegir(p,"Garita de platos");assert.match((await cuerpos(p))[1],/72 × 72 × 10 mm$/);assert.equal((await cuerpos(p)).length,2);await foto(p,"2-garita","#dims");await p.close();}

 // ---- Con una tarea abierta la lista sale plegada, con su resumen, y la pieza y las primeras cotas se ven sin desplazarse.
 const empezar=async(t,alias)=>{const p=await abrir(new URL(enlaceTarea(t,"http://x/")).hash);await p.fill("#tarea-alias",alias);await p.keyboard.press("Enter");await p.locator("#tarea-ir").click();await listo(p);return p};
 const tocarLista=async(p,si)=>{await p.locator("#tareaBarra summary").click();await p.waitForFunction(si=>!!localStorage.getItem("Cotas3D-tarea/lista")===si,si)};
 const abierta=p=>p.locator("#tareaBarra details").evaluate(n=>n.open);
 for(const m of ["completo","guiado"]){
  let p=await abrir();await modo(p,m);await p.close();p=await empezar(caja,"5");assert.equal(await abierta(p),false,m);assert.match(await texto(p,"#tareaBarra summary"),/Caja para un sensor · alumno 5 · Te falta: 5 de 9/);
  if(!movil){await p.evaluate(()=>scrollTo(0,0));const v=await p.evaluate(()=>{const r=s=>{const x=[...document.querySelectorAll(s)].filter(n=>n.offsetParent)[0].getBoundingClientRect();return [Math.round(x.top),Math.round(x.bottom)]},pie=Math.min(innerHeight,...["#exports","#pieGuia"].map(s=>document.querySelector(s)).filter(n=>n?.offsetParent!==null&&n.getBoundingClientRect().height).map(n=>n.getBoundingClientRect().top));
    return {pie,visor:r("#viewport"),cotas:[...document.querySelectorAll("#fields .field")].filter(n=>n.offsetParent).map(n=>Math.round(n.getBoundingClientRect().bottom)),ancho:document.documentElement.scrollWidth-innerWidth}});
   assert(v.visor[1]<=v.pie,m+": la pieza entera se ve sin desplazarse: "+JSON.stringify(v));assert(v.cotas[1]<=v.pie,m+": las dos primeras cotas también: "+JSON.stringify(v));assert(v.ancho<=0,m+": sobra ancho")}
  assert.equal(await p.getByRole("button",{name:"Ver la tarea y entregar"}).isVisible(),!movil,"plegada, en el ordenador se sigue viendo por dónde se entrega");
  await foto(p,"3-tarea-"+m);
  // Si el alumno la abre, al volver sigue abierta; si la pliega, plegada. Otro alumno empieza con la suya plegada.
  await tocarLista(p,true);await p.reload();await listo(p);assert.equal(await abierta(p),true,m+": recuerda que la ha abierto");if(m==="completo")await foto(p,"4-tarea-abierta");
  {const q=await empezar(caja,"6");assert.equal(await abierta(q),false);await q.close()}
  await tocarLista(p,false);await p.reload();await listo(p);assert.equal(await abierta(p),false,m+": recuerda que la ha plegado");await p.close();}
 // Lo que pregunta la tarea no sale resuelto, tampoco por cuerpos.
 {const p=await abrir();await modo(p,"completo");await p.close();const q=await empezar(conPregunta,"5");assert.equal((await texto(q,"#dims")).trim(),"Medidas de cada pieza");assert.match(await q.locator("#dims h3").evaluate(n=>getComputedStyle(n,"::after").content),/te las pide la tarea/);await q.close();}

 // ---- «Acerca de»: qué es, qué hace y, más pequeño, lo legal.
 {const p=await abrir();await p.evaluate(()=>{document.getElementById("nav-Acerca de").click()});const t=await texto(p,"#about");
  for(const x of ["Un taller de diseño 3D que cabe en el navegador","Diseña sin partir de cero.","Mira lo que tocas.","Imprime con menos sorpresas.","Haz números y planos.","Llévatela.","Da clase con ella.","Sigue en FreeCAD","Tras la primera carga funciona sin conexión, y no pide cuenta.","Registro Safe Creative de Cotas3D 1.3.0: 2612027826624","CC BY-NC-ND 4.0"])assert(t.includes(x),x);
  assert.equal(await p.locator("#about li").count(),7);assert.doesNotMatch(t,/Creative pendiente/);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await foto(p,"5-acerca");
  for(const u of await p.locator("#about a[href^='./']").evaluateAll(l=>l.map(a=>a.href)))assert.equal((await ctx.request.get(u)).status(),200,u);await p.close();}
});
console.log("Primera vista, en ordenador y iPhone 13 emulado: medida de cada cuerpo, lista de la tarea plegada con la pieza a la vista y «Acerca de». Correcto.");
