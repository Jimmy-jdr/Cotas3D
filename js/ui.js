import {iniciarActualizacion,iniciarConexion,ORIGENES} from "./taller-local.js";
import {maximo,recorrido,motivoCama,pasaDeAntes} from "./medidas.js";
import {medirDiseno} from "./postura.js";
import {ESBELTA,preparada} from "./postura-textos.js";
import {panelPostura} from "./postura-ui.js";
import {beds as presets, readDesign, validateDesign as checked, unitOf, writeDesign} from "./interchange.js";
import {count,analyticsOn} from "./analytics.js";
import {shareURL,sharedState,drawQR} from "./sharing.js";
import {reportPages,fichaPDF} from "./report.js";
import {conjunto,medidasDeCuerpos,decirNombres} from "./cuerpos.js";
import {acercaDe} from "./acerca.js";
import {cuidarDescargas} from "./guardar.js";
import {reportDrawings} from "./plano.js";
import {classroom} from "./exercises.js";
import {catalog,layout} from "./catalog.js";
import {gearSummary} from "./gear-info.js";
import {firstPlacement} from "./catalog.js";
import {componentPanel,fitNotes} from "./components-ui.js";
import {qualityReady,qualityPending,saveFit} from "./quality.js";
import {sheetsForArchive,openSheet,geometryReady,receiveSheet,invalidateSheet} from "./plano.js";
import {resetAnalysis,superficie,updateAnalysis,updatePrint} from "./phase2.js";
import {PROJECT as P} from "./config.js";
import {templates,plantilla,defaults,completarCotas} from "./templates.js";
import {tabNotice,thermalDims} from "./advanced-designs.js";
import {pasoAire} from "./ventilacion.js";
import {visibles} from "./libre.js";
import {seVe} from "./campos.js";
import {arreglos,avisos,paraQueQuepa} from "./arreglos.js";
import {senalar} from "./senalar.js";
import {guia,modoInicial} from "./guia.js";
import {panelListo,ponerArreglos} from "./listo-ui.js";
import {panelLibre} from "./libre-ui.js";
import {createView} from "./view.js";
import {save,stl,threeMF,glb,archive} from "./exports.js";
import {apartados,avisoApartado,escribirEn} from "./aparte.js";
import {checkChallenge} from "./challenges.js";
import {leerArchivo} from "./entrega.js";
import {leerTextoTarea,medir,medirImpresion,tareaDeEnlace} from "./tarea.js";
import {paginaTareas} from "./tareas-ui.js";
const $=id=>document.getElementById(id), el=tag=>document.createElement(tag);
const groups={"Taller":["Inicio","Diseño"],"Fabricación":["Fabricación"],"Ingeniería":["Cálculos","Plano","Calidad"],"Aula y descargas":["Descargas","Ejercicios","Tareas"],"Acerca de":["Acerca"]};
const remembered={};
const sections=$("subsections");
let school, tareas, pasos, currentPage="Inicio";
function tab(name){currentPage=name;
 for(const [area,pages] of Object.entries(groups)){
 const active=pages.includes(name),button=$("nav-"+area);
 if(active)button.setAttribute("aria-current","page");else button.removeAttribute("aria-current");
 for(const page of pages)$(page.toLowerCase()).hidden=page!==name;
 if(active){remembered[area]=name;sections.replaceChildren();sections.hidden=pages.length===1;
 for(const page of pages){const b=el("button");b.textContent=page;b.id="tab"+page;if(page===name)b.setAttribute("aria-current","page");b.onclick=()=>tab(page);sections.append(b)}}
 }
 if(name==="Plano")openSheet();if(name==="Inicio"&&pasos)pintarApartado();school?.opened(name);tareas?.abierta(name);pasos?.abierta(name);
}
for(const [area,pages] of Object.entries(groups)){const b=el("button");b.id="nav-"+area;b.textContent=area;b.onclick=()=>tab(remembered[area]||pages[0]);document.querySelector("nav").append(b)}
tab("Inicio");
document.title=P.name;$("brand").alt=P.name;document.querySelector("footer").textContent=P.author+" · v"+P.version+(analyticsOn?" · Estadísticas anónimas":" · Estadísticas anónimas desactivadas");
acercaDe($("about"),P,analyticsOn);
const key=P.name+"-design";
// Antes de guardar nada: después ya no se sabría si había un diseño.
const modoPrimero=(()=>{try{return modoInicial(localStorage,key)}catch{return "guiado"}})();
function fresh(t){return {placements:t.id==="carcasa"?[firstPlacement()]:undefined,schema:1,id:t.id,values:defaults(t),plate:"X1 / P1",bed:[256,256,256],rotation:0,tolerance:.2,nozzle:.4,layer:.2,material:"PLA"}}
let state=fresh(templates[0]),returnPaso;try{const old=localStorage.getItem(key);if(old)state=checked(JSON.parse(old))}catch{}
const returnKey="Cotas3D-recarga";
let returnPage;
try {
  const snapshot=JSON.parse(sessionStorage.getItem(returnKey));
  if(snapshot){state=checked(snapshot.design); returnPage=snapshot.page;returnPaso=snapshot.paso;}
  sessionStorage.removeItem(returnKey);
} catch {}
// Un enlace dañado se avisa junto al primer sólido, que si no taparía el mensaje.
let avisoEnlace="";
let candidate=null, componentPending=false, exporting=false, lastSize=null, lastTemplate=null;
const numberES=new Intl.NumberFormat("es-ES",{maximumFractionDigits:2});
let sheetWait=null;
let previous=[],future=[],rev=0,valid=false,stepWait=null,installEvent,meshes=[],solido=null,lastFit=false,arUrl;
const view=createView($("viewport")),worker=new Worker("./js/engine.js",{type:"module"});
// Postura de impresión: «impresion» es null mientras se calcula, y entonces las descargas de la pieza esperan.
const medidor=new Worker("./js/posturas.js",{type:"module"});let impresion=null,placa=0,medidorRoto=false,medidosAqui=null;
function status(s){$("status").textContent=s}
// En una tarea, la pieza se guarda con ella y el diseño propio no se toca.
function guardar(){if(tareas?.guardarDiseno(state))return;try{escribirEn(key,JSON.stringify(state),x=>{try{checked(JSON.parse(x));return true}catch{return false}})}catch{}}
// Si el que había no se entiende, se aparta al escribir el nuevo y se dice en Inicio.
function pintarApartado(){$("disenoApartado").replaceChildren(...[avisoApartado(apartados(k=>k===key),{id:"diseno-apartado",archivo:"diseno",save,luego:pintarApartado,texto:"El diseño que tenías guardado no se ha podido leer. Está apartado, sin borrar."})].filter(Boolean))}
function tCurrent(){return plantilla(state.id,state.values)}
function commit(next, redraw=true){try{checked(next)}catch(e){status(e.message);return false}previous.push(structuredClone(state));if(previous.length>40)previous.shift();future=[];state=next;refresh(redraw);return true}
function change(fn){const next=structuredClone(state);fn(next);commit(next)}
// Una pieza recién abierta empieza por sus medidas.
function aDiseno(){if(pasos?.guiado())pasos.irPaso(2);else tab("Diseño")}
function pick(t){panelMovil("cotas");ultimoCampo=null;const v=defaults(t);
 const {pieza_id,cad,revision_cad,cotas_cad,ultima_operacion,postura,...ajustes}=state;
 commit({...ajustes,placements:t.id==="carcasa"?[firstPlacement()]:undefined,id:t.id,values:v,rotation:0,drawing:{...state.drawing,index:0,scale:"auto"}});aDiseno();window.scrollTo(0,0)}
const compRender=componentPanel(()=>state,commit,on=>{
 componentPending=on;
 if(on)$("draftState").textContent="La ficha tiene cambios pendientes. Aplica los cambios para actualizar la pieza.";
 else if(!candidate)$("draftState").textContent="";
 buttons();
});
for(const t of [plantilla("libre"),...[...templates].sort((a,b)=>a.level-b.level)]){const b=el("button");b.className="card";b.dataset.nivel=String(t.level);const img=el("img");img.src="./icons/"+t.id+(["viga","puente","libre"].includes(t.id)?".svg":".png");img.alt="";const title=el("strong"),desc=el("span");title.textContent=t.name;desc.textContent=t.id==="libre"?"Elige una base y añade taladros, huecos, rejillas y bordes.":"Nivel "+t.level+" · "+t.goal;b.append(img,title,desc);b.onclick=()=>pick(t);$("cards").append(b)}
let ultimoCampo=null,mirada=null;
// Lo que mide la cota que se está tocando, dibujado en la pieza y dicho en el visor.
function mirar(p){
 if(p&&mirada?.id===p.id&&mirada.pieza===state.id)return;
 mirada=p&&Object.hasOwn(state.values,p.id)?{id:p.id,nombre:(p.corto??p.label).replace(/ \((mm|°)\)$/,""),pieza:state.id,unidad:unitOf(p)==="mm"?" mm":unitOf(p)==="deg"?"°":""}:null;pintarMirada();
}
function pintarMirada(){
 const q=$("queMide");if(mirada&&(mirada.pieza!==state.id||!Object.hasOwn(state.values,mirada.id)))mirada=null;
 if(!mirada||!meshes.length){view.medida([]);q.hidden=true;return}
 let r;try{r=senalar(state,mirada.id)}catch{r={motivo:"Esta cota no se ve en la pieza."}}
 const x=state.values[mirada.id],vistas=view.medida(r.marcas??[]);
 q.textContent=mirada.nombre+" · "+(typeof x==="number"?numberES.format(x)+mirada.unidad:x||"sin texto")+(r.motivo?". "+r.motivo:vistas?"":". Está en otra placa.");q.hidden=false;pasos?.cambiado();
}
function panelMovil(nombre){
 $("diseño").dataset.panel=nombre;
 $("verCotas").setAttribute("aria-pressed",String(nombre==="cotas"));
 $("verVista").setAttribute("aria-pressed",String(nombre==="vista"));
}
$("panelCotas").addEventListener("focusin",e=>{if(e.target.matches("input,select"))ultimoCampo=e.target;});
new ResizeObserver(([x])=>$("diseño").style.setProperty("--resumen",Math.ceil(x.target.offsetHeight)+"px")).observe(document.querySelector(".resumen-diseno"));
$("verCotas").onclick=()=>{panelMovil("cotas");if(ultimoCampo?.isConnected)ultimoCampo.focus();};
$("verVista").onclick=()=>{panelMovil("vista");$("panelVista").scrollIntoView({block:"start"});};
$("nivel").onchange=()=>{for(const card of $("cards").children)card.hidden=!!$("nivel").value&&card.dataset.nivel!==$("nivel").value;};
function abrirConexion(){tab("Diseño");$("destinos").open=false;$("conexionCad").open=true;$("codigoFreeCAD").focus();}
$("conexionCabecera").onclick=abrirConexion;
$("elegir").onclick=()=>{tab("Inicio");$("nivel").focus();};
$("dimensionar").onclick=()=>{panelMovil("cotas");($("panelCotas").querySelector('[aria-invalid=true]')||$("fields").querySelector("input,select"))?.focus();};
$("comprobar").onclick=()=>{tab("Cálculos");$("nav-Ingeniería").focus();};
$("irFabricacion").onclick=()=>{$("destinos").open=false;tab("Fabricación");$("nav-Fabricación").focus();};
$("irFreeCAD").onclick=abrirConexion;
$("aFreeCAD").onclick=()=>{$("moreExports").open=false;abrirConexion();$("conexionCad").scrollIntoView({block:"start"});if(document.activeElement!==$("codigoFreeCAD"))$("conexionCad").querySelector("summary").focus({preventScroll:true})};
$("irExportar").onclick=()=>{$("destinos").open=false;const barra=$("exports");(barra.querySelector("button:not(:disabled)")||barra.querySelector("summary")).focus();};
$("example").onclick=()=>pick(templates[3]);$("gauge").onclick=()=>pick(templates.at(-1));
for(let i=1;i<=10;i++)$("gap").add(new Option((i*.05).toFixed(2),(i*.05).toFixed(2)));
$("bridge").onclick=()=>pick(templates.find(t=>t.id==="puente"));
$("applyGap").onclick=()=>{try{saveFit(+$("gap").value)}catch(e){status(e.message);return}change(s=>s.tolerance=+$("gap").value);status("Holgura guardada en los ajustes del diseño.")};
function validarEntrada(input,p,value,write,confirmar) {
 if(!candidate)candidate=structuredClone(state);
 write(candidate,value);
 for(const msg of document.querySelectorAll(".field .field-error"))msg.textContent="";
 const limpiar=salvo=>{for(const caja of document.querySelectorAll(".field .arreglos"))if(caja!==salvo)ponerArreglos(caja,[])};
 for(const control of document.querySelectorAll(".field [aria-invalid]"))control.removeAttribute("aria-invalid");
 try{
   const cama=typeof p.min==="number"?maximo(p,{...candidate,values:{...candidate.values,[p.id]:state.values[p.id]}}):p.max;
   if(cama<p.max&&value>cama&&value!==state.values[p.id])
     throw Error(p.label+". Valor introducido: "+numberES.format(value)+". El máximo es "+numberES.format(cama)+". "+motivoCama(candidate));
   if(typeof p.min==="number" && (!Number.isFinite(value)||value<p.min||value>p.max))
     throw Error(p.label+". Valor introducido: "+(input.value||"vacío")+". Intervalo permitido: "+numberES.format(p.min)+" a "+numberES.format(cama)+"."+(p.motivo?" "+p.motivo+" Vale para la pieza apoyada en su base.":""));
   checked(candidate);
 }catch(error){
   const field=(error.campos?.includes(p.id)?p.id:error.campos?.find(k=>$("f-"+k))) || p.id;
   $("f-"+field)?.setAttribute("aria-invalid","true");
   if($("error-"+field))$("error-"+field).textContent=error.message;
   const caja=$("arreglo-"+field);limpiar(caja);if(caja)ponerArreglos(caja,arreglos(candidate,error,p.id,state,p.min),corregir);
   $("draftState").textContent="Corrige la entrada. El visor conserva el último diseño válido.";
   buttons();return;
 }
 // Volver a escribir el valor que ya había no deja nada pendiente: el navegador no avisa de ningún cambio al salir del campo.
 limpiar();const igual=JSON.stringify(candidate)===JSON.stringify(state);if(igual)candidate=null;
 $("draftState").textContent=confirmar||igual?"":"Confirma la cota con Intro o al salir del campo.";
 buttons();
 if(!confirmar||igual)return;
 const next=candidate;
 const structural=["pcb","window","closure","insert","key","gland","fasten","vent","grille"].some(k=>state.values[k]!==next.values[k])||state.plate!==next.plate||state.id==="libre"&&visibles(state.values)!==visibles(next.values)||state.id==="termica"&&thermalForm(state)!==thermalForm(next);
 commit(next,structural);
}
// Aplica un arreglo ya comprobado. Con el teclado, el foco va a la cota corregida.
function corregir(a,teclado){
 if(!commit(a.diseno))return;
 avisoEnlace="Corregido: "+a.texto.replace(/^Poner /,"ahora es ").replace(/^Cambiar (.+) a (.+?)$/,"$1 ahora es $2")+". Puedes deshacerlo. ";
 if(teclado)($("f-"+a.cota)??$("tituloDiseno")).focus();
}
// Los topes de cada campo dependen de la cama y de las demás cotas: se rehacen con cada cambio.
const topes=new Map();
function ponerTopes(p,input,range){
 const valor=state.values[p.id],propia=Object.hasOwn(state.values,p.id)&&typeof valor==="number"&&unitOf(p)!=="deg",max=propia?maximo(p,state):p.max;
 const barra=propia?recorrido(p,state,max,valor):p;
 input.min=p.min;input.max=max;range.min=Math.max(p.min,barra.min);range.max=barra.max;range.value=input.value;
}
function field(host,p,value,write){
 const wrap=el("div");wrap.className="field";
 const label=el("label"),input=el(p.choices?"select":"input");
 input.id="f-"+p.id;label.htmlFor=input.id;label.textContent=p.label;
 if(p.choices){for(const v of p.choices)input.add(new Option(v,v))}
 else if(typeof value==="number"){input.type="number";input.step=p.step}
 else input.type="text";
 input.value=value;
 const read=()=>input.type==="number"?input.valueAsNumber:input.value;
 const error=el("small");error.id="error-"+p.id;error.className="field-error";error.setAttribute("aria-live","polite");
 input.setAttribute("aria-describedby",error.id);wrap.append(label,input);
 let range;
 if(input.type==="number"){
   range=el("input");range.type="range";range.setAttribute("aria-label",p.label);
   range.setAttribute("aria-describedby",error.id);
   range.step=p.step;topes.set(p.id,()=>ponerTopes(p,input,range));ponerTopes(p,input,range);
   const slide=confirm=>{input.value=range.value;validarEntrada(input,p,input.valueAsNumber,write,confirm)};
   range.oninput=()=>slide(false);range.onchange=()=>slide(true);wrap.append(range);
 }
 input.oninput=()=>{if(range&&Number.isFinite(read()))range.value=read();validarEntrada(input,p,read(),write,false)};
 input.onchange=()=>validarEntrada(input,p,read(),write,true);
 input.onkeydown=e=>{if(e.key==="Enter"&&candidate){e.preventDefault();validarEntrada(input,p,read(),write,true)}};
 if(p.help){const hint=el("small");hint.id="hint-"+p.id;hint.textContent=p.help;wrap.append(hint);input.setAttribute("aria-describedby",hint.id+" "+error.id);}
 const caja=el("div");caja.id="arreglo-"+p.id;caja.className="arreglos";wrap.append(error,caja);wrap.dataset.cota=p.id;
 // Safari no da el foco a una barra al tocarla.
 for(const suceso of ["focusin","pointerdown","input"])wrap.addEventListener(suceso,()=>mirar(p));
 host.append(wrap)
}
// Los avisos van junto a su cota, con el cambio que los quita. En «Pieza nueva» van juntos, porque su operación puede estar cerrada.
let avisosAhora=[],firmaAvisos="";
function pintarAvisos(){
 avisosAhora=avisos(state);const puestos=[...document.querySelectorAll(".aviso-campo"),...$("avisosPieza").children],firma=JSON.stringify([state.id,avisosAhora.map(a=>[a.cota,a.texto,a.arreglos.map(q=>[q.texto,JSON.stringify(q.diseno.values)])])]);
 // Si no cambia nada, no se rehacen: el clic que saca del campo no debe perder su botón.
 if(firma===firmaAvisos&&puestos.length===avisosAhora.length)return;firmaAvisos=firma;
 for(const n of document.querySelectorAll(".aviso-campo"))n.remove();const sueltos=[];
 for(const a of avisosAhora){
  const campo=state.id!=="libre"&&$("f-"+a.cota)?.closest(".field"),n=el(campo?"div":"li"),t=el("p"),caja=el("div");t.textContent=a.texto;caja.className="arreglos";ponerArreglos(caja,a.arreglos,corregir);n.append(t,caja);
  if(campo){n.className="aviso-cota aviso-campo";if(a.cota==="tabHook")n.id="avisoPestana";campo.append(n)}else sueltos.push(n);
 }
 $("avisosPieza").replaceChildren(...sueltos);
}
const libre=panelLibre({host:$("fields"),getState:()=>state,commit,field,marcar:view.outline,avisar:status});
// Lo que el formulario de la caja ESP32 muestra a partir de varias cotas a la vez.
const thermalForm=s=>{const {H0,stand}=thermalDims(s.values);return JSON.stringify([H0,stand,s.values.hold,tabNotice(s.values,s.material)])};
// La caja nunca es más baja de lo que necesita la placa: el campo parte de esa altura y muestra la real.
function boxHeight(target,p){
 const {H0,stand}=thermalDims(state.values),min=Math.ceil(H0*10-1e-6)/10,value=Math.max(min,state.values.boxH);
 const help="Esta placa necesita "+numberES.format(min)+" mm. Si pones más, los apoyos, las pestañas y la ventana USB suben en proporción."+(value>min?" Ahora los apoyos miden "+numberES.format(Math.round(stand*100)/100)+" mm.":"");
 field(target,{...p,min,label:p.label+" (mm)",help},value,(s,v)=>s.values.boxH=v<=min?p.min:v);
}
// Superficie abierta de la ventilación. Se rehace con cada cambio, también sin volver a dibujar el formulario.
function airBox(target){const box=el("p");box.className="paso-aire";box.id="pasoAire";target.append(box);airNotice()}
function airNotice(){
 const box=$("pasoAire");if(!box)return;
 const {tapa,paredes}=pasoAire(state.id,state.id==="carcasa"?{...state.values,width:layout(state.placements,state.values.margin,state.values.wall).D}:state.values);
 box.hidden=!tapa;
 const mm2=x=>numberES.format(Math.round(x))+" mm²";
 box.textContent="Paso de aire: "+mm2(tapa)+" en la tapa"+(paredes===undefined?".":" y "+mm2(paredes)+" en las paredes.");
}
const thermalSections=new Set(["boardL"]);
function renderForm(){compRender();const t=tCurrent();$("guide5").hidden=t.level!==2&&t.level!==3;$("guide6").hidden=t.level!==4;$("pieceName").textContent=t.name;$("goal").textContent=t.goal;$("fields").replaceChildren();$("settings").replaceChildren();topes.clear();
 let target=$("fields");
 if(t.id==="libre")libre.dibujar();else view.outline();
 const starts={boardL:"Alojamiento del ESP32",sensorL:"Alojamiento del sensor",wall:"Paredes y cámara de aire",usbW:"Conectores y cableado",grille:"Ventilación",fasten:"Cierre y montaje"};
 for(const p of t.id==="libre"?[]:t.params.filter(p=>seVe(t.id,state.values,p.id))){
 if(p.id==="boxH"){boxHeight(target,p);continue}
 if(t.id==="termica"&&starts[p.id]){
 const section=el("details"),summary=el("summary");summary.textContent=starts[p.id];section.append(summary);
 section.open=thermalSections.has(p.id);section.ontoggle=()=>{if(section.isConnected){if(section.open)thermalSections.add(p.id);else thermalSections.delete(p.id)}};
 $("fields").append(section);target=section;
 }
 if(p.id==="mount"&&["caja","carcasa"].includes(t.id))airBox(target);
 field(target,{...p,label:p.label+(unitOf(p)==="mm"&&!p.label.includes("(mm)")?" (mm)":"")},state.values[p.id],(s,v)=>s.values[p.id]=v);
 if(p.id==="wallA")airBox(target);
 }
 const settings=[{id:"plate",label:"Impresora",choices:[...Object.keys(presets),"Personalizada"]},{id:"rotation",label:"Giro en placa (°)",min:0,max:360,step:5},{id:"tolerance",label:"Holgura diametral global (mm)",min:0,max:1,step:.05},{id:"material",label:"Material",choices:["PLA","PETG","ABS/ASA","TPU"]},{id:"layer",label:"Altura de capa (mm)",min:.05,max:.6,step:.01},{id:"nozzle",label:"Boquilla (mm)",choices:[.2,.4,.6,.8]}];
 for(const p of settings)field($("settings"),p,state[p.id],(s,v)=>{s[p.id]=p.id==="nozzle"?Number(v):v;if(p.id==="plate"&&presets[v])s.bed=[...presets[v]]});
 if(state.plate==="Personalizada")["Ancho X","Fondo Y","Altura Z"].forEach((label,i)=>field($("settings"),{id:"bed"+i,label:label+" (mm)",min:10,max:1000,step:1},state.bed[i],(s,v)=>s.bed[i]=v));
 for(const k of ["rotation","tolerance","layer","nozzle"])$("f-"+k).closest(".field").dataset.avanzado="";
 $("undo").disabled=!previous.length;$("redo").disabled=!future.length;
}
let avisarFreeCAD;
function buttons(){
 avisarFreeCAD?.(state.pieza_id);
 const blocked=Boolean(candidate)||componentPending||!valid;
 $("piezaCompartida").textContent=state.pieza_id?"Pieza compartida · "+state.pieza_id:"";
 $("recuperarCAD").hidden=!state.pieza_id;
 $("recuperarCAD").disabled=blocked||exporting;
 for(const id of ["makeShare","ficha","enviarFreeCAD"])$(id).disabled=blocked;
 $("enviarFreeCAD").disabled=blocked||$("enviarFreeCAD").dataset.enviando==="si";
 $("compatibilidadCad").textContent="El banco indica si puede recibir esta pieza con sus cotas. Si requiere STEP, podrás cancelar antes del envío.";
 for(const b of $("exports").querySelectorAll("[data-format]"))
   b.disabled=blocked||exporting||(["3MF","ZIP","STL"].includes(b.dataset.format)&&!impresion)||(["3MF","ZIP"].includes(b.dataset.format)&&!lastFit);
 $("ar").disabled=blocked||!impresion;
 const parte=impresion?.placas.length>1?" · placa "+(placa+1)+" de "+impresion.placas.length:"";
 $("exports").querySelector('[data-format="3MF"]').textContent="Descargar para imprimir"+parte;
}
function sinMedir(texto){for(const n of $("cuerpos").querySelectorAll("strong"))n.textContent="…";$("envelope").textContent=texto}
// Con varios cuerpos, la medida de cada uno: la del conjunto cuenta también el hueco que se deja entre ellos en la vista.
function showSize(){
 const redondas=conjunto(meshes),mm=t=>t.map(n=>numberES.format(n)).join(" × ")+" mm",lista=meshes.length>1?medidasDeCuerpos(meshes):[],varios=lista.length>0;
 $("dims").toggleAttribute("data-varios",varios);$("dims").querySelector("h3").textContent=varios?"Medidas de cada pieza":"Medidas de la pieza";
 $("cuerpos").hidden=$("conjunto").firstElementChild.hidden=!varios;$("cuerpos").replaceChildren(...lista.map(x=>{const li=el("li"),n=el("span"),m=el("strong");n.textContent=decirNombres(x.nombres);m.textContent=mm(x.tam);li.append(n," ",m);return li}));
 $("envelope").textContent=mm(redondas);
 const ahora=new Map(varios?lista.flatMap(x=>x.nombres.map(n=>[n,x.tam])):[["",redondas]]),cambios=new Map();
 if(lastTemplate===state.id&&lastSize)for(const [n,tam] of ahora){
  const antes=lastSize.get(n),c=antes?["Largo","Ancho","Alto"].flatMap((x,i)=>tam[i]===antes[i]?[]:[x+" "+numberES.format(antes[i])+" → "+numberES.format(tam[i])+" mm"]).join(n?", ":" · "):"";
  if(c)cambios.set(c,[...cambios.get(c)??[],n]);
 }
 $("delta").textContent=[...cambios].map(([c,n])=>(n[0]?decirNombres(n)+": ":"")+c).join(" · ");lastSize=ahora;lastTemplate=state.id;
}
function bedNotice(r){
 lastFit=!r.fuera.length;const varias=r.cuerpos.length>1,una=r.cuerpos[r.fuera[0]];
 const cama=r.fuera.length?(varias?r.fuera.map(i=>r.cuerpos[i].nombre).join(", ")+": ":"La pieza ")+"no cabe en la cama de "+state.bed.join(" × ")+" mm. "+(una.manual?"Vuelve a la postura recomendada, cambia las cotas o elige otra impresora.":"Cambia las cotas o la impresora."):
  r.placas.length>1?"Las piezas no caben juntas en la cama: se reparten en "+r.placas.length+" placas, con un archivo para cada una.":"";
 const aviso=[cama,r.cuerpos.some(c=>c.texto.frases.includes(ESBELTA))&&ESBELTA].filter(Boolean).join(" ");
 $("avisoCama").textContent=aviso;$("avisoCama").hidden=!aviso;
 $("fit").textContent=aviso||"Cabe en el volumen nominal de la impresora, en la postura de «Para imprimir».";
}
function refresh(redraw=true){
 candidate=null;if(redraw)componentPending=false;$("draftState").textContent=componentPending?"La ficha tiene cambios pendientes.":"";
 $("shareBox").hidden=true;$("shareURL").value="";$("shareStatus").textContent=$("reportStatus").textContent="";$("phase5notes").textContent="";qualityPending();invalidateSheet();resetAnalysis();rev++;valid=false;school?.changed();buttons();if(redraw){const cota=/^f-/.test(document.activeElement?.id)&&document.activeElement.id;renderForm();if(cota)$(cota)?.focus({preventScroll:true})}else{if(state.id==="libre")libre.actualizar();airNotice();for(const poner of topes.values())poner();$("undo").disabled=!previous.length;$("redo").disabled=!future.length;}
 sinMedir("Calculando…");$("delta").textContent="";$("fit").textContent="Calculando…";$("avisoCama").hidden=true;ponerArreglos($("arregloDibujo"),[]);pintarAvisos();listo?.esperar();pasos?.cambiado();status("Preparando el sólido con OpenCascade…");worker.postMessage({type:"build",rev,id:state.id,values:state.values,placements:state.placements,giro:state.rotation});guardar();}
worker.onmessage=({data})=>{
 if(data.type==="archiveSheets"){
 const pending=sheetWait;sheetWait=null;if(!pending)return;
 try{if(data.error||data.rev!==rev)throw Error(data.error||"El diseño ha cambiado. Repite la descarga.");
 pending.resolve(pending.convert(data.projects))}catch(err){pending.reject(err)}return;
 }
 if(data.type==="drawing"){receiveSheet(data);return}
 if(data.type==="step"&&stepWait){stepWait.resolve(data.blob);stepWait=null;return}
 if(data.type==="error"&&stepWait){stepWait.reject(Error(data.message));stepWait=null}
 if(data.rev!==rev)return;
 if(data.type==="error"){valid=false;sinMedir("Geometría pendiente");$("draftState").textContent=data.message;ponerArreglos($("arregloDibujo"),previous.length?[{cota:"",texto:"Deshacer el último cambio"}]:[],()=>$("undo").click());buttons();status(data.message);return}
 if(data.type==="mesh"){meshes=data.meshes;solido={meshes,volumen:data.volume,medida:data.medida};view.update(meshes,state);impresion=null;placa=0;posturas.esperar();if(state.id==="libre")libre.señalar();$("explodeLabel").hidden=meshes.length<2;$("explode").checked=false;$("section").value=100;view.section(1);showSize();qualityReady(state,meshes,guardar);geometryReady(state,rev,meshes.map(m=>m.name),index=>worker.postMessage({type:"drawing",rev,index}),guardar);updateAnalysis(state,meshes,data.volume,guardar);view.references(state);pintarMirada();pedirPostura(true);$("phase5notes").textContent=state.id==="termica"?"El bloque ámbar representa el DevKit y el azul el sensor. Mide tu ejemplar antes de imprimir. Las tapas están dispuestas para impresión.":state.id==="garita"?"Imprime los platos con la cara plana en la cama. Para el montaje, inviértelos y orienta sus aleros hacia abajo.":state.id==="carril"?"Engancha el clip en un tramo de carril suelto y verifica la retención en banco.":state.id==="carcasa"?fitNotes(state).join(" "):state.id==="engranaje"?gearSummary(state.values):"";valid=true;school?.changed();tareas?.cambiado();pasos?.cambiado();buttons();status(avisoEnlace+"Sólido listo · "+tCurrent().name);avisoEnlace=""}
};
worker.onerror=()=>{valid=false;buttons();status("No se ha podido iniciar el núcleo CAD. Comprueba que los archivos JS y WASM están publicados y recarga.")};
$("undo").onclick=()=>{if(previous.length){future.push(state);state=previous.pop();refresh()}};$("redo").onclick=()=>{if(future.length){previous.push(state);state=future.pop();refresh()}};$("reset").onclick=()=>commit(fresh(tCurrent()));
for(const mode of ["Isométrica","Alzado","Planta","Perfil"]){const b=el("button");b.textContent=mode;b.onclick=()=>view.setCamera(mode);$("views").append(b)}
$("explode").onchange=e=>view.explode(e.target.checked);
$("section").oninput=e=>view.section(+e.target.value/100);$("transparent").onchange=e=>view.transparent(e.target.checked);
// Cualquier archivo de la app se abre desde cualquier sitio: se reconoce por su contenido.
async function abrirArchivo(file){
 if(file.size>10e6)throw Error("El archivo supera 10 MB.");
 const bytes=new Uint8Array(await file.arrayBuffer()),texto=new TextDecoder().decode(bytes);let formato="";try{formato=String(JSON.parse(texto.replace(/^\uFEFF/,""))?.format??"")}catch{}
 if(texto.slice(0,1024).includes("%PDF-")||formato.startsWith("cotas3d-entrega-"))return tareas.abrirEntrega(leerArchivo(bytes));
 if(formato.startsWith("cotas3d-tarea-"))return tareas.abrirTarea(leerTextoTarea(texto));
 if(formato==="cotas3d-reto-1"){if(file.size>32000)throw Error("El límite del reto es 32 kB.");return school.reto(checkChallenge(JSON.parse(texto.replace(/^\uFEFF/,""))))}
 if(file.size>100000)throw Error("El archivo de diseño supera 100 kB.");
 commit(readDesign(texto));aDiseno();
}
$("import").onchange=async e=>{try{const file=e.target.files[0];if(file)await abrirArchivo(file)}catch(err){status(err.message)}e.target.value=""};
function allSheets(convert=sheetsForArchive){
 if(sheetWait)throw Error("Hay una descarga en curso.");
 return new Promise((resolve,reject)=>{sheetWait={resolve,reject,convert};worker.postMessage({type:"archiveSheets",rev})});
}
function step(){if(stepWait)throw Error("Ya hay una exportación STEP en curso.");return new Promise((resolve,reject)=>{stepWait={resolve,reject};worker.postMessage({type:"step",rev})})}
for(const b of $("exports").querySelectorAll("[data-format]")){const format=b.dataset.format;b.onclick=async()=>{if(candidate||componentPending||!valid||exporting)return;exporting=true;buttons();try{view.explode(false);$("explode").checked=false;const base=state.id,snapshot=rev,r=impresion,varias=r?.placas.length>1,nombrePlaca=n=>base+(varias?"-placa-"+(n+1)+"-de-"+r.placas.length:"");let nombre=base;const json=new Blob([writeDesign(state)],{type:"application/json"});let blob;
 if(format==="JSON")blob=json;else if(format==="STL"||format==="3MF"){blob=(format==="STL"?stl:threeMF)(view.piezas(r,placa));nombre=nombrePlaca(placa)}else if(format==="STEP")blob=await step();else{const entries={[base+".json"]:json,...Object.fromEntries(r.placas.flatMap((_,n)=>[[nombrePlaca(n)+".stl",stl(view.piezas(r,n))],[nombrePlaca(n)+".3mf",threeMF(view.piezas(r,n))]])),[base+".step"]:await step()};if(rev!==snapshot)throw Error("El diseño ha cambiado. Repite la descarga.");const pages=reportPages(state,tCurrent());Object.assign(entries,await allSheets(projects=>({...sheetsForArchive(projects),"ficha-tecnica.pdf":fichaPDF(pages,reportDrawings(projects))})));blob=await archive(entries)}
 if(snapshot===rev&&!candidate&&!componentPending){save(blob,nombre+"."+format.toLowerCase());if(format==="3MF")pasos.descargada();if(varias&&nombre!==base)siguientePlaca(format)}else status("El diseño ha cambiado. Repite la descarga.");
 }catch(err){status(err.message)}finally{exporting=false;buttons()}}}
$("ar").onclick=async()=>{try{await import(new URL("./vendor/model-viewer.min.js",document.baseURI).href);const mv=document.querySelector("model-viewer");const standard=tCurrent().level===1&&!["viga","puente","libre"].includes(state.id)&&JSON.stringify(state.values)===JSON.stringify(defaults(tCurrent()))&&state.rotation===0;
 view.explode(false);$("explode").checked=false;const local=await glb(view.piezas(impresion,placa));if(arUrl)URL.revokeObjectURL(arUrl);arUrl=URL.createObjectURL(local);
 mv.setAttribute("ar-modes",standard?"webxr scene-viewer quick-look":"webxr quick-look");mv.src=standard?"./models/"+state.id+".glb":arUrl;
 $("arDialog").showModal();$("arStatus").textContent="Comprobando compatibilidad…";
 mv.addEventListener("load",()=>{$("arStatus").textContent=mv.canActivateAR?"Pulsa el botón de RA del visor.":"Este dispositivo o navegador solo admite la vista 3D.";},{once:true});
 }catch(e){status("No se ha podido abrir la realidad aumentada. "+e.message)}};
$("close").onclick=()=>$("arDialog").close();
let dark;try{dark=localStorage.getItem(P.name+"-theme")}catch{}document.body.classList.toggle("dark",dark?dark==="dark":matchMedia("(prefers-color-scheme:dark)").matches);
$("theme").onclick=()=>{const on=document.body.classList.toggle("dark");try{localStorage.setItem(P.name+"-theme",on?"dark":"light")}catch{}};
function installed(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone}
function installLabel(){$("install").hidden=!installEvent||installed();}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;installLabel();});
window.addEventListener("appinstalled",()=>{installEvent=null;installLabel();});
matchMedia("(display-mode: standalone)").addEventListener("change",installLabel);
$("install").onclick=async()=>{
 const evento=installEvent;if(!evento||installed())return;
 installEvent=null;installLabel();
 try{await evento.prompt();}catch{$("installHelp").textContent="La instalación no está disponible en este momento.";}
};
$("ficha").onclick=async()=>{if(!valid)return;const r=rev;
 try{$("reportStatus").textContent="Preparando los planos y la ficha…";const pages=reportPages(state,tCurrent());const drawings=await allSheets(reportDrawings);
 if(r!==rev)throw Error("Ha cambiado el diseño. Repite la descarga.");
 save(fichaPDF(pages,drawings),state.id+"-ficha.pdf");$("reportStatus").textContent="Ficha generada."}catch(e){$("reportStatus").textContent=e.message}};
$("makeShare").onclick=()=>{try{const url=shareURL(state,document.baseURI);$("shareURL").value=url;$("shareBox").hidden=false;$("shareQR").hidden=false;
 try{drawQR($("shareQR"),url);$("shareStatus").textContent="Escanea el código o copia el enlace."}catch{$("shareQR").hidden=true;$("shareStatus").textContent="El diseño supera la capacidad del QR. Puedes copiar el enlace."}
 }catch(e){$("shareBox").hidden=true;$("shareStatus").textContent=e.message}};
$("copyShare").onclick=async()=>{const field=$("shareURL");try{await navigator.clipboard.writeText(field.value);$("shareStatus").textContent="Enlace copiado."}catch{field.focus();field.select();$("shareStatus").textContent="Enlace seleccionado. Usa Copiar en el menú del dispositivo."}};
document.addEventListener("click",e=>{const a=e.target.closest?.("a[download]");if(a&&!a.href.startsWith("blob:"))count("descarga-"+(a.pathname.split(".").pop()||"archivo"))});
count("/");if(installed())count("apertura-instalada");window.addEventListener("appinstalled",()=>count("instalacion"));
const verZona=()=>{view.explode(false);$("explode").checked=false;view.setCamera("Debajo");$("viewport").scrollIntoView({block:"center"})};
const posturas=panelPostura({host:$("panelVista"),cambiar:cambiarPostura,verPlaca:n=>ponerPlaca(placa+n),verZona});
var listo=panelListo({antes:$("paraImprimir"),imprimir:$("trasDescargar"),salido:$("comoHaSalido").querySelector("div"),aplicar:corregir,verZona,conGalga:()=>!tareas?.activa,
 volver:()=>cambiarPostura(impresion.cuerpos.filter(c=>c.manual).map(c=>c.nombre),null),verMedidas:()=>irACota(avisosAhora[0]?.cota),
 hacer(x){
  if(x.tipo==="cota")irACota(x.cota);
  else if(x.tipo==="galga"){pick(templates.at(-1));avisoEnlace="Tu pieza no se ha perdido: pulsa «Deshacer» para volver a ella. "}
  else{if(pasos.guiado())pasos.irPaso(3,false);else{tab("Diseño");panelMovil("vista")}$("paraImprimir").scrollIntoView({block:"start"});$("paraImprimir").querySelector("summary")?.focus({preventScroll:true})}
 }});
const paraMedir=()=>{const {id,values,bed,rotation,postura,plate}=state;return {id,values,bed,rotation,postura,plate}};
// Si el proceso aparte no se puede abrir, se mide aquí: tarda lo mismo, con la página parada.
function medirAqui(nueva){try{if(nueva||!medidosAqui)medidosAqui=medirDiseno(state.id,state.values,meshes);ponerPostura(preparada(medidosAqui,paraMedir()))}catch(e){status("No se ha podido calcular la postura de impresión. "+e.message)}}
function pedirPostura(nueva){
 if(medidorRoto){medirAqui(nueva);return}
 medidor.postMessage({rev,diseno:paraMedir(),...(nueva?{mallas:meshes.map(m=>({name:m.name,vertices:Float64Array.from(m.vertices),normals:Float32Array.from(m.normals),triangles:Uint32Array.from(m.triangles)}))}:{})});
}
medidor.onmessage=({data})=>{if(data.rev!==rev)return;if(data.error){medirAqui(true);return}ponerPostura(data)};
medidor.onerror=()=>{medidorRoto=true;if(valid&&!impresion)medirAqui(true)};
function ponerPostura(r){impresion=r;placa=Math.min(placa,r.placas.length-1);bedNotice(r);ponerPlaca(placa)}
function ponerPlaca(n){placa=n;$("explode").checked=false;view.colocar(impresion,n);view.section(+$("section").value/100);if(state.id==="libre")libre.señalar();posturas.mostrar(impresion,n);pintarListo();if(mirada)pintarMirada();updatePrint(state,impresion,n,view.piezas(impresion,n));buttons();tareas?.cambiado()}
function siguientePlaca(format){const n=impresion.placas.length,falta=placa+1<n;status(format+" de la placa "+(placa+1)+" de "+n+" descargado."+(falta?" Se muestra la "+(placa+2)+": descárgala también.":""));if(falta)ponerPlaca(placa+1)}
// La tarjeta «Lista para imprimir», con el botón que arregla cada fila cuando lo hay.
let listoAhora=null;
function pintarListo(){
 if(!impresion||!solido)return;const manual=!!state.postura?.length,fuera=impresion.fuera.length>0,extra={};
 if(fuera)extra.cabe=manual&&impresion.fuera.some(i=>impresion.cuerpos[i].manual)?["volver"]:[paraQueQuepa(state)].filter(Boolean);
 if(!extra.cabe?.includes("volver")&&impresion.cuerpos.some(c=>c.manual&&!c.medidas.find(m=>m.clave===c.clave).sostiene))extra.apoyo=["volver"];
 if(impresion.cuerpos.some(c=>c.zona))extra.soportes=["zona"];
 if(avisosAhora.length)extra.medidas=avisosAhora[0].arreglos.length?avisosAhora[0].arreglos:["medidas"];
 listoAhora=listo.mostrar(impresion,state,{volumen:solido.volumen,superficie:superficie()},extra,avisosAhora);pasos?.cambiado();
}
// La postura no cambia el sólido: solo se vuelve a elegir y a colocar. La recomendada no se guarda.
function cambiarPostura(nombres,arriba){
 const lista=(state.postura||[]).filter(p=>!nombres.includes(p.cuerpo)),{postura,...resto}=state;if(arriba)lista.push(...nombres.map(cuerpo=>({cuerpo,arriba})));
 previous.push(structuredClone(state));if(previous.length>40)previous.shift();future=[];state=lista.length?{...resto,postura:lista}:resto;
 $("undo").disabled=false;$("redo").disabled=true;$("shareBox").hidden=true;$("shareURL").value="";$("shareStatus").textContent="";
 guardar();pedirPostura(false);
}
school=classroom({abrirArchivo,getState:()=>state,isValid:()=>valid&&!candidate&&!componentPending,navigate:tab,key:P.name,openAR:()=>$("ar").click(),start:(t,component)=>{
 const draft=fresh(t);
 if(component){draft.placements=[{component:structuredClone(catalog.find(c=>c.id===component)),x:0,y:0,turn:0}]}
 commit(draft);tab("Diseño");window.scrollTo(0,0);
}});
// Diseño propio: el último que se guardó fuera de las tareas.
function propio(){try{const old=localStorage.getItem(key);if(old)return checked(JSON.parse(old))}catch{}return fresh(templates[0])}
// Otra pieza empieza su propia lista de cambios: «Deshacer» no pasa de una tarea a otra.
function ponerDiseno(d,deshacer){
 try{d=checked(d)}catch{return false}
 if(deshacer)return commit(d);
 previous=[];future=[];lastSize=null;state=d;refresh();return true;
}
function irACota(k){
 tab("Diseño");panelMovil("cotas");if(pasos.guiado())pasos.irPaso(2,false);if(state.id==="libre")libre.abrir(k);
 const n=$("f-"+k);if(!n){$("fields").scrollIntoView({block:"start"});return}
 for(let d=n.closest("details");d;d=d.parentElement.closest("details"))d.open=true;
 n.scrollIntoView({block:"center"});n.focus({preventScroll:true});
}
// Lleva a donde se cambia lo que pide un criterio.
function irA(c){
 tab("Diseño");const vista=c.tipo==="soportes"||c.tipo==="medida";panelMovil(vista?"vista":"cotas");if(pasos.guiado())pasos.irPaso(vista||c.tipo==="cabe"?3:2,false);
 const n=c.tipo==="cota"||c.tipo==="opcion"?$("f-"+c.cota):c.tipo==="cabe"?$("f-plate"):c.tipo==="operaciones"?document.querySelector(".anadir-libre button"):c.tipo==="componente"?$("catalogue"):$(c.tipo==="soportes"?"paraImprimir":"dims");
 if(!n){status("Esa cota aparece al activar la opción de la que depende.");$("fields").scrollIntoView({block:"start"});return}
 for(let d=n.closest("details");d;d=d.parentElement.closest("details"))d.open=true;
 n.scrollIntoView({block:vista?"start":"center"});if(!vista)n.focus({preventScroll:true});
}
tareas=paginaTareas({host:$("tareas"),barra:$("tareaBarra"),cuenta:$("tareaCuenta"),navegar:tab,estado:()=>state,listo:()=>valid&&!candidate&&!componentPending&&!!impresion,ponerDiseno,volver:()=>ponerDiseno(propio()),abrirArchivo,irA,save,
 medidas:p=>valid&&solido?{...medir(state,solido,p),...(impresion?medirImpresion(impresion):{})}:null,foto:()=>{view.explode(false);$("explode").checked=false;return view.foto(960,720)}});
// La tarjeta va donde se mira en cada paso; en el modo completo, junto a la vista.
function colocarTarjeta(paso){if(paso>2)mirar(null);const t=$("listaImprimir");if(paso===3)$("ajustes").after(t);else if(paso===4)$("pasoImprimir").prepend(t);else $("paraImprimir").before(t)}
pasos=guia({inicial:modoPrimero,colocar:colocarTarjeta,ir:tab,avisar:status,estado:()=>({valido:valid&&!candidate,d:state,mira:mirada?.id,estado:valid&&impresion?listoAhora?.estado:undefined}),
 // Con una entrada mala no se sigue: se señala.
 avanzar(){
  if(!candidate&&!componentPending)return true;
  const n=$("panelCotas").querySelector("[aria-invalid=true]");status(candidate?"Corrige la cota marcada para seguir.":"Aplica los cambios de la ficha para seguir.");n?.scrollIntoView({block:"center"});n?.focus({preventScroll:true});return !n&&!componentPending;
 },
 empezar(values){tareas.salir();commit({...fresh(plantilla("llavero")),values})},
 resultado(){$("comoHaSalido").open=true;pasos.irPaso(4,false);$("comoHaSalido").scrollIntoView({block:"start"});$("comoHaSalido").querySelector("summary").focus({preventScroll:true})}});
pasos.abierta(currentPage);
function acceptShared(){
 // En el modo guiado, Descargas no tiene menú: del manual se vuelve al inicio, y de la práctica de la UT, a Tareas.
 const pagina=location.hash==="#tareas"?"Tareas":location.hash!=="#aula-descargas"?"":!pasos.guiado()?"Descargas":/practica-ut/.test(document.referrer)?"Tareas":"Inicio";
 if(pagina){tab(pagina);history.replaceState(null,"",location.pathname+location.search);return true;}
 if(location.hash.startsWith("#t1="))try{tareas.abrirTarea(tareaDeEnlace(location.hash));return true}catch(e){history.replaceState(null,"",location.pathname+location.search);tareas.avisar(e.message);return true}
 try{const shared=sharedState(location.hash,fresh,checked);if(!shared)return false;
 tareas.salir();commit(shared);aDiseno();history.replaceState(null,"",location.pathname+location.search);return true;
 }catch{const x="Enlace de diseño no válido. Puedes cargar un diseño JSON. ";if(!valid)avisoEnlace=x;status(x);return false}}
cuidarDescargas();
// En la dirección de siempre no hay nada que traer.
if(location.origin!==ORIGENES[1])for(const id of ["guiaTraer","traerDatos"])$(id).hidden=false;
// Al volver de una guía se vuelve a donde se estaba.
const vueltaKey="Cotas3D-vuelta";
addEventListener("click",e=>{const a=e.target.closest?.("a[href]");if(a&&!a.hasAttribute("download")&&!a.getAttribute("href").startsWith("#"))try{sessionStorage.setItem(vueltaKey,JSON.stringify({page:currentPage,paso:pasos.paso}))}catch{}},true);
if(location.hash==="#volver"){history.replaceState(null,"",location.pathname+location.search);try{const v=JSON.parse(sessionStorage.getItem(vueltaKey));returnPage=v.page;returnPaso=v.paso}catch{}}
installLabel();if(!tareas.recuperar())refresh();pintarApartado();if(!acceptShared()&&Object.values(groups).flat().includes(returnPage)){tab(returnPage);if(pasos.guiado()&&returnPage==="Diseño"&&returnPaso>=2)pasos.irPaso(returnPaso,false)}window.addEventListener("hashchange",acceptShared);
$("moreExports").addEventListener("keydown",event=>{
 if(event.key==="Escape"){$("moreExports").open=false;$("moreExports").querySelector("summary").focus();}
});
document.addEventListener("pointerdown",event=>{if(!$("moreExports").contains(event.target))$("moreExports").open=false});
iniciarActualizacion(()=>{
 const editing=document.activeElement?.matches("input,textarea,select,[contenteditable=true]");
 if(editing||candidate||componentPending||exporting||sheetWait||stepWait||school.active||tareas.ocupada||pasos.practica||!valid||$("arDialog").open||
    currentPage==="Calidad"||currentPage==="Cálculos"||currentPage==="Plano"||$("resultadoFreeCAD").textContent==="Esperando a FreeCAD…")return false;
 try{sessionStorage.setItem(returnKey,JSON.stringify({design:state,page:currentPage,paso:pasos.paso}));return true;}catch{return false;}
},modoPrimero==="guiado");
const conexion=iniciarConexion(()=>{if(!valid||candidate||componentPending) throw Error("Espera a que el sólido sea válido.");return writeDesign(state);},buttons,{
 step,actual(){return state;},
 pasaDeAntes,identificar(){
   if(!state.pieza_id){state.pieza_id=crypto.randomUUID();state.cad="freecad";guardarVinculo();}
   return state.pieza_id;
 },
 aceptar(ident,datos,antes,forzar){
   if(state.pieza_id!==ident||candidate||componentPending||exporting||!valid)return false;
   const mismo=(a,b)=>a&&b&&[...new Set([...Object.keys(a),...Object.keys(b)])].every(k=>!Object.hasOwn(state.values,k)&&state.id!=="libre"||a[k]===b[k]);
   if(!mismo(state.values,antes))return false;
   const v=datos.parametros;
   const recibidos=datos.valores_taller??{cols:v.columnas,rows:v.filas,pitch:v.paso_mm,bore:v.taladro_mm,sink:v.avellanado_mm,height:v.altura_mm};
   const valores=state.id==="libre"?recibidos:completarCotas(tCurrent(),recibidos);
   if(!mismo(state.values,valores)&&!forzar&&!mismo(state.values,state.cotas_cad))return false;
   const nuevo={...state,values:valores,revision_cad:datos.revision,cotas_cad:{...valores}};
   if(!mismo(state.values,valores))return commit(nuevo);
   state=nuevo;guardarVinculo();return true;
 }
});
avisarFreeCAD=conexion.avisar;avisarFreeCAD(state.pieza_id);
function guardarVinculo(){guardar();buttons();}
