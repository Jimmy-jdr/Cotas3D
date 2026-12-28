import {boton,el} from "./dom.js";
import {pasosLaminador,tarjeta} from "./lista-imprimir.js";
import {problemas} from "./resultado.js";
// Tarjeta «Lista para imprimir», lo que hay que hacer en el laminador y «¿Cómo ha salido?».
const MARCA={bien:["✓","Bien"],aviso:["▲","Atención"],mal:["✗","Problema"]};
const marca=e=>el("span",{clase:"marca",role:"img","aria-label":MARCA[e][1],texto:MARCA[e][0]});
// Botones que corrigen una cota. Si ya estaban los mismos, no se rehacen: el clic que saca del campo no debe perder su botón.
export function ponerArreglos(caja,lista,aplicar){
 const x=JSON.stringify(lista.map(a=>[a.cota,a.valor,a.texto]));if(caja.dataset.arreglos===x)return;caja.dataset.arreglos=x;
 caja.replaceChildren(...lista.map(a=>boton(a.texto,e=>aplicar(a,e.detail===0))));
}
export function panelListo({antes,imprimir,salido,aplicar,volver,verZona,verMedidas,hacer,conGalga=()=>true}){
 const titulo=el("h3",{id:"tituloLista",tabIndex:-1}),lista=el("ul"),gasto=el("p",{clase:"gasto"}),panel=el("section",{id:"listaImprimir",clase:"lista-imprimir","aria-labelledby":"tituloLista","aria-busy":"true"},titulo,lista,gasto,el("p",{clase:"nota","data-masa-tarea":"",hidden:true}));
 const dicho=el("span",{role:"status"});titulo.append(dicho);antes.before(panel);
 let salida="",abierto=null;
 const ACCIONES={volver:()=>boton("Volver a la recomendada",volver),zona:()=>boton("Ver la zona",verZona),medidas:()=>boton("Ver las medidas",verMedidas)};
 function esperar(){panel.setAttribute("aria-busy","true");delete panel.dataset.estado;dicho.textContent="Comprobando la pieza…";lista.replaceChildren();gasto.textContent=""}
 // «extra» son las acciones de cada fila: {id:[arreglo | "volver" | "zona" | "medidas"]}.
 function mostrar(r,d,solido,extra={},avisos=[]){
  const t=tarjeta(r,d,solido,avisos),foco=panel.contains(document.activeElement);
  panel.setAttribute("aria-busy","false");panel.dataset.estado=t.estado;const texto=MARCA[t.estado][0]+" "+t.titulo;if(dicho.textContent!==texto)dicho.replaceChildren(marca(t.estado)," "+t.titulo);
  lista.replaceChildren(...t.filas.map(f=>el("li",{"data-fila":f.id,"data-estado":f.estado},marca(f.estado),el("strong",{texto:f.nombre}),el("span",{texto:f.texto}),
   extra[f.id]?.length?el("div",{clase:"arreglos"},extra[f.id].map(a=>typeof a==="string"?ACCIONES[a]():boton(a.texto,e=>aplicar(a,e.detail===0)))):null)));
  gasto.textContent=t.resumen;if(foco)(lista.querySelector("button")??titulo).focus?.();
  imprimir.replaceChildren(el("h2",{texto:t.estado==="mal"?"Antes de descargar":"Después de descargar"}),
   ...(t.estado==="mal"?[el("p",{texto:"Corrige lo que la tarjeta marca con ✗."})]:[el("ol",{},pasosLaminador(t,r.placas.length).map(texto=>el("li",{texto})))]));
  resultado(d,t.filas);return t;
 }
 function resultado(d,filas){
  const l=problemas(d,filas).map(q=>({...q,botones:q.botones.filter(b=>b.hacer.tipo!=="galga"||conGalga())})),x=JSON.stringify(l);if(x===salida)return;salida=x;
  salido.replaceChildren(el("p",{texto:"Busca lo que le pasa a tu pieza. Cambia una sola cosa y vuelve a imprimir."}),
   ...l.map(q=>{const n=el("details",{open:abierto===q.id,"data-problema":q.id},el("summary",{texto:q.titulo}),el("p",{},el("strong",{texto:"Causa probable: "}),q.causa),el("ul",{},q.cambios.map(texto=>el("li",{texto}))),
    q.botones.length?el("div",{clase:"actions"},q.botones.map(b=>boton(b.texto,()=>hacer(b.hacer)))):null);n.ontoggle=()=>{if(n.isConnected)abierto=n.open?q.id:abierto===q.id?null:abierto};return n}),
   el("p",{clase:"nota",texto:"Causas habituales, a criterio de la app: no salen de una norma ni son un diagnóstico de tu impresora."}));
 }
 return {esperar,mostrar};
}
