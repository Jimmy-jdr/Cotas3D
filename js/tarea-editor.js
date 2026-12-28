import {el,boton,preguntar} from "./dom.js";
import {num} from "./error-cota.js";
import {juntar} from "./juntar.js";
import {apartados,avisoApartado,escribirEn} from "./aparte.js";
import {beds} from "./interchange.js";
import {CATALOGO} from "./libre.js";
import {catalog} from "./catalog.js";
import {quizBank} from "./quiz-bank.js";
import {templates} from "./templates.js";
import {checkChallenge} from "./challenges.js";
import {drawQR} from "./sharing.js";
import {save} from "./exports.js";
import {nombreTarea} from "./entrega.js";
import {DENSIDAD} from "./lista-imprimir.js";
import {BOQUILLAS,FORMATO,IMPRESION,MEDIBLES,MEDIDAS,OPERACIONES,TOPE,combinaciones,cotas,datos,decir,deReto,ejemplo,enlaceTarea,escribirTarea,faltaEn,leerTarea,leerTextoTarea,nombrePieza,paraAlumno,paraRepartir,revisar,usaMasa} from "./tarea.js";
// Editor de tareas del profesor. Trabaja sobre un borrador que se guarda solo; paraRepartir() decide si vale y en qué formato sale.
const LLAVE="Cotas3D-tarea/borrador",$=id=>document.getElementById(id),numero=x=>Number.isFinite(x)?x:null;
// Lo que se junta si el editor está abierto en dos pestañas. La pieza va con sus criterios.
const PARTES=[["titulo"],["enunciado"],["fecha"],["solucion"],["alumnos"],["pieza","base","criterios"],["preguntas"],["impresion"]];
const blanca=()=>({format:FORMATO,titulo:"",enunciado:"",pieza:"caja",fecha:"",solucion:false,alumnos:30,criterios:[],preguntas:[],impresion:{...IMPRESION}});
const PREGUNTA={calculo:"de cálculo",opcion:"de cuestionario",abierta:"abierta"};
export function editorTareas({host,probar,repartida}){
 let b=blanca(),comun=null,reloj,danado=false;
 const campo=(texto,control,ayuda)=>{const l=el("label",{},texto,control);if(ayuda){const s=el("small",{texto:ayuda});l.append(s)}return l};
 // Un control escribe en el borrador. «rehacer» vuelve a dibujar la fila, porque cambian sus campos.
 const cambia=(o,k,leer,rehacer)=>function(){const v=leer(this);if(v===undefined)delete o[k];else o[k]=v;if(rehacer)rehacer();tocado()};
 const cifra=(o,k,p={})=>el("input",{type:"number",step:"any",inputMode:"decimal",...p,value:o[k]??"",oninput:cambia(o,k,n=>numero(n.valueAsNumber))});
 const escrito=(o,k,maxLength,largo)=>el(largo?"textarea":"input",{maxLength,value:o[k]??"",oninput:cambia(o,k,n=>n.value)});
 function lista(valor,opciones,onchange){
  const s=el("select",{onchange});
  for(const o of opciones)if(Array.isArray(o[1]))s.append(el("optgroup",{label:o[0]},o[1].map(([v,t])=>new Option(t,v))));else s.add(new Option(o[1],o[0]));
  s.value=valor;return s;
 }
 host.append(
  el("p",{texto:"Prepara la tarea, repártela con un enlace o un QR y cada alumno recibirá sus propios datos. Se guarda sola en este navegador."}),
  el("div",{id:"editor-apartado-sitio"}),el("div",{clase:"pinputs",id:"tarea-cabecera"}),
  el("h3",{texto:"Criterios"}),el("p",{clase:"nota",texto:"La app los comprueba en la pieza. Un valor puede ser igual para todos o distinto por alumno."}),
  el("div",{id:"tarea-criterios"}),el("div",{clase:"actions"},boton("+ Criterio",()=>anadir("criterios",criterioNuevo(primero())),{id:"tarea-mas-criterio"})),
  el("h3",{texto:"Preguntas"}),el("div",{id:"tarea-preguntas"}),
  el("div",{clase:"actions",id:"tarea-mas"},...Object.keys(PREGUNTA).map(k=>boton("+ Pregunta "+PREGUNTA[k],()=>anadir("preguntas",preguntaNueva(k)),{"data-tipo":k}))),el("div",{id:"tarea-banco"}),
  el("fieldset",{id:"tarea-masa",clase:"pinputs fila-tarea","data-fila":"Masa de la tarea"}),
  el("p",{id:"tarea-total"}),el("div",{id:"tarea-revision",role:"status"}),el("details",{id:"tarea-tabla",ontoggle(){if(this.open)tabla()}},el("summary",{texto:"Ver los datos de cada alumno"}),el("div")),
  el("div",{clase:"actions"},campo("Probar como alumno",el("input",{id:"tarea-numero",type:"number",min:1,max:999,step:1,value:7})),boton("Probar",()=>{const t=valida();if(!t)return;const n=$("tarea-numero").valueAsNumber;if(!(Number.isInteger(n)&&n>=1&&n<=999)){decirlo("El número de alumno va del 1 al 999.");$("tarea-numero").focus();return}probar(paraAlumno(t),String(n))},{id:"tarea-probar"})),
  el("div",{clase:"actions"},boton("Compartir",compartir,{id:"tarea-compartir",clase:"primary"}),boton("Guardar copia del profesor",copia,{id:"tarea-copia"}),
   el("label",{clase:"button"},"Abrir tarea o reto",el("input",{type:"file",id:"tarea-abrir",accept:".json,application/json",hidden:true,onchange:abrir})),boton("Nueva",()=>preguntar($("tarea-pie"),"Se borra el borrador de este editor. ¿Seguir?","Sí, empezar otra",()=>{cargar(blanca());$("tarea-titulo").focus()}),{id:"tarea-nueva"})),
  el("div",{id:"tarea-pie"},el("p",{id:"tarea-mensaje",role:"status"})),
  el("div",{id:"tarea-reparto",hidden:true}));
 const decirlo=x=>{$("tarea-mensaje").textContent=x};
 const suelta=()=>({pieza:b.pieza,base:b.base}),primero=()=>"cota:"+cotas(suelta()).find(p=>typeof p.value==="number").id;

 // ---- Criterios
 const clave=c=>c.tipo+(c.cota||c.que||c.operacion||c.componente?":"+(c.cota||c.que||c.operacion||c.componente):"");
 function criterioNuevo(k,puntos=1){
  const [tipo,x]=k.split(":"),p=cotas(suelta()).find(p=>p.id===x);
  return {tipo,...{cota:()=>({cota:x,op:"=",valor:p.value}),opcion:()=>({cota:x,valor:p.choices[0]}),medida:()=>({que:x,op:"<=",valor:MEDIDAS[x].unidad==="mm"?100:25}),soportes:()=>({}),cabe:()=>({impresora:""}),
   operaciones:()=>({operacion:x,cuantas:x==="Taladro"?4:1}),componente:()=>({componente:x})}[tipo](),puntos};
 }
 function loQueSePide(){
  const l=cotas(suelta());
  return [["Cotas",l.filter(p=>typeof p.value==="number").map(p=>["cota:"+p.id,p.label])],["Opciones",l.filter(p=>p.choices).map(p=>["opcion:"+p.id,p.label])],["Medidas de la pieza",MEDIBLES.map(k=>["medida:"+k,MEDIDAS[k].nombre])],
   ["Impresión",[["soportes","Sin soportes"],["cabe","Cabe en la impresora"]]],...(b.pieza==="libre"?[["Operaciones",Object.entries(OPERACIONES).map(([k,o])=>["operaciones:"+k,"Número de "+o.varios])]]:[]),...(b.pieza==="carcasa"?[["Componentes",catalog.map(c=>["componente:"+c.id,c.name])]]:[])].filter(g=>g[1].length);
 }
 // Valor igual para todos o distinto para cada alumno. «p» trae los límites y el paso de la cota.
 function campoValor(c,p,rehacer,unidad,{libre,nombre="Valor"}={}){
  const u=unidad?" ("+unidad+")":"",modo=c.min!==undefined?"propio":c.valor===undefined&&libre?"":"igual";
  const cambiar=m=>{const v=numero(c.valor)??numero(c.min)??p.value;delete c.valor;delete c.min;delete c.max;delete c.paso;
   if(m==="igual")c.valor=v;
   // Se propone un intervalo de cinco valores alrededor del que había, dentro de lo que admite la cota.
   if(m==="propio"){const cien=x=>Number(x.toFixed(4)),paso=p.step===1?Math.max(1,Math.round(v/10)):v>=20?5:v>=8?1:Math.max(p.step||.1,.2);c.min=cien(Math.max(p.min,v-2*paso));c.max=cien(Math.min(p.max,c.min+4*paso));c.paso=cien(paso)}
   rehacer();tocado()};
  const l=[campo("Para quién",lista(modo,[...(libre?[["","Cualquier medida"]]:[]),["igual","Igual para todos"],["propio","Distinto por alumno"]],e=>cambiar(e.target.value)))];
  if(modo==="igual")l.push(campo(nombre+u,cifra(c,"valor",{min:p.min,max:p.max})));
  if(modo==="propio")l.push(campo("Desde"+u,cifra(c,"min",{min:p.min,max:p.max})),campo("Hasta"+u,cifra(c,"max",{min:p.min,max:p.max})),campo("De cuánto en cuánto"+u,cifra(c,"paso",{min:0})));
  return l;
 }
 const CONDICIONES=[["=","Exactamente"],[">=","Al menos"],["<=","Como mucho"]];
 function fila(k,i,contenido,quitar){
  const nombre=(k==="criterios"?"Criterio ":"Pregunta ")+(i+1),f=el("fieldset",{clase:"pinputs fila-tarea","data-fila":nombre},el("legend",{texto:nombre+(k==="preguntas"?" · "+PREGUNTA[b[k][i].tipo]:"")}),...contenido,
   campo("Puntos",cifra(b[k][i],"puntos",{min:0,max:100})),boton("Quitar",quitar,{"aria-label":"Quitar "+nombre.toLowerCase(),clase:"quitar"}));return f;
 }
 function dibujarCriterio(i){
  const c=b.criterios[i],rehacer=()=>{const vieja=$("tarea-criterios").children[i],n=[...vieja.querySelectorAll("select,input")].indexOf(document.activeElement);vieja.replaceWith(dibujarCriterio(i));if(n>=0)$("tarea-criterios").children[i].querySelectorAll("select,input")[n]?.focus()};
  const l=[campo("Qué se pide",lista(clave(c),loQueSePide(),e=>{b.criterios[i]=criterioNuevo(e.target.value,c.puntos);rehacer();tocado()}))],p=cotas(suelta()).find(p=>p.id===c.cota);
  if(c.tipo==="cota")l.push(campo("Condición",lista(c.op,CONDICIONES,cambia(c,"op",n=>n.value))),...campoValor(c,p,rehacer,/°/.test(p.label)||p.step===1?"":"mm"));
  if(c.tipo==="opcion")l.push(campo("Tiene que ser",lista(c.valor,p.choices.map(x=>[x,x]),cambia(c,"valor",n=>n.value))));
  if(c.tipo==="medida"){const m=MEDIDAS[c.que];l.push(campo("Condición",lista(c.op,m.unidad==="mm"?CONDICIONES:CONDICIONES.slice(1),cambia(c,"op",n=>n.value)),c.que==="masa"?"Más abajo ves con qué se calcula.":m.unidad==="mm"?"Si hay varios cuerpos, mide el conjunto como se ve en la app.":""),...campoValor(c,{value:25,min:.01,max:10000,step:.1},rehacer,m.unidad))}
  if(c.tipo==="cabe")l.push(campo("Impresora",lista(c.impresora,[["","La que elija el alumno"],...Object.keys(beds).map(x=>[x,x])],cambia(c,"impresora",n=>n.value))));
  if(c.tipo==="operaciones"){const q=CATALOGO.operaciones[c.operacion].find(x=>x.id===OPERACIONES[c.operacion].campo);l.push(campo("Cuántos, al menos",cifra(c,"cuantas",{min:1,max:200,step:1})),...campoValor(c,q,rehacer,"mm",{libre:true,nombre:q.label}))}
  return fila("criterios",i,l,()=>quitar("criterios",i));
 }

 // ---- Preguntas
 const textoCalculo=k=>MEDIDAS[k].nombre+", en "+MEDIDAS[k].unidad+".";
 const preguntaNueva=k=>({tipo:k,...{calculo:()=>({texto:textoCalculo("volumen"),que:"volumen",tolerancia:2}),opcion:()=>({texto:"",opciones:["",""],porque:""}),abierta:()=>({texto:""})}[k](),puntos:1});
 function dibujarPregunta(i){
  const c=b.preguntas[i],rehacer=()=>$("tarea-preguntas").children[i].replaceWith(dibujarPregunta(i)),l=[campo("Pregunta",escrito(c,"texto",TOPE.pregunta,true))];l[0].classList.add("ancho");
  if(c.tipo==="calculo")l.push(campo("La respuesta es",lista(c.que,Object.entries(MEDIDAS).map(([k,m])=>[k,m.nombre+" ("+m.unidad+")"]),e=>{const suya=c.texto===textoCalculo(c.que);c.que=e.target.value;if(suya)c.texto=textoCalculo(c.que);rehacer();$("tarea-preguntas").children[i].querySelector("select").focus();tocado()}),"Se calcula con la pieza de cada alumno."),campo("Margen ± (%)",cifra(c,"tolerancia",{min:.1,max:50})));
  if(c.tipo==="opcion"){
   const grupo="correcta-"+i,caja=el("div",{clase:"ancho opciones",role:"group","aria-label":"Opciones. Marca la correcta"},el("p",{clase:"nota",texto:"Escribe las opciones y marca la correcta."}));
   c.opciones.forEach((o,k)=>caja.append(el("div",{clase:"opcion"},el("input",{type:"radio",name:grupo,checked:c.correcta===k,"aria-label":"La correcta es la opción "+(k+1),onchange:()=>{c.correcta=k;tocado()}}),
    el("input",{maxLength:TOPE.opcion,value:o,"aria-label":"Opción "+(k+1),oninput(){c.opciones[k]=this.value;tocado()}}),
    c.opciones.length>2&&boton("×",()=>{c.opciones.splice(k,1);if(c.correcta===k)delete c.correcta;else if(c.correcta>k)c.correcta--;rehacer();tocado()},{"aria-label":"Quitar la opción "+(k+1)}))));
   if(c.opciones.length<TOPE.opciones)caja.append(boton("+ Opción",()=>{c.opciones.push("");rehacer();[...$("tarea-preguntas").children[i].querySelectorAll(".opcion input:not([type=radio])")].at(-1).focus();tocado()}));
   const porque=campo("Explicación (opcional)",escrito(c,"porque",TOPE.porque));porque.classList.add("ancho");l.push(caja,porque);
  }
  if(c.tipo==="abierta")l[0].append(el("small",{texto:"La puntúas tú al corregir."}));
  return fila("preguntas",i,l,()=>quitar("preguntas",i));
 }

 // ---- Conjunto
 const dibujar={criterios:dibujarCriterio,preguntas:dibujarPregunta};
 const filas=k=>$("tarea-"+k).replaceChildren(...b[k].map((_,i)=>dibujar[k](i)));
 function anadir(k,x){
  if(b[k].length>=TOPE[k]){decirlo("La tarea admite hasta "+TOPE[k]+" "+k+".");return}
  b[k].push(x);const f=dibujar[k](b[k].length-1);$("tarea-"+k).append(f);f.querySelector("select,textarea,input")?.focus();tocado();
 }
 function quitar(k,i){b[k].splice(i,1);filas(k);const s=$("tarea-"+k).children;(s[Math.min(i,s.length-1)]?.querySelector(".quitar")??$(k==="criterios"?"tarea-mas-criterio":"tarea-mas").closest("button")??$("tarea-mas").firstChild).focus();tocado()}
 function cabecera(){
  const piezas=[["Plantillas",templates.map(t=>[t.id,t.name])],["Pieza nueva",Object.keys(CATALOGO.bases).map(x=>["libre:"+x,"Pieza nueva · "+x])]];
  const p=lista(b.pieza+(b.pieza==="libre"?":"+b.base:""),piezas,e=>{
   [b.pieza,b.base]=e.target.value.split(":");if(!b.base)delete b.base;
   const vale=new Set(loQueSePide().flatMap(g=>g[1].map(x=>x[0]))),antes=b.criterios.length;b.criterios=b.criterios.filter(c=>vale.has(clave(c)));
   // Una cota con el mismo nombre puede tener otros límites u otras opciones.
   b.criterios=b.criterios.map(c=>{try{leerTarea({...blanca(),titulo:"x",enunciado:"x",...suelta(),criterios:[c]});return c}catch{return c.tipo==="cota"||c.tipo==="opcion"?criterioNuevo(clave(c),c.puntos):c}});
   filas("criterios");banco();const n=antes-b.criterios.length;decirlo(n?"Se "+(n===1?"ha quitado 1 criterio que no es":"han quitado "+n+" criterios que no son")+" de esta pieza.":"");tocado()});p.id="tarea-pieza";
  const titulo=escrito(b,"titulo",TOPE.titulo),enunciado=escrito(b,"enunciado",TOPE.enunciado,true),grande=campo("Enunciado",enunciado);titulo.id="tarea-titulo";enunciado.id="tarea-enunciado";grande.classList.add("ancho");
  $("tarea-cabecera").replaceChildren(campo("Título",titulo),campo("Pieza",p),grande,campo("Fecha orientativa (opcional)",el("input",{id:"tarea-fecha",type:"date",value:b.fecha||"",oninput:cambia(b,"fecha",n=>n.value)}),"La app no cierra la entrega."),
   campo("Alumnos en la clase",(()=>{const c=cifra(b,"alumnos",{min:1,max:999,step:1});c.id="tarea-alumnos";return c})()),el("label",{clase:"marcar"},el("input",{id:"tarea-solucion",type:"checkbox",checked:b.solucion===true,onchange:cambia(b,"solucion",n=>n.checked)})," El alumno puede ver la solución después de entregar"));
 }
 // Con qué se calcula la masa. Una tarea repartida antes no lo dice, y solo cambia si el profesor lo pide: sería otra tarea.
 function masa(){
  const caja=$("tarea-masa"),p=b.impresion,titulo=el("legend",{texto:"Con qué se calcula la masa"});
  if(!p){
   caja.replaceChildren(titulo,el("p",{clase:"nota ancho",texto:"Esta tarea es de una versión anterior: la masa sale de los ajustes de cada alumno, que puede cambiarlos. Al corregir verás un aviso con lo que haya puesto."}),
    el("div",{clase:"ancho"},boton("Fijar los valores de la masa",()=>{b.impresion={...IMPRESION};masa();tocado();caja.querySelector("select").focus();decirlo("Valores fijados. Ahora es otra tarea: las entregas de la que ya repartiste no encajan con ella.")}),el("p",{clase:"nota",texto:"Para repartirla de nuevo. La que ya tienen tus alumnos no cambia."})));return}
  caja.replaceChildren(titulo,el("p",{clase:"nota ancho",texto:"Igual para todos. El alumno lo ve, y sus ajustes no cambian la masa de la tarea."}),
   campo("Material",lista(p.material,Object.keys(DENSIDAD).map(x=>[x,x]),e=>{p.material=e.target.value;p.densidad=DENSIDAD[p.material];masa();tocado();caja.querySelector("select").focus()})),
   campo("Densidad (g/cm³)",cifra(p,"densidad",{min:.1,max:5}),p.material==="TPU"?"La del TPU es criterio de la app: mira la de tu bobina.":""),campo("Relleno (%)",cifra(p,"relleno",{min:0,max:100})),campo("Perímetros",cifra(p,"paredes",{min:1,max:15,step:1})),
   campo("Boquilla (mm)",lista(p.boquilla,BOQUILLAS.map(x=>[x,num(x)]),cambia(p,"boquilla",n=>Number(n.value)))));
 }
 function banco(){
  const q=quizBank[b.pieza];$("tarea-banco").replaceChildren(...(q?[campo("Añadir una pregunta del banco",lista("",[["","Elige una…"],...q.map((x,i)=>[i,x.q])],e=>{const x=q[e.target.value];e.target.value="";if(x)anadir("preguntas",{tipo:"opcion",texto:x.q,opciones:[...x.options],correcta:x.answer,porque:x.why,puntos:1})}),"También salen en Ejercicios, con su respuesta.")]:[]));
 }
 // El borrador guarda siempre el mismo formato, y el de la tarea se decide al repartirla.
 function cargar(t){b={...structuredClone(t),format:FORMATO};if(!b.impresion&&!usaMasa(b))b.impresion={...IMPRESION};comun=null;cabecera();filas("criterios");filas("preguntas");masa();banco();tocado()}

 // ---- Revisión
 function tocado(){
  const trae=recibir();try{escribirEn(LLAVE,JSON.stringify(b),()=>{try{leerBorrador();return !danado}catch{return false}});danado=false;comun=structuredClone(b)}catch{}
  ensenar(trae);alDia();
 }
 // Lo que no se ha podido leer del borrador, apartado al empezar por el ejemplo.
 function sinEntender(){$("editor-apartado-sitio").replaceChildren(...[avisoApartado(apartados(k=>k===LLAVE),{id:"editor-apartado",archivo:"borrador",save,luego:sinEntender,texto:"El borrador que tenías no se ha podido leer. Está apartado, sin borrar."})].filter(Boolean))}
 const leerBorrador=()=>{const g=JSON.parse(localStorage.getItem(LLAVE));if(!g||g.format!==FORMATO||!Array.isArray(g.criterios)||!Array.isArray(g.preguntas))throw 0;return g};
 // Se queda con lo que haya cambiado otra pestaña y aquí no. «comun» es lo último que se sabía guardado.
 function recibir(){
  if(!comun)return [];let g;try{g=leerBorrador()}catch{return []}
  const {valor,trae}=juntar(comun,b,g,PARTES);for(const p of PARTES)if(trae.includes(p[0]))for(const o of [b,comun])for(const k of p)if(Object.hasOwn(valor,k))o[k]=structuredClone(valor[k]);else delete o[k];
  return trae;
 }
 // Redibuja solo lo que ha llegado, sin quitar el cursor de donde se escribe.
 function ensenar(trae){
  if(!trae.length)return;const n=document.activeElement,de=n?.closest("#tarea-cabecera,#tarea-masa"),lugar=de&&[...de.querySelectorAll("input,select,textarea")].indexOf(n),sel=[n?.selectionStart,n?.selectionEnd];
  if(trae.some(k=>!["preguntas","impresion"].includes(k)))cabecera();if(trae.includes("pieza")){filas("criterios");banco()}if(trae.includes("preguntas"))filas("preguntas");if(trae.includes("impresion"))masa();
  const nuevo=de?.querySelectorAll("input,select,textarea")[lugar];if(nuevo&&nuevo!==document.activeElement){nuevo.focus({preventScroll:true});try{nuevo.setSelectionRange(...sel)}catch{}}
 }
 function sincronizar(){if(document.hidden)return;const trae=recibir();if(trae.length){ensenar(trae);alDia()}}
 window.addEventListener("storage",e=>{if(e.key===null||e.key===LLAVE)sincronizar()});document.addEventListener("visibilitychange",sincronizar);
 function alDia(){
  $("tarea-reparto").hidden=true;$("tarea-tabla").open=false;$("tarea-masa").hidden=!usaMasa(b);const suma=[...b.criterios,...b.preguntas].reduce((n,c)=>n+(numero(c.puntos)??0),0);$("tarea-total").textContent="Total: "+num(Math.round(suma*100)/100)+(suma===1?" punto":" puntos");
  clearTimeout(reloj);reloj=setTimeout(repasar,300);
 }
 const linea=(texto,clase)=>el("p",{clase,texto});
 function marcar(mensaje){
  for(const f of host.querySelectorAll(".fila-tarea[data-mal]")){delete f.dataset.mal;f.removeAttribute("aria-describedby")}
  const f=/^(?:Criterio \d+|Pregunta \d+|Masa de la tarea)/.exec(mensaje)?.[0],suya=f&&host.querySelector('[data-fila="'+f+'"]');if(suya){suya.dataset.mal="si";suya.setAttribute("aria-describedby","tarea-revision")}return suya;
 }
 function repasar(){
  let t;const caja=$("tarea-revision");$("tarea-tabla").hidden=true;
  try{t=paraRepartir(b)}catch(e){marcar(e.message);caja.replaceChildren(linea("✗ "+e.message,"aviso-cota"));return null}
  const r=revisar(t),n=t.alumnos??0,l=[],falta=faltaEn(t),N=r.N>999999n?"más de un millón de":num(Number(r.N));marcar(falta);
  if(r.choque)l.push(linea("✗ Los criterios "+r.choque.join(" y ")+" no se pueden cumplir a la vez.","aviso-cota"));
  if(falta)l.push(linea("✗ "+falta,"aviso-cota"));
  if(r.N===1n)l.push(linea(t.criterios.length?"Todos los alumnos reciben los mismos datos.":"Sin criterios: solo hay preguntas."));
  else l.push(BigInt(n)>r.N?linea("▲ Hay "+N+" combinaciones para "+n+" alumnos: algunas se repetirán. Amplía un intervalo o baja el paso.","aviso-cota"):linea("✓ "+N+" combinaciones distintas. "+(r.N>999999n?"No se repite ninguna.":"Hasta "+N+" alumnos no se repite ninguna.")));
  if(r.malas&&!r.choque)l.push(linea("▲ "+(r.N===1n?"La pieza no se puede construir con el resto de cotas como vienen. ":r.malas+" de "+(r.todas?"":"las primeras ")+r.probadas+" combinaciones no se pueden construir con el resto de cotas como vienen. ")+"El alumno tendrá que cambiar otras cotas, o ajusta tú los valores. Ejemplo: "+r.ejemplo,"aviso-cota"));
  if(r.N>1n)l.push(linea("Los datos salen del título, la pieza y los intervalos. Si los cambias después de repartirla, cambian para todos.","nota"));
  caja.replaceChildren(...l);$("tarea-tabla").hidden=r.N===1n;return r.choque||falta?null:t;
 }
 // La tarea lista para repartir, o nada y el foco donde está el problema.
 function valida(){
  clearTimeout(reloj);const t=repasar();if(t){decirlo("");return t}
  decirlo("Falta algo antes de seguir: mira los avisos de arriba.");const f=host.querySelector(".fila-tarea[data-mal]");
  if(f)f.querySelector("select,textarea,input").focus();else if(!b.titulo.trim())$("tarea-titulo").focus();else if(!b.enunciado.trim())$("tarea-enunciado").focus();return null;
 }
 function tabla(){
  let t;try{t=paraRepartir(b)}catch{return}
  const propios=t.criterios.map((c,i)=>[c,i]).filter(([c])=>c.min!==undefined),n=t.alumnos??30;if(!propios.length)return;
  $("tarea-tabla").lastChild.replaceChildren(el("table",{},el("thead",{},el("tr",{},el("th",{texto:"Alumno",scope:"col"}),propios.map(([,i])=>el("th",{texto:"Criterio "+(i+1),scope:"col"})))),
   el("tbody",{},Array.from({length:n},(_,k)=>{const d=datos(t,String(k+1));return el("tr",{},el("th",{texto:k+1,scope:"row"}),propios.map(([c,i])=>el("td",{texto:decir(t,c,d[i])})))}))));
 }
 const json=x=>new Blob([x],{type:"application/json"});
 function copia(){let t;try{t=paraRepartir(b)}catch(e){decirlo(e.message);marcar(e.message);return}
  save(json(escribirTarea(t)),nombreTarea(t)+"-profesor.json");repartida(t);decirlo("Copia del profesor guardada. Lleva las respuestas: no la repartas.")}
 function compartir(){
  const t=valida();if(!t)return;repartida(t);const caja=$("tarea-reparto"),nota=el("p",{role:"status",id:"tarea-reparto-nota"}),l=[el("h3",{texto:"Repartir la tarea"})];let url="";
  try{url=enlaceTarea(t,document.baseURI)}catch(e){l.push(el("p",{texto:e.message}))}
  if(url){const enlace=el("input",{id:"tarea-enlace",readOnly:true,value:url}),qr=el("canvas",{id:"tarea-qr","aria-label":"QR para abrir la tarea"});
   l.push(campo("Enlace para el alumnado",enlace),el("div",{clase:"actions"},boton("Copiar enlace",async()=>{try{await navigator.clipboard.writeText(url);nota.textContent="Enlace copiado."}catch{enlace.focus();enlace.select();nota.textContent="Enlace seleccionado. Usa Copiar en el menú del dispositivo."}},{id:"tarea-copiar"})));
   try{drawQR(qr,url);l.push(qr);if(url.length>900)l.push(el("p",{clase:"nota",texto:"El QR lleva mucho texto y es muy denso: enséñalo grande o usa el enlace."}))}catch{l.push(el("p",{texto:"La tarea es demasiado larga para un QR. Usa el enlace o el archivo."}))}
  }
  l.push(el("div",{clase:"actions"},boton("Descargar archivo para el alumnado",()=>{save(json(JSON.stringify(paraAlumno(t))),nombreTarea(t)+".json");nota.textContent="El alumno lo abre en Aula y descargas, «Tareas»."},{id:"tarea-archivo"})),nota);
  if(t.impresion)l.push(el("p",{clase:"nota",texto:"Si a alguien le sale «Esta tarea se hizo con una versión más nueva de Cotas3D», que recargue la página y abra otra vez el enlace."}));
  const quiz=t.preguntas.some(p=>p.tipo==="opcion");
  l.push(el("p",{clase:"nota",texto:"La tarea queda en «Corregir entregas» de este navegador. Guarda también la copia del profesor: la necesitarás para corregir en otro."+(quiz&&!t.solucion?" El enlace no lleva las respuestas del cuestionario. ":" ")+"Sin servidor no hay secretos: quien sepa programar puede calcular lo que se pide."}));
  caja.replaceChildren(...l);caja.hidden=false;decirlo("Tarea lista para repartir.");caja.scrollIntoView({block:"nearest"});
 }
 async function abrir(e){
  const f=e.target.files[0];e.target.value="";if(!f)return;
  try{
   if(f.size>TOPE.bytes)throw Error("La tarea supera 100 kB.");
   const x=await f.text();let formato;try{formato=JSON.parse(x.replace(/^\uFEFF/,""))?.format}catch{}
   if(formato==="cotas3d-reto-1"){const {tarea,fuera}=deReto(checkChallenge(JSON.parse(x.replace(/^\uFEFF/,""))));cargar(tarea);
    decirlo("Reto copiado a una tarea nueva: cada alumno tendrá datos distintos de los del reto."+(fuera.length?" No se ha podido copiar "+fuera.join(" ni ")+".":"")+" El reto original se sigue abriendo en Ejercicios.");return}
   const t=leerTextoTarea(x);cargar(t);const falta=faltaEn(t);decirlo("Tarea abierta: "+nombrePieza(t)+", "+num(combinaciones(t)>999999n?999999:Number(combinaciones(t)))+" combinaciones."+(falta?" "+falta:""));
  }catch(err){decirlo(err.message)}
 }
 // El borrador guardado puede ser de otra edición o estar dañado: entonces se empieza por el ejemplo.
 try{const g=leerBorrador(),{impresion,...vacia}=blanca();cargar({...vacia,...g})}
 catch{danado=true;for(const k of ["criterios","preguntas"])$("tarea-"+k).replaceChildren();cargar(ejemplo);decirlo("Este es un ejemplo: cámbialo a tu gusto o pulsa «Nueva».")}
 danado=false;sinEntender();
 return {cargar};
}
