// Panel «Para imprimir» en Chromium, en ordenador y en móvil: explicación, cambio a mano, placas, archivos y respaldo.
// Uso: node pruebas/postura-web.mjs [CARPETA_DE_CAPTURAS]   (sin Playwright termina con código 77, «omitida»)
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {inflateRawSync} from "node:zlib";
import {extname,join,normalize,resolve} from "node:path";
import {beds,sample} from "../js/interchange.js";
import {anadir,nueva} from "../js/libre.js";
import {plantilla} from "../js/templates.js";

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

// Una placa con un saliente en la cara frontal: tumbada sobre la trasera no pide soportes.
export const repisa=(()=>{const v=anadir({...nueva(),length:60,width:30,height:25},"Saliente").values;
 return {...sample(plantilla("libre")),values:{...v,op1_face:"Frontal",op1_w:40,op1_l:6,op1_rise:12,op1_place:"Desde los bordes",op1_x:30,op1_y:15}}})();
const garita={...sample(plantilla("garita")),plate:"A1 mini",bed:beds["A1 mini"]};
// ZIP y 3MF, leídos sin bibliotecas.
function abrirZip(b){const r={};let i=b.lastIndexOf(Buffer.from([80,75,5,6])),n=b.readUInt16LE(i+10),p=b.readUInt32LE(i+16);
 while(n--){const m=b.readUInt16LE(p+10),l=b.readUInt32LE(p+20),a=b.readUInt16LE(p+28),e=b.readUInt16LE(p+30),c=b.readUInt16LE(p+32),o=b.readUInt32LE(p+42),q=o+30+b.readUInt16LE(o+26)+b.readUInt16LE(o+28),d=b.subarray(q,q+l);r[b.toString("utf8",p+46,p+46+a)]=m?inflateRawSync(d):d;p+=46+a+e+c}
 return r;}
const objetos=b=>[...abrirZip(b)["3D/3dmodel.model"].toString().matchAll(/<object [^>]*name="([^"]*)">(.*?)<\/object>/gs)].map(([,name,x])=>{const V=[...x.matchAll(/<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"/g)].map(m=>m.slice(1).map(Number)),r=k=>[Math.min(...V.map(v=>v[k])),Math.max(...V.map(v=>v[k]))];return {name,x:r(0),y:r(1),z:r(2)}});
const enCama=(o,bed,q)=>{assert.equal(o.z[0],0,q);assert(o.x[0]>=-.01&&o.x[1]<=bed[0]+.01&&o.y[0]>=-.01&&o.y[1]<=bed[1]+.01&&o.z[1]<=bed[2]+.01,q+" "+JSON.stringify(o))};

const equipos={ordenador:{viewport:{width:1280,height:900}},movil:playwright.devices["iPhone 13"]};
try{await Promise.all(Object.entries(equipos).map(async([equipo,{defaultBrowserType,...opciones}])=>{
 const errores=[];
 async function abrir(estado,{bloquear,hash=""}={}){
  const ctx=await navegador.newContext({...opciones,serviceWorkers:"block",acceptDownloads:true}),p=await ctx.newPage();ctx.setDefaultTimeout(20000);
  await ctx.addInitScript(()=>{try{localStorage.setItem("Cotas3D-modo","completo")}catch{}});
  p.on("pageerror",e=>errores.push(e.message));if(bloquear)await p.route("**/js/posturas.js",r=>r.abort());
  if(estado)await p.addInitScript(e=>{if(!sessionStorage.sembrado){sessionStorage.sembrado=1;localStorage.setItem("Cotas3D-design",e)}},JSON.stringify(estado));
  await p.goto(origen+hash);await listo(p);if(!hash)await p.evaluate(()=>document.getElementById("tabDiseño").click());
  if(equipo==="movil"&&await p.locator("#verVista").isVisible())await p.locator("#verVista").click();return p;
 }
 const listo=p=>p.waitForFunction(()=>!document.getElementById("makeShare").disabled&&document.getElementById("paraImprimir").getAttribute("aria-busy")==="false",null,{timeout:60000});
 const foto=async(p,n)=>{if(capturas){await p.locator("#paraImprimir").scrollIntoViewIfNeeded();await p.screenshot({path:join(capturas,equipo+"-"+n+".png")})}};
 const guardado=p=>p.evaluate(()=>JSON.parse(localStorage.getItem("Cotas3D-design"))),panel=p=>p.locator("#paraImprimir").innerText();
 // Arriba, en el centro y abajo de la vista 3D: lo que se toca es la propia vista y no la cabecera ni la barra de descargas.
 const vistaDespejada=p=>p.evaluate(()=>{const v=document.getElementById("viewport"),r=v.getBoundingClientRect();return [.05,.5,.95].every(k=>v.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height*k)))});
 const bajar=async(p,formato)=>{const b=p.locator('#exports [data-format="'+formato+'"]');if(!await b.isVisible())await p.locator("#moreExports summary").click();const [d]=await Promise.all([p.waitForEvent("download"),b.click()]);return {nombre:d.suggestedFilename(),datos:await readFile(await d.path())}};

 // La recomendada: se explica en una frase y no se guarda.
 let p=await abrir(repisa);
 assert.match(await panel(p),/Apoyada en la cara trasera porque no necesita soportes\. En la postura del diseño pediría 4\d\d mm²\./);assert(!("postura" in await guardado(p)));
 assert.equal(await p.locator("#envelope").textContent(),"60 × 42 × 25 mm","la envolvente sigue siendo la de la pieza");await foto(p,"1-recomendada");
 {const {datos,nombre}=await bajar(p,"3MF"),[o]=objetos(datos);assert.equal(nombre,"libre.3mf");enCama(o,beds["X1 / P1"],"3MF");assert.equal(+(o.z[1]).toFixed(2),42,"el archivo sale tumbado");}
 {const {datos}=await bajar(p,"STL");let a=1/0,b=-1/0;for(let i=0;i<datos.readUInt32LE(80);i++)for(const v of [0,1,2]){const z=datos.readFloatLE(84+50*i+12+12*v+8);a=Math.min(a,z);b=Math.max(b,z)}assert.deepEqual([a,+b.toFixed(2)],[0,42]);}
 // El STEP conserva las coordenadas del modelo: ningún punto baja de Z = 0 ni pasa de 25.
 {const {datos}=await bajar(p,"STEP"),z=[...datos.toString().matchAll(/VERTEX_POINT\('',#(\d+)\)/g)].map(m=>+datos.toString().match(new RegExp("#"+m[1]+" = CARTESIAN_POINT\\('',\\(([^)]+)\\)"))[1].split(",")[2]);assert.deepEqual([Math.min(...z),Math.max(...z)],[0,25]);}
 // Con el teclado: abrir la comparación y cambiar de cara. Se guarda, se avisa y se ve la zona.
 const resumen=p.locator("#paraImprimir summary");await resumen.focus();await p.keyboard.press("Enter");assert.equal(await p.locator("#paraImprimir input[type=radio]").count(),6);
 await p.locator("#paraImprimir input[type=radio]:checked").focus();await p.locator("#paraImprimir label",{hasText:"Inferior"}).locator("input").check();
 await p.waitForFunction(()=>/a mano/.test(document.getElementById("paraImprimir").textContent));
 assert.deepEqual((await guardado(p)).postura,[{cuerpo:"Pieza nueva",arriba:"+Z"}]);assert.match(await panel(p),/La has cambiado a mano\.\s+Necesita soportes: 4\d\d mm², .* La postura recomendada no los necesita\./s);
 assert.equal(await p.evaluate(()=>document.activeElement.type),"radio","el foco sigue en la lista");await p.locator("#paraImprimir").getByRole("button",{name:"Ver la zona"}).click();assert(await vistaDespejada(p),"«Ver la zona» deja la vista 3D a la vista, sin nada encima");await foto(p,"2-a-mano");
 assert.equal(+(objetos((await bajar(p,"3MF")).datos)[0].z[1]).toFixed(2),25);
 // Al recargar y en el enlace, sigue. «Volver a la recomendada» lo quita, y se puede deshacer.
 await p.evaluate(()=>document.getElementById("makeShare").click());const enlace=await p.locator("#shareURL").inputValue();await p.reload();await listo(p);await p.evaluate(()=>document.getElementById("tabDiseño").click());if(equipo==="movil")await p.locator("#verVista").click();assert.match(await panel(p),/a mano/);
 {const q=await abrir(null,{hash:new URL(enlace).hash});assert.match(await q.locator("#paraImprimir").textContent(),/a mano/);await q.context().close();}
 await p.getByRole("button",{name:"Volver a la recomendada"}).click();await p.waitForFunction(()=>/cara trasera porque/.test(document.getElementById("paraImprimir").textContent));assert(!("postura" in await guardado(p)));
 await p.evaluate(()=>document.getElementById("undo").click());await listo(p);await p.waitForFunction(()=>/a mano/.test(document.getElementById("paraImprimir").textContent));
 // Fabricación usa la misma postura y ya no tiene el selector de eje.
 assert.equal(await p.locator("#up").count(),0);assert.equal(await p.evaluate(()=>document.getElementById("layerNo").max),"125","25 mm en capas de 0,2");
 await p.context().close();

 // La garita en una A1 mini: dos placas, un archivo por placa y el ZIP con todo.
 p=await abrir(garita);assert.match(await panel(p),/Placa 1 de 2/);assert.match(await panel(p),/Necesita soportes: 15\d\d mm².*Ninguna postura los evita.*desnivel del alero de 8 mm y un paso vertical de 11 mm no harían falta/s);assert(!/porque no necesita|No necesita soportes/.test(await panel(p)));
 assert.match(await p.locator("#avisoCama").textContent(),/se reparten en 2 placas/);await foto(p,"3-garita");
 const uno=await bajar(p,"3MF");assert.equal(uno.nombre,"garita-placa-1-de-2.3mf");assert.match(await p.locator("#status").textContent(),/descárgala también/);assert.match(await panel(p),/Placa 2 de 2/);
 const dos=await bajar(p,"3MF"),todos=[...objetos(uno.datos),...objetos(dos.datos)];assert.equal(dos.nombre,"garita-placa-2-de-2.3mf");
 assert.deepEqual(todos.map(o=>o.name).sort(),["Base del sensor","Plato 1","Plato 2","Plato 3","Plato 4","Techo"]);for(const o of todos)enCama(o,garita.bed,o.name);
 {const z=abrirZip((await bajar(p,"ZIP")).datos);assert.deepEqual(Object.keys(z).filter(n=>/3mf|stl/.test(n)).sort(),["garita-placa-1-de-2.3mf","garita-placa-1-de-2.stl","garita-placa-2-de-2.3mf","garita-placa-2-de-2.stl"]);assert.deepEqual(objetos(z["garita-placa-2-de-2.3mf"]),objetos(dos.datos));}
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,"desborda en "+equipo);
 // Al cambiar de impresora se vuelve a repartir.
 await p.evaluate(()=>{const e=document.getElementById("f-plate");e.value="X1 / P1";e.dispatchEvent(new Event("change"))});await listo(p);assert.equal(await p.locator(".placas").isVisible(),false);
 // En modo ejercicio se puede elegir la cara, pero no se da la respuesta.
 await p.evaluate(()=>document.getElementById("exerciseToggle").click());await p.waitForFunction(()=>document.body.classList.contains("exercise-active"));assert.equal(await p.locator("#paraImprimir :is(.titular,.detalle,small,em)").evaluateAll(l=>l.every(e=>getComputedStyle(e).display==="none")),true);
 await p.context().close();

 // Un diseño antiguo con el eje de estudio guardado se abre igual y no lo pierde.
 p=await abrir({...sample(plantilla("casquillo")),analysis:{up:"X",fill:"15"}});assert.match(await panel(p),/Apoyada en la cara inferior porque no necesita soportes\./);
 await p.evaluate(()=>{const e=document.getElementById("fill");e.value="20";e.dispatchEvent(new Event("change",{bubbles:true}));e.dispatchEvent(new Event("input",{bubbles:true}))});assert.equal((await guardado(p)).analysis.up,"X");await p.context().close();
 // Sin el proceso aparte, la postura se calcula en la página.
 p=await abrir(repisa,{bloquear:true});assert.match(await panel(p),/cara trasera porque no necesita/);assert.equal(+(objetos((await bajar(p,"3MF")).datos)[0].z[1]).toFixed(2),42);await p.context().close();
 assert.deepEqual(errores,[]);
}));console.log("Postura en ordenador y móvil: explicación, cambio a mano, teclado, enlace, placas, archivos y respaldo.")}
finally{await navegador.close();servidor.close()}
