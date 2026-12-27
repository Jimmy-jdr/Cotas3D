import {copyFile,readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
const motor="complementos/freecad/Cotas3D/motor/";
const archivos={
 js:["advanced-designs.js","catalog.js","engine.js","error-cota.js","gear-info.js","interchange.js","letras-caja.js","level-templates.js","libre.js","reference.js","templates.js"],
 vendor:["DejaVuSans.ttf","replicad_single.wasm"],
 licenses:["DejaVu.txt","replicad.txt","replicad-node_modules-opentype.js.txt","replicad-opencascadejs.txt"]
};
const hash=async p=>createHash("sha256").update(await readFile(p)).digest("hex");
for(const [dir,nombres] of Object.entries(archivos)){
 for(const nombre of nombres){
  const ruta=dir+"/"+nombre;
  if(!process.argv.includes("--verificar"))await copyFile(ruta,motor+ruta);
  if(await hash(ruta)!==await hash(motor+ruta))throw Error("Error de copia: "+ruta);
 }
}
