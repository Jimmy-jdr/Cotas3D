// Cabecera de Taller en el móvil: una fila de cabecera y otra de menú, sin desbordar y con botones cómodos.
// Uso: node pruebas/cabecera-movil.mjs   (necesita Playwright con Chromium; sin él termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";

let chromium,devices;
try{({chromium,devices}=createRequire(import.meta.url)("playwright"))}
catch{console.log("Omitida: falta Playwright (npm i -g playwright y npx playwright install chromium).");process.exit(77)}

const raiz=resolve(".");
const tipos={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",".json":"application/json",".css":"text/css",".wasm":"application/wasm",".svg":"image/svg+xml",".png":"image/png"};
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
const nombres=["Abrir en el ordenador","Modo ejercicio","Cambiar tema","Taller","Fabricación","Ingeniería","Aula y descargas","Acerca de"];
try{
 const maximo=110; // Alto de cabecera y menú juntos.
 for(const ancho of [320,360,390,412,430,600,720]){
  const contexto=await navegador.newContext({...devices["iPhone 13"],viewport:{width:ancho,height:700}});
  await contexto.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
  const p=await contexto.newPage();
  await p.goto(origen);await p.locator("#nav-Taller").waitFor();
  for(const name of nombres)
   assert.equal(await p.locator("header,nav").getByRole(name==="Modo ejercicio"?"switch":"button",{name,exact:true}).count(),1,ancho+" px: falta «"+name+"» con su nombre completo");
  const m=await p.evaluate(()=>({
   alto:document.querySelector("nav").getBoundingClientRect().bottom,
   desborda:document.documentElement.scrollWidth-innerWidth,
   botones:[...document.querySelectorAll("header button:not([hidden]),nav button")].map(b=>{const r=b.getBoundingClientRect();return {id:b.id,w:r.width,h:r.height,izq:r.left,der:r.right,corta:b.scrollWidth>b.clientWidth+1}})
  }));
  assert.ok(m.alto<=maximo,ancho+" px: cabecera y menú ocupan "+Math.round(m.alto)+" px (máximo "+maximo+")");
  assert.ok(m.desborda<=0,ancho+" px: la página se desborda "+m.desborda+" px");
  for(const b of m.botones)assert.ok(b.h>=44&&b.w>=40&&b.izq>=0&&b.der<=ancho&&!b.corta,ancho+" px: botón incómodo o cortado "+JSON.stringify(b));
  await p.getByRole("button",{name:"Cambiar tema"}).tap();
  await p.getByRole("switch",{name:"Modo ejercicio"}).tap();
  assert.equal(await p.locator("#exerciseToggle").getAttribute("aria-checked"),"true",ancho+" px: el modo ejercicio no se activa");
  console.log(ancho+" px: cabecera y menú en "+Math.round(m.alto)+" px, sin desbordar.");
  await contexto.close();
 }
}finally{await navegador.close();servidor.close()}
