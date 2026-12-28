import {boton,el} from "./dom.js";
import {PRACTICA} from "./resultado.js";
// Modo guiado: las mismas pantallas de siempre, en cuatro pasos y con menos cosas a la vista.
const CLAVE="Cotas3D-modo";
export const PASOS=[["Elige","Elige qué quieres hacer","Toca una pieza. Después podrás cambiar todas sus medidas."],
 ["Pon tus medidas","Pon tus medidas","Toca una medida para ver en la pieza qué es. Cámbiala con los números o con la barra."],
 ["Comprueba","Comprueba","Di con qué imprimes y mira la tarjeta: te dice si la pieza está lista."],
 ["Imprime","Imprime","Descarga el archivo y ábrelo en Bambu Studio."]];
// Quien ya tenía un diseño guardado sigue en el completo. Se decide una vez y se recuerda; un enlace no lo cambia.
export function modoInicial(almacen,claveDiseno){
 try{
  const m=almacen.getItem(CLAVE);if(m==="guiado"||m==="completo")return m;
  const nuevo=almacen.getItem(claveDiseno)===null?"guiado":"completo";almacen.setItem(CLAVE,nuevo);return nuevo;
 }catch{return "guiado"}
}
// «avanzar» dice si se puede dejar el paso; si no, ya ha señalado qué corregir.
export function guia({inicial,colocar,ir,avanzar,avisar,estado,empezar,resultado}){
 const $=id=>document.getElementById(id),seccion=$("diseño"),barra=$("pasosGuia"),pie=$("pieGuia"),practica=$("practica");
 let modo=inicial,paso=2,pagina="Inicio",enPractica=null,pintada="";
 const guiado=()=>modo==="guiado"||!!enPractica,actual=()=>pagina==="Inicio"?1:pagina==="Diseño"?paso:0;
 const botones=PASOS.map(([nombre],i)=>boton("",()=>irPaso(i+1),{"data-paso":String(i+1)}));
 botones.forEach((b,i)=>b.append(el("span",{clase:"numero",texto:String(i+1)}),el("span",{clase:"nombre",texto:PASOS[i][0]})));
 barra.append(el("ol",{},botones.map(b=>el("li",{},b))));
 function pintar(){
  const si=guiado(),n=actual();document.body.classList.toggle("guiado",si);barra.hidden=!si;$("modoCompleto").hidden=!si;$("modoGuiado").hidden=si;$("enlacesGuia").hidden=!si;
  botones.forEach((b,i)=>{if(i+1===n)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")});
  if(si)seccion.dataset.paso=paso;else delete seccion.dataset.paso;
  $("tituloDiseno").textContent=si?PASOS[paso-1][1]:"Diseño paramétrico";$("ayudaPaso").hidden=!si;$("ayudaPaso").textContent=PASOS[paso-1][2];$("pasoImprimir").hidden=!si||paso!==4;
  if(si&&paso===3)$("ajustes").open=true;colocar(si?paso:0);
  $("intro").textContent=si?"Toca una pieza de la lista y sigue los cuatro pasos. ¿Es tu primera vez? Empieza por «Mi primera pieza».":"Elige una pieza, introduce sus cotas y comprueba el encaje en la impresora.";
  const sigue=paso<4&&PASOS[paso];pie.hidden=!si||paso===4;$("exports").hidden=si&&paso!==4;$("atrasGuia").hidden=!si;
  pie.replaceChildren(boton("Atrás",()=>irPaso(paso-1)),...(sigue?[boton("Siguiente: "+sigue[0],()=>irPaso(paso+1),{clase:"primary"})]:[]));
  pintarPractica();
 }
 // El foco va al título del paso: el lector de pantalla lo lee y el teclado sigue desde ahí.
 function irPaso(n,foco=true){
  if(n>actual()&&actual()>1&&!avanzar())return;
  if(n===1){ir("Inicio");if(foco)$("inicio").querySelector("h1").focus({preventScroll:true});window.scrollTo(0,0);return}
  paso=n;enPractica?.visto.add(n);ir("Diseño");if(foco)$("tituloDiseno").focus({preventScroll:true});window.scrollTo(0,0);
 }
 function abierta(nombre){pagina=nombre;pintar()}
 function cambiar(m){
  modo=m;enPractica=null;pintada="";try{localStorage.setItem(CLAVE,m)}catch{}
  if(m==="completo"&&!["Inicio","Diseño","Tareas"].includes(pagina))ir("Inicio");
  pintar();const t=document.querySelector("main>section:not([hidden]) h1");if(t){t.tabIndex=-1;t.focus({preventScroll:true})}window.scrollTo(0,0);
  avisar(m==="completo"?"Modo completo. Para volver al guiado, ve a Inicio.":"Modo guiado. «Modo completo» está arriba.");
 }
 // En el guiado no hay menú: quien da clase entra por aquí, y vuelve con «Elige».
 $("guiaTareas").onclick=e=>{e.preventDefault();ir("Tareas");const t=$("tareas").querySelector("h1");t.tabIndex=-1;t.focus({preventScroll:true});window.scrollTo(0,0)};
 $("modoCompleto").onclick=()=>cambiar("completo");$("modoGuiado").onclick=()=>cambiar("guiado");$("atrasGuia").onclick=()=>irPaso(3);

 // «Mi primera pieza»: usa el modo guiado sin cambiar el que se haya elegido.
 $("primeraPieza").onclick=()=>{enPractica={visto:new Set(),descargada:false};pintada="";empezar(PRACTICA.pieza());irPaso(2)};
 function dejar(){enPractica=null;pintada="";pintar();const t=document.querySelector("main>section:not([hidden]) h1");t.tabIndex=-1;t.focus({preventScroll:true})}
 function pintarPractica(){
  practica.hidden=!enPractica||!actual();if(!enPractica)return;
  const ahora=estado();if(ahora.mira)enPractica.visto.add(ahora.mira);
  const e={...ahora,...enPractica},hechos=PRACTICA.pasos.map(p=>p.hecho(e)),k=hechos.indexOf(false),n=actual();
  const x=JSON.stringify([hechos,n]);if(x===pintada)return;pintada=x;
  const dentro=practica.contains(document.activeElement),fin=k<0,p=PRACTICA.pasos[fin?hechos.length-1:k],aqui=p.paso===n;
  practica.replaceChildren(
   el("ol",{"aria-label":"Mi primera pieza"},PRACTICA.pasos.map((q,i)=>el("li",{"data-ok":String(hechos[i]),"aria-current":i===k?"step":null},el("span",{clase:"marca",role:"img","aria-label":hechos[i]?"Hecho":"Falta",texto:hechos[i]?"✓":"○"})," "+q.titulo,el("span",{clase:"cuenta",texto:" · "+(i+1)+" de "+hechos.length})))),
   el("p",{role:"status"},fin?"¡Hecho! Cuando salga de la impresora, vuelve y mira «¿Cómo ha salido?».":(p.paso===n+1&&n>1?"Pulsa «Siguiente: "+PASOS[p.paso-1][0]+"». ":"")+p.texto),
   el("div",{clase:"actions"},...(fin?[boton("¿Cómo ha salido?",()=>resultado()),boton("Elegir otra pieza",()=>{dejar();irPaso(1)})]:aqui||p.paso===n+1&&n>1?[]:[boton("Ir a «"+PASOS[p.paso-1][0]+"»",()=>irPaso(p.paso),{clase:"primary"})]),boton(fin?"Terminar":"Salir de la práctica",dejar)));
  if(dentro)practica.querySelector("button").focus();
 }
 return {guiado,abierta,irPaso,cambiado:pintarPractica,get paso(){return actual()},get practica(){return !!enPractica},
  descargada(){if(enPractica){enPractica.descargada=true;pintarPractica()}}};
}
