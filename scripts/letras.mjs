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
