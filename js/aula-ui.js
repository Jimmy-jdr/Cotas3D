import {el,boton,preguntar} from "./dom.js";
import {num} from "./error-cota.js";
import {createView} from "./view.js";
import {fechaLarga,nombreCorto,nombrePDF} from "./entrega.js";
import {decir,huella,nombrar,nombrePieza,quien,valores} from "./tarea.js";
import {LIMITE,anadir,cantidad,csvNotas,cuentaDe,escribirCopia,evaluar,filasDe,leerCarga,leerClase,leerCopia,llaveTabla,pdfComentarios,seguimiento,tablaNueva,tareaDeEntregas,versiones,vigente,zipComentarios} from "./aula.js";
import {abrirBase} from "./aula-base.js";
import {SinMotor,reconstructor} from "./reconstruir.js";
// Pantalla «Corregir» del profesor. Las cuentas están en aula.js; aquí solo se enseñan, se piden y se guardan.
const VISTA="Cotas3D-aula",junto=x=>x.replace(/(\d) (?=(?:mm|g|cm³)(?!\w))/g,"$1\u00a0"),pausa=()=>new Promise(r=>setTimeout(r));
const fechaHora=f=>f?new Date(f).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short"}):"sin fecha",mayuscula=x=>x[0].toUpperCase()+x.slice(1);
const MARCA=new Map([[true,["✓","Bien"]],[false,["✗","Mal"]],[null,["○","Sin comprobar"]]]);
export function panelAula({host,save}){
 let base=null,bd=null,clase="",h="",abierta=null,pendientes=new Map(),malos=[],trabajando=false,parado=false,callado=false,vieja=false,vista=null,turno=0,arranque=null;
 const taller=reconstructor(),$=id=>document.getElementById(id);
 const recordar=x=>{try{localStorage.setItem(VISTA,JSON.stringify({...recordado(),...x}))}catch{}};
 function recordado(){try{const v=JSON.parse(localStorage.getItem(VISTA));return v&&typeof v==="object"?v:{}}catch{return {}}}
 const decirlo=x=>{$("aula-mensaje").textContent=x};
 const campo=(texto,control,ayuda)=>el("label",{},texto,control,ayuda&&el("small",{texto:ayuda}));
 const archivos=(texto,hacer,p={},clase="button")=>el("label",{clase},texto,el("input",{type:"file",hidden:true,...p,onchange:e=>{const l=[...e.target.files];e.target.value="";if(l.length)hacer(l)}}));

 // ---- Estado
 const laClase=()=>base.clases.get(clase),laTarea=()=>base.tareas.get(h)?.tarea,tablaDe=(c,k)=>base.tablas.get(llaveTabla(c,k));
 // Al cambiar de clase se sigue en la misma tarea si tiene entregas; si no, en la última que se cargó allí.
 const tareaEn=(c,k)=>tablaDe(c,k)?.entregas.length?k:[...base.tablas.values()].filter(b=>b.clase===c&&b.entregas.length).sort((a,b)=>Math.max(...b.entregas.map(x=>x.cargada))-Math.max(...a.entregas.map(x=>x.cargada)))[0]?.huella??(base.tareas.has(k)?k:[...base.tareas.values()].sort((a,b)=>b.creada-a.creada)[0]?.huella??"");
 const laTabla=()=>tablaDe(clase,h)??tablaNueva(clase,h);
 async function guardar(hacer){try{if(await hacer(bd)===false)return}catch(e){$("aula-guardado").textContent="No se ha podido guardar en este navegador. Descarga una copia de seguridad antes de cerrar la página.";$("aula-guardado").classList.add("aviso-cota")}}
 const id=()=>"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 async function leerBase(){
  base=await bd.leer();if(!base.clases.size){const c={id:id(),nombre:"Mi clase",alumnos:30};base.clases.set(c.id,c);if(!base.raros)await guardar(b=>b.clase(c))}
  const v=recordado();if(!base.clases.has(clase))clase=base.clases.has(v.clase)?v.clase:base.clases.keys().next().value;if(!base.tareas.has(h))h=tareaEn(clase,v.tarea);
 }
 // La base se abre la primera vez que hace falta.
 const abrir=()=>arranque??=(async()=>{bd=await abrirBase(()=>{vieja=true;refrescar()});await leerBase()})();
 // Otra pestaña ha guardado algo: se vuelve a leer cuando no se está haciendo nada.
 async function refrescar(){if(!vieja||trabajando||abierta||document.hidden||!host.open)return;vieja=false;await leerBase();pintar()}
 document.addEventListener("visibilitychange",()=>{if(document.hidden)escribirYa();else refrescar()});window.addEventListener("pagehide",()=>escribirYa());
 // Lo que se escribe al corregir se guarda enseguida, sin una escritura por tecla.
 let porGuardar=new Set(),reloj;
 function escribirYa(){clearTimeout(reloj);if(!porGuardar.size)return;const l=[...porGuardar];porGuardar=new Set();guardar(b=>b.tablas(l)).then(()=>{const n=$("aula-guardado-uno");if(n)n.textContent=bd.guarda?"Guardado":""})}
 function anotar(b){porGuardar.add(b);const n=$("aula-guardado-uno");if(n)n.textContent="";clearTimeout(reloj);reloj=setTimeout(escribirYa,400)}
 async function registrar(tarea,propia=true){
  await abrir();const k=huella(tarea),antes=base.tareas.get(k),r={huella:k,tarea,propia:propia||!!antes?.propia,creada:antes?.creada??Date.now()};
  if(antes?.propia&&!propia)return k;base.tareas.set(k,r);await guardar(b=>b.tarea(r));
  // La clase recién creada toma el número de alumnos de la primera tarea.
  const c=laClase();if(tarea.alumnos&&base.tareas.size===1&&!base.tablas.size&&c.alumnos!==tarea.alumnos){c.alumnos=tarea.alumnos;await guardar(b=>b.clase(c))}
  if(!tablaDe(clase,h)?.entregas.length)h=k;return k;
 }

 const puedo=()=>{if(trabajando)decirlo("Espera a que termine, o pulsa «Parar».");return !trabajando};
 // Deja de rehacer piezas sin decir nada: lo usa lo que borra o sustituye los datos.
 const callar=()=>{parado=callado=true;taller.parar()};

 // ---- Cargar
 async function dejarEn(entregas,cuando){
  const nuevas=new Map();let repetidas=0;
  for(const e of entregas){const k=huella(e.tarea);let b=tablaDe(clase,k);if(!b){b=tablaNueva(clase,k);base.tablas.set(llaveTabla(clase,k),b)}
   if(b.entregas.length>=LIMITE.versiones)throw Error("Esta tabla ya tiene "+LIMITE.versiones+" entregas. Crea otra clase.");
   if(anadir(base.tareas.get(k).tarea,b,e,cuando))nuevas.set(k,(nuevas.get(k)??0)+1);else repetidas++}
  if(nuevas.size)await guardar(b=>b.tablas([...nuevas.keys()].map(k=>tablaDe(clase,k))));
  return {nuevas,repetidas};
 }
 function contar({nuevas,repetidas},antes){
  const l=[],aqui=nuevas.get(h)??0,total=[...nuevas.values()].reduce((a,b)=>a+b,0);
  if(total)l.push(cantidad(total,"entrega nueva","entregas nuevas")+".");
  for(const [k,n] of nuevas)if(k!==h)l.push((n===1?"1 es":n+" son")+" de «"+base.tareas.get(k).tarea.titulo+"»"+(aqui||antes?" y "+(n===1?"está":"están")+" en su tabla":"")+".");
  if(repetidas)l.push(cantidad(repetidas,"ya estaba cargada","ya estaban cargadas")+": no "+(repetidas===1?"cambia":"cambian")+" nada.");return l;
 }
 async function cargar(lista){
  if(!puedo())return;trabajando=true;cerrarDetalle();ocupar("Leyendo archivos…");
  const cuenta={archivos:0,bytes:0},entregas=[],copias=[],cuando=Date.now(),antesTarea=h,antesMalos=malos.length;let leidos=0;
  const malo=x=>{if(!malos.some(y=>y.nombre===x.nombre&&y.mensaje===x.mensaje))malos.push({nombre:x.nombre,mensaje:x.mensaje})};
  try{
   for(const {nombre,archivo} of lista){
    let bytes;try{if(archivo.size>LIMITE.zip)throw 0;bytes=new Uint8Array(await archivo.arrayBuffer())}catch(e){malo({nombre,mensaje:e===0?"El archivo supera 200 MB.":"No se ha podido leer el archivo."});continue}
    for(const x of leerCarga([{nombre,bytes}],cuenta)){if(x.entrega)entregas.push(x.entrega);else if(x.tarea)copias.push(x.tarea);else malo(x);if(++leidos%5===0){ocupar("Leyendo archivos… "+leidos);await pausa()}}
   }
   for(const t of copias)await registrar(t);
   for(const e of entregas){const k=huella(e.tarea);if(!base.tareas.has(k))pendientes.set(k,[...pendientes.get(k)??[],e])}
   // Las que esperaban la copia del profesor se colocan en cuanto llega.
   const listas=entregas.filter(e=>base.tareas.has(huella(e.tarea)));for(const [k,l] of pendientes)if(base.tareas.has(k)){listas.push(...l);pendientes.delete(k)}
   const r=await dejarEn(listas,cuando),l=[];
   if(r.nuevas.size&&!r.nuevas.get(h))h=[...r.nuevas].sort((a,b)=>b[1]-a[1])[0][0];else if(!r.nuevas.size&&copias.length)h=huella(copias.at(-1));
   l.push(...contar(r,antesTarea));if(copias.length)l.push(copias.length===1?"Tarea abierta: «"+copias[0].titulo+"».":copias.length+" tareas abiertas.");
   if(copias.length&&pendientes.size)l.push("Esa copia no es la tarea de las entregas que esperan. Quizá la cambiaste después de repartirla.");
   if(malos.length>antesMalos)l.push(cantidad(malos.length-antesMalos,"archivo no se ha podido usar","archivos no se han podido usar")+".");
   if(!l.length&&!pendientes.size)l.push("No hay ninguna entrega en lo que has elegido.");
   mostrar();pintar();decirlo(l.join(" "));
  }catch(e){pintar();decirlo(e.message)}
  finally{trabajando=false;ocupar("")}
  await rehacer();
 }
 async function usarLaQueTraen(k){
  if(!puedo())return;const l=pendientes.get(k);pendientes.delete(k);await registrar(tareaDeEntregas(l),false);h=k;const r=await dejarEn(l,Date.now());mostrar();pintar();decirlo(contar(r,k).join(" "));await rehacer();
 }
 // Una carpeta soltada (Safari descomprime el ZIP al descargarlo) se recorre entera.
 async function soltado(dt){
  const entradas=[...dt.items].map(i=>i.webkitGetAsEntry?.()).filter(Boolean),sueltos=[...dt.files].map(f=>({nombre:f.name,archivo:f}));if(!entradas.some(e=>e.isDirectory))return sueltos;
  const l=[];async function ver(e){
   if(l.length>LIMITE.archivos*3)return;if(e.isFile){l.push({nombre:e.fullPath.slice(1),archivo:await new Promise((ok,mal)=>e.file(ok,mal))});return}
   const r=e.createReader();for(;;){const x=await new Promise((ok,mal)=>r.readEntries(ok,mal));if(!x.length)return;for(const y of x)await ver(y)}
  }
  for(const e of entradas)await ver(e);return l;
 }

 // ---- Rehacer las piezas
 const sinMedir=b=>b?b.entregas.filter(x=>!x.medidas&&!x.fallo):[];
 function ocupar(texto,parar){const c=$("aula-progreso");c.replaceChildren(...(texto?[el("span",{role:"status",texto}),parar&&boton("Parar",parar,{id:"aula-parar"})].filter(Boolean):[]));c.hidden=!texto}
 async function rehacer(){
  const b=tablaDe(clase,h),impresion=laTarea()?.impresion,l=sinMedir(b);if(trabajando||!l.length)return;trabajando=true;parado=callado=false;let n=0,mensaje="",ultimo=0;
  const parar=()=>{parado=true;taller.parar()};
  for(const x of l){
   if(parado)break;const texto="Rehaciendo piezas… "+(n+1)+" de "+l.length,s=$("aula-progreso").querySelector("span");if(s&&n)s.textContent=texto;else ocupar(texto,parar);
   try{x.medidas=(await taller.construir(x.e.diseno,{impresion})).medidas}catch(e){if(e instanceof SinMotor){mensaje=parado?"":e.message;break}x.fallo=e.message.slice(0,500)}
   n++;anotar(b);if(performance.now()-ultimo>700&&!abierta){tabla();ultimo=performance.now()}
  }
  escribirYa();trabajando=false;ocupar("");if(callado)return;pintarTabla();if(mensaje)decirlo(mensaje);else if(parado)decirlo("Parado. Lo que ya estaba hecho se conserva.");
 }

 // ---- Pantalla
 function esqueleto(){
  const raton=matchMedia("(pointer:fine)").matches,zona=el("div",{id:"aula-zona",clase:"soltar"},el("p",{texto:(raton?"Arrastra aquí":"Elige")+" las entregas o el ZIP del aula virtual, sin descomprimir."}),el("div",{clase:"actions"},archivos("Elegir archivos",l=>cargar(l.map(f=>({nombre:f.name,archivo:f}))),{id:"aula-archivos",multiple:true},"button primary"),
   raton&&"webkitdirectory" in document.createElement("input")&&archivos("Elegir una carpeta",l=>cargar(l.map(f=>({nombre:f.webkitRelativePath||f.name,archivo:f}))),{id:"aula-carpeta",webkitdirectory:true})));
  zona.ondragover=e=>{e.preventDefault();zona.dataset.encima="si"};zona.ondragleave=()=>delete zona.dataset.encima;zona.ondrop=async e=>{e.preventDefault();delete zona.dataset.encima;try{cargar(await soltado(e.dataTransfer))}catch{decirlo("No se ha podido leer lo que has soltado. Usa «Elegir archivos».")}};
  cuerpo.replaceChildren(el("p",{texto:"Carga las entregas de la clase: la app rehace cada pieza, comprueba los criterios de tu tarea y propone una nota. Todo se queda en este navegador."}),
   el("div",{clase:"pinputs",id:"aula-cabecera"}),el("div",{id:"aula-nombre"}),zona,el("p",{id:"aula-mensaje",role:"status"}),el("p",{id:"aula-guardado",role:"status"}),el("div",{id:"aula-progreso",clase:"actions",hidden:true}),el("div",{id:"aula-dudas"}),el("div",{id:"aula-malos"}),
   el("div",{id:"aula-tabla"}),el("div",{id:"aula-detalle",hidden:true}),
   el("details",{id:"aula-seguimiento",ontoggle(){if(this.open)pintarSeguimiento()}},el("summary",{texto:"Seguimiento de la clase"}),el("div")),
   el("details",{id:"aula-copias",ontoggle(){if(this.open)pintarCopias()}},el("summary",{texto:"Copia de seguridad y borrado"}),el("div")));
  if(!bd.guarda){$("aula-guardado").textContent="Este navegador no deja guardar. Puedes corregir, pero descarga las notas y una copia antes de cerrar la página.";$("aula-guardado").classList.add("aviso-cota")}
  else if(base.raros)$("aula-guardado").textContent="Hay "+cantidad(base.raros,"dato guardado que esta versión no entiende. No se ha borrado.","datos guardados que esta versión no entiende. No se han borrado.");
 }
 const cuerpo=el("div");host.append(el("summary",{texto:"Para el profesorado: corregir entregas"}),cuerpo);
 host.addEventListener("toggle",async e=>{if(e.target!==host||!host.open)return;await abrir();if(!$("aula-zona"))esqueleto();pintar()});
 function mostrar(){host.open=true;if(!$("aula-zona"))esqueleto()}
 function pintar(){if(!$("aula-zona"))return;recordar({clase,tarea:h});cabecera();dudas();pintarTabla();if($("aula-seguimiento").open)pintarSeguimiento();if($("aula-copias").open)pintarCopias()}
 function elegir(c,k){escribirYa();clase=c;h=k;cerrarDetalle();decirlo("");pintar()}
 function pedirNombre(texto,valor,hacer){
  const error=el("small",{clase:"field-error",role:"alert"}),x=el("input",{id:"aula-nombre-campo",maxLength:LIMITE.clase,value:valor}),cerrar=()=>{$("aula-nombre").replaceChildren();$("aula-clase").focus()};
  const f=el("form",{clase:"pregunta",onsubmit(e){e.preventDefault();try{hacer(leerClase({id:"x",nombre:x.value,alumnos:1}).nombre);$("aula-nombre").replaceChildren()}catch{error.textContent="Escribe un nombre para la clase.";x.focus()}},onkeydown(e){if(e.key==="Escape")cerrar()}},campo(texto,x),error,el("div",{clase:"actions"},el("button",{type:"submit",clase:"primary",texto:"Guardar"}),boton("Cancelar",cerrar)));
  $("aula-nombre").replaceChildren(f);x.focus();x.select();
 }
 function cabecera(){
  const foco=$("aula-cabecera").contains(document.activeElement)&&document.activeElement.id,c=laClase(),l=[...base.clases.values()].sort((a,b)=>a.nombre.localeCompare(b.nombre,"es",{numeric:true}));
  const sc=el("select",{id:"aula-clase",onchange(){if(this.value)elegir(this.value,tareaEn(this.value,h));else{this.value=clase;pedirNombre("Nombre de la clase nueva","",async nombre=>{const n={id:id(),nombre,alumnos:30};base.clases.set(n.id,n);await guardar(b=>b.clase(n));elegir(n.id,h);$("aula-alumnos").focus()})}}},l.map(x=>new Option(x.nombre,x.id)),base.clases.size<LIMITE.clases&&new Option("+ Clase nueva…",""));sc.value=clase;
  const n=el("input",{id:"aula-alumnos",type:"number",min:1,max:999,step:1,value:c.alumnos,onchange(){const v=this.valueAsNumber;if(!(Number.isInteger(v)&&v>=1&&v<=999)){this.value=c.alumnos;decirlo("El número de alumnos va de 1 a 999.");return}c.alumnos=v;guardar(b=>b.clase(c));pintarTabla()}});
  const cuantas=r=>new Set(tablaDe(clase,r.huella)?.entregas.map(x=>x.e.alias)).size,st=el("select",{id:"aula-tarea",onchange(){elegir(clase,this.value)}},base.tareas.size?[...base.tareas.values()].sort((a,b)=>b.creada-a.creada).map(r=>new Option(r.tarea.titulo+" · "+(cuantas(r)?cantidad(cuantas(r),"entrega","entregas"):"sin entregas")+(([...base.tareas.values()].filter(x=>x.tarea.titulo===r.tarea.titulo).length>1)?" · del "+fechaHora(r.creada):""),r.huella)):new Option("Carga entregas o tu copia de la tarea",""));st.value=h;st.disabled=!base.tareas.size;
  $("aula-cabecera").replaceChildren(campo("Clase",sc),campo("Alumnos: del 1 al…",n),campo("Tarea",st),el("div",{clase:"actions"},boton("Cambiar nombre",()=>pedirNombre("Nombre de la clase",c.nombre,nombre=>{c.nombre=nombre;guardar(b=>b.clase(c));pintar();$("aula-clase").focus()}),{id:"aula-renombrar","aria-label":"Cambiar el nombre de la clase"})));
  if(foco)$(foco)?.focus();
 }
 function dudas(){
  $("aula-dudas").replaceChildren(...[...pendientes].map(([k,l])=>el("div",{clase:"pregunta",role:"group","data-duda":k},el("p",{texto:(l.length===1?"1 entrega es":l.length+" entregas son")+" de una tarea que no está en este navegador: «"+l[0].tarea.titulo+"». Abre tu copia del profesor para corregir con ella."}),
   el("div",{clase:"actions"},archivos("Abrir mi copia",f=>cargar(f.map(x=>({nombre:x.name,archivo:x}))),{accept:".json,application/json"},"button primary"),boton("Usar la que traen las entregas",()=>usarLaQueTraen(k),{"data-usar":k}),boton("Descartar",()=>{pendientes.delete(k);dudas()})),
   el("small",{texto:"Si usas la que traen, comprueba antes que pide lo mismo que la tuya."}))));
  $("aula-malos").replaceChildren(...(malos.length?[el("div",{clase:"aviso-cota"},el("p",{},el("strong",{texto:malos.length===1?"Un archivo no se ha podido usar":malos.length+" archivos no se han podido usar"})),el("ul",{},malos.map(x=>el("li",{},el("strong",{texto:x.nombre.split("/").slice(-2).join(" / ")}),": "+x.mensaje))),
   el("small",{texto:"Pide que la repitan. Esta lista no se guarda ni se exporta, porque puede llevar nombres."}),el("div",{clase:"actions"},boton("Quitar la lista",()=>{malos=[];dudas()},{id:"aula-quitar-malos"})))]:[]));
 }
 const celda=(rol,contenido,p={})=>el(rol==="cell"?"td":"th",{role:rol,...(rol==="cell"?{}:{scope:rol==="rowheader"?"row":"col"}),...p},contenido);
 const cabezas=l=>el("thead",{role:"rowgroup"},el("tr",{role:"row"},l.map(x=>celda("columnheader",x))));
 // En pantallas estrechas cada fila se parte en líneas; los «role» mantienen la tabla para los lectores de pantalla.
 function tabla(){
  const t=laTarea(),caja=$("aula-tabla"),foco=caja.contains(document.activeElement)&&document.activeElement.dataset.foco;
  if(!t){caja.replaceChildren();return []}
  const filas=filasDe(t,laClase(),laTabla()),hay=filas.filter(f=>f.x),r=base.tareas.get(h),faltan=sinMedir(tablaDe(clase,h)).length;
  caja.replaceChildren(...[el("div",{clase:"cabeza-tarea"},el("h3",{texto:t.titulo}),el("span",{id:"aula-cuenta",texto:hay.length?cantidad(hay.length,"entrega","entregas")+(filas.length>hay.length?" · "+(filas.length-hay.length===1?"falta 1":"faltan "+(filas.length-hay.length)):""):"Sin entregas"})),
   !r.propia&&el("p",{clase:"aviso-cota",texto:"Esta tarea sale de las entregas, no de tu copia. Mira qué pide antes de fiarte de las notas."}),
   el("details",{id:"aula-pide",open:!!$("aula-pide")?.open},el("summary",{texto:"Qué pide la tarea"}),el("div",{},el("p",{texto:nombrePieza(t)+(t.fecha?" · hasta el "+fechaLarga(t.fecha):"")}),el("p",{clase:"enunciado",texto:t.enunciado}),el("ul",{},t.criterios.map(c=>{const v=valores(c);return el("li",{texto:junto((v?nombrar(t,c)+": de "+num(c.min)+" a "+num(c.max)+", distinto por alumno":decir(t,c,c.valor))+" · "+num(c.puntos)+(c.puntos===1?" punto":" puntos"))})}),t.preguntas.map(p=>el("li",{texto:p.texto+(p.tipo==="opcion"?" · Correcta: "+(p.correcta===undefined?"no se sabe":p.opciones[p.correcta]):"")+" · "+num(p.puntos)+(p.puntos===1?" punto":" puntos")}))))),
   ...(hay.length?[el("table",{role:"table","aria-label":"Notas de «"+t.titulo+"»"},cabezas(["Alias","Entrega","Criterios","Nota","Avisos"]),el("tbody",{role:"rowgroup"},filas.map(f=>el("tr",{role:"row","data-alias":f.alias,"data-hay":f.x?"si":"no"},
    celda("rowheader",f.x?boton(f.alias,()=>ver(f.alias),{"data-foco":f.alias,"aria-label":"Abrir la entrega de "+quien(f.alias)}):f.alias),celda("cell",f.x?"sí":"no",{clase:"c-entrega"}),celda("cell",f.x?!f.ev.medida?"…":f.ev.cumplidos+" de "+f.ev.criterios:"",{clase:"c-criterios"}),celda("cell",f.x&&f.ev.medida&&f.ev.nota!==null?num(f.ev.nota):"",{clase:"c-nota"}),
    celda("cell",f.avisos.length?el("ul",{},f.avisos.map(a=>el("li",{"data-aviso":a.tipo,texto:a.texto}))):"",{clase:"c-avisos"}))))),
    el("p",{clase:"nota",texto:"Un aviso no es una acusación: decides tú. Toca un alias para ver su pieza y poner puntos."}),
    el("div",{clase:"actions"},faltan>0&&!trabajando&&boton("Rehacer "+(faltan===1?"la pieza que falta":"las "+faltan+" piezas que faltan"),rehacer,{id:"aula-rehacer",clase:"primary"}),boton("Notas en CSV",notas,{id:"aula-csv"}),boton("Comentarios en PDF",comentarios,{id:"aula-pdf"}))]
   :[el("p",{texto:"Aún no hay entregas de esta tarea en «"+laClase().nombre+"»."})])].filter(Boolean));
  if(foco)caja.querySelector('[data-foco="'+foco+'"]')?.focus({preventScroll:true});return filas;
 }
 function pintarTabla(){if(abierta){if(vigente(laTabla(),abierta))return;cerrarDetalle()}tabla()}

 // ---- Exportar
 const quedan=filas=>{const n=filas.filter(f=>f.x&&(!f.ev.medida||f.ev.filas.some(q=>q.falta))).length;return n?" Ojo: "+(n===1?"1 entrega tiene":n+" entregas tienen")+" algo sin valorar, y su nota no lo cuenta.":""};
 function notas(){const t=laTarea(),filas=filasDe(t,laClase(),laTabla());save(new Blob([csvNotas(t,filas)],{type:"text/csv;charset=utf-8"}),"notas-"+nombreCorto(laClase().nombre)+"-"+nombreCorto(t.titulo)+".csv");decirlo("Notas descargadas."+quedan(filas))}
 async function comentarios(){const t=laTarea(),filas=filasDe(t,laClase(),laTabla());save(await zipComentarios(t,filas),"comentarios-"+nombreCorto(laClase().nombre)+"-"+nombreCorto(t.titulo)+".zip");decirlo("Un PDF por alumno, dentro de un ZIP. Los avisos no salen."+quedan(filas))}

 // ---- Una entrega
 function cerrarDetalle(foco){
  if(!abierta)return;escribirYa();const a=abierta;abierta=null;turno++;$("aula-detalle").hidden=true;$("aula-detalle").replaceChildren();$("aula-tabla").hidden=false;$("aula-zona").hidden=false;$("aula-cabecera").hidden=false;
  if(foco){tabla();const b=$("aula-tabla").querySelector('[data-foco="'+a+'"]');b?.focus({preventScroll:true});b?.scrollIntoView({block:"center"})}
 }
 function ver(a){
  escribirYa();abierta=a;const mio=++turno,t=laTarea(),b=tablaDe(clase,h),hechas=filasDe(t,laClase(),b).filter(f=>f.x),i=hechas.findIndex(f=>f.alias===a),fila=hechas[i],{x}=fila,todas=versiones(b,a),caja=$("aula-detalle");
  $("aula-tabla").hidden=true;$("aula-zona").hidden=true;$("aula-cabecera").hidden=true;caja.hidden=false;decirlo("");
  const titulo=el("h3",{texto:mayuscula(quien(a)),tabIndex:-1}),lienzo=vista?.host??el("div",{clase:"aula-vista",role:"img","aria-label":"Pieza entregada, en 3D"}),pie=el("p",{id:"aula-pieza",clase:"nota",role:"status",texto:"Rehaciendo la pieza…"}),placas=el("div",{clase:"actions",hidden:true});
  const mover=(n,texto,etiqueta,k)=>boton(texto,()=>{ver(hechas[n].alias);$(k)?.focus()},{id:k,"aria-label":etiqueta,disabled:!hechas[n]});
  const avisos=el("ul",{clase:"aula-avisos"}),resumen=el("p",{id:"aula-suma"}),nota=el("input",{id:"aula-nota",type:"number",inputMode:"decimal",step:"any",min:0,max:10,value:x.nota??"","aria-describedby":"aula-suma aula-nota-mal"}),notaMal=el("small",{id:"aula-nota-mal",clase:"field-error"});
  const filas=x.puntos.map((_,k)=>filaPuntos(k));
  function leerNumero(n,max,mal){const v=n.valueAsNumber,vacio=n.value===""&&!n.validity.badInput,vale=vacio||v>=0&&v<=max;n.toggleAttribute("aria-invalid",false);if(!vale)n.setAttribute("aria-invalid","true");mal.textContent=vale?"":"De 0 a "+num(max)+".";return vale?vacio?null:Math.round(v*100)/100:undefined}
  nota.oninput=()=>{const v=leerNumero(nota,10,notaMal);if(v===undefined)return;x.nota=v;anotar(b);sumar()};
  function filaPuntos(k){
   const max=[...t.criterios,...t.preguntas][k].puntos,mal=el("small",{id:"aula-mal"+k,clase:"field-error"}),n=el("input",{id:"aula-p"+k,type:"number",inputMode:"decimal",step:"any",min:0,max,"aria-describedby":"aula-mal"+k});
   const marca=el("span",{clase:"marca",role:"img"}),nombre=celda("rowheader",""),pide=celda("cell","",{"data-que":"Esperado"}),tiene=celda("cell","",{"data-que":"Entregado"}),tr=el("tr",{role:"row"},celda("cell",marca,{clase:"c-marca"}),nombre,pide,tiene,celda("cell",[el("span",{clase:"con-unidad"},n,el("span",{texto:"/ "+num(max)})),mal],{clase:"c-puntos"}));
   n.oninput=()=>{const v=leerNumero(n,max,mal);if(v===undefined)return;const f=evaluar(t,x).filas[k];x.puntos[k]=v===null||v===f.propuesta&&f.ok!==null?null:v;anotar(b);sumar()};
   return {tr,poner(f,forzar){const [signo,leido]=MARCA.get(f.ok);tr.dataset.ok=String(f.ok);marca.textContent=f.pregunta==="abierta"&&f.ok===null?"":signo;marca.setAttribute("aria-label",f.pregunta==="abierta"&&f.ok===null?"La valoras tú":leido);nombre.textContent=f.nombre;pide.textContent=junto(f.esperado);tiene.textContent=junto(f.entregado);tr.classList.toggle("larga",f.pregunta==="abierta");n.setAttribute("aria-label","Puntos de «"+f.nombre+"», de 0 a "+num(max));if(forzar||document.activeElement!==n)n.value=f.falta?"":f.valen}};
  }
  function sumar(forzar){
   const f=filasDe(t,laClase(),b).find(q=>q.alias===a),{ev}=f;ev.filas.forEach((q,k)=>filas[k].poner(q,forzar));avisos.replaceChildren(...f.avisos.map(q=>el("li",{"data-aviso":q.tipo,texto:q.texto})));avisos.hidden=!f.avisos.length;
   const sin=ev.filas.filter(q=>q.falta).length;resumen.replaceChildren(el("strong",{texto:num(ev.puntos)+" de "+num(ev.max)+" puntos. "}),"Nota propuesta: "+(ev.propuesta===null?"ninguna, la tarea no tiene puntos":num(ev.propuesta))+"."+(sin?" Falta valorar "+cantidad(sin,"apartado","apartados")+".":""));nota.placeholder=ev.propuesta===null?"":num(ev.propuesta);return ev;
  }
  const comentario=el("textarea",{id:"aula-comentario",maxLength:LIMITE.comentario,value:x.comentario,oninput(){x.comentario=this.value.replace(/\r\n?/g,"\n");anotar(b)}});
  caja.replaceChildren(...[el("div",{clase:"actions"},boton("‹ Volver a la tabla",()=>cerrarDetalle(true),{id:"aula-volver"}),mover(i-1,"‹","Entrega anterior","aula-antes"),mover(i+1,"›","Entrega siguiente","aula-despues"),el("small",{texto:(i+1)+" de "+hechas.length})),titulo,
   todas.length>1?campo("Entrega que cuenta",(()=>{const s=el("select",{id:"aula-version",onchange(){b.elegida[a]=this.value;if(this.value===todas.at(-1).id)delete b.elegida[a];anotar(b);ver(a);$("aula-version").focus()}},todas.map((v,k)=>new Option(fechaHora(v.e.fecha)+(k===todas.length-1?" · la última cargada":""),v.id)));s.value=x.id;return s})()):el("p",{clase:"nota",texto:"Entregada: "+fechaHora(x.e.fecha)}),avisos,
   el("div",{clase:"aula-dos"},el("div",{},lienzo,placas,pie),el("div",{},el("table",{role:"table",clase:"aula-puntos","aria-label":"Puntos de "+quien(a)},cabezas(["","Qué","Esperado","Entregado","Puntos"]),el("tbody",{role:"rowgroup"},filas.map(f=>f.tr))))),
   el("h4",{texto:"Justificación"}),el("p",{clase:"enunciado cita",texto:x.e.justificacion||"Sin escribir."}),el("h4",{},el("label",{for:"aula-comentario",texto:"Comentario para el alumno"})),comentario,resumen,
   el("div",{clase:"pinputs"},el("label",{},"Tu nota, de 0 a 10",nota,notaMal,el("small",{texto:"Vacía vale la propuesta."}))),el("p",{id:"aula-guardado-uno",clase:"nota",role:"status"}),
   el("div",{clase:"actions"},boton("PDF de comentarios",()=>{escribirYa();save(pdfComentarios(t,filasDe(t,laClase(),b).find(f=>f.alias===a)),nombrePDF("comentarios",t,a))},{id:"aula-pdf-uno"}),boton("Borrar esta entrega",()=>preguntar(caja,"Se borra esta entrega de "+quien(a)+", con sus puntos y tu comentario. No se puede deshacer.","Sí, borrar",()=>{b.entregas=b.entregas.filter(v=>v!==x);delete b.elegida[a];anotar(b);escribirYa();cerrarDetalle();pintar();decirlo("Entrega borrada.")}),{id:"aula-borrar-una"}))].filter(Boolean));
  const antes=sumar(true);titulo.focus({preventScroll:true});caja.scrollIntoView({block:"start"});
  // La pieza se rehace siempre al abrirla, aunque ya se hubiera medido.
  vista??={host:lienzo,...createView(lienzo)};lienzo.dataset.vacia="si";
  taller.construir(x.e.diseno,{impresion:t.impresion,antes:true,sigue:()=>turno===mio}).then(r=>{
   x.medidas=r.medidas;x.fallo="";anotar(b);if(turno!==mio)return;
   delete lienzo.dataset.vacia;vista.update(r.meshes,x.e.diseno);let p=0;const total=r.impresion.placas.length,poner=n=>{p=n;vista.colocar(r.impresion,p);placas.hidden=total<2;placas.replaceChildren(boton("Ver la placa "+((p+1)%total+1)+" de "+total,()=>poner((p+1)%total)))};poner(0);
   const m=r.medidas,d=x.e.diseno;pie.textContent=junto([m.x,m.y,m.z].map(num).join(" × ")+" mm · "+num(Math.round(m.volumen*100)/100)+" cm³"+(Number.isFinite(m.masa)?" · "+num(Math.round(m.masa*10)/10)+" g"+(t.impresion?" con lo que fija la tarea":""):"")+" · "+d.material+" · "+d.plate+"."+(m.soporte?" En naranja, lo que pide soporte.":""));
   const ahora=sumar();if(antes.medida&&ahora.propuesta!==antes.propuesta)pie.append(" Al rehacerla, la nota propuesta pasa de "+num(antes.propuesta)+" a "+num(ahora.propuesta)+".");
  }).catch(e=>{if(e instanceof SinMotor){if(turno===mio)pie.textContent=e.message;return}x.medidas=null;x.fallo=e.message.slice(0,500);anotar(b);if(turno!==mio)return;pie.textContent="La pieza no se ha podido rehacer: "+e.message;sumar()});
 }

 // ---- Seguimiento
 function pintarSeguimiento(){
  const caja=$("aula-seguimiento").querySelector("div"),s=seguimiento(laClase(),[...base.tablas.values()],base.tareas);
  if(!s.filas.length){caja.replaceChildren(el("p",{texto:"Aparecerá cuando cargues entregas en «"+laClase().nombre+"»."}));return}
  caja.replaceChildren(el("p",{clase:"nota",texto:"Sale solo de las entregas que has cargado aquí. No es un seguimiento en directo."}),el("h3",{texto:"Notas por alias"}),el("div",{clase:"desliza",tabIndex:0,role:"region","aria-label":"Notas por alias"},el("table",{},el("thead",{},el("tr",{},["Alias",...s.tareas.map(t=>t.titulo),"Media"].map(x=>el("th",{scope:"col",texto:x})))),
   el("tbody",{},s.filas.map(f=>el("tr",{},el("th",{scope:"row",texto:f.alias}),f.notas.map(n=>el("td",{texto:n===null?"—":num(n)})),el("td",{},el("strong",{texto:f.media===null?"—":num(f.media)}))))))),el("p",{clase:"nota",texto:"La media solo cuenta lo entregado."}),
   el("h3",{texto:"Lo que más falla"}),s.fallos.length?el("ol",{clase:"fallos"},s.fallos.slice(0,10).map(q=>el("li",{},el("span",{texto:q.nombre}),el("span",{texto:"falla en "+q.fallan+" de "+q.de+(q.tareas>1?", en "+q.tareas+" tareas":"")})))):el("p",{texto:"Nadie ha fallado ningún criterio."}));
 }

 // ---- Copia y borrado
 function pintarCopias(){
  const caja=$("aula-copias").querySelector("div"),v=recordado().copia,c=laClase(),t=laTarea(),b=tablaDe(clase,h),n=b?.entregas.length??0,suyas=[...base.tablas.values()].filter(x=>x.clase===clase),deTarea=[...base.tablas.values()].some(x=>x.huella===h&&x.entregas.length);
  const borrar=(texto,aviso,si,hacer,p)=>boton(texto,()=>preguntar(caja,aviso,si,async()=>{callar();escribirYa();cerrarDetalle();await hacer();pintar();decirlo("Borrado.");$("aula-copias").querySelector("summary").focus()}),p);
  const quitar=l=>{for(const x of l){base.tablas.delete(llaveTabla(x.clase,x.huella));porGuardar.delete(x)}return l.map(x=>"n/"+llaveTabla(x.clase,x.huella))};
  caja.replaceChildren(...[el("p",{texto:"Las notas están solo en este navegador. Safari puede borrarlas si pasas siete días sin abrir esta página: guarda una copia al terminar de corregir."}),el("p",{id:"aula-ultima",texto:"Última copia en este navegador: "+(Number.isFinite(v)?fechaHora(v):"ninguna")+"."}),
   el("div",{clase:"actions"},boton("Descargar copia de seguridad",()=>{escribirYa();save(new Blob([escribirCopia(base)],{type:"application/json"}),"cotas3d-aula-"+new Date().toLocaleDateString("sv-SE")+".json");recordar({copia:Date.now()});$("aula-ultima").textContent="Última copia en este navegador: "+fechaHora(Date.now())+"."},{id:"aula-copiar",clase:"primary"}),archivos("Restaurar una copia",l=>restaurar(l[0]),{id:"aula-restaurar",accept:".json,application/json"})),el("p",{id:"aula-copia-aviso",role:"status"}),
   el("h4",{texto:"Borrar"}),el("div",{clase:"actions"},n>0&&borrar("Borrar las entregas de esta tabla","Se "+(n===1?"borra 1 entrega":"borran "+n+" entregas")+" de «"+t.titulo+"» en «"+c.nombre+"», con sus notas y comentarios. No se puede deshacer.","Sí, borrar",()=>guardar(q=>q.borrar(quitar([b]))),{id:"aula-borrar-tabla"}),
    t&&!deTarea&&borrar("Quitar esta tarea de la lista","Se quita «"+t.titulo+"». Para volver a corregirla hará falta tu copia del profesor.","Sí, quitar",async()=>{const k=h,l=quitar([...base.tablas.values()].filter(x=>x.huella===k));base.tareas.delete(k);h=tareaEn(clase,"");await guardar(q=>q.borrar(["t/"+k,...l]))},{id:"aula-borrar-tarea"}),
    base.clases.size>1&&borrar("Borrar esta clase","Se borra «"+c.nombre+"» con "+cantidad(suyas.reduce((s,x)=>s+x.entregas.length,0),"entrega","entregas")+". No se puede deshacer.","Sí, borrar la clase",async()=>{const k=clase,l=quitar(suyas);base.clases.delete(k);clase=base.clases.keys().next().value;h=tareaEn(clase,h);await guardar(q=>q.borrar(["c/"+k,...l]))},{id:"aula-borrar-clase"}),
    borrar("Borrar todo","Se borra todo lo de «Corregir»: "+cuentaDe(base)+". Las tareas del alumnado y tus diseños no se tocan. No se puede deshacer.","Sí, borrar todo",async()=>{const r={id:id(),nombre:"Mi clase",alumnos:30};base={clases:new Map([[r.id,r]]),tareas:new Map(),tablas:new Map(),raros:0};porGuardar=new Set();clase=r.id;h="";pendientes=new Map();malos=[];await guardar(q=>q.sustituir(base))},{id:"aula-borrar-todo"}))].filter(Boolean));
 }
 async function restaurar(f){
  const aviso=$("aula-copia-aviso");aviso.textContent="";
  try{
   if(f.size>LIMITE.copia)throw Error("La copia supera "+LIMITE.copia/1e6+" MB.");const r=leerCopia(await f.text());if(!r.clases.size)throw Error("La copia no tiene ninguna clase.");
   preguntar($("aula-copias").querySelector("div"),"Esto sustituye lo que hay ahora ("+cuentaDe(base)+") por la copia del "+fechaHora(r.fecha)+" ("+cuentaDe(r)+").","Sí, restaurar",async()=>{
    callar();clearTimeout(reloj);porGuardar=new Set();cerrarDetalle();
    // Primero se guarda. Si falla, en pantalla y en el navegador sigue lo de antes.
    try{await bd.sustituir(r)}catch{$("aula-copia-aviso").textContent="No se ha podido guardar la copia. No ha cambiado nada.";return}
    base={clases:r.clases,tareas:r.tareas,tablas:r.tablas,raros:0};const [c]=base.clases.keys();clase=c;h=tareaEn(c,"");pintar();$("aula-copia-aviso").textContent="Copia restaurada: "+cuentaDe(base)+"."});
  }catch(e){aviso.textContent=e.message}
 }
 // La tarea que se reparte desde el editor queda lista para corregirla en este navegador.
 return {async repartida(t){await registrar(t);if(!trabajando&&!abierta)pintar()},get ocupada(){return host.open&&(trabajando||!!abierta||pendientes.size>0||malos.length>0||porGuardar.size>0)}};
}
