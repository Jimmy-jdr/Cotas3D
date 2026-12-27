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
writeFileSync("complementos/freecad/Cotas3D/cotas3d_fc/letras.json",JSON.stringify({unidades:fuente.unitsPerEm,glifos})+"\n");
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
`);
