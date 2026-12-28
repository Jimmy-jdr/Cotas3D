// Accesibilidad medida en Chromium, en ordenador y en un iPhone 13 emulado, con el tema claro y el oscuro.
// Criterios de WCAG 2.2 AA (https://www.w3.org/TR/WCAG22/): 1.4.1, 1.4.3, 1.4.10, 1.4.11, 2.1.1, 2.4.7, 2.4.11, 2.5.8, 3.3.1 y 4.1.2.
// Uso: node pruebas/accesible-web.mjs   (sin Playwright termina con código 77, «omitida»)
// Una medida no sustituye a probarlo con un lector de pantalla.
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {createRequire} from "node:module";
import {readFile} from "node:fs/promises";
import {extname,join,normalize,resolve} from "node:path";
import {ejemplo,enlaceTarea,leerTarea} from "../js/tarea.js";

let playwright;
try{playwright=createRequire(import.meta.url)("playwright")}
catch{console.log("Omitida: falta Playwright (npm i -g playwright y npx playwright install chromium).");process.exit(77)}
const raiz=resolve(".");
const tipos={".html":"text/html",".js":"text/javascript",".json":"application/json",".css":"text/css",".wasm":"application/wasm",".svg":"image/svg+xml",".png":"image/png"};
const servidor=createServer(async(req,res)=>{
 let camino=decodeURIComponent(new URL(req.url,"http://x").pathname);if(camino.endsWith("/"))camino+="index.html";
 const ruta=normalize(join(raiz,camino));if(!ruta.startsWith(raiz)){res.writeHead(403);res.end();return}
 try{const cuerpo=await readFile(ruta);res.writeHead(200,{"content-type":tipos[extname(ruta)]??"application/octet-stream"});res.end(cuerpo)}catch{res.writeHead(404);res.end()}
});
await new Promise(ok=>servidor.listen(0,"127.0.0.1",ok));
const origen="http://127.0.0.1:"+servidor.address().port+"/",navegador=await playwright.chromium.launch();

// Se ejecuta en la página: todo lo que se ve y no llega a lo que pide la norma.
function medir(){
 const color=x=>{const m=/rgba?\(([^)]+)\)/.exec(x);if(!m)return [0,0,0,0];const [r,g,b,a=1]=m[1].split(/[ ,/]+/).map(Number);return [r,g,b,a]};
 const luz=c=>{const [r,g,b]=c.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b},razon=(a,b)=>{const [x,y]=[luz(a),luz(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)};
 const sobre=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3]));
 const fondo=n=>{const capas=[];for(let e=n;e;e=e.parentElement){const c=color(getComputedStyle(e).backgroundColor);if(c[3])capas.push(c);if(c[3]===1)break}let r=[255,255,255];for(const c of capas.reverse())r=sobre(c,r);return r};
 const visible=n=>n.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&n.getClientRects().length>0,apagado=n=>!!n.closest(":disabled,[aria-disabled=true]"),quien=n=>(n.id?"#"+n.id:n.tagName.toLowerCase()+(n.className&&typeof n.className==="string"?"."+n.className.split(" ")[0]:""))+" «"+(n.innerText||n.value||"").trim().slice(0,40)+"»";
 const mal=[],vistos=new Set(),apunta=(regla,n,x)=>{const t=regla+" "+quien(n)+" "+x;if(!vistos.has(t)){vistos.add(t);mal.push(t)}};
 // 1.4.3 Contraste del texto: 4,5:1, o 3:1 si es grande.
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let textos=0;
 while(w.nextNode()){
  const t=w.currentNode,n=t.parentElement;if(!t.data.trim()||!n||["SCRIPT","STYLE","OPTION"].includes(n.tagName)||!visible(n)||apagado(n)||n.closest("svg,model-viewer"))continue;
  const r=document.createRange();r.selectNodeContents(t);const c=r.getBoundingClientRect();if(c.width<2||c.height<2)continue;const e=getComputedStyle(n);if(e.clipPath.includes("inset(50%)"))continue;
  textos++;const f=fondo(n),x=razon(sobre(color(e.color),f),f),px=parseFloat(e.fontSize),grande=px>=24||px>=18.66&&+e.fontWeight>=700;if(x<(grande?3:4.5)-.005)apunta("1.4.3",n,x.toFixed(2)+":1");
 }
 const controles=[...document.querySelectorAll("a[href],button,input,select,textarea,summary,[tabindex='0'],[role=button],[role=switch]")].filter(n=>visible(n)&&n.type!=="hidden");
 for(const n of controles){
  const e=getComputedStyle(n),r=n.getBoundingClientRect(),detras=fondo(n.parentElement);
  // 4.1.2 Nombre.
  const nombre=n.getAttribute("aria-label")||(n.getAttribute("aria-labelledby")||"").split(" ").map(i=>document.getElementById(i)?.textContent??"").join("")||[...n.labels??[]].map(l=>l.textContent).join("")||(["INPUT","SELECT","TEXTAREA"].includes(n.tagName)?n.title:n.textContent+[...n.querySelectorAll("img")].map(i=>i.alt).join(""));if(!nombre.trim())apunta("4.1.2",n,"sin nombre");
  // 2.5.8 Tamaño: 24 × 24 px. Se libran los enlaces dentro de una frase y lo que tiene su etiqueta como zona de toque.
  const zona=["checkbox","radio","file"].includes(n.type)&&n.closest("label")?n.closest("label").getBoundingClientRect():r,enFrase=n.tagName==="A"&&!n.classList.contains("button")&&e.display==="inline"&&n.parentElement.textContent.trim()!==n.textContent.trim();
  if(!enFrase&&n.type!=="range"&&!(zona.width>=24&&zona.height>=24))apunta("2.5.8",n,Math.round(zona.width)+"×"+Math.round(zona.height));
  // 1.4.11 El borde de campos y botones, o su relleno, llega a 3:1.
  if(!apagado(n)&&(n.matches("input:not([type=range],[type=checkbox],[type=radio],[type=file]),select,textarea,button"))&&!n.closest("nav,#pasosGuia [aria-current]")){
   const b=parseFloat(e.borderTopWidth)?razon(sobre(color(e.borderTopColor),detras),detras):0,f=razon(fondo(n),detras);if(Math.max(b,f)<2.995)apunta("1.4.11",n,"borde "+b.toFixed(2)+":1");
  }
 }
 // 1.4.1 El estado no depende solo del color: cada fila lleva su signo y su nombre.
 for(const n of document.querySelectorAll("#listaImprimir li,#listaImprimir h3")){const m=n.querySelector(".marca");if(visible(n)&&(!m?.textContent.trim()||!m.getAttribute("aria-label")))apunta("1.4.1",n,"sin signo")}
 // 3.3.1 Un campo con error dice cuál y por qué, y el lector lo encuentra desde el campo.
 for(const n of document.querySelectorAll("[aria-invalid=true]")){const d=(n.getAttribute("aria-describedby")||"").split(" ").map(i=>document.getElementById(i)?.textContent??"").join(" ");if(visible(n)&&!d.trim())apunta("3.3.1",n,"error sin texto asociado")}
 return {mal,textos,controles:controles.length,sobra:document.documentElement.scrollWidth-innerWidth};
}
// 2.4.7 y 2.4.11: con el tabulador, el foco se ve y nada fijo lo tapa por completo.
const mirarFoco=()=>{
 const n=document.activeElement;if(!n||n===document.body)return null;const e=getComputedStyle(n),r=n.getBoundingClientRect();
 const puntos=[[.5,.5],[.1,.2],[.9,.2],[.1,.8],[.9,.8]].map(([x,y])=>document.elementFromPoint(r.x+r.width*x,r.y+r.height*y));
 return {quien:n.id||n.textContent.trim().slice(0,30)||n.tagName,visible:e.outlineStyle!=="none"&&parseFloat(e.outlineWidth)>=2,libre:puntos.some(q=>q&&(q===n||n.contains(q)||q.contains(n)&&q!==document.body&&q!==document.documentElement&&!q.matches("main,section,article"))),caja:[r.x,r.y,r.width,r.height].map(Math.round)};
};

const equipos={ordenador:{viewport:{width:1280,height:900}},movil:playwright.devices["iPhone 13"]},temas=["light","dark"];let medidas=0,textos=0,focos=0;
try{await Promise.all(Object.entries(equipos).flatMap(([equipo,o])=>temas.map(async tema=>{
 const {defaultBrowserType,...opciones}=o,donde=equipo+" "+tema,errores=[],ctx=await navegador.newContext({...opciones,serviceWorkers:"block",acceptDownloads:true,locale:"es-ES"});ctx.setDefaultTimeout(15000);
 await ctx.addInitScript(t=>{try{if(!localStorage.getItem("Cotas3D-theme"))localStorage.setItem("Cotas3D-theme",t)}catch{}},tema);
 const listo=p=>p.waitForFunction(()=>!document.getElementById("makeShare").disabled&&document.getElementById("listaImprimir").getAttribute("aria-busy")==="false",null,{timeout:30000});
 const p=await ctx.newPage();p.on("pageerror",e=>errores.push(e.message));await p.goto(origen);await listo(p);
 const mira=async pantalla=>{const m=await p.evaluate(medir);medidas++;textos+=m.textos;if(m.mal.length||m.sobra>0)errores.push(...m.mal.map(x=>pantalla+": "+x),...(m.sobra>0?[pantalla+": 1.4.10 sobra ancho "+m.sobra]:[]))};
 const recorre=async(pantalla,n)=>{await p.evaluate(()=>{document.activeElement.blur();scrollTo(0,0)});for(let i=0;i<n;i++){await p.keyboard.press("Tab");const f=await p.evaluate(mirarFoco);if(!f)break;focos++;if(!f.visible)errores.push(pantalla+": 2.4.7 no se ve el foco en "+f.quien);if(!f.libre)errores.push(pantalla+": 2.4.11 foco tapado en "+f.quien+" "+f.caja)}};
 const boton=name=>p.getByRole("button",{name});
 // La medida detecta lo que tiene que detectar: se ponen a propósito seis fallos y se quitan.
 await p.evaluate(()=>{const d=document.createElement("div");d.id="fallos";d.style.cssText="background:#fff;color:#999;font-size:14px";d.innerHTML='Texto flojo<button style="width:12px;height:12px;min-height:0;min-width:0;padding:0;border:0" aria-label="x"></button><button></button><input aria-label="y" style="border:1px solid #ddd;background:#fff"><input aria-label="z" aria-invalid="true"><div id="listaFalsa" style="width:4000px;height:1px"></div>';document.querySelector("main").prepend(d)});
 const f=await p.evaluate(medir);for(const regla of ["1.4.3","2.5.8","4.1.2","1.4.11","3.3.1"])assert(f.mal.some(x=>x.startsWith(regla)),"la medida no ve un fallo de "+regla);assert(f.sobra>0,"la medida no ve el desborde");await p.evaluate(()=>document.getElementById("fallos").remove());
 // Modo guiado, paso a paso.
 await mira("elige");await recorre("elige",14);await boton(/^Placa perforada/).click();await listo(p);await p.locator("#f-sink").click();await mira("medidas");await recorre("medidas",24);
 await p.locator("#f-sink").fill("20");await mira("error");await p.locator("#arreglo-sink button").first().click();await listo(p);await p.locator("#f-pitch").fill("12.4");await p.locator("#f-pitch").blur();await listo(p);await mira("aviso");
 await boton("Siguiente: Comprueba").click();await mira("comprueba");await recorre("comprueba",16);await p.selectOption("#f-plate","Personalizada");await listo(p);await p.locator("#f-bed0").fill("20");await p.locator("#f-bed0").blur();await listo(p);await mira("no cabe");
 await boton("Siguiente: Imprime").click();await p.locator("#comoHaSalido>summary").click();await p.locator("[data-problema=encaja]>summary").click();await p.locator("#moreExports summary").click();await mira("imprime");await recorre("imprime",22);
 await p.locator('#pasosGuia [data-paso="1"]').click();await boton("Mi primera pieza").click();await listo(p);await mira("práctica");await boton("Salir de la práctica").click();
 await p.locator('#pasosGuia [data-paso="1"]').click();await p.locator("#guiaTareas").click();await mira("tareas guiado");await recorre("tareas guiado",10);await p.locator('#pasosGuia [data-paso="1"]').click();
 // Modo completo y tareas.
 await boton("Modo completo").click();await p.locator("#tabInicio").click();await mira("inicio completo");await p.locator("#tabDiseño").click();await mira("diseño completo");await recorre("diseño completo",26);
 await p.evaluate(()=>document.getElementById("nav-Acerca de").click());await mira("acerca de");await recorre("acerca de",12);await p.evaluate(()=>document.getElementById("nav-Taller").click());
 if(equipo==="movil"){await p.locator("#verVista").click();await mira("vista 3D")}
 await p.goto("about:blank");await p.goto(origen+new URL(enlaceTarea(leerTarea(ejemplo),origen)).hash);await listo(p);await p.fill("#tarea-alias","7");await p.keyboard.press("Enter");await listo(p);await mira("tarea");await recorre("tarea",16);
 // El diseño con la tarea plegada, y el aviso de lo que no se ha podido leer.
 await p.evaluate(()=>{const k=localStorage.getItem("Cotas3D-tarea/activa");localStorage.setItem("Cotas3D-tarea/x/m1/"+k,"{")});await p.reload();await listo(p);await p.evaluate(()=>{document.getElementById("nav-Taller").click();document.getElementById("tabDiseño").click()});await mira("diseño con tarea");await p.evaluate(()=>{document.getElementById("nav-Aula y descargas").click();document.getElementById("tabTareas").click()});await p.locator("#tarea-apartado").waitFor();await mira("tarea con algo apartado");
 // 1.4.10: con 320 px de ancho, sin desplazar de lado.
 if(equipo==="movil"){await p.setViewportSize({width:320,height:640});await p.evaluate(()=>{document.getElementById("nav-Taller").click();document.getElementById("tabDiseño").click()});for(const m of ["completo","guiado"]){if(m==="guiado"){await p.evaluate(()=>document.getElementById("tabInicio").click());await p.locator("#modoGuiado").click();await mira("320 px elige")}for(const n of m==="guiado"?[2,3,4]:[0]){if(n)await p.locator('#pasosGuia [data-paso="'+n+'"]').click();await p.waitForTimeout(150);await mira("320 px "+m+" "+n)}}}
 assert.deepEqual([...new Set(errores)],[],donde);await ctx.close();
})).concat([(async()=>{
 // 2.1.1 De entrar a descargar la pieza, solo con el teclado.
 const ctx=await navegador.newContext({viewport:{width:1280,height:900},serviceWorkers:"block",acceptDownloads:true,locale:"es-ES"}),p=await ctx.newPage();ctx.setDefaultTimeout(15000);await p.goto(origen);
 const listo=()=>p.waitForFunction(()=>document.getElementById("listaImprimir").getAttribute("aria-busy")==="false"&&!document.getElementById("makeShare").disabled,null,{timeout:30000});await listo();
 const hasta=async(que,max=60)=>{for(let i=0;i<max;i++){await p.keyboard.press("Tab");if(await p.evaluate(q=>{const n=document.activeElement;return n.id===q||n.tagName==="BUTTON"&&n.textContent.trim()===q},que))return i+1}assert.fail("con el tabulador no se llega a «"+que+"»")};
 await hasta("Mi primera pieza");await p.keyboard.press("Enter");await listo();assert.equal(await p.evaluate(()=>document.activeElement.id),"tituloDiseno");
 await hasta("f-text");await p.keyboard.press("Control+A");await p.keyboard.type("JD");await p.keyboard.press("Enter");await listo();await hasta("f-font");await p.keyboard.press("Control+A");await p.keyboard.type("900");
 // El error se corrige también con el teclado: el botón es lo siguiente después del campo.
 assert(await hasta("Poner "+await p.locator("#arreglo-font button").first().innerText().then(t=>t.replace("Poner ","")),4)<=3);await p.keyboard.press("Enter");await listo();assert.equal(await p.evaluate(()=>document.activeElement.id),"f-font");await p.keyboard.press("Control+A");await p.keyboard.type("9");await p.keyboard.press("Enter");await listo();
 await hasta("Siguiente: Comprueba");await p.keyboard.press("Enter");await hasta("Siguiente: Imprime");await p.keyboard.press("Enter");await listo();
 await hasta("Descargar para imprimir");const [d]=await Promise.all([p.waitForEvent("download"),p.keyboard.press("Enter")]);assert.equal(d.suggestedFilename(),"llavero.3mf");await ctx.close();
})()]))}finally{await navegador.close();servidor.close()}
console.log("Accesibilidad en ordenador e iPhone 13 emulado, claro y oscuro: "+medidas+" pantallas, "+textos+" textos y "+focos+" paradas del tabulador, sin fallos. Recorrido completo solo con teclado: correcto.");
