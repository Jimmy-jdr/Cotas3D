// Rehace las tres entregas ficticias de ejemplos/ut-caja-sensor con la propia app, como las haría un alumno.
// Uso: node scripts/practica.mjs   (Playwright con Chromium). Cambian la fecha y la imagen; después, npm run build.
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile,writeFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";
import {zipSync} from "fflate";
import {enlaceTarea,leerTextoTarea,escribirTarea,paraAlumno} from "../js/tarea.js";

const raiz=resolve("."),carpeta="ejemplos/ut-caja-sensor/",tarea=leerTextoTarea(await readFile(carpeta+"tarea-caja-para-un-sensor-profesor.json","utf8"));
await writeFile(carpeta+"tarea-caja-para-un-sensor.json",escribirTarea(paraAlumno(tarea))+"\n");
const tipos={".html":"text/html",".js":"text/javascript",".json":"application/json",".css":"text/css",".wasm":"application/wasm",".svg":"image/svg+xml",".png":"image/png"};
const servidor=createServer(async(q,r)=>{
 let c=decodeURIComponent(new URL(q.url,"http://x").pathname);if(c.endsWith("/"))c+="index.html";const ruta=normalize(join(raiz,c));
 try{if(!ruta.startsWith(raiz))throw 0;const b=await readFile(ruta);r.writeHead(200,{"content-type":tipos[extname(ruta)]??"application/octet-stream"});r.end(b)}catch{r.writeHead(404);r.end()}
});
await new Promise(ok=>servidor.listen(0,"127.0.0.1",ok));
const origen="http://127.0.0.1:"+servidor.address().port+"/",navegador=await createRequire(import.meta.url)("playwright").chromium.launch();
const FICTICIA="Entrega ficticia para practicar la corrección. ";
const entregas=[
 {alias:"3",cotas:{length:65,wall:1.6,width:40,height:30},volumen:"17,6",opcion:0,abierta:"Bajaría la altura a 25 mm, que es lo que necesita el sensor. Las paredes pesan menos y conservan su espesor, que es lo que da la rigidez.",porque:"La base queda sobre la cama con la abertura hacia arriba y no necesita soportes. Calculé el volumen: 65 × 40 × 30 menos el hueco de 61,8 × 36,8 × 28,4, más la tapa de 65 × 40 × 1,6."},
 {alias:"7",cotas:{length:90,width:60,height:40},porque:"He puesto el largo que me tocaba. No me ha dado tiempo a terminar."},
 {alias:"8",cotas:{length:65,wall:1.6,width:45,height:28},volumen:"17,9",opcion:1,abierta:"Pondría la pared más fina.",porque:"He seguido los datos de la tarea."}
];
// Como lo descarga el aula virtual: una carpeta por alumno.
const zip={};
try{for(const e of entregas){
 const ctx=await navegador.newContext({viewport:{width:1280,height:900},serviceWorkers:"block",acceptDownloads:true,locale:"es-ES",timezoneId:"Europe/Madrid"}),p=await ctx.newPage();
 await ctx.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
 const listo=()=>p.waitForFunction(()=>!document.getElementById("makeShare").disabled&&document.getElementById("paraImprimir").getAttribute("aria-busy")==="false",null,{timeout:30000});
 await p.goto(origen+new URL(enlaceTarea(tarea,origen)).hash);await listo();await p.fill("#tarea-alias",e.alias);await p.keyboard.press("Enter");await listo();
 await p.evaluate(()=>{document.getElementById("nav-Taller").click();document.getElementById("tabDiseño").click()});
 for(const [k,v] of Object.entries(e.cotas)){await p.locator("#f-"+k).fill(String(v));await p.locator("#f-"+k).blur();await listo()}
 await p.evaluate(()=>{document.getElementById("nav-Aula y descargas").click();document.getElementById("tabTareas").click()});
 if(e.volumen)await p.fill("#tarea-r0",e.volumen);if(e.opcion!==undefined)await p.getByLabel(tarea.preguntas[1].opciones[e.opcion]).check();if(e.abierta)await p.fill("#tarea-r2",e.abierta);
 await p.fill("#tarea-justificacion",FICTICIA+e.porque);await p.locator("#tarea-entregar").click();await p.waitForFunction(()=>document.querySelector("#tarea-descargar")?.disabled===false);
 const [d]=await Promise.all([p.waitForEvent("download"),p.locator("#tarea-descargar").click()]);zip["Alumno ficticio "+e.alias+"_100"+e.alias+"_assignsubmission_file_/"+d.suggestedFilename()]=new Uint8Array(await readFile(await d.path()));console.log(d.suggestedFilename());await ctx.close();
}
await writeFile(carpeta+"entregas-ficticias.zip",zipSync(zip,{level:6}));
}finally{await navegador.close();servidor.close()}
