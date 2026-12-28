import {el,boton,preguntar} from "./dom.js";
import {seed} from "./challenges.js";
import {editorTareas} from "./tarea-editor.js";
import {panelAula} from "./aula-ui.js";
import {num} from "./error-cota.js";
import {juntar} from "./juntar.js";
import {apartados,avisoApartado,borrarApartado,escribirEn} from "./aparte.js";
import {MEDIDAS,TOPE,aliasValido,comprobar,corregir,decirImpresion,esSuPieza,huella,inicial,leerAlias,leerRespuestas,leerTarea,nombrePieza,paraAlumno,quien,respondida} from "./tarea.js";
import {fechaLarga,montar,nombreEntrega,pdfEntrega,soloPieza} from "./entrega.js";
// Página «Tareas»: el alumno abre su tarea, ve qué le falta y entrega; el profesor la crea.
// Cada tarea se guarda aparte del diseño propio, con una clave por tarea y alias.
const RAIZ="Cotas3D-tarea/",ACTIVA=RAIZ+"activa",LISTA=RAIZ+"lista",PRUEBA=RAIZ+"prueba";
// Una cifra no se separa de su unidad al final de la línea.
const junto=x=>x.replace(/(\d) (?=(?:mm|g|cm³)(?!\w))/g,"$1\u00a0");
const esObjeto=v=>v!==null&&typeof v==="object";
const SUBIR="Súbelo a la tarea del aula virtual. No lo cambies ni lo vuelvas a guardar.";
function hace(t){
 const s=Math.max(0,Math.round((Date.now()-t)/1000));
 return s<5?"ahora mismo":s<60?"hace "+Math.floor(s/5)*5+" s":s<3600?"hace "+Math.floor(s/60)+" min":s<86400?"hace "+Math.floor(s/3600)+" h":"el "+new Date(t).toLocaleDateString("es-ES");
}
// Lo que se junta si la tarea está abierta en dos pestañas: cada respuesta por su lado y la pieza entera, porque cotas de dos piezas pueden no casar.
const CLAVES=["justificacion","diseno","vista","entregada"],partesDe=w=>[...w.respuestas.map((_,i)=>["r"+i]),...CLAVES.map(k=>[k])];
const enClaves=w=>JSON.parse(JSON.stringify({...Object.fromEntries(CLAVES.map(k=>[k,w[k]])),...Object.fromEntries(w.respuestas.map((r,i)=>["r"+i,r]))}));
// Un trabajo guardado que no se entienda se deja donde está y se dice. Si solo falla una respuesta, valen las demás y queda la marca «mal».
function leerTrabajo(llave,guardado){
 try{
  const w=JSON.parse(guardado??localStorage.getItem(llave));if(!esObjeto(w)||!aliasValido(w.alias))return null;const tarea=leerTarea(w.tarea);
  let respuestas,mal;try{respuestas=leerRespuestas(tarea,w.respuestas)}catch{mal=true;respuestas=tarea.preguntas.map((p,i)=>{try{return leerRespuestas({preguntas:[p]},[w.respuestas[i]])[0]}catch{return null}})}
  return {llave,...(mal?{mal}:{}),tarea,alias:w.alias,respuestas,justificacion:typeof w.justificacion==="string"?w.justificacion:"",diseno:w.diseno,guardado:Number(w.guardado)||0,vista:w.vista===true,entregada:esObjeto(w.entregada)?w.entregada:null};
 }catch{return null}
}
function trabajos(){
 const l=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(RAIZ+"t/")){const w=leerTrabajo(k);if(w)l.push(w)}}}catch{}
 return l.sort((a,b)=>b.guardado-a.guardado);
}
export function paginaTareas({host,barra,cuenta,navegar,estado,listo,medidas,ponerDiseno,volver,abrirArchivo,irA,foto,save}){
 let activa=null,comun=null,trayendo=false,malaPieza=false,pendiente=null,guardada=true,pintada="",reloj;
 const zona=el("article",{id:"tarea-alumno"}),editor=el("details",{id:"tarea-editor"},el("summary",{texto:"Para el profesorado: crear una tarea"}));
 const corregirlas=el("details",{id:"aula"}),docente=el("article",{},el("p",{},el("a",{href:"./docs/practica-ut.html",texto:"Práctica de ejemplo para una Unidad de Trabajo (UT)"}),": tarea, tres entregas ficticias y solución."),editor,corregirlas);host.append(zona,docente);
 const aula=panelAula({host:corregirlas,save});editorTareas({host:editor,probar,repartida:t=>{aula.repartida(t).catch(()=>{})}});
 const enPrueba=()=>activa?.llave===PRUEBA;

 // ---- Guardar
 function escribir(){
  if(!activa)return;const trae=recibir();if(!trae)return;activa.guardado=Date.now();const {llave,mal,...w}=activa;
  // Lo que haya y no se entienda, entero o en parte, se aparta antes.
  try{escribirEn(llave,JSON.stringify(w),hay=>{const g=llave===PRUEBA||leerTrabajo(llave,hay);return !!g&&!g.mal&&!malaPieza});malaPieza=false;localStorage.setItem(ACTIVA,llave);guardada=true;comun=enClaves(activa)}catch{guardada=false}
  cuando();ensenar(trae);
 }
 // Mira lo guardado y se queda con lo que haya cambiado otra pestaña y aquí no. «comun» es lo último que se sabía guardado.
 // Devuelve lo que ha llegado, o nada si la otra pestaña ha borrado el trabajo: entonces aquí también se cierra, y no se vuelve a escribir.
 function recibir(){
  if(!comun||!guardada||enPrueba())return [];
  let hay=null;try{hay=localStorage.getItem(activa.llave)}catch{return []}
  if(hay===null){activa=comun=null;delete document.body.dataset.oculta;volver();avisar("El trabajo que tenías abierto aquí se ha borrado en otra pestaña.");return null}
  const g=leerTrabajo(activa.llave,hay);if(!g||g.mal)return [];
  const suyo=enClaves(g),{valor,trae}=juntar(comun,enClaves(activa),suyo,partesDe(activa));
  for(const k of trae)if(/^r\d/.test(k))activa.respuestas[+k.slice(1)]=valor[k];else activa[k]=valor[k];
  for(const k of trae)comun[k]=suyo[k];activa.guardado=Math.max(activa.guardado,g.guardado);return trae;
 }
 // Pone en pantalla lo que ha llegado. La pieza se puede deshacer.
 function ensenar(trae){
  if(!trae?.length||!activa)return;
  for(const k of trae){
   if(k==="diseno"){trayendo=true;try{ponerDiseno(activa.diseno,true)}finally{trayendo=false}continue}
   const caja=k==="justificacion"?document.getElementById("tarea-justificacion"):document.querySelector('[data-pregunta="'+k.slice(1)+'"]'),v=activa.respuestas[+k.slice(1)];if(!caja)continue;
   if(k==="justificacion")caja.value=activa.justificacion;else if(caja.tagName==="FIELDSET")caja.querySelectorAll("input").forEach((n,i)=>{n.checked=v===i});else caja.querySelector("input,textarea").value=v??"";
  }
  cambiado();cuando();
 }
 function sincronizar(){if(activa&&!document.hidden)ensenar(recibir())}
 window.addEventListener("storage",e=>{if(e.key===null||e.key===activa?.llave)sincronizar()});document.addEventListener("visibilitychange",sincronizar);
 function cuando(){
  const n=document.getElementById("tarea-guardado");if(!n||!activa)return;
  n.textContent=guardada?"Guardado "+hace(activa.guardado):"Este navegador no deja guardar. Descarga la entrega antes de cerrar la página.";n.classList.toggle("aviso-cota",!guardada);
 }
 // En el móvil la cuenta va junto a Cotas y Vista 3D, que no se van al bajar, y lleva a la lista.
 cuenta.onclick=()=>{barra.querySelector("details").open=true;barra.scrollIntoView({block:"start"});barra.querySelector("summary").focus({preventScroll:true})};
 setInterval(()=>{if(activa&&!host.hidden)cuando()},5000);
 const firma=()=>seed(JSON.stringify([activa.respuestas,activa.justificacion,soloPieza(estado())]));

 // ---- Abrir, seguir y salir
 // Al recuperar la última tarea se respeta el enlace con el que se ha entrado: puede ser de otra.
 function activar(w,entrada){
  activa=w;comun=null;pendiente=null;if(!entrada&&location.hash.startsWith("#t1="))history.replaceState(null,"",location.pathname+location.search);
  document.body.dataset.oculta=[...ocultas()].map(k=>["x","y","z"].includes(k)?"tamano":"masa").join(" ");
  // Un diseño guardado que ya no valga no borra las respuestas: la pieza empieza de nuevo.
  malaPieza=false;const mal=malaPieza=!!w.diseno&&!ponerDiseno(w.diseno);if(!w.diseno||mal)ponerDiseno(inicial(w.tarea));escribir();pintar();
  if(mal)document.getElementById("tarea-aviso").textContent="La pieza guardada no se ha podido abrir y empieza de nuevo. Tus respuestas siguen aquí.";
 }
 const nuevo=(tarea,alias,llave)=>({llave,tarea,alias,respuestas:tarea.preguntas.map(()=>null),justificacion:"",diseno:null,guardado:0,vista:false,entregada:null});
 const llaveDe=(t,alias)=>RAIZ+"t/"+huella(t)+"/"+alias;
 const empezar=(tarea,alias)=>{const llave=llaveDe(tarea,alias);activar(leerTrabajo(llave)??nuevo(tarea,alias,llave));navegar("Tareas");titulo()};
 function probar(tarea,alias){try{localStorage.removeItem(PRUEBA)}catch{}activar(nuevo(tarea,alias,PRUEBA));navegar("Tareas");titulo()}
 function salir(borrar){
  const prueba=enPrueba();try{localStorage.removeItem(ACTIVA);if(borrar||prueba)localStorage.removeItem(activa.llave)}catch{}if(borrar)borrarApartado(suyos());
  activa=comun=null;delete document.body.dataset.oculta;volver();pintar();if(prueba){editor.open=true;document.getElementById("tarea-probar").focus()}else titulo();
 }
 const titulo=()=>{const h=zona.querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}window.scrollTo(0,0)};
 function abrirTarea(t){pendiente=paraAlumno(t);pintar();navegar("Tareas");document.getElementById("tarea-alias")?.focus()}
 // Una entrega sirve de copia: devuelve el trabajo entero, pero nunca sustituye al guardado sin preguntar.
 function abrirEntrega(e){
  const llave=llaveDe(e.tarea,e.alias),otro=leerTrabajo(llave),w={...nuevo(e.tarea,e.alias,llave),respuestas:e.respuestas,justificacion:e.justificacion,diseno:e.diseno,vista:e.vista};
  const seguir=x=>{activar(x);navegar("Tareas");titulo()};navegar("Tareas");
  if(!otro){seguir(w);return}
  preguntar(zona,"Ya tienes guardado un trabajo de «"+e.tarea.titulo+"» como "+quien(e.alias)+", "+hace(otro.guardado)+". ¿Sustituirlo por el de la copia?","Sí, usar la copia",()=>seguir(w),"No, conservar el guardado");
 }
 function recuperar(){
  let k=null;try{k=localStorage.getItem(ACTIVA)}catch{}
  const w=k&&(k===PRUEBA||k.startsWith(RAIZ+"t/"))?leerTrabajo(k):null;if(w)activar(w,true);else pintar();return !!w;
 }

 // ---- Lo que falta
 // Lo que pregunta la tarea no se enseña resuelto en la app.
 const tapado=k=>(document.body.dataset.oculta||"").split(" ").includes(k);
 const ocultas=()=>new Set((activa?.tarea.preguntas??[]).filter(p=>p.tipo==="calculo").map(p=>p.que));
 function puntos(){
  const {tarea:t,alias,respuestas}=activa,tapadas=ocultas(),suya=esSuPieza(t,estado());
  return {suya,lista:[...comprobar(t,alias,estado(),medidas(t.impresion)).map((c,i)=>({clave:"c"+i,criterio:c,texto:c.texto,ok:c.ok,ahora:!suya||c.ok===true&&["cota","opcion"].includes(c.tipo)||c.tipo==="medida"&&tapadas.has(c.que)?"":c.ahora,ir:c.tipo==="cota"||c.tipo==="opcion"?"Ir a la cota":c.tipo==="cabe"?"Ir a la impresora":"Ir al diseño"})),
   ...t.preguntas.map((p,i)=>({clave:"p"+i,pregunta:i,texto:p.texto,ok:respondida(p,respuestas[i])?true:undefined,ahora:respondida(p,respuestas[i])?"":"sin responder",ir:"Responder"}))]};
 }
 const MARCA=new Map([[true,["✓","Hecho"]],[false,["✗","Falta"]],[null,["…","Calculando"]],[undefined,["○","Falta"]]]);
 function dibujarLista({suya,lista}){
  const ul=el("ul",{clase:"faltas"},lista.map(x=>{const [signo,leido]=MARCA.get(x.ok);
   return el("li",{"data-ok":String(x.ok)},el("span",{clase:"marca",role:"img","aria-label":leido,texto:signo}),el("span",{},junto(x.texto),x.ahora&&el("small",{texto:(x.criterio&&x.ok!==null&&/^[\d-]/.test(x.ahora)?"ahora ":"")+junto(x.ahora)})),
    (x.criterio?x.ok===false&&suya:x.ok!==true)?boton(x.ir,()=>x.criterio?irA(x.criterio):responder(x.pregunta),{"data-foco":x.clave,"aria-label":x.ir+": "+x.texto}):null)}));
  return [...(suya?[]:[el("div",{clase:"aviso-cota"},el("p",{texto:"La pieza abierta no es la de la tarea, que es «"+nombrePieza(activa.tarea)+"»."}),boton("Volver a la pieza de la tarea",()=>ponerDiseno(inicial(activa.tarea),true),{"data-foco":"pieza"}))]),ul,...(activa.tarea.impresion?[el("p",{clase:"nota",texto:junto("La masa se calcula con "+decirImpresion(activa.tarea.impresion)+", aunque tú pongas otros ajustes.")})]:[])];
 }
 // Si con sus ajustes salen otros gramos, se dice al lado cuántos cuentan. Donde la tarea esconde los gramos, no se dice nada.
 function gramos(){
  const t=activa?.tarea,p=t?.impresion,sirve=p&&t.criterios.some(c=>c.que==="masa")&&!tapado("masa")&&esSuPieza(t,estado()),x=sirve?medidas(p)?.masa:undefined;
  const dice=x!==undefined&&!(Math.abs(medidas().masa-x)<.05)?junto("Para la tarea cuentan "+num(Math.round(x*100)/100)+" g: la masa se calcula con lo que fija ella."):"";
  for(const n of document.querySelectorAll("[data-masa-tarea]")){n.hidden=!dice;if(n.textContent!==dice)n.textContent=dice}
 }
 const resumen=lista=>{const f=lista.filter(x=>x.ok!==true).length;return f?"Te falta: "+f+" de "+lista.length:"Todo hecho: "+lista.length+" de "+lista.length};
 // Se llama con cada cambio de la pieza. Solo se redibuja si cambia lo que se ve, para no perder el foco.
 function cambiado(){
  gramos();if(!activa){barra.hidden=true;return}
  // Un cambio en un texto no altera la lista, pero sí deja vieja la entrega descargada.
  if(document.getElementById("tarea-entrega")?.childElementCount)prepararEntrega();
  const p=puntos(),x=JSON.stringify([activa.llave,p]);if(x===pintada)return;pintada=x;
  for(const caja of [barra.querySelector(".lista"),document.getElementById("tarea-lista")]){if(!caja)continue;const f=caja.contains(document.activeElement)&&document.activeElement.dataset.foco;caja.replaceChildren(...dibujarLista(p));if(f)(caja.querySelector('[data-foco="'+f+'"]')??caja.querySelector("button")??barra.querySelector("summary")).focus()}
  for(const n of [barra.querySelector(".cuenta"),document.getElementById("tarea-cuenta")])if(n&&n.textContent!==resumen(p.lista))n.textContent=resumen(p.lista);
  const f=p.lista.filter(x=>x.ok!==true).length;cuenta.textContent=f===1?"Falta 1":f?"Faltan "+f:"Hecho ✓";cuenta.setAttribute("aria-label",cuenta.textContent+". Ver la lista de la tarea");
 }
 function responder(i){navegar("Tareas");const n=zona.querySelector('[data-pregunta="'+i+'"]');n?.scrollIntoView({block:"center"});n?.querySelector("input,textarea")?.focus({preventScroll:true})}

 // ---- Pantallas
 function pintar(){
  pintada="";zona.replaceChildren(...(pendiente?pantallaAlias():activa?pantallaTarea():pantallaInicio()));
  docente.hidden=!!(activa||pendiente);barra.hidden=!activa;cuenta.hidden=!activa;if(activa){
   // La lista empieza plegada, para que se vea la pieza. Si el alumno la abre, se recuerda en su tarea.
   let abierta=false;try{abierta=localStorage.getItem(LISTA)===activa.llave}catch{}
   barra.replaceChildren(el("details",{open:abierta,ontoggle(){try{if(this.open&&activa)localStorage.setItem(LISTA,activa.llave);else localStorage.removeItem(LISTA)}catch{}}},el("summary",{},el("strong",{texto:(enPrueba()?"Prueba · ":"")+activa.tarea.titulo})," · "+quien(activa.alias)+" · ",el("span",{clase:"cuenta",role:"status"})),el("div",{clase:"lista"})),boton("Ver la tarea y entregar",()=>{navegar("Tareas");titulo()}));
   cambiado();cuando();
  }else gramos();
 }
 const archivo=texto=>el("label",{clase:"button"},texto,el("input",{type:"file",id:"tarea-archivo-alumno",accept:".json,.pdf,application/json,application/pdf",hidden:true,onchange:async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;const m=document.getElementById("tarea-aviso");try{if(m)m.textContent="";await abrirArchivo(f)}catch(err){const n=document.getElementById("tarea-aviso");if(n)n.textContent=err.message}}}));
 function guardados(filtro,texto){
  const l=trabajos().filter(filtro);if(!l.length)return [];
  return [el("h3",{texto}),el("ul",{clase:"guardados"},l.map(w=>{const li=el("li",{},el("span",{},el("strong",{texto:w.tarea.titulo}),el("small",{texto:quien(w.alias)+" · guardado "+hace(w.guardado)})),boton("Seguir",()=>seguir(w),{clase:"primary","aria-label":"Seguir «"+w.tarea.titulo+"» como "+quien(w.alias)}),
   boton("Borrar",()=>preguntar(li,"Se borra de este equipo el trabajo de "+quien(w.alias)+". No se puede deshacer.","Sí, borrar",()=>{try{localStorage.removeItem(w.llave)}catch{}pintar();titulo()}),{"aria-label":"Borrar «"+w.tarea.titulo+"» de "+quien(w.alias)}));return li}))];
 }
 // Lo que no se entiende: en la tarea abierta, lo suyo; fuera, todo, también lo que sigue en su sitio.
 const suyos=()=>apartados(k=>k===activa.llave);
 function sinEntender(){
  if(activa)return avisoApartado(suyos(),{id:"tarea-apartado",archivo:"trabajo",save,luego:()=>{pintar();titulo()},texto:"Algo de lo que tenías guardado en esta tarea no se ha podido leer. Está apartado, sin borrar: descárgalo y enséñaselo a tu profesor."});
  const l=apartados(k=>k.startsWith(RAIZ+"t/"));try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(RAIZ+"t/")&&!leerTrabajo(k))l.push({en:k,llave:k,dato:localStorage.getItem(k)})}}catch{}
  const de=[...new Set(l.map(x=>"el del "+quien(x.llave.split("/").slice(3).join("/"))))],n=l.length;
  return avisoApartado(l,{id:"tarea-apartado",archivo:"trabajo",save,luego:()=>{pintar();titulo()},texto:"Hay "+n+(n===1?" trabajo guardado":" trabajos guardados")+" que esta versión no entiende: "+(de.length>1?de.slice(0,-1).join(", ")+" y "+de.at(-1):de[0])+". No se "+(n===1?"ha":"han")+" borrado."});
 }
 // La lista puede ser de antes de lo último que se ha escrito en otra pestaña.
 function seguir(w){const x=leerTrabajo(w.llave);if(x)activar(x);else{pintar();document.getElementById("tarea-aviso").textContent="Ese trabajo ya no está: se ha borrado en otra pestaña."}titulo()}
 function pantallaInicio(){
  return [el("h2",{texto:"Hacer una tarea"}),el("p",{texto:"Abre el enlace o escanea el QR que te dé tu profesor. Si te ha dado un archivo, o quieres seguir desde una entrega tuya, ábrelo aquí."}),el("div",{clase:"actions"},archivo("Abrir archivo")),el("p",{id:"tarea-aviso",role:"status"}),...guardados(()=>true,"Guardadas en este equipo"),sinEntender()].filter(Boolean);
 }
 function pantallaAlias(){
  const t=pendiente,error=el("small",{id:"tarea-alias-error",clase:"field-error",role:"alert"}),campo=el("input",{id:"tarea-alias",maxLength:30,autocomplete:"off",autocapitalize:"none",spellcheck:false,"aria-describedby":"tarea-alias-ayuda tarea-alias-error"});
  return [el("h2",{texto:t.titulo}),el("p",{texto:nombrePieza(t)+(t.fecha?" · hasta el "+fechaLarga(t.fecha):"")}),...guardados(w=>huella(w.tarea)===huella(t),"Sigue donde lo dejaste"),
   el("form",{onsubmit(e){e.preventDefault();try{empezar(t,leerAlias(campo.value))}catch(err){error.textContent=err.message;campo.setAttribute("aria-invalid","true");campo.focus()}}},
    el("label",{for:"tarea-alias",texto:"Tu número de lista o un alias"}),el("small",{id:"tarea-alias-ayuda",texto:"No escribas tu nombre. Con el mismo número tendrás los mismos datos en cualquier dispositivo."}),campo,error,
    el("div",{clase:"actions"},el("button",{type:"submit",clase:"primary",texto:"Empezar"}),boton("Cancelar",()=>{pendiente=null;history.replaceState(null,"",location.pathname+location.search);pintar();titulo()}))),el("p",{id:"tarea-aviso",role:"status"})];
 }
 function preguntaDe(p,i){
  const r=activa.respuestas[i],id="tarea-r"+i,poner=v=>{activa.respuestas[i]=v===""?null:v;escribir();cambiado()};
  if(p.tipo==="opcion")return el("fieldset",{"data-pregunta":i},el("legend",{texto:(i+1)+". "+p.texto}),p.opciones.map((o,k)=>el("label",{clase:"marcar"},el("input",{type:"radio",name:id,checked:r===k,onchange:()=>poner(k)})," "+o)));
  if(p.tipo==="calculo"){const mal=el("small",{id:id+"-mal",clase:"field-error"}),ver=v=>{const x=v.trim()!==""&&!respondida(p,v);mal.textContent=x?"Escribe solo el número, por ejemplo 12,5.":"";return x};
   const campo=el("input",{id,inputMode:"decimal",autocomplete:"off",maxLength:30,value:r??"","aria-describedby":id+"-mal",oninput(){poner(this.value)},onchange(){this.toggleAttribute("aria-invalid",false);if(ver(this.value))this.setAttribute("aria-invalid","true")}});
   return el("div",{"data-pregunta":i},el("label",{for:id,texto:(i+1)+". "+p.texto}),el("span",{clase:"con-unidad"},campo,el("span",{texto:MEDIDAS[p.que].unidad})),mal)}
  return el("div",{"data-pregunta":i},el("label",{for:id,texto:(i+1)+". "+p.texto}),el("textarea",{id,maxLength:TOPE.respuesta,value:r??"",oninput(){poner(this.value)}}));
 }
 function pantallaTarea(){
  const {tarea:t,alias}=activa,pie=el("div",{id:"tarea-salida"});
  return [el("h2",{texto:(enPrueba()?"Prueba · ":"")+t.titulo+" · "+quien(alias)}),el("p",{texto:nombrePieza(t)+(t.fecha?" · hasta el "+fechaLarga(t.fecha):"")}),el("p",{clase:"enunciado",texto:t.enunciado}),
   sinEntender()??"",el("div",{clase:"cabeza-tarea"},el("h3",{id:"tarea-cuenta"}),el("small",{id:"tarea-guardado"})),el("div",{id:"tarea-lista"}),el("div",{clase:"actions"},boton("Ir al diseño",()=>{navegar("Diseño");window.scrollTo(0,0)},{id:"tarea-ir"})),
   ...(t.preguntas.length?[el("h3",{texto:"Preguntas"}),...t.preguntas.map(preguntaDe)]:[]),
   el("h3",{},el("label",{for:"tarea-justificacion",texto:"Justificación"})),el("small",{id:"tarea-justificacion-ayuda",texto:"Explica por qué has elegido estas medidas y esta postura de impresión. La lee tu profesor."}),
   el("textarea",{id:"tarea-justificacion","aria-describedby":"tarea-justificacion-ayuda",maxLength:TOPE.respuesta,value:activa.justificacion,oninput(){activa.justificacion=this.value;escribir();cambiado()}}),
   el("div",{clase:"actions"},boton("Entregar",()=>{prepararEntrega();document.querySelector("#tarea-entrega button")?.focus()},{id:"tarea-entregar",clase:"primary"})),el("div",{id:"tarea-entrega"}),el("p",{id:"tarea-aviso",role:"status"}),el("div",{id:"tarea-resuelta"}),
   el("p",{clase:"nota",texto:"Tu trabajo está solo en este navegador. Safari puede borrarlo si pasas siete días sin abrir esta página. La entrega también es tu copia: descárgala y ábrela en «Tareas» para seguir, aquí o en otro dispositivo."}),
   el("div",{clase:"actions"},boton(enPrueba()?"Salir de la prueba":"Salir de la tarea",()=>salir(false),{id:"tarea-salir"}),!enPrueba()&&boton("Borrar mi trabajo de este equipo",()=>preguntar(pie,"Se borran tus respuestas y tu pieza de este equipo."+(suyos().length?" También se borra lo apartado.":"")+" No se puede deshacer.","Sí, borrar",()=>salir(true)),{id:"tarea-borrar"})),pie];
 }

 // ---- Entregar
 function prepararEntrega(){
  const caja=document.getElementById("tarea-entrega"),{lista}=puntos(),faltan=lista.filter(x=>x.ok!==true),puede=listo()&&!lista.some(x=>x.ok===null),foco=caja.contains(document.activeElement),nombre=nombreEntrega(activa.tarea,activa.alias),e=activa.entregada;
  caja.className="entrega";
  caja.replaceChildren(el("p",{},el("strong",{texto:nombre})),el("p",{texto:SUBIR}),
   faltan.length&&puede?el("div",{clase:"aviso-cota"},el("p",{texto:"Aún te "+(faltan.length===1?"falta 1 cosa":"faltan "+faltan.length+" cosas")+". Puedes entregar así."}),el("ul",{},faltan.map(x=>el("li",{texto:junto(x.texto)})))):"",
   e?el("p",{texto:"Descargada "+hace(e.fecha)+(puede&&e.firma!==firma()?". Has hecho cambios después: descárgala otra vez y vuelve a subirla.":".")}):"",
   el("div",{clase:"actions"},boton(puede?"Descargar":"Calculando la pieza…",descargar,{clase:"primary",id:"tarea-descargar",disabled:!puede}),
   e&&activa.tarea.solucion?boton("Ver la solución",solucion,{id:"tarea-ver-solucion"}):""),e&&activa.tarea.solucion&&!activa.vista?el("small",{texto:"Si entregas otra vez después de verla, la entrega lo dirá."}):"");
  if(foco)caja.querySelector("button:not(:disabled)")?.focus();
 }
 async function descargar(){
  const aviso=document.getElementById("tarea-aviso");
  try{
   const {tarea,alias,respuestas,justificacion,vista}=activa,diseno=estado(),criterios=comprobar(tarea,alias,diseno,medidas(tarea.impresion));
   const e=montar({tarea,alias,respuestas,justificacion,diseno,vista,resultado:criterios.map(c=>c.ok)});
   save(pdfEntrega(e,criterios,foto()),nombreEntrega(tarea,alias));
   activa.entregada={fecha:Date.now(),firma:firma()};escribir();prepararEntrega();aviso.textContent="Entrega descargada.";
  }catch(err){aviso.textContent=err.message}
 }
 function solucion(){
  activa.vista=true;escribir();prepararEntrega();const {tarea:t,alias,respuestas}=activa,m=medidas(t.impresion);
  const h=el("h3",{texto:"Solución",tabIndex:-1});
  document.getElementById("tarea-resuelta").replaceChildren(h,el("ul",{clase:"faltas"},comprobar(t,alias,estado(),m).map(c=>el("li",{"data-ok":String(c.ok)},el("span",{clase:"marca",role:"img","aria-label":c.ok?"Bien":"Mal",texto:c.ok?"✓":"✗"}),el("span",{},junto(c.texto),c.ahora&&el("small",{texto:"tu pieza: "+junto(c.ahora)})))),
   corregir(t,respuestas,m).map((c,i)=>{const p=t.preguntas[i];return el("li",{"data-ok":String(c.ok)},el("span",{clase:"marca",role:"img","aria-label":c.ok===null?"La revisa tu profesor":c.ok?"Bien":"Mal",texto:c.ok===null?"○":c.ok?"✓":"✗"}),el("span",{},p.texto,el("small",{texto:p.tipo==="abierta"?"La puntúa tu profesor.":c.esperado?"Respuesta: "+c.esperado+"."+(p.porque?" "+p.porque:""):"La corrige tu profesor."})))})));
  h.focus();
 }
 // La cuenta de la barra ya se ve en la página: allí la barra se esconde.
 const avisar=x=>{navegar("Tareas");document.getElementById("tarea-aviso").textContent=x};
 return {avisar,recuperar,abrirTarea,abrirEntrega,cambiado,abierta(nombre){barra.hidden=!activa||nombre==="Tareas";if(nombre==="Tareas"&&!activa&&!pendiente)pintar()},
  guardarDiseno(s){if(!activa)return false;activa.diseno=s;if(!trayendo)escribir();cambiado();return true},salir(){if(activa)salir(false)},get activa(){return !!activa},get ocupada(){return !!pendiente||editor.open||aula.ocupada}};
}
