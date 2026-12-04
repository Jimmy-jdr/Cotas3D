import {execFileSync} from "node:child_process";
execFileSync(process.execPath,["scripts/sincronizar-motor.mjs","--verificar"],{stdio:"inherit"});
import assert from "node:assert/strict";
import {readFile,readdir} from "node:fs/promises";
import {createHash} from "node:crypto";
const motor="complementos/freecad/Cotas3D/motor/";
for(const dir of ["js","vendor","licenses"]){
 for(const nombre of await readdir(motor+dir)){
  const ruta=dir+"/"+nombre;
  const hash=async p=>createHash("sha256").update(await readFile(p)).digest("hex");
  assert.equal(await hash(motor+ruta),await hash(ruta),ruta);
 }
}
console.log("Coinciden los SHA-256 de los recursos compartidos de Taller y FreeCAD.");
