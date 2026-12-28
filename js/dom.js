// Crea un elemento. El texto entra siempre como texto, nunca como HTML.
export function el(tag,props={},...hijos){
 const n=document.createElement(tag);
 for(const [k,v] of Object.entries(props)){
  if(v===undefined||v===null||v===false)continue;
  if(k==="texto")n.textContent=v;else if(k==="clase")n.className=v;else if(/^(aria-|data-|role$|for$)/.test(k))n.setAttribute(k,v);else n[k]=v;
 }
 n.append(...hijos.flat().filter(h=>h!==undefined&&h!==null&&h!==false));return n;
}
export const boton=(texto,onclick,props={})=>el("button",{type:"button",texto,onclick,...props});
// Pregunta antes de borrar o sustituir algo. El foco va a la opción que no cambia nada.
export function preguntar(host,texto,si,hacer,no="No"){
 const antes=document.activeElement,cerrar=()=>{caja.remove();if(antes?.isConnected)antes.focus()};
 host.querySelector(":scope>.pregunta")?.remove();
 const seguir=boton(no,cerrar),caja=el("div",{clase:"pregunta",role:"group","aria-label":texto},el("p",{texto}),el("div",{clase:"actions"},boton(si,()=>{caja.remove();hacer()}),seguir));
 caja.onkeydown=e=>{if(e.key==="Escape")cerrar()};host.append(caja);seguir.focus();
}
