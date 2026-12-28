// El trabajo del alumno, el borrador del editor y el diseño propio que la app no entiende: se apartan antes de escribir encima y se pueden descargar.
// Uso: node pruebas/trabajo-danado-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {enPantalla} from "./web-comun.mjs";

const C="ejemplos/ut-caja-sensor/",tarea=readFileSync(C+"tarea-caja-para-un-sensor.json"),BORRADOR="Cotas3D-tarea/borrador";
await enPantalla(async({equipo,ctx,origen,listo,abrir,ir,texto,dar,foto,bajar})=>{
 const todo=p=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith("Cotas3D-tarea/")).map(k=>[k,localStorage.getItem(k)]))),poner=(p,k,v)=>p.evaluate(([k,v])=>localStorage.setItem(k,v),[k,v]);
 const clave=async p=>Object.keys(await todo(p)).find(k=>k.startsWith("Cotas3D-tarea/t/")),aparte=async p=>Object.entries(await todo(p)).filter(([k])=>k.startsWith("Cotas3D-tarea/x/")).map(([k,v])=>[k.split("/").slice(3).join("/"),v]);
 const tareas=async()=>{const p=await abrir();await ir(p,"Tareas");return p},empezar=async p=>{if(await p.locator("#tarea-justificacion").count())return;await dar(p,"#tarea-archivo-alumno",["tarea.json",tarea]);await p.fill("#tarea-alias","5");await p.getByRole("button",{name:"Empezar"}).click();await p.locator("#tarea-justificacion").waitFor()};
 // Se cierra la pestaña, se estropea lo guardado por fuera de la app y se vuelve a abrir.
 const estropear=async(p,f)=>{const k=await clave(p),v=f((await todo(p))[k]);await poner(p,k,v);const q=await p.context().newPage();await p.close();await q.close();return [k,v]};
 const limpiar=p=>p.evaluate(()=>{for(const k of Object.keys(localStorage).filter(k=>k.startsWith("Cotas3D-tarea/")))localStorage.removeItem(k)});
 const responder=async p=>{await p.fill("#tarea-r0","41,5");await p.fill("#tarea-r2","Bajar la altura.");await p.fill("#tarea-justificacion","Porque pesa menos.")};

 // ---- Un trabajo a medio escribir: se dice, y al empezar otra vez la misma tarea no se pierde.
 let p=await tareas();await empezar(p);await responder(p);let [K,MALO]=await estropear(p,x=>x.slice(0,-40));
 p=await tareas();assert.match(await texto(p,"#tarea-apartado"),/▲ Hay 1 trabajo guardado que esta versión no entiende: el del alumno 5\. No se ha borrado\./);assert.deepEqual((await todo(p))[K],MALO);await foto(p,"trabajo-danado","#tarea-apartado");
 await empezar(p);assert.equal(await p.inputValue("#tarea-justificacion"),"");assert.deepEqual(await aparte(p),[[K,MALO]],equipo+": lo que había se aparta antes de escribir");
 assert.match(await texto(p,"#tarea-apartado"),/Algo de lo que tenías guardado en esta tarea no se ha podido leer\. Está apartado, sin borrar: descárgalo y enséñaselo a tu profesor\./);await foto(p,"trabajo-apartado","#tarea-apartado");
 {const {nombre,datos}=await bajar(p,()=>p.locator("#tarea-apartado").getByRole("button",{name:"Descargar"}).click());assert.match(nombre,/^cotas3d-trabajo-sin-entender-[\d-]+\.json$/);assert(datos.toString().includes("Porque pesa menos."))}
 // Seguir escribiendo no aparta nada más, y al recargar sigue ahí. «Borrar mi trabajo» se lo lleva, y lo avisa.
 await p.fill("#tarea-justificacion","Otra vez.");await p.reload();await ir(p,"Tareas");await p.locator("#tarea-apartado").waitFor();assert.equal(await p.inputValue("#tarea-justificacion"),"Otra vez.");assert.equal((await aparte(p)).length,1);
 await p.locator("#tarea-borrar").click();assert.match(await texto(p,"#tarea-salida .pregunta"),/También se borra lo apartado/);await p.getByRole("button",{name:"Sí, borrar"}).click();assert.deepEqual(Object.keys(await todo(p)).filter(k=>/\/[tx]\//.test(k)),[]);assert.equal(await p.locator("#tarea-apartado").count(),0);

 // ---- Solo una respuesta dañada: las demás y la pieza se recuperan.
 await empezar(p);await responder(p);[K,MALO]=await estropear(p,x=>{const w=JSON.parse(x);w.respuestas[1]=99;return JSON.stringify(w)});
 p=await tareas();await p.locator("#tarea-justificacion").waitFor();assert.equal(await p.inputValue("#tarea-r0"),"41,5");assert.equal(await p.inputValue("#tarea-r2"),"Bajar la altura.");assert.equal(await p.inputValue("#tarea-justificacion"),"Porque pesa menos.");assert.deepEqual(await aparte(p),[[K,MALO]]);assert(await p.locator("#tarea-apartado").isVisible());
 {const w=JSON.parse((await todo(p))[K]);assert.deepEqual(w.respuestas,["41,5",null,"Bajar la altura."]);assert(!("mal" in w))}
 // Lo apartado se puede borrar suelto, sin tocar el trabajo.
 await p.locator("#tarea-apartado").getByRole("button",{name:"Borrar"}).click();await p.getByRole("button",{name:"Sí, borrar"}).click();assert.deepEqual(await aparte(p),[]);assert.equal(await p.inputValue("#tarea-r0"),"41,5");

 // ---- La pieza dañada: empieza de nuevo, con las respuestas en su sitio, y la que había queda aparte.
 [K,MALO]=await estropear(p,x=>{const w=JSON.parse(x);w.diseno.values.length="largo";return JSON.stringify(w)});p=await tareas();await p.locator("#tarea-justificacion").waitFor();assert.equal(await p.inputValue("#tarea-r0"),"41,5");assert.match(await texto(p,"#tarea-aviso"),/La pieza guardada no se ha podido abrir/);assert.deepEqual(await aparte(p),[[K,MALO]]);

 // ---- Si no queda sitio para apartarlo, no se escribe encima.
 await limpiar(p);await p.reload();await ir(p,"Tareas");await empezar(p);await responder(p);[K,MALO]=await estropear(p,x=>x.slice(0,-40));p=await tareas();
 await p.evaluate(()=>{const s=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith("Cotas3D-tarea/x/"))throw new DOMException("lleno","QuotaExceededError");return s.call(this,k,v)}});await empezar(p);await p.fill("#tarea-justificacion","Nueva.");assert.equal((await todo(p))[K],MALO);assert.match(await texto(p,"#tarea-guardado"),/no deja guardar/);await limpiar(p);await p.close();

 // ---- El borrador del editor: abrirlo ya no lo pierde.
 const editor=async()=>{const p=await tareas();await p.locator("#tarea-editor>summary").click();await p.locator("#tarea-titulo").waitFor();return p};
 for(const [que,f] of [["a medio escribir",x=>x.slice(0,-30)],["con un criterio que no es nada",x=>JSON.stringify({...JSON.parse(x),criterios:[null]})]]){
  p=await editor();await p.fill("#tarea-titulo","Mi tarea de la segunda evaluación");const b=f((await todo(p))[BORRADOR]);await poner(p,BORRADOR,b);await p.close();
  p=await editor();assert.deepEqual(await aparte(p),[[BORRADOR,b]],que);assert.match(await texto(p,"#editor-apartado"),/▲ El borrador que tenías no se ha podido leer\. Está apartado, sin borrar\./);assert.notEqual(await p.inputValue("#tarea-titulo"),"Mi tarea de la segunda evaluación");
  const {datos}=await bajar(p,()=>p.locator("#editor-apartado").getByRole("button",{name:"Descargar"}).click());assert(datos.toString().includes("Mi tarea de la segunda evaluación"));if(que[0]==="a")await foto(p,"borrador-apartado","#editor-apartado");
  await p.fill("#tarea-titulo","Otra");await p.reload();await ir(p,"Tareas");await p.locator("#tarea-editor").evaluate(n=>{n.open=true});await p.locator("#editor-apartado button").first().waitFor();assert.equal(await p.inputValue("#tarea-titulo"),"Otra");assert.equal((await aparte(p)).length,1);
  await p.locator("#editor-apartado").getByRole("button",{name:"Borrar"}).click();await p.getByRole("button",{name:"Sí, borrar"}).click();assert.deepEqual(await aparte(p),[]);await limpiar(p);await p.close();}

 // ---- El diseño propio: se empieza con la pieza de partida, y el que había no se pierde.
 const DISENO="Cotas3D-design",suyo=p=>p.evaluate(k=>localStorage.getItem(k),DISENO);
 for(const [que,f] of [["a medio escribir",x=>x.slice(0,-25)],["con una cota imposible",x=>{const d=JSON.parse(x);d.values.length="largo";return JSON.stringify(d)}]]){
  p=await abrir();await ir(p,"Inicio","Taller");await p.getByRole("button",{name:/^Caja con tapa configurable/}).click();await listo(p);await p.locator("#f-length").fill("77");await p.locator("#f-length").blur();await listo(p);const bueno=await suyo(p);assert.match(bueno,/"length":77/);
  await p.close();{const q=await ctx.newPage();await q.goto(origen+"licenses/licencia.html");await poner(q,DISENO,f(bueno));await q.close()}
  p=await abrir();assert.deepEqual(await aparte(p),[[DISENO,f(bueno)]],equipo+": el diseño "+que+" se aparta antes de escribir");JSON.parse(await suyo(p));
  assert.match(await texto(p,"#diseno-apartado"),/▲ El diseño que tenías guardado no se ha podido leer\. Está apartado, sin borrar\./);assert(await p.locator("#diseno-apartado").isVisible());if(que[0]==="a")await foto(p,"diseno-apartado","#diseno-apartado");
  const {nombre,datos}=await bajar(p,()=>p.locator("#diseno-apartado").getByRole("button",{name:"Descargar"}).click());assert.match(nombre,/^cotas3d-diseno-sin-entender-[\d-]+\.json$/);assert.match(datos.toString(),que[0]==="a"?/77/:/"length": "largo"/);
  await p.reload();await listo(p);assert.equal((await aparte(p)).length,1,"no se aparta dos veces");await p.locator("#diseno-apartado").getByRole("button",{name:"Borrar"}).click();await p.getByRole("button",{name:"Sí, borrar"}).click();assert.deepEqual(await aparte(p),[]);assert.equal(await p.locator("#diseno-apartado").count(),0);await p.close();
 }
 // Con una tarea abierta no se toca; al salir de ella, se aparta y se dice.
 p=await tareas();await empezar(p);await p.close();{const q=await ctx.newPage();await q.goto(origen+"licenses/licencia.html");await poner(q,DISENO,"{roto");await q.close()}
 p=await tareas();assert.equal(await suyo(p),"{roto");await p.locator("#tarea-salir").click();await listo(p);assert.deepEqual(await aparte(p),[[DISENO,"{roto"]]);await ir(p,"Inicio","Taller");assert(await p.locator("#diseno-apartado").isVisible());
});
console.log("Trabajo del alumno, borrador del editor y diseño propio que no se entienden, en ordenador y iPhone 13 emulado: se recupera lo que vale, lo demás se aparta y se descarga. Correcto.");
