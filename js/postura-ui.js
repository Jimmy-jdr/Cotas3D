// Panel «Para imprimir»: en qué cara se apoya cada cuerpo, por qué, y cómo cambiarlo.
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n};
const MARCA={bien:["✓","Bien"],aviso:["▲","Atención"],mal:["✗","Problema"]};
export function panelPostura({host,cambiar,verPlaca,verZona}){
 const panel=el("section","para-imprimir");panel.id="paraImprimir";panel.setAttribute("aria-labelledby","tituloImprimir");
 const titulo=el("h3",undefined,"Para imprimir"),placas=el("div","placas"),antes=el("button",undefined,"‹"),cual=el("strong"),despues=el("button",undefined,"›"),cuerpo=el("div");
 titulo.id="tituloImprimir";antes.setAttribute("aria-label","Placa anterior");despues.setAttribute("aria-label","Placa siguiente");cual.setAttribute("role","status");
 antes.onclick=()=>verPlaca(-1);despues.onclick=()=>verPlaca(1);placas.append(antes,cual,despues);
 const cabecera=el("div","cabecera");cabecera.append(titulo,placas);panel.append(cabecera,cuerpo);host.append(panel);
 let abierta="";
 function esperar(){panel.setAttribute("aria-busy","true");placas.hidden=true;cuerpo.replaceChildren(el("p",undefined,"Buscando la mejor postura…"))}
 function mostrar(r,n){
  const foco=document.activeElement?.closest?.("#paraImprimir")&&document.activeElement.dataset.foco;
  panel.setAttribute("aria-busy","false");placas.hidden=r.placas.length<2;cual.textContent="Placa "+(n+1)+" de "+r.placas.length;antes.disabled=n===0;despues.disabled=n===r.placas.length-1;
  // Los cuerpos iguales se explican una sola vez.
  const grupos=[];for(const s of r.placas[n]){const c=r.cuerpos[s.cuerpo],igual=grupos.find(g=>g.c.clave===c.clave&&g.c.texto.frases.join()===c.texto.frases.join()&&g.c.medidas.every((m,i)=>m.resumen===c.medidas[i].resumen));if(igual)igual.nombres.push(c.nombre);else grupos.push({c,nombres:[c.nombre]})}
  cuerpo.replaceChildren(...grupos.map(g=>ficha(g,r)),...(r.esquinas[n]?[aviso("Ocupa la esquina delantera izquierda, de 18 × 28 mm, donde la X1 y la P1 no imprimen. Muévela o gírala en Bambu Studio.")]:[]));
  if(foco)cuerpo.querySelector('[data-foco="'+CSS.escape(foco)+'"]')?.focus();
 }
 const aviso=t=>{const p=el("p","aviso-cota",t);return p};
 function ficha({c,nombres},r){
  nombres.sort((a,b)=>a.localeCompare(b,"es",{numeric:true}));
  const caja=el("div","postura"),nombre=nombres.length>1?nombres.slice(0,-1).join(", ")+" y "+nombres.at(-1):nombres[0],[signo,leido]=MARCA[c.texto.estado],[primera,...resto]=c.texto.frases;
  caja.dataset.estado=c.texto.estado;const botones=el("div","actions");let detalle;
  if(r.cuerpos.length>1)caja.append(el("h4",undefined,nombre));
  const p=el("p","titular"),m=el("span","marca",signo);m.setAttribute("role","img");m.setAttribute("aria-label",leido);p.append(m,el("span",undefined,primera));caja.append(p);
  if(resto.length)caja.append(el("p","detalle",resto.join(" ")));
  if(c.zona){const b=el("button",undefined,"Ver la zona");b.dataset.foco="zona-"+nombres[0];b.onclick=verZona;botones.append(b)}
  if(c.medidas.length>1){
   const d=el("details"),s=el("summary",undefined,"Comparar y cambiar la postura"),f=el("fieldset"),l=el("legend",undefined,"Cara que va sobre la cama");s.dataset.foco="abrir-"+nombres[0];
   d.open=abierta===nombres[0];d.ontoggle=()=>{if(d.isConnected)abierta=d.open?nombres[0]:abierta===nombres[0]?"":abierta};f.append(l);
   for(const x of c.medidas){
    const e=el("label"),i=el("input"),t=el("span",undefined,x.cara.replace(/^(la cara|el arista|el) /,"").replace(/^./,a=>a.toUpperCase())),cuesta=el("small",undefined,x.resumen);
    i.type="radio";i.name="postura-"+nombres[0];i.checked=x.clave===c.clave;i.dataset.foco="p-"+nombres[0]+x.clave;i.onchange=()=>cambiar(nombres,x.clave===c.recomendada?null:x.clave);
    if(x.clave===c.recomendada)t.append(el("em",undefined," · recomendada"));e.append(i,t,cuesta);f.append(e);
   }
   d.append(s,f);
   if(c.manual){const b=el("button",undefined,"Volver a la recomendada");b.dataset.foco="abrir-"+nombres[0];b.onclick=()=>cambiar(nombres,null);botones.append(b)}
   detalle=d;
  }
  if(botones.childElementCount)caja.append(botones);if(detalle)caja.append(detalle);
  return caja;
 }
 return {esperar,mostrar};
}
