import {CATALOGO,NOMBRES,anadir,avisosLibre,cambiarBase,centros,descripcion,interviene,numeros,operacion,parametros,quitar,titulo} from "./libre.js";
const el=(tag,texto,clase)=>{const n=document.createElement(tag);if(texto)n.textContent=texto;if(clase)n.className=clase;return n};
// Contornos en la cara superior de la operación n, para señalarla en la vista 3D.
export function contornosDe(v,n){
 if(!numeros(v).includes(n))return [];
 const o=operacion(v,n);
 return centros(v,o).map(([x,y])=>{
  if(o.type!=="Taladro"&&o.shape!=="Redondeados")return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*o.w/2,y+b*o.l/2]);
  const w=o.type==="Taladro"?(o.seat==="Avellanado"?o.sink:o.d):o.w,l=o.type==="Taladro"?w:o.l,r=Math.min(w,l)/2;
  return Array.from({length:48},(_,k)=>{const a=2*Math.PI*(k+.5)/48,c=Math.cos(a),s=Math.sin(a);
   return [x+r*c+Math.sign(c)*(w/2-r),y+r*s+Math.sign(s)*(l/2-r)]});
 });
}
export function panelLibre({host,getState,commit,field,marcar,avisar}){
 let abierta=null,anterior="";
 const descripciones=new Map();
 const boton=(texto,etiqueta,fn)=>{const b=el("button",texto);b.type="button";if(etiqueta)b.setAttribute("aria-label",etiqueta);b.onclick=fn;return b};
 const campo=(destino,p)=>field(destino,{...p,label:(p.corto||p.label)+(typeof p.value==="number"&&p.step!==1?" (mm)":"")},getState().values[p.id],
  (s,x)=>{if(p.id==="base")s.values=cambiarBase(s.values,x);else s.values[p.id]=x});
 function señalar(){marcar(abierta===null?[]:contornosDe(getState().values,abierta),getState().values.height)}
 function actualizar(){
  const s=getState();
  for(const [n,nodo] of descripciones)if(numeros(s.values).includes(n))nodo.textContent=descripcion(s.values,n);
  const lista=host.querySelector(".avisos-libre");
  if(lista)lista.replaceChildren(...avisosLibre(s.values,s.nozzle).map(t=>el("li",t)));
 }
 function enfocar(selector){host.querySelector(selector)?.focus()}
 function añadir(tipo){
  const s=getState();
  try{
   const {values,n}=anadir(s.values,tipo,s.ultima_operacion),previa=abierta;abierta=n;
   if(!commit({...s,values,ultima_operacion:n})){abierta=previa;return}
   avisar(titulo(values,n)+": en el centro de la cara. Ajusta sus cotas.");
   const nodo=host.querySelector('[data-operacion="'+n+'"]');nodo?.scrollIntoView({block:"nearest"});nodo?.querySelector("input,select")?.focus({preventScroll:true});
  }catch(e){avisar(e.message)}
 }
 function dibujar(){
  const {values:v,...s}=getState(),lista=parametros(v),usada=p=>interviene(v,p.id);
  if(!numeros(v).includes(abierta))abierta=null;
  host.replaceChildren();descripciones.clear();
  const grupo=(texto,ids)=>{const f=el("fieldset","","grupo-libre");f.append(el("legend",texto));host.append(f);for(const p of lista.filter(p=>ids(p)&&usada(p)))campo(f,p);return f};
  const borde=p=>/^(corner|top|bottom)R?$/.test(p.id);
  grupo("Base",p=>!p.n&&!/^op/.test(p.id)&&!borde(p));
  grupo("Bordes",borde);
  const f=grupo("Operaciones",()=>false),ol=el("ol","","operaciones");
  for(const n of numeros(v)){
   const li=el("li"),cab=el("div","","operacion"),texto=el("div"),desc=el("small",descripcion(v,n));
   li.dataset.operacion=n;descripciones.set(n,desc);texto.append(el("strong",titulo(v,n)),desc);
   const editar=boton(abierta===n?"Cerrar":"Editar",(abierta===n?"Cerrar ":"Editar ")+titulo(v,n),()=>{abierta=abierta===n?null:n;dibujar();señalar();enfocar('[data-operacion="'+n+'"] button')});
   editar.setAttribute("aria-expanded",String(abierta===n));
   const quita=boton("Quitar","Quitar "+titulo(v,n),()=>{const nombre=titulo(v,n);if(abierta===n)abierta=null;const actual=getState();
    if(commit({...actual,values:quitar(actual.values,n),ultima_operacion:Math.max(actual.ultima_operacion||0,...numeros(actual.values))})){avisar("Has quitado «"+nombre+"». Puedes recuperar la operación con Deshacer.");enfocar(".anadir-libre button")}});
   cab.append(texto,editar,quita);li.append(cab);
   if(abierta===n)for(const p of lista.filter(p=>p.n===n&&usada(p)))campo(li,p);
   ol.append(li);
  }
  if(numeros(v).length)f.append(ol);else f.append(el("p","Todavía no hay operaciones. Añade la primera:"));
  const barra=el("div","","anadir-libre");barra.setAttribute("role","group");barra.setAttribute("aria-label","Añadir operación");
  for(const tipo of Object.keys(CATALOGO.operaciones)){const b=boton("+ "+NOMBRES[tipo],"Añadir "+NOMBRES[tipo].toLowerCase(),()=>añadir(tipo));b.disabled=numeros(v).length>=CATALOGO.maxOperaciones;barra.append(b)}
  const avisos=el("ul","","avisos-libre");avisos.setAttribute("aria-label","Avisos de fabricación");
  f.append(barra,avisos);actualizar();
 }
 return {dibujar,actualizar,señalar};
}
