// Contornos de DejaVu Sans para el banco de FreeCAD, sacados de la misma fuente y con la misma biblioteca que usa el Taller.
// Así el texto se dibuja igual en los dos sin Node.js. Medidas en unidades de la fuente.
import {loadFont,getFont} from "replicad";
import {readFileSync,writeFileSync} from "node:fs";
const datos=readFileSync("vendor/DejaVuSans.ttf");
// La fuente avisa de reglas de composición que no afectan a estos caracteres.
const avisar=console.warn;console.warn=()=>{};
await loadFont(datos.buffer.slice(datos.byteOffset,datos.byteOffset+datos.byteLength));
const fuente=getFont();
// Los del llavero (js/templates.js) y el punto de los rótulos de la galga.
const caracteres=[..." -.0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÁÉÍÑÓÚÜáéíñóúü"];
const glifos={};
const secuencia=t=>fuente.stringToGlyphs(t,fuente.defaultRenderOptions);
for(const c of caracteres){
 const [g]=secuencia(c),trazos=g.path.commands.map(c=>c.type+[c.x1,c.y1,c.x,c.y].filter(n=>n!==undefined).join(" ")).join("");
 if(/[^MLQZ0-9. -]/.test(trazos))throw Error("Contorno no previsto en «"+c+"»: "+trazos);
 glifos[c]=[g.advanceWidth,trazos];
}
// El Taller dibuja cada letra por separado y las separa solo con su avance. Si una versión futura une letras o ajusta
// los pares, el banco también tendrá que hacerlo.
for(const a of caracteres)for(const b of caracteres){
 const ancho=fuente.getAdvanceWidth(a+b,fuente.unitsPerEm);
 if(secuencia(a+b).length!==2||Math.abs(ancho-glifos[a][0]-glifos[b][0])>1e-6)throw Error("El Taller une o ajusta las letras «"+a+b+"».");
}
console.warn=avisar;
// Letras caladas: los huecos interiores se quedarían sueltos. Los sujeta una tira vertical, una por letra, que cruza el
// contorno que los rodea. De cada letra se guarda su superficie abierta y, si la lleva, la tira: [área, x, y0, y1].
const PUENTE=fuente.unitsPerEm/10,SOBRA=fuente.unitsPerEm/50;
const poligonos=trazos=>{
 const lista=[];let actual;
 for(const [,orden,numeros] of trazos.matchAll(/([MLQZ])([^MLQZ]*)/g)){
  const n=numeros.trim().split(" ").filter(Boolean).map(Number);
  if(orden==="M"){lista.push([n]);actual=n}
  else if(orden==="L"){lista.at(-1).push(n);actual=n}
  else if(orden==="Q"){for(let i=1;i<=64;i++){const t=i/64;lista.at(-1).push([0,1].map(e=>(1-t)**2*actual[e]+2*t*(1-t)*n[e]+t*t*n[e+2]))}actual=n.slice(2)}
 }
 return lista.filter(p=>p.length>2);
};
const area=p=>p.reduce((s,[x,y],i)=>{const [u,w]=p[(i+1)%p.length];return s+(x*w-u*y)/2},0);
const caja=p=>[0,1].map(e=>Math.min(...p.map(q=>q[e]))).concat([0,1].map(e=>Math.max(...p.map(q=>q[e]))));
const corta=(p,e,lim,signo)=>p.flatMap((a,i)=>{
 const b=p[(i+1)%p.length],da=signo*(a[e]-lim),db=signo*(b[e]-lim),t=da/(da-db);
 return [...(da>=0?[a]:[]),...(da*db<0?[[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]]:[])];
});
const redondo=x=>Math.round(x*100)/100;
const calado={};
for(const c of caracteres){
 const ps=poligonos(glifos[c][1]);if(!ps.length){calado[c]=[0];continue}
 const cajas=ps.map(caja),dentro=(a,b)=>a!==b&&a[0]>b[0]&&a[1]>b[1]&&a[2]<b[2]&&a[3]<b[3];
 const signo=Math.sign(area(ps[cajas.findIndex(a=>!cajas.some(b=>dentro(a,b)))]));
 const islas=cajas.filter((a,i)=>Math.sign(area(ps[i]))!==signo),total=Math.abs(ps.reduce((s,p)=>s+area(p),0));
 if(!islas.length){calado[c]=[redondo(total)];continue}
 const rodea=cajas.filter(b=>islas.some(a=>dentro(a,b))&&!islas.includes(b));
 if(rodea.length!==1)throw Error("«"+c+"» tiene huecos en varios contornos.");
 const x=islas.reduce((s,a)=>s+(a[0]+a[2])/2,0)/islas.length,[y0,y1]=[rodea[0][1]-SOBRA,rodea[0][3]+SOBRA];
 if(cajas.some(b=>b!==rodea[0]&&!islas.includes(b)&&b[1]<y1&&b[3]>y0))throw Error("La tira de «"+c+"» toca otro trazo.");
 if(islas.some(a=>a[0]>x-PUENTE/2||a[2]<x+PUENTE/2))console.warn("La tira de «"+c+"» es más ancha que uno de sus huecos.");
 const tapa=Math.abs(ps.reduce((s,p)=>s+area([[0,x-PUENTE/2,1],[0,x+PUENTE/2,-1],[1,y0,1],[1,y1,-1]].reduce((q,r)=>q.length?corta(q,...r):q,p)),0));
 calado[c]=[total-tapa,x,y0,y1].map(redondo);
}
writeFileSync("complementos/freecad/Cotas3D/cotas3d_fc/letras.json",JSON.stringify({unidades:fuente.unitsPerEm,glifos,calado})+"\n");
// Envolvente de cada letra, para que las reglas del Taller sepan lo que ocupa un texto sin dibujarlo.
const cajas={};
for(const c of caracteres){
 const caja=[Infinity,Infinity,-Infinity,-Infinity];let actual;
 for(const [,orden,numeros] of glifos[c][1].matchAll(/([MLQZ])([^MLQZ]*)/g)){
  const n=numeros.trim().split(" ").filter(Boolean).map(Number);if(orden==="Z")continue;
  const fin=n.slice(-2);
  if(orden!=="M")for(const e of [0,1]){
   const p=[actual[e],...(orden==="Q"?[n[e]]:[]),fin[e]],valores=[p[0],p.at(-1)];
   if(p.length===3&&(p[1]-p[0])*(p[2]-p[1])<0){const t=(p[0]-p[1])/(p[0]-2*p[1]+p[2]);valores.push((1-t)**2*p[0]+2*t*(1-t)*p[1]+t*t*p[2])}
   caja[e]=Math.min(caja[e],...valores);caja[e+2]=Math.max(caja[e+2],...valores);
  }
  actual=fin;
 }
 cajas[c]=[glifos[c][0],...(caja[0]<Infinity?caja:[])];
}
writeFileSync("js/letras-caja.js",`// Generado por scripts/letras.mjs: avance y envolvente de cada letra, en unidades de la fuente.
const UNIDADES=${fuente.unitsPerEm},LETRAS=${JSON.stringify(cajas)};
// Medidas en mm del texto dibujado y centro de su envolvente respecto al inicio del renglón.
export function medidaTexto(texto,tamano){
 let x=0,x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
 for(const c of texto){
  const [avance,a,b,d,e]=LETRAS[c]||[0];
  if(a!==undefined){x0=Math.min(x0,x+a);y0=Math.min(y0,b);x1=Math.max(x1,x+d);y1=Math.max(y1,e)}
  x+=avance;
 }
 if(x0===Infinity)return {w:0,l:0,cx:0,cy:0};
 const k=tamano/UNIDADES;return {w:(x1-x0)*k,l:(y1-y0)*k,cx:(x0+x1)/2*k,cy:(y0+y1)/2*k};
}
// Letras caladas: superficie abierta y, en las que tienen huecos interiores, la tira que los sujeta: [área, x, y0, y1].
const CALADO=${JSON.stringify(calado)};
// Tiras del texto calado en mm, respecto al inicio del renglón, y la superficie que deja abierta en mm².
export function calado(texto,tamano){
 const k=tamano/UNIDADES,tiras=[];let x=0,area=0;
 for(const c of texto){
  const [a,centro,y0,y1]=CALADO[c]||[0];area+=a*k*k;
  if(centro!==undefined)tiras.push({x:(x+centro)*k,y:(y0+y1)/2*k,w:tamano/10,l:(y1-y0)*k});
  x+=LETRAS[c]?.[0]??0;
 }
 return {tiras,area};
}
`);
