import {el,boton,preguntar} from "./dom.js";
import {num} from "./error-cota.js";
import {createView} from "./view.js";
import {fechaLarga,nombreCorto,nombrePDF} from "./entrega.js";
import {decir,huella,nombrar,nombrePieza,quien,valores} from "./tarea.js";
import {LIMITE,anadir,cantidad,csvNotas,cuentaDe,decirDanados,escribirCopia,escribirDanados,evaluar,filasDe,leerCarga,leerClase,leerCopia,llaveTabla,marcaDanados,pdfComentarios,seguimiento,tablaNueva,tareaDeEntregas,versiones,vigente,zipComentarios} from "./aula.js";
import {PARTE,abrirBase,danadosDe,loVisto} from "./aula-base.js";
import {aplicar,fundir,ponerValor,pregunta,valorDe} from "./aula-cambios.js";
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
 // Devuelve lo que diga la base, o nada si no se ha podido guardar.
 async function guardar(hacer){envios++;try{return await hacer(bd)}catch{$("aula-guardado").textContent="No se ha podido guardar en este navegador. Descarga una copia de seguridad antes de cerrar la página.";$("aula-guardado").classList.add("aviso-cota")}}
 const id=()=>"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 async function leerBase(){
  base=await bd.leer();if(!base.clases.size){const c={id:id(),nombre:"Mi clase",alumnos:30};if(bd.guarda){await guardar(b=>b.estrenar(c));base=await bd.leer()}if(!base.clases.size)base.clases.set(c.id,c)}
  situar();
 }
 // La clase y la tarea a la vista, si siguen existiendo.
 function situar(){const v=recordado();if(!base.clases.has(clase))clase=base.clases.has(v.clase)?v.clase:base.clases.keys().next().value;if(!base.tareas.has(h))h=tareaEn(clase,v.tarea)}
 // La base se abre la primera vez que hace falta.
 const abrir=()=>arranque??=(async()=>{bd=await abrirBase(()=>{vieja=true;refrescar()});await leerBase();await recoger().catch(()=>{})})();

 // ---- Guardar, con otra pestaña quizá abierta
 // Se guardan cambios sueltos. En «cola» esperan los que aún no están en la base; en «choques», lo que la otra pestaña ha cambiado a la vez y hay que decidir.
 let cola=new Map(),choques=new Map(),envios=0,leyendo=null,reloj;
 const llaveCambio=(b,c)=>[b.clase,b.huella,c.id,c.campo??c.tipo].join("|"),entregaDe=(b,i)=>tablaDe(b.clase,b.huella)?.entregas.find(x=>x.id===i);
 function apuntar(b,c,ya){
  const k=llaveCambio(b,c),antes=cola.get(k);
  // Lo que se sigue escribiendo parte de lo mismo que la primera letra, salvo que eso ya vaya de camino a la base.
  if(antes&&c.tipo==="valor")c={...c,de:antes.va?antes.c.a:antes.c.de};
  cola.set(k,{b,c});clearTimeout(reloj);if(ya)return escribirYa();reloj=setTimeout(escribirYa,400);
 }
 async function escribirYa(){
  clearTimeout(reloj);const van=[...cola].filter(([,q])=>!q.va);if(!van.length)return;
  const grupos=new Map();for(const [k,q] of van){q.va=true;const g=grupos.get(q.b)??{clase:q.b.clase,huella:q.b.huella,registro:base.tareas.get(q.b.huella),cambios:[],llaves:[]};g.cambios.push(q.c);g.llaves.push([k,q]);grupos.set(q.b,g)}
  const l=[...grupos.values()],r=await guardar(d=>d.cambiar(l));let llena=false;
  if(!r){for(const [,q] of van)q.va=false;return}
  l.flatMap(g=>g.llaves).forEach(([k,q],i)=>{
   const e=r[i],ultimo=cola.get(k);if(ultimo===q)cola.delete(k);llena||=e.estado==="llena";
   if(e.estado==="falta"){cola.delete(k);vieja=true}
   else if(e.estado==="choca"){cola.delete(k);choques.set(k,{b:q.b,c:{...q.c,a:ultimo?.c.a??q.c.a},guardado:e.guardado});const x=entregaDe(q.b,q.c.id);if(x)ponerValor(x,q.c.campo,e.guardado)}
   else abierta?.guardado(q);
  });
  apartar();abierta?.alDia();pintarChoques();if(vieja)await refrescar();if(llena)throw Error("Esta tabla ya tiene "+LIMITE.versiones+" entregas. Crea otra clase.");
 }
 // Al cerrar la pestaña, el navegador no espera a la base. Lo escrito en el último instante se apunta aparte y lo recoge la otra pestaña o la próxima vez.
 const APARTE="Cotas3D-aula/aparte/",miAparte=APARTE+id();
 function apartar(){
  const l=[...cola.values()].filter(q=>q.c.tipo==="valor").map(({b,c})=>({clase:b.clase,huella:b.huella,c}));
  try{if(l.length)localStorage.setItem(miAparte,JSON.stringify(l));else localStorage.removeItem(miAparte)}catch{}
 }
 async function recoger(){
  if(!bd?.guarda||!base)return;let hay=false;
  for(const k of Object.keys(localStorage).filter(k=>k.startsWith(APARTE)&&k!==miAparte)){
   let l;try{l=JSON.parse(localStorage.getItem(k)).filter(q=>q.c.tipo==="valor")}catch{l=[]}
   const r=l.length?await guardar(d=>d.cambiar(l.map(q=>({clase:q.clase,huella:q.huella,cambios:[q.c]})))):[];if(!r)return;
   localStorage.removeItem(k);if(!r.length)continue;vieja=hay=true;await traer();
   r.forEach((e,i)=>{const b=tablaDe(l[i].clase,l[i].huella);if(e.estado!=="choca"||!b)return;const q=llaveCambio(b,l[i].c);if(!choques.has(q))choques.set(q,{b,c:l[i].c,guardado:e.guardado})});
  }
  if(hay&&$("aula-zona")){pintar();pintarChoques()}
 }
 window.addEventListener("storage",e=>{if(e.newValue&&e.key?.startsWith(APARTE))recoger().catch(()=>{})});
 // Lee lo guardado y lo junta con lo de aquí. Si entretanto sale un cambio, vuelve a leer.
 const traer=()=>leyendo??=(async()=>{
  try{let n,r;do{vieja=false;n=envios;r=await bd.leer()}while(vieja||n!==envios);
   if(!r.clases.size)return leerBase();fundir(base,r);
   for(const {b,c} of cola.values()){const suya=tablaDe(b.clase,b.huella),x=suya&&entregaDe(b,c.id);if(c.tipo!=="valor")suya&&aplicar(suya,c);else if(x)ponerValor(x,c.campo,c.a)}
   for(const [k,q] of choques){const x=entregaDe(q.b,q.c.id);if(!x)choques.delete(k);else if((q.guardado=valorDe(x,q.c.campo))===q.c.a)choques.delete(k)}
   situar()}finally{leyendo=null}})();
 // Otra pestaña ha guardado algo: entra enseguida, también con una entrega abierta. Al volver a la pestaña se mira siempre: de fondo, el aviso puede no llegar.
 async function refrescar(){if(!vieja||!bd?.guarda||!base||document.hidden||!host.open)return;await traer();if(!$("aula-zona"))return;pintar();pintarChoques()}
 document.addEventListener("visibilitychange",()=>{if(document.hidden){escribirYa();apartar()}else{vieja=true;refrescar()}});window.addEventListener("pagehide",()=>{escribirYa();apartar()});
 window.addEventListener("beforeunload",e=>{escribirYa();apartar();if(choques.size)e.preventDefault()});
 // Lo que han cambiado las dos: junto a su campo si la entrega está abierta y, si no, arriba, diciendo de quién es.
 function pintarChoques(){
  const fuera=$("aula-choques");if(!fuera)return;const cajas=new Map([[fuera,[]],...(abierta?abierta.huecos:[]).map(n=>[n,[]])]);
  for(const [k,q] of choques){
   const {b,c,guardado}=q,p=pregunta(c.campo,guardado,c.a,num),x=entregaDe(b,c.id),hueco=abierta?.hueco(b,c),n=/^p(\d+)$/.exec(c.campo),t=base.tareas.get(b.huella)?.tarea;if(!x||!t)continue;
   const que=n?"«"+evaluar(t,x).filas[+n[1]].nombre+"». ":"",salida=(texto,v,guarda)=>boton(texto,()=>{choques.delete(k);const y=entregaDe(b,c.id);if(y){ponerValor(y,c.campo,v);if(guarda)apuntar(b,{...c,de:guardado,a:v},true)}abierta?.decidido(b,c,guarda?guardado:v,v);pintarChoques();if(!abierta)tabla()});
   cajas.get(hueco??fuera).push(el("div",{clase:"aviso-cota",role:"group","data-choque":c.campo,"aria-label":"Dos cambios a la vez"},el("p",{role:"alert",texto:"▲ "+(hueco?"":mayuscula(quien(x.e.alias))+(b.huella===h&&b.clase===clase?"":", «"+t.titulo+"»")+". ")+que+p.texto}),
    el("div",{clase:"actions"},salida(p.mio,c.a,true),salida(p.suyo,guardado),p.junto!==undefined&&salida("Juntar los dos",p.junto,true))));
  }
  // Solo se redibuja lo que cambia: un botón no se va de debajo del dedo.
  for(const [n,l] of cajas){const x=l.map(q=>q.textContent).join("|");if(n.dataset.lleva!==x){n.dataset.lleva=x;n.replaceChildren(...l)}}abierta?.estado();
 }
 async function registrar(tarea,propia=true,en=clase){
  await abrir();const k=huella(tarea),antes=base.tareas.get(k),r={huella:k,tarea,propia:propia||!!antes?.propia,creada:antes?.creada??Date.now()};
  if(antes?.propia&&!propia)return k;base.tareas.set(k,r);await guardar(b=>b.tarea(r));
  // Si lo que no se entendía era la tarea, sus notas ya se pueden leer.
  if(base.danados.some(d=>!d.en&&d.llave.endsWith("/"+k)))await traer();
  // La clase recién creada toma el número de alumnos de la primera tarea.
  const c=base.clases.get(en)??laClase();if(tarea.alumnos&&base.tareas.size===1&&!base.tablas.size&&c.alumnos!==tarea.alumnos)await cambiarClase(c,{alumnos:tarea.alumnos});
  if(!tablaDe(clase,h)?.entregas.length)h=k;return k;
 }
 // Solo cambia ese dato: el nombre puesto en una pestaña y los alumnos puestos en la otra valen los dos.
 async function cambiarClase(c,campos){
  const antes={...c};Object.assign(c,campos);const r=await guardar(b=>b.cambiarClase(c.id,campos));
  if(r===null){vieja=true;await refrescar();decirlo("Esa clase se ha borrado en otra pestaña.");return}
  for(const k of Object.keys(campos))if(r&&r[k]!==antes[k]&&r[k]!==campos[k])decirlo("En otra pestaña habías puesto «"+r[k]+"». Ahora es «"+campos[k]+"».");
 }

 const puedo=()=>{if(trabajando)decirlo("Espera a que termine, o pulsa «Parar».");return !trabajando};
 // Deja de rehacer piezas sin decir nada: lo usa lo que borra o sustituye los datos.
 const callar=()=>{parado=callado=true;taller.parar()};

 // ---- Cargar
 // Cada entrega va a la clase que estaba abierta al cargarla, aunque entretanto se elija otra. Llegan como [{e,c}]; si esa clase ya no está, van a la que se ve.
 async function dejarEn(entregas,cuando){
  const nuevas=new Map();let repetidas=0;
  for(const {e,c:suya} of entregas){const c=base.clases.has(suya)?suya:clase,k=huella(e.tarea),q=llaveTabla(c,k);let b=tablaDe(c,k);if(!b){b=tablaNueva(c,k);base.tablas.set(q,b)}
   if(b.entregas.length>=LIMITE.versiones)throw Error("Esta tabla ya tiene "+LIMITE.versiones+" entregas. Crea otra clase.");
   if(anadir(base.tareas.get(k).tarea,b,e,cuando)){nuevas.set(q,{c,k,n:(nuevas.get(q)?.n??0)+1});const x=b.entregas.at(-1);apuntar(b,{tipo:"cargar",id:x.id,x})}else repetidas++}
  await escribirYa();return {nuevas,repetidas};
 }
 const otraClase=(c,n)=>"«"+base.clases.get(c).nombre+"», la clase que tenías abierta al cargar"+(n===1?"la":"las")+".";
 function contar({nuevas,repetidas},antes){
  const l=[],todas=[...nuevas.values()],suma=l=>l.reduce((s,x)=>s+x.n,0),total=suma(todas),deAqui=todas.filter(x=>x.c===clase),aqui=suma(deAqui.filter(x=>x.k===h));
  if(total)l.push(cantidad(total,"entrega nueva","entregas nuevas")+".");
  for(const c of new Set(todas.map(x=>x.c)))if(c!==clase){const n=suma(todas.filter(x=>x.c===c));l.push((n===total?(n===1?"Está":"Están"):n===1?"1 está":n+" están")+" en "+otraClase(c,n))}
  for(const {k,n} of deAqui)if(k!==h)l.push((n===1?"1 es":n+" son")+" de «"+base.tareas.get(k).tarea.titulo+"»"+(aqui||antes?" y "+(n===1?"está":"están")+" en su tabla":"")+".");
  if(repetidas)l.push(cantidad(repetidas,"ya estaba cargada","ya estaban cargadas")+": no "+(repetidas===1?"cambia":"cambian")+" nada.");return l;
 }
 async function cargar(lista){
  if(!puedo())return;trabajando=true;cerrarDetalle();ocupar("Leyendo archivos…");
  const suya=clase,cuenta={archivos:0,bytes:0},entregas=[],copias=[],cuando=Date.now();if(bd.guarda)await traer().catch(()=>{});const antesTarea=h,antesMalos=malos.length;let leidos=0;
  const malo=x=>{if(!malos.some(y=>y.nombre===x.nombre&&y.mensaje===x.mensaje))malos.push({nombre:x.nombre,mensaje:x.mensaje})};
  try{
   for(const {nombre,archivo} of lista){
    let bytes;try{if(archivo.size>LIMITE.zip)throw 0;bytes=new Uint8Array(await archivo.arrayBuffer())}catch(e){malo({nombre,mensaje:e===0?"El archivo supera 200 MB.":"No se ha podido leer el archivo."});continue}
    for(const x of leerCarga([{nombre,bytes}],cuenta)){if(x.entrega)entregas.push(x.entrega);else if(x.tarea)copias.push(x.tarea);else malo(x);if(++leidos%5===0){ocupar("Leyendo archivos… "+leidos);await pausa()}}
   }
   if(!base.clases.has(suya))throw Error("Esa clase se ha borrado mientras se cargaban las entregas. No se ha guardado ninguna.");
   for(const t of copias)await registrar(t,true,suya);
   const con=entregas.map(e=>({e,c:suya}));for(const x of con){const k=huella(x.e.tarea);if(!base.tareas.has(k))pendientes.set(k,[...pendientes.get(k)??[],x])}
   // Las que esperaban la copia del profesor se colocan en cuanto llega.
   const listas=con.filter(x=>base.tareas.has(huella(x.e.tarea)));for(const [k,l] of pendientes)if(base.tareas.has(k)){listas.push(...l);pendientes.delete(k)}
   const r=await dejarEn(listas,cuando),l=[];
   const deAqui=[...r.nuevas.values()].filter(x=>x.c===clase);if(deAqui.length&&!deAqui.some(x=>x.k===h))h=deAqui.sort((a,b)=>b.n-a.n)[0].k;else if(!r.nuevas.size&&copias.length)h=huella(copias.at(-1));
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
  if(!puedo())return;const l=pendientes.get(k);pendientes.delete(k);if(bd.guarda)await traer().catch(()=>{});await registrar(tareaDeEntregas(l.map(x=>x.e)),false);if(l.some(x=>x.c===clase||!base.clases.has(x.c)))h=k;const r=await dejarEn(l,Date.now());mostrar();pintar();decirlo(contar(r,k).join(" "));await rehacer();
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
   if(parado)break;
   // La otra pestaña puede haberla medido o borrado.
   if(x.medidas||x.fallo||!b.entregas.includes(x)){n++;continue}
   const texto="Rehaciendo piezas… "+(n+1)+" de "+l.length,s=$("aula-progreso").querySelector("span");if(s&&n)s.textContent=texto;else ocupar(texto,parar);
   const c={tipo:"medir",id:x.id,medidas:null,fallo:""};
   try{c.medidas=(await taller.construir(x.e.diseno,{impresion})).medidas}catch(e){if(e instanceof SinMotor){mensaje=parado?"":e.message;break}c.fallo=e.message.slice(0,500)}
   n++;if(b.entregas.includes(x)){aplicar(b,c);apuntar(b,c)}if(performance.now()-ultimo>700&&!abierta){tabla();ultimo=performance.now()}
  }
  escribirYa();trabajando=false;ocupar("");if(callado)return;if(abierta)abierta.alDia();else tabla();if(mensaje)decirlo(mensaje);else if(parado)decirlo("Parado. Lo que ya estaba hecho se conserva.");
 }

 // ---- Pantalla
 function esqueleto(){
  const raton=matchMedia("(pointer:fine)").matches,zona=el("div",{id:"aula-zona",clase:"soltar"},el("p",{texto:(raton?"Arrastra aquí":"Elige")+" las entregas o el ZIP del aula virtual, sin descomprimir."}),el("div",{clase:"actions"},archivos("Elegir archivos",l=>cargar(l.map(f=>({nombre:f.name,archivo:f}))),{id:"aula-archivos",multiple:true},"button primary"),
   raton&&"webkitdirectory" in document.createElement("input")&&archivos("Elegir una carpeta",l=>cargar(l.map(f=>({nombre:f.webkitRelativePath||f.name,archivo:f}))),{id:"aula-carpeta",webkitdirectory:true})));
  zona.ondragover=e=>{e.preventDefault();zona.dataset.encima="si"};zona.ondragleave=()=>delete zona.dataset.encima;zona.ondrop=async e=>{e.preventDefault();delete zona.dataset.encima;try{cargar(await soltado(e.dataTransfer))}catch{decirlo("No se ha podido leer lo que has soltado. Usa «Elegir archivos».")}};
  cuerpo.replaceChildren(el("p",{texto:"Carga las entregas de la clase: la app rehace cada pieza, comprueba los criterios de tu tarea y propone una nota. Todo se queda en este navegador."}),
   el("div",{clase:"pinputs",id:"aula-cabecera"}),el("div",{id:"aula-nombre"}),zona,el("p",{id:"aula-mensaje",role:"status"}),el("p",{id:"aula-guardado",role:"status"}),el("div",{id:"aula-progreso",clase:"actions",hidden:true}),el("div",{id:"aula-danados"}),el("div",{id:"aula-choques"}),el("div",{id:"aula-dudas"}),el("div",{id:"aula-malos"}),
   el("div",{id:"aula-tabla"}),el("div",{id:"aula-detalle",hidden:true}),
   el("details",{id:"aula-seguimiento",ontoggle(){if(this.open)pintarSeguimiento()}},el("summary",{texto:"Seguimiento de la clase"}),el("div")),
   el("details",{id:"aula-copias",ontoggle(){if(this.open)pintarCopias()}},el("summary",{texto:"Copia de seguridad y borrado"}),el("div")));
  if(!bd.guarda){$("aula-guardado").textContent="Este navegador no deja guardar. Puedes corregir, pero descarga las notas y una copia antes de cerrar la página.";$("aula-guardado").classList.add("aviso-cota")}
 }
 const cuerpo=el("div");host.append(el("summary",{texto:"Para el profesorado: corregir entregas"}),cuerpo);
 host.addEventListener("toggle",async e=>{if(e.target!==host||!host.open)return;await abrir();if(!$("aula-zona"))esqueleto();pintar();refrescar()});
 function mostrar(){host.open=true;if(!$("aula-zona"))esqueleto()}
 function pintar(){
  if(!$("aula-zona"))return;recordar({clase,tarea:h});if(!escribiendo($("aula-alumnos")))cabecera();pintarDanados();dudas();if(abierta)abierta.alDia();else tabla();if($("aula-seguimiento").open)pintarSeguimiento();
  // Una pregunta a medio contestar no se quita de delante: antes de borrar se vuelve a mirar lo guardado.
  if($("aula-copias").open&&!$("aula-copias").querySelector(".pregunta"))pintarCopias();
 }
 // Lo guardado que no se entiende. El aviso insiste hasta que se descarga; después queda en «Copia de seguridad y borrado».
 const datos=n=>cantidad(n,"dato","datos"),bajarDanados=()=>boton("Descargar lo que no se entiende",()=>{
  save(new Blob([escribirDanados(base)],{type:"application/json"}),"cotas3d-aula-sin-entender-"+new Date().toLocaleDateString("sv-SE")+".json");recordar({danados:marcaDanados(base)});pintarDanados();if($("aula-copias").open)pintarCopias();decirlo("Descargado. Sigue también aquí, en «Copia de seguridad y borrado».")});
 function pintarDanados(){
  const caja=$("aula-danados"),n=base.danados.length,marca=marcaDanados(base),ver=n&&recordado().danados!==marca?marca:"";if(caja.dataset.lleva===ver)return;caja.dataset.lleva=ver;
  caja.replaceChildren(...(ver?[el("div",{clase:"aviso-cota"},el("p",{role:"status",texto:"▲ Hay "+cantidad(n,"dato guardado","datos guardados")+" que esta versión no entiende: "+decirDanados(base)+". Lo demás está bien. Esto no se ha borrado."}),el("div",{clase:"actions"},bajarDanados()))]:[]));
 }
 // Lo que se está escribiendo no se cambia desde fuera.
 const escribiendo=n=>!!n&&document.hasFocus()&&document.activeElement===n;
 // La pregunta de borrar es de lo que se estaba viendo: al elegir otra cosa se quita.
 function elegir(c,k){escribirYa();clase=c;h=k;cerrarDetalle();decirlo("");$("aula-copias").querySelector(".pregunta")?.remove();pintar()}
 function pedirNombre(texto,valor,hacer){
  const error=el("small",{clase:"field-error",role:"alert"}),x=el("input",{id:"aula-nombre-campo",maxLength:LIMITE.clase,value:valor}),cerrar=()=>{$("aula-nombre").replaceChildren();$("aula-clase").focus()};
  const f=el("form",{clase:"pregunta",onsubmit(e){e.preventDefault();try{hacer(leerClase({id:"x",nombre:x.value,alumnos:1}).nombre);$("aula-nombre").replaceChildren()}catch{error.textContent="Escribe un nombre para la clase.";x.focus()}},onkeydown(e){if(e.key==="Escape")cerrar()}},campo(texto,x),error,el("div",{clase:"actions"},el("button",{type:"submit",clase:"primary",texto:"Guardar"}),boton("Cancelar",cerrar)));
  $("aula-nombre").replaceChildren(f);x.focus();x.select();
 }
 function cabecera(){
  const foco=$("aula-cabecera").contains(document.activeElement)&&document.activeElement.id,c=laClase(),l=[...base.clases.values()].sort((a,b)=>a.nombre.localeCompare(b.nombre,"es",{numeric:true}));
  const sc=el("select",{id:"aula-clase",onchange(){if(this.value)elegir(this.value,tareaEn(this.value,h));else{this.value=clase;pedirNombre("Nombre de la clase nueva","",async nombre=>{const n={id:id(),nombre,alumnos:30};base.clases.set(n.id,n);await guardar(b=>b.clase(n));elegir(n.id,h);$("aula-alumnos").focus()})}}},l.map(x=>new Option(x.nombre,x.id)),base.clases.size<LIMITE.clases&&new Option("+ Clase nueva…",""));sc.value=clase;
  const n=el("input",{id:"aula-alumnos",type:"number",min:1,max:999,step:1,value:c.alumnos,onchange(){const v=this.valueAsNumber;if(!(Number.isInteger(v)&&v>=1&&v<=999)){this.value=c.alumnos;decirlo("El número de alumnos va de 1 a 999.");return}cambiarClase(c,{alumnos:v});tabla()}});
  const cuantas=r=>new Set(tablaDe(clase,r.huella)?.entregas.map(x=>x.e.alias)).size,st=el("select",{id:"aula-tarea",onchange(){elegir(clase,this.value)}},base.tareas.size?[...base.tareas.values()].sort((a,b)=>b.creada-a.creada).map(r=>new Option(r.tarea.titulo+" · "+(cuantas(r)?cantidad(cuantas(r),"entrega","entregas"):"sin entregas")+(([...base.tareas.values()].filter(x=>x.tarea.titulo===r.tarea.titulo).length>1)?" · del "+fechaHora(r.creada):""),r.huella)):new Option("Carga entregas o tu copia de la tarea",""));st.value=h;st.disabled=!base.tareas.size;
  $("aula-cabecera").replaceChildren(campo("Clase",sc),campo("Alumnos: del 1 al…",n),campo("Tarea",st),el("div",{clase:"actions"},boton("Cambiar nombre",()=>pedirNombre("Nombre de la clase",c.nombre,nombre=>{cambiarClase(c,{nombre});pintar();$("aula-clase").focus()}),{id:"aula-renombrar","aria-label":"Cambiar el nombre de la clase"})));
  if(foco)$(foco)?.focus();
 }
 function dudas(){
  $("aula-dudas").replaceChildren(...[...pendientes].map(([k,l])=>el("div",{clase:"pregunta",role:"group","data-duda":k},el("p",{texto:(l.length===1?"1 entrega es":l.length+" entregas son")+" de una tarea que no está en este navegador: «"+l[0].e.tarea.titulo+"». Abre tu copia del profesor para corregir con ella."+[...new Set(l.map(x=>x.c))].filter(c=>c!==clase&&base.clases.has(c)).map(c=>{const n=l.filter(x=>x.c===c).length;return (n===l.length?(n===1?" Irá":" Irán"):n===1?" 1 irá":" "+n+" irán")+" a "+otraClase(c,n)}).join("")}),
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

 // ---- Exportar
 const porDecidir=()=>choques.size?" Hay "+cantidad(choques.size,"cambio","cambios")+" sin decidir: sale lo que hay guardado.":"";
 const quedan=filas=>{const n=filas.filter(f=>f.x&&(!f.ev.medida||f.ev.filas.some(q=>q.falta))).length;return (n?" Ojo: "+(n===1?"1 entrega tiene":n+" entregas tienen")+" algo sin valorar, y su nota no lo cuenta.":"")+porDecidir()};
 function notas(){const t=laTarea(),filas=filasDe(t,laClase(),laTabla());save(new Blob([csvNotas(t,filas)],{type:"text/csv;charset=utf-8"}),"notas-"+nombreCorto(laClase().nombre)+"-"+nombreCorto(t.titulo)+".csv");decirlo("Notas descargadas."+quedan(filas))}
 async function comentarios(){const t=laTarea(),filas=filasDe(t,laClase(),laTabla());save(await zipComentarios(t,filas),"comentarios-"+nombreCorto(laClase().nombre)+"-"+nombreCorto(t.titulo)+".zip");decirlo("Un PDF por alumno, dentro de un ZIP. Los avisos no salen."+quedan(filas))}

 // ---- Una entrega
 function cerrarDetalle(foco){
  if(!abierta)return;escribirYa();const a=abierta.alias;abierta=null;turno++;$("aula-detalle").hidden=true;$("aula-detalle").replaceChildren();$("aula-tabla").hidden=false;$("aula-zona").hidden=false;$("aula-cabecera").hidden=false;
  pintarChoques();if(foco){tabla();const b=$("aula-tabla").querySelector('[data-foco="'+a+'"]');b?.focus({preventScroll:true});b?.scrollIntoView({block:"center"})}
 }
 function ver(a){
  escribirYa();const mio=++turno,t=laTarea(),b=tablaDe(clase,h),hechas=b?filasDe(t,laClase(),b).filter(f=>f.x):[],i=hechas.findIndex(f=>f.alias===a);
  // La otra pestaña puede haberla borrado entre la tabla y el clic.
  if(i<0){cerrarDetalle(true);return}
  const {x}=hechas[i],caja=$("aula-detalle");
  $("aula-tabla").hidden=true;$("aula-zona").hidden=true;$("aula-cabecera").hidden=true;caja.hidden=false;decirlo("");
  const titulo=el("h3",{texto:mayuscula(quien(a)),tabIndex:-1}),lienzo=vista?.host??el("div",{clase:"aula-vista",role:"img","aria-label":"Pieza entregada, en 3D"}),pie=el("p",{id:"aula-pieza",clase:"nota",role:"status",texto:"Rehaciendo la pieza…"}),placas=el("div",{clase:"actions",hidden:true});
  const mover=(n,texto,etiqueta,k)=>boton(texto,()=>{ver(hechas[n].alias);$(k)?.focus()},{id:k,"aria-label":etiqueta,disabled:!hechas[n]});
  const avisos=el("ul",{clase:"aula-avisos"}),resumen=el("p",{id:"aula-suma"}),nota=el("input",{id:"aula-nota",type:"number",inputMode:"decimal",step:"any",min:0,max:10,value:x.nota??"","aria-describedby":"aula-suma aula-nota-mal"}),notaMal=el("small",{id:"aula-nota-mal",clase:"field-error"});
  // Cada campo recuerda el valor guardado del que parte. Si la otra pestaña lo cambia mientras tanto, se pregunta.
  const campos={},suyo=c=>llaveCambio(b,{id:x.id,campo:c}),borrada=()=>!b.entregas.includes(x),ocupado=c=>cola.has(suyo(c))||choques.has(suyo(c))||campos[c].n.hasAttribute("aria-invalid")||escribiendo(campos[c].n);
  const vigilar=(c,n,hueco,pinta)=>{campos[c]={n,hueco,pinta,visto:valorDe(x,c)};n.addEventListener("blur",()=>{if(turno===mio){escribirYa();abierta?.alDia()}})};
  function escrito(c,v){
   if(borrada())return;const q=choques.get(suyo(c));if(q){q.c.a=v;pintarChoques();return}
   ponerValor(x,c,v);apuntar(b,{tipo:"valor",id:x.id,campo:c,de:campos[c].visto,a:v});estado();
  }
  const huecoPuntos=el("div"),huecoNota=el("div"),huecoTexto=el("div"),fuera=el("div"),version=el("div");
  const filas=x.puntos.map((_,k)=>filaPuntos(k));
  function leerNumero(n,max,mal){const v=n.valueAsNumber,vacio=n.value===""&&!n.validity.badInput,vale=vacio||v>=0&&v<=max;n.toggleAttribute("aria-invalid",false);if(!vale)n.setAttribute("aria-invalid","true");mal.textContent=vale?"":"De 0 a "+num(max)+".";return vale?vacio?null:Math.round(v*100)/100:undefined}
  nota.oninput=()=>{const v=leerNumero(nota,10,notaMal);if(v===undefined)return;escrito("nota",v);sumar()};vigilar("nota",nota,huecoNota,v=>{nota.value=v??""});
  function filaPuntos(k){
   const max=[...t.criterios,...t.preguntas][k].puntos,mal=el("small",{id:"aula-mal"+k,clase:"field-error"}),n=el("input",{id:"aula-p"+k,type:"number",inputMode:"decimal",step:"any",min:0,max,"aria-describedby":"aula-mal"+k});
   const marca=el("span",{clase:"marca",role:"img"}),nombre=celda("rowheader",""),pide=celda("cell","",{"data-que":"Esperado"}),tiene=celda("cell","",{"data-que":"Entregado"}),tr=el("tr",{role:"row"},celda("cell",marca,{clase:"c-marca"}),nombre,pide,tiene,celda("cell",[el("span",{clase:"con-unidad"},n,el("span",{texto:"/ "+num(max)})),mal],{clase:"c-puntos"}));
   n.oninput=()=>{const v=leerNumero(n,max,mal);if(v===undefined)return;const f=evaluar(t,x).filas[k];escrito("p"+k,v===null||v===f.propuesta&&f.ok!==null?null:v);sumar()};vigilar("p"+k,n,huecoPuntos,v=>{const f=evaluar(t,x).filas[k];n.value=v??(f.ok===null?"":f.propuesta)});
   return {tr,poner(f,forzar){const [signo,leido]=MARCA.get(f.ok);tr.dataset.ok=String(f.ok);marca.textContent=f.pregunta==="abierta"&&f.ok===null?"":signo;marca.setAttribute("aria-label",f.pregunta==="abierta"&&f.ok===null?"La valoras tú":leido);nombre.textContent=f.nombre;pide.textContent=junto(f.esperado);tiene.textContent=junto(f.entregado);tr.classList.toggle("larga",f.pregunta==="abierta");n.setAttribute("aria-label","Puntos de «"+f.nombre+"», de 0 a "+num(max));if(forzar||!ocupado("p"+k)){n.value=f.falta?"":f.valen;campos["p"+k].visto=x.puntos[k]}}};
  }
  function sumar(forzar){
   const f=filasDe(t,laClase(),b).find(q=>q.x===x)??{ev:evaluar(t,x),avisos:[]},{ev}=f;ev.filas.forEach((q,k)=>filas[k].poner(q,forzar));avisos.replaceChildren(...f.avisos.map(q=>el("li",{"data-aviso":q.tipo,texto:q.texto})));avisos.hidden=!f.avisos.length;
   const sin=ev.filas.filter(q=>q.falta).length;resumen.replaceChildren(el("strong",{texto:num(ev.puntos)+" de "+num(ev.max)+" puntos. "}),"Nota propuesta: "+(ev.propuesta===null?"ninguna, la tarea no tiene puntos":num(ev.propuesta))+"."+(sin?" Falta valorar "+cantidad(sin,"apartado","apartados")+".":""));nota.placeholder=ev.propuesta===null?"":num(ev.propuesta);return ev;
  }
  const comentario=el("textarea",{id:"aula-comentario",maxLength:LIMITE.comentario,value:x.comentario,oninput(){escrito("comentario",this.value.replace(/\r\n?/g,"\n"))}});vigilar("comentario",comentario,huecoTexto,v=>{comentario.value=v});
  // La entrega que cuenta, si hay varias. La otra pestaña puede cargar, elegir o borrar versiones.
  let pintadas="";
  function pintarVersion(){
   const todas=versiones(b,a),cuenta=vigente(b,a),firma=JSON.stringify([todas.map(v=>v.id),cuenta?.id]);if(firma===pintadas||borrada())return;pintadas=firma;
   version.replaceChildren(todas.length>1?campo("Entrega que cuenta",(()=>{const s=el("select",{id:"aula-version",onchange(){const c={tipo:"elegir",id:this.value};aplicar(b,c);apuntar(b,{...c,campo:"elegida"+a},true);ver(a);$("aula-version").focus()}},todas.map((v,k)=>new Option(fechaHora(v.e.fecha)+(k===todas.length-1?" · la última cargada":""),v.id)));s.value=cuenta.id;return s})()):el("p",{clase:"nota",texto:"Entregada: "+fechaHora(x.e.fecha)}));
   fuera.replaceChildren(...(cuenta===x?[]:[el("div",{clase:"aviso-cota","data-version-nueva":""},el("p",{role:"status",texto:"▲ En otra pestaña ha cambiado la entrega que cuenta. Esta es la del "+fechaHora(x.e.fecha)+"."}),el("div",{clase:"actions"},boton("Ver la que cuenta",()=>ver(a))))]));
  }
  function estado(hecho){
   const n=$("aula-guardado-uno");if(!n)return;const falta=[...choques.values()].some(q=>q.c.id===x.id),espera=Object.keys(campos).some(c=>cola.has(suyo(c)));
   n.textContent=borrada()?"Sin guardar: esta entrega ya no está.":falta?"Sin guardar: elige qué vale.":espera||!bd.guarda?"":hecho??(/^Sin/.test(n.textContent)?"Guardado":n.textContent);
  }
  // Pone al día lo que se ve con lo que hay guardado, sin tocar lo que se está escribiendo.
  function alDia(){
   if(borrada()){if(!fuera.querySelector("[data-borrada]")){fuera.replaceChildren(el("div",{clase:"aviso-cota","data-borrada":""},el("p",{role:"alert",texto:"▲ Esta entrega se ha borrado en otra pestaña. Lo que escribas aquí no se guarda: cópialo si te hace falta."})));$("aula-borrar-una").disabled=$("aula-pdf-uno").disabled=true}estado();return}
   for(const [c,q] of Object.entries(campos)){const v=valorDe(x,c);if(v!==q.visto&&!ocupado(c)){q.visto=v;q.pinta(v)}}
   pintarVersion();sumar();estado();
  }
  abierta={alias:a,alDia,estado,huecos:[huecoPuntos,huecoNota,huecoTexto],hueco:(q,c)=>q===b&&c.id===x.id?campos[c.campo].hueco:null,
   guardado(q){if(q.b===b&&q.c.id===x.id){if(q.c.tipo==="valor")campos[q.c.campo].visto=q.c.a;estado("Guardado")}},
   decidido(q,c,visto,v){if(q===b&&c.id===x.id){Object.assign(campos[c.campo],{visto});campos[c.campo].pinta(v);sumar();campos[c.campo].n.focus()}}};
  pintarVersion();
  caja.replaceChildren(...[el("div",{clase:"actions"},boton("‹ Volver a la tabla",()=>cerrarDetalle(true),{id:"aula-volver"}),mover(i-1,"‹","Entrega anterior","aula-antes"),mover(i+1,"›","Entrega siguiente","aula-despues"),el("small",{texto:(i+1)+" de "+hechas.length})),titulo,
   fuera,version,avisos,
   el("div",{clase:"aula-dos"},el("div",{},lienzo,placas,pie),el("div",{},el("table",{role:"table",clase:"aula-puntos","aria-label":"Puntos de "+quien(a)},cabezas(["","Qué","Esperado","Entregado","Puntos"]),el("tbody",{role:"rowgroup"},filas.map(f=>f.tr))),huecoPuntos)),
   el("h4",{texto:"Justificación"}),el("p",{clase:"enunciado cita",texto:x.e.justificacion||"Sin escribir."}),el("h4",{},el("label",{for:"aula-comentario",texto:"Comentario para el alumno"})),comentario,huecoTexto,resumen,
   el("div",{clase:"pinputs"},el("label",{},"Tu nota, de 0 a 10",nota,notaMal,el("small",{texto:"Vacía vale la propuesta."}))),huecoNota,el("p",{id:"aula-guardado-uno",clase:"nota",role:"status"}),
   el("div",{clase:"actions"},boton("PDF de comentarios",()=>{escribirYa();save(pdfComentarios(t,filasDe(t,laClase(),{...b,elegida:{...b.elegida,[a]:x.id}}).find(f=>f.alias===a)),nombrePDF("comentarios",t,a))},{id:"aula-pdf-uno"}),boton("Borrar esta entrega",()=>preguntar(caja,"Se borra esta entrega de "+quien(a)+", con sus puntos y tu comentario. No se puede deshacer.","Sí, borrar",()=>{const c={tipo:"borrar",id:x.id};for(const m of [cola,choques])for(const [k,q] of m)if(q.b===b&&q.c.id===x.id)m.delete(k);aplicar(b,c);apuntar(b,c,true);cerrarDetalle();pintar();decirlo("Entrega borrada.")}),{id:"aula-borrar-una"}))].filter(Boolean));
  const antes=sumar(true);for(const [c,q] of Object.entries(campos))if(choques.has(suyo(c)))q.pinta(choques.get(suyo(c)).c.a);pintarChoques();titulo.focus({preventScroll:true});caja.scrollIntoView({block:"start"});
  const medir=m=>{const c={tipo:"medir",id:x.id,...m};Object.assign(x,m);if(!borrada())apuntar(b,c)};
  // La pieza se rehace siempre al abrirla, aunque ya se hubiera medido.
  vista??={host:lienzo,...createView(lienzo)};lienzo.dataset.vacia="si";
  taller.construir(x.e.diseno,{impresion:t.impresion,antes:true,sigue:()=>turno===mio}).then(r=>{
   medir({medidas:r.medidas,fallo:""});if(turno!==mio)return;
   delete lienzo.dataset.vacia;vista.update(r.meshes,x.e.diseno);let p=0;const total=r.impresion.placas.length,poner=n=>{p=n;vista.colocar(r.impresion,p);placas.hidden=total<2;placas.replaceChildren(boton("Ver la placa "+((p+1)%total+1)+" de "+total,()=>poner((p+1)%total)))};poner(0);
   const m=r.medidas,d=x.e.diseno;pie.textContent=junto([m.x,m.y,m.z].map(num).join(" × ")+" mm · "+num(Math.round(m.volumen*100)/100)+" cm³"+(Number.isFinite(m.masa)?" · "+num(Math.round(m.masa*10)/10)+" g"+(t.impresion?" con lo que fija la tarea":""):"")+" · "+d.material+" · "+d.plate+"."+(m.soporte?" En naranja, lo que pide soporte.":""));
   const ahora=sumar();if(antes.medida&&ahora.propuesta!==antes.propuesta)pie.append(" Al rehacerla, la nota propuesta pasa de "+num(antes.propuesta)+" a "+num(ahora.propuesta)+".");
  }).catch(e=>{if(e instanceof SinMotor){if(turno===mio)pie.textContent=e.message;return}medir({medidas:null,fallo:e.message.slice(0,500)});if(turno!==mio)return;pie.textContent="La pieza no se ha podido rehacer: "+e.message;sumar()});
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
  const caja=$("aula-copias").querySelector("div"),v=recordado().copia,c=laClase(),t=laTarea(),b=tablaDe(clase,h),n=b?.entregas.length??0,deTarea=[...base.tablas.values()].some(x=>x.huella===h&&x.entregas.length);
  // Se borra lo que decía la pregunta, aunque se elija otra clase mientras se guarda. Si entretanto ha llegado algo desde otra pestaña, no se toca nada y se pregunta con la cuenta nueva.
  const cual=clase,que=h;
  const borrar=(texto,aviso,si,parte,luego,p,nueva)=>boton(texto,()=>{const vista=loVisto(base);preguntar(caja,aviso()+perdidos(danadosDe(base,parte())),si,async()=>{
   await escribirYa();const con=nueva?.(),ok=await guardar(q=>q.borrar(parte(),vista,con));
   if(ok===undefined)return;if(!ok){await llegado();$(p.id)?.click();return}
   callar();for(const m of [cola,choques])for(const [k,q] of m)if(parte()("n/"+llaveTabla(q.b.clase,q.b.huella)))m.delete(k);
   cerrarDetalle();for(const x of [...base.tablas.values()])if(parte()("n/"+llaveTabla(x.clase,x.huella)))base.tablas.delete(llaveTabla(x.clase,x.huella));base.danados=base.danados.filter(d=>!parte()(d.llave));luego(con);pintar();pintarChoques();decirlo("Borrado.");$("aula-copias").querySelector("summary").focus()})},p);
  const perdidos=n=>n?" También se "+(n===1?"borra ":"borran ")+datos(n)+" de aquí que no se "+(n===1?"entiende: descárgalo antes si lo quieres.":"entienden: descárgalos antes si los quieres."):"";
  const aqui=()=>tablaDe(clase,h)?.entregas.length??0,deClase=()=>[...base.tablas.values()].filter(x=>x.clase===clase).reduce((s,x)=>s+x.entregas.length,0);
  caja.replaceChildren(...[el("p",{texto:"Las notas están solo en este navegador. Safari puede borrarlas si pasas siete días sin abrir esta página: guarda una copia al terminar de corregir."}),el("p",{id:"aula-ultima",texto:"Última copia en este navegador: "+(Number.isFinite(v)?fechaHora(v):"ninguna")+"."}),
   el("div",{clase:"actions"},boton("Descargar copia de seguridad",()=>{escribirYa();save(new Blob([escribirCopia(base)],{type:"application/json"}),"cotas3d-aula-"+new Date().toLocaleDateString("sv-SE")+".json");recordar({copia:Date.now()});$("aula-ultima").textContent="Última copia en este navegador: "+fechaHora(Date.now())+".";$("aula-copia-aviso").textContent=(porDecidir()+(base.danados.length?" La copia lleva también "+datos(base.danados.length)+" que no se "+(base.danados.length===1?"entiende.":"entienden."):"")).trim()},{id:"aula-copiar",clase:"primary"}),archivos("Restaurar una copia",l=>restaurar(l[0]),{id:"aula-restaurar",accept:".json,application/json"})),el("p",{id:"aula-copia-aviso",role:"status"}),
   ...(base.danados.length?[el("h4",{texto:"Datos que no se entienden"}),el("p",{texto:mayuscula(decirDanados(base))+". Se conserva en este navegador y va en la copia de seguridad."}),el("div",{clase:"actions"},bajarDanados())]:[]),
   el("h4",{texto:"Borrar"}),el("div",{clase:"actions"},n>0&&borrar("Borrar las entregas de esta tabla",()=>"Se "+(aqui()===1?"borra 1 entrega":"borran "+aqui()+" entregas")+" de «"+t.titulo+"» en «"+c.nombre+"», con sus notas y comentarios. No se puede deshacer.","Sí, borrar",()=>PARTE.tabla(cual,que),()=>{},{id:"aula-borrar-tabla"}),
    t&&!deTarea&&borrar("Quitar esta tarea de la lista",()=>"Se quita «"+t.titulo+"». Para volver a corregirla hará falta tu copia del profesor.","Sí, quitar",()=>PARTE.tarea(que),()=>{base.tareas.delete(que);if(h===que)h=tareaEn(clase,"")},{id:"aula-borrar-tarea"}),
    base.clases.size>1&&borrar("Borrar esta clase",()=>"Se borra «"+c.nombre+"» con "+cantidad(deClase(),"entrega","entregas")+". No se puede deshacer.","Sí, borrar la clase",()=>PARTE.clase(cual),()=>{base.clases.delete(cual);if(clase===cual){clase=base.clases.keys().next().value;h=tareaEn(clase,h)}},{id:"aula-borrar-clase"}),
    borrar("Borrar todo",()=>"Se borra todo lo de «Corregir»: "+cuentaDe(base)+". Las tareas del alumnado y tus diseños no se tocan. No se puede deshacer.","Sí, borrar todo",PARTE.todo,r=>{base=r;clase=base.clases.keys().next().value;h="";pendientes=new Map();malos=[]},{id:"aula-borrar-todo"},()=>{const r={id:id(),nombre:"Mi clase",alumnos:30};return {clases:new Map([[r.id,r]]),tareas:new Map(),tablas:new Map(),danados:[]}}))].filter(Boolean));
 }
 async function llegado(){await traer();pintar();$("aula-copia-aviso").textContent="Ha llegado algo desde otra pestaña y no se ha borrado nada. Mira la cuenta nueva."}
 async function restaurar(f){
  const aviso=$("aula-copia-aviso");aviso.textContent="";
  try{
   if(f.size>LIMITE.copia)throw Error("La copia supera "+LIMITE.copia/1e6+" MB.");const r=leerCopia(await f.text());if(!r.clases.size)throw Error("La copia no tiene ninguna clase.");
   const preguntarla=()=>{const vista=loVisto(base);preguntar($("aula-copias").querySelector("div"),"Esto sustituye lo que hay ahora ("+cuentaDe(base)+") por la copia del "+fechaHora(r.fecha)+" ("+cuentaDe(r)+")."+(base.danados.length?" Lo que no se entiende ("+datos(base.danados.length)+") se guarda aparte.":""),"Sí, restaurar",async()=>{
    // Primero se guarda. Si falla, en pantalla y en el navegador sigue lo de antes.
    await escribirYa();let ok;envios++;try{ok=await bd.restaurar(r,vista)}catch{$("aula-copia-aviso").textContent="No se ha podido guardar la copia. No ha cambiado nada.";return}
    if(!ok){await llegado();preguntarla();return}
    callar();cola=new Map();choques=new Map();cerrarDetalle();
    base={clases:r.clases,tareas:r.tareas,tablas:r.tablas,danados:r.danados};const [c]=base.clases.keys();clase=c;h=tareaEn(c,"");if(bd.guarda)await traer().catch(()=>{});pintar();pintarChoques();$("aula-copia-aviso").textContent="Copia restaurada: "+cuentaDe(base)+"."})};
   preguntarla();
  }catch(e){aviso.textContent=e.message}
 }
 // La tarea que se reparte desde el editor queda lista para corregirla en este navegador.
 return {async repartida(t){await registrar(t);if(!trabajando)pintar()},get ocupada(){return host.open&&(trabajando||!!abierta||pendientes.size>0||malos.length>0||cola.size>0||choques.size>0)}};
}
