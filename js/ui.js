import {classroom} from "./exercises.js";
import {catalog} from "./catalog.js";
import {gearSummary} from "./gear-info.js";
import {firstPlacement,layout} from "./catalog.js";
import {componentPanel,fitNotes} from "./components-ui.js";
import {qualityReady,qualityPending,saveFit} from "./quality.js";
import {sheetsForArchive,openSheet,geometryReady,receiveSheet,invalidateSheet} from "./plano.js";
import {resetAnalysis,updateAnalysis} from "./phase2.js";
import {PROJECT as P} from "./config.js";
import {templates,defaults,validate} from "./templates.js";
import {createView} from "./view.js";
import {save,stl,threeMF,glb,archive} from "./exports.js";
const $=id=>document.getElementById(id), el=tag=>document.createElement(tag);
const groups={"Taller":["Inicio","Diseño"],"Fabricación":["Fabricación"],"Ingeniería":["Cálculos","Plano","Calidad"],"Aula y descargas":["Descargas","Ejercicios"],"Acerca de":["Acerca"]};
const remembered={};
const sections=$("subsections");
let school;
function tab(name){
 for(const [area,pages] of Object.entries(groups)){
 const active=pages.includes(name),button=$("nav-"+area);
 if(active)button.setAttribute("aria-current","page");else button.removeAttribute("aria-current");
 for(const page of pages)$(page.toLowerCase()).hidden=page!==name;
 if(active){remembered[area]=name;sections.replaceChildren();sections.hidden=pages.length===1;
 for(const page of pages){const b=el("button");b.textContent=page;b.id="tab"+page;if(page===name)b.setAttribute("aria-current","page");b.onclick=()=>tab(page);sections.append(b)}}
 }
 if(name==="Plano")openSheet();school?.opened(name);
}
for(const [area,pages] of Object.entries(groups)){const b=el("button");b.id="nav-"+area;b.textContent=area;b.onclick=()=>tab(remembered[area]||pages[0]);document.querySelector("nav").append(b)}
tab("Inicio");
document.title=P.name;$("brand").alt=P.name;document.querySelector("footer").textContent=P.author+" · v"+P.version+" · Estadísticas anónimas desactivadas";
$("about").innerHTML='<h2>Proyecto personal</h2><p></p><p><a href="./licenses/licencia.html">Licencia completa CC BY-NC-ND 4.0</a> · <a href="./licenses/index.txt">Librerías y licencias</a></p><h2>Registro de cambios</h2><p>1.0.7 · Actividades, retos del profesor, glosario y cuestionarios.</p><p>1.0.6 · Tres diseños de nivel 4 y cinco pestañas visibles en móvil.</p><p>1.0.5 · Biblioteca, montaje electrónico, niveles 2 y 3, título de enlace.</p><p>1.0.4 · Metrología, perfiles de impresión, probeta de puentes y cinco áreas principales.</p><p>1.0.3 · Planos de fabricación en PDF y DXF.</p><p>1.0.2 · Fabricación, análisis por capas e informe de flexión.</p><p>1.0.1 · Identidad visual, instalación, sólidos paramétricos de iniciación, galga de encajes, exportación y visor de realidad aumentada.</p><p>Registro Safe Creative pendiente. Las estadísticas están desactivadas en esta entrega.</p>';
$("about").querySelector("p").textContent=P.author+" · "+P.email;
if(P.safeCreative)$("about").lastChild.textContent="Safe Creative "+P.safeCreative;
const key=P.name+"-design",presets={"X1 / P1":[256,256,256],A1:[256,256,256],"A1 mini":[180,180,180],"H2D · una boquilla":[325,320,325]};
function fresh(t){return {placements:t.id==="carcasa"?[firstPlacement()]:undefined,schema:1,id:t.id,values:defaults(t),plate:"X1 / P1",bed:[256,256,256],rotation:0,tolerance:.2,nozzle:.4,layer:.2,material:"PLA"}}
function checked(s){const t=templates.find(t=>t.id===s?.id);if(s.schema!==1||!t)throw Error("Formato de diseño desconocido.");validate(t,s.values);
 if(![...Object.keys(presets),"Personalizada"].includes(s.plate)||!Array.isArray(s.bed)||s.bed.length!==3||!s.bed.every(v=>Number.isFinite(v)&&v>=10&&v<=1000)||!Number.isFinite(s.rotation)||s.rotation<0||s.rotation>360||![.2,.4,.6,.8].includes(s.nozzle)||!Number.isFinite(s.tolerance)||s.tolerance<0||s.tolerance>1||!Number.isFinite(s.layer)||s.layer<.05||s.layer>.6||!["PLA","PETG","ABS/ASA","TPU"].includes(s.material))throw Error("Ajustes de impresión inválidos.");
 if(s.id==="carcasa")layout(s.placements,s.values.margin,s.values.wall);
 return {...s,bed:presets[s.plate]||s.bed}}
let state=fresh(templates[0]);try{const old=localStorage.getItem(key);if(old)state=checked(JSON.parse(old))}catch{}
let sheetWait=null;
let previous=[],future=[],rev=0,valid=false,stepWait=null,installEvent,meshes=[],lastFit=false,arUrl;
const view=createView($("viewport")),worker=new Worker("./js/engine.js",{type:"module"});
function status(s){$("status").textContent=s}
function tCurrent(){return templates.find(t=>t.id===state.id)}
function commit(next){try{checked(next)}catch(e){status(e.message);renderForm();return}previous.push(structuredClone(state));if(previous.length>40)previous.shift();future=[];state=next;refresh()}
function change(fn){const next=structuredClone(state);fn(next);commit(next)}
function pick(t){const v=defaults(t);
 commit({...state,placements:t.id==="carcasa"?[firstPlacement()]:undefined,id:t.id,values:v,rotation:0,drawing:{...state.drawing,index:0,scale:"auto"}});tab("Diseño");window.scrollTo(0,0)}
const compRender=componentPanel(()=>state,commit);
for(const t of [...templates].sort((a,b)=>a.level-b.level)){const b=el("button");b.className="card";const img=el("img");img.src="./icons/"+t.id+(t.level>1?".png":t.id==="viga"||t.id==="puente"?".svg":".png");img.alt="";const title=el("strong"),desc=el("span");title.textContent=t.name;desc.textContent="Nivel "+t.level+" · "+t.goal;b.append(img,title,desc);b.onclick=()=>pick(t);$("cards").append(b)}
$("example").onclick=()=>pick(templates[3]);$("gauge").onclick=()=>pick(templates.at(-1));
for(let i=1;i<=10;i++)$("gap").add(new Option((i*.05).toFixed(2),(i*.05).toFixed(2)));
$("bridge").onclick=()=>pick(templates.find(t=>t.id==="puente"));
$("applyGap").onclick=()=>{try{saveFit(+$("gap").value)}catch(e){status(e.message);return}change(s=>s.tolerance=+$("gap").value);status("Holgura guardada en los ajustes del diseño.")};
function field(host,p,value,set){
 const wrap=el("div");wrap.className="field";const label=el("label");const input=el(p.choices?"select":"input");input.id="f-"+p.id;label.htmlFor=input.id;label.textContent=p.label;
 if(p.choices){for(const v of p.choices)input.add(new Option(v,v))}else if(typeof value==="number"){input.type="number";for(const k of ["min","max","step"])input[k]=p[k]}else input.type="text";input.value=value;
 const read=()=>typeof value==="number"?input.valueAsNumber:input.value;
 input.onchange=()=>set(read());wrap.append(label,input);
 if(typeof value==="number"&&!p.choices){
 const range=el("input");range.type="range";range.setAttribute("aria-label",p.label);for(const k of ["min","max","step"])range[k]=p[k];range.value=value;
 range.oninput=()=>input.value=range.value;range.onchange=()=>set(+range.value);wrap.append(range);
 }
 if(p.help){const hint=el("small");hint.textContent=p.help;wrap.append(hint)}
 if(["height","outer","bore","flat"].includes(p.id))wrap.onfocusin=()=>view.highlight(p.id==="height"?"z":"x",Number(value));
 host.append(wrap)
}
const thermalSections=new Set(["boardL"]);
function renderForm(){compRender();const t=tCurrent();$("guide5").hidden=t.level!==2&&t.level!==3;$("guide6").hidden=t.level!==4;$("pieceName").textContent=t.name;$("downloadName").textContent=t.name;$("goal").textContent=t.goal;$("fields").replaceChildren();$("settings").replaceChildren();
 let target=$("fields");
 const starts={boardL:"Alojamiento del ESP32",sensorL:"Alojamiento del sensor",wall:"Paredes y cámara de aire",usbW:"Conectores y cableado",grille:"Rejilla del sensor",fasten:"Cierre y montaje"};
 for(const p of t.params.filter(p=>!((p.id==="glandD"&&state.values.gland!=="Pasacables")||(["pilotD","pilotL"].includes(p.id)&&state.values.fasten!=="M3 con insertos")||(["screw","insert"].includes(p.id)&&state.values.closure!=="Tornillos")||(["insertD","insertL"].includes(p.id)&&(state.values.closure!=="Tornillos"||state.values.insert!=="Inserto térmico"))||(t.id==="caja"&&["pitchX","pitchY","pilot","stand"].includes(p.id)&&state.values.pcb!=="Cuatro postes")||(p.id==="windowH"&&!state.values.window)||(p.id==="keyW"&&state.values.key!=="Chavetero")||(p.id==="keyD"&&state.values.key==="Circular")))){
 if(t.id==="termica"&&starts[p.id]){
 const section=el("details"),summary=el("summary");summary.textContent=starts[p.id];section.append(summary);
 section.open=thermalSections.has(p.id);section.ontoggle=()=>{if(section.isConnected){if(section.open)thermalSections.add(p.id);else thermalSections.delete(p.id)}};
 $("fields").append(section);target=section;
 }
 field(target,{...p,label:p.label+(typeof p.value==="number"&&p.step!==1?" (mm)":"")},state.values[p.id],v=>change(s=>s.values[p.id]=v));}
 const settings=[{id:"plate",label:"Impresora",choices:[...Object.keys(presets),"Personalizada"]},{id:"rotation",label:"Giro en placa (°)",min:0,max:360,step:5},{id:"tolerance",label:"Holgura diametral global (mm)",min:0,max:1,step:.05},{id:"material",label:"Material",choices:["PLA","PETG","ABS/ASA","TPU"]},{id:"layer",label:"Altura de capa (mm)",min:.05,max:.6,step:.01},{id:"nozzle",label:"Boquilla (mm)",choices:[.2,.4,.6,.8]}];
 for(const p of settings)field($("settings"),p,state[p.id],v=>change(s=>{s[p.id]=p.id==="nozzle"?Number(v):v;if(p.id==="plate"&&presets[v])s.bed=[...presets[v]]}));
 if(state.plate==="Personalizada")["Ancho X","Fondo Y","Altura Z"].forEach((label,i)=>field($("settings"),{id:"bed"+i,label:label+" (mm)",min:10,max:1000,step:1},state.bed[i],v=>change(s=>s.bed[i]=v)));
 $("undo").disabled=!previous.length;$("redo").disabled=!future.length;
}
function buttons(){for(const b of $("exports").children)b.disabled=b.textContent!=="JSON"&&(!valid||(["3MF","ZIP"].includes(b.textContent)&&!lastFit));$("ar").disabled=!valid}
function refresh(){$("phase5notes").textContent="";qualityPending();invalidateSheet();resetAnalysis();rev++;valid=false;school?.changed();buttons();renderForm();$("dims").textContent="";$("fit").textContent="Calculando…";status("Preparando el sólido con OpenCascade…");worker.postMessage({type:"build",rev,id:state.id,values:state.values,placements:state.placements});try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
worker.onmessage=({data})=>{
 if(data.type==="archiveSheets"){
 const pending=sheetWait;sheetWait=null;if(!pending)return;
 try{if(data.error||data.rev!==rev)throw Error(data.error||"El diseño ha cambiado. Repite la descarga.");
 pending.resolve(sheetsForArchive(data.projects))}catch(err){pending.reject(err)}return;
 }
 if(data.type==="drawing"){receiveSheet(data);return}
 if(data.type==="step"&&stepWait){stepWait.resolve(data.blob);stepWait=null;return}
 if(data.type==="error"&&stepWait){stepWait.reject(Error(data.message));stepWait=null}
 if(data.rev!==rev)return;
 if(data.type==="error"){valid=false;buttons();status(data.message);return}
 if(data.type==="mesh"){meshes=data.meshes;const size=view.update(meshes,state);$("explodeLabel").hidden=meshes.length<2;$("explode").checked=false;$("section").value=100;view.section(1);lastFit=size.every((v,i)=>v<=state.bed[i]+.001);$("fit").textContent=lastFit?"La envolvente cabe en el volumen nominal. Comprueba las zonas excluidas en Bambu Studio.":"La pieza supera el volumen de la impresora. Cambia las cotas o la placa.";$("dims").textContent="Envolvente X × Y × Z · "+size.map(x=>x.toFixed(2)).join(" × ")+" mm";qualityReady(state,meshes,()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}});geometryReady(state,rev,meshes.map(m=>m.name),index=>worker.postMessage({type:"drawing",rev,index}),()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}});updateAnalysis(state,meshes,data.volume,()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}});view.references(state);$("phase5notes").textContent=state.id==="termica"?"El bloque ámbar representa el DevKit y el azul el sensor. Mide tu ejemplar antes de imprimir. Las tapas están dispuestas para impresión.":state.id==="garita"?"Imprime los platos con la cara plana en la cama. Para el montaje, inviértelos y orienta sus aleros hacia abajo.":state.id==="carril"?"Engancha el clip en un tramo de carril suelto y verifica la retención en banco.":state.id==="carcasa"?fitNotes(state).join(" "):state.id==="engranaje"?gearSummary(state.values):"";valid=true;school?.changed();buttons();status("Sólido listo · "+tCurrent().name)}
};
worker.onerror=()=>{valid=false;buttons();status("No se ha podido iniciar el núcleo CAD. Comprueba que los archivos JS y WASM están publicados y recarga.")};
$("undo").onclick=()=>{if(previous.length){future.push(state);state=previous.pop();refresh()}};$("redo").onclick=()=>{if(future.length){previous.push(state);state=future.pop();refresh()}};$("reset").onclick=()=>commit(fresh(tCurrent()));
for(const mode of ["Isométrica","Alzado","Planta","Perfil"]){const b=el("button");b.textContent=mode;b.onclick=()=>view.setCamera(mode);$("views").append(b)}
$("explode").onchange=e=>view.explode(e.target.checked);
$("section").oninput=e=>view.section(+e.target.value/100);$("transparent").onchange=e=>view.transparent(e.target.checked);
$("import").onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>100000)throw Error("El archivo de diseño supera 100 kB.");commit(checked(JSON.parse(await file.text())));tab("Diseño")}catch(err){status(err.message)}e.target.value=""};
function allSheets(){
 if(sheetWait)throw Error("Hay una descarga en curso.");
 return new Promise((resolve,reject)=>{sheetWait={resolve,reject};worker.postMessage({type:"archiveSheets",rev})});
}
function step(){if(stepWait)throw Error("Ya hay una exportación STEP en curso.");return new Promise((resolve,reject)=>{stepWait={resolve,reject};worker.postMessage({type:"step",rev})})}
for(const format of ["STEP","3MF","STL","JSON","ZIP"]){const b=el("button");b.textContent=format;b.onclick=async()=>{try{view.explode(false);$("explode").checked=false;const base=state.id,snapshot=rev;const json=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});let blob;
 if(format==="JSON")blob=json;else if(format==="STL")blob=stl(view.group);else if(format==="3MF")blob=threeMF(view.group);else if(format==="STEP")blob=await step();else{const entries={[base+".json"]:json,[base+".stl"]:stl(view.group),[base+".3mf"]:threeMF(view.group),[base+".step"]:await step()};if(rev!==snapshot)throw Error("El diseño ha cambiado. Repite la descarga.");Object.assign(entries,await allSheets());blob=await archive(entries)}
 if(snapshot===rev)save(blob,base+"."+format.toLowerCase());else status("El diseño ha cambiado. Repite la descarga.");
 }catch(err){status(err.message)}};$("exports").append(b)}
$("ar").onclick=async()=>{try{await import(new URL("./vendor/model-viewer.min.js",document.baseURI).href);const mv=document.querySelector("model-viewer");const standard=tCurrent().level===1&&!["viga","puente"].includes(state.id)&&JSON.stringify(state.values)===JSON.stringify(defaults(tCurrent()))&&state.rotation===0;
 view.explode(false);$("explode").checked=false;const local=await glb(view.group);if(arUrl)URL.revokeObjectURL(arUrl);arUrl=URL.createObjectURL(local);
 mv.setAttribute("ar-modes",standard?"webxr scene-viewer quick-look":"webxr quick-look");mv.src=standard?"./models/"+state.id+".glb":arUrl;
 $("arDialog").showModal();$("arStatus").textContent="Comprobando compatibilidad…";
 mv.addEventListener("load",()=>{$("arStatus").textContent=mv.canActivateAR?"Pulsa el botón de RA del visor.":"Este dispositivo o navegador solo admite la vista 3D.";},{once:true});
 }catch(e){status("No se ha podido abrir la realidad aumentada. "+e.message)}};
$("close").onclick=()=>$("arDialog").close();
let dark;try{dark=localStorage.getItem(P.name+"-theme")}catch{}document.body.classList.toggle("dark",dark?dark==="dark":matchMedia("(prefers-color-scheme:dark)").matches);
$("theme").onclick=()=>{const on=document.body.classList.toggle("dark");try{localStorage.setItem(P.name+"-theme",on?"dark":"light")}catch{}};
function installed(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone}
function installLabel(){if(installed()){$("install").textContent="Aplicación instalada";$("install").disabled=true}}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e});window.addEventListener("appinstalled",()=>{$("install").textContent="Aplicación instalada";$("install").disabled=true});
$("install").onclick=async()=>{if(installEvent){await installEvent.prompt();installEvent=null}else $("installHelp").textContent=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&navigator.platform==="MacIntel"?"En Safari, abre Compartir y elige «Añadir a pantalla de inicio».":"Abre el menú del navegador y selecciona «Instalar aplicación» si está disponible."};
school=classroom({getState:()=>state,isValid:()=>valid,navigate:tab,key:P.name,openAR:()=>$("ar").click(),start:(t,component)=>{
 const draft=fresh(t);
 if(component){draft.placements=[{component:structuredClone(catalog.find(c=>c.id===component)),x:0,y:0,turn:0}]}
 commit(draft);tab("Diseño");window.scrollTo(0,0);
}});
installLabel();refresh();
if("serviceWorker" in navigator){navigator.serviceWorker.register("./service-worker.js").then(reg=>{
 function prompt(w){if(!w)return;$("update").hidden=false;$("update").onclick=()=>{navigator.serviceWorker.addEventListener("controllerchange",()=>location.reload(),{once:true});w.postMessage("activate")}}
 if(reg.waiting)prompt(reg.waiting);reg.onupdatefound=()=>{const w=reg.installing;w.onstatechange=()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)prompt(w);if(w.state==="redundant")$("offline").textContent="Descarga sin conexión incompleta. Recarga con conexión."}};
 navigator.serviceWorker.ready.then(()=>{$("offline").textContent="Aplicación disponible sin conexión."})
 }).catch(()=>{$("offline").textContent="El navegador no ha podido activar el modo sin conexión."})}
