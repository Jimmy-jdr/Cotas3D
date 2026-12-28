// Taller en Chromium: el llavero con todos los caracteres admitidos, en el Worker del motor y en la interfaz.
// Uso: node pruebas/llavero-web.mjs   (necesita Playwright con Chromium; sin él termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";
import {templates,defaults,validate} from "../js/templates.js";
import {shareURL} from "../js/sharing.js";

let chromium;
try{({chromium}=createRequire(import.meta.url)("playwright"))}
catch{console.log("Omitida: falta Playwright (npm i -g playwright y npx playwright install chromium).");process.exit(77)}

const llavero=templates.find(t=>t.id==="llavero"), termica=templates.find(t=>t.id==="termica");
const admitidos=[];
for(let c=0x20;c<0x180;c++){const ch=String.fromCharCode(c);try{validate(llavero,{...defaults(llavero),text:"A"+ch});admitidos.push(ch)}catch{}}
const visibles=admitidos.filter(ch=>ch!==" ");
const trozos=[];for(let i=0;i<visibles.length;i+=11){const t=visibles.slice(i,i+11).join("");trozos.push(t.slice(0,5)+" "+t.slice(5))}
const casos=[
 ...visibles.map(text=>({id:"llavero",values:{...defaults(llavero),text}})),
 ...[...trozos,"Lucía","Ñandú"].map(text=>({id:"llavero",values:{...defaults(llavero),text}})),
 ...[...trozos,"Lucía"].map(text=>({id:"llavero",values:{...defaults(llavero),mode:"Grabado",text}})),
 {id:"termica",values:{...defaults(termica),mark:"Lucía"}}
];

const raiz=resolve(".");
const tipos={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",".json":"application/json",".css":"text/css",".wasm":"application/wasm",".ttf":"font/ttf",".svg":"image/svg+xml",".png":"image/png"};
const servidor=createServer(async(req,res)=>{
 let camino=decodeURIComponent(new URL(req.url,"http://x").pathname);
 if(camino.endsWith("/"))camino+="index.html";
 const ruta=normalize(join(raiz,camino));
 if(!ruta.startsWith(raiz)){res.writeHead(403);res.end();return}
 try{const cuerpo=await readFile(ruta);res.writeHead(200,{"content-type":tipos[extname(ruta)]??"application/octet-stream"});res.end(cuerpo)}
 catch{res.writeHead(404);res.end()}
});
await new Promise(ok=>servidor.listen(0,"127.0.0.1",ok));
const origen="http://127.0.0.1:"+servidor.address().port+"/";
const navegador=await chromium.launch();
try{
 const pagina=await navegador.newPage();await pagina.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
 await pagina.goto(origen+"index.html");
 const resultados=await pagina.evaluate(async casos=>{
  const w=new Worker("./js/engine.js",{type:"module"});
  const salida=[];let rev=0;
  for(const c of casos){
   rev++;
   const r=await new Promise(ok=>{w.onmessage=e=>{if(e.data.rev===rev)ok(e.data)};w.postMessage({...c,rev,type:"build"})});
   salida.push(r.type==="error"?r.message:r.type==="mesh"&&r.volume>0?"ok":"respuesta inesperada: "+r.type);
  }
  w.terminate();return salida;
 },casos);
 const fallos=casos.flatMap((c,i)=>resultados[i]==="ok"?[]:[c.id+" «"+(c.values.text??c.values.mark)+"»: "+resultados[i]]);
 assert.deepEqual(fallos,[],"El motor web no construye:\n"+fallos.join("\n"));
 console.log("Worker del Taller en Chromium: "+casos.length+" construcciones correctas con los "+admitidos.length+" caracteres admitidos.");

 // Interfaz: abrir un enlace compartido y esperar la envolvente sin mensaje de error.
 for(const text of ["Lucía","Ñandú"]){
  const estado={...{schema:1,units:"mm",id:"llavero",plate:"X1 / P1",bed:[256,256,256],rotation:0,tolerance:.2,nozzle:.4,layer:.2,material:"PLA"},values:{...defaults(llavero),text}};
  const p=await navegador.newPage();await p.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
  await p.goto(shareURL(estado,origen));
  await p.waitForFunction(()=>/ mm$|pendiente/.test(document.getElementById("envelope").textContent),null,{timeout:60000});
  const envolvente=await p.textContent("#envelope"), aviso=await p.textContent("#draftState");
  assert.match(envolvente,/ mm$/,"Interfaz, llavero «"+text+"»: "+aviso);
  await p.close();
  console.log("Interfaz del Taller, llavero «"+text+"»: envolvente "+envolvente+".");
 }
}finally{await navegador.close();servidor.close()}
