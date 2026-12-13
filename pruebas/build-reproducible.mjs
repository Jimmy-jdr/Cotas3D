// Comprueba que npm run build regenera exactamente los archivos del repositorio.
// Así se detecta cualquier retoque a mano en app.js, js/engine.js, service-worker.js y demás archivos generados.
// Compila en una copia temporal: no modifica la carpeta de trabajo. Necesita git y las dependencias de npm ci.
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {copyFileSync,existsSync,mkdirSync,mkdtempSync,readFileSync,rmSync,symlinkSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname,join,resolve} from "node:path";

const raiz=resolve(".");
if(!existsSync(join(raiz,"node_modules/esbuild")))throw Error("Faltan las dependencias: ejecuta npm ci en la raíz.");
const archivos=execFileSync("git",["ls-files","-z"],{encoding:"utf8"}).split("\0").filter(Boolean).filter(f=>existsSync(f));
const copia=mkdtempSync(join(tmpdir(),"cotas3d-build-"));
try{
 for(const f of archivos){
  mkdirSync(dirname(join(copia,f)),{recursive:true});
  // descargas/ solo se lee (huella de la caché): basta un enlace.
  if(f.startsWith("descargas/"))symlinkSync(join(raiz,f),join(copia,f));
  else copyFileSync(f,join(copia,f));
 }
 symlinkSync(join(raiz,"node_modules"),join(copia,"node_modules"));
 execFileSync(process.execPath,["build.mjs"],{cwd:copia,stdio:["ignore","ignore","inherit"]});
 const distintos=archivos.filter(f=>!f.startsWith("descargas/")&&!readFileSync(f).equals(readFileSync(join(copia,f))));
 assert.deepEqual(distintos,[],"npm run build cambia estos archivos (¿retoque a mano o build sin ejecutar?):\n"+distintos.join("\n"));
 console.log("npm run build regenera exactamente los "+archivos.length+" archivos del repositorio.");
}finally{rmSync(copia,{recursive:true,force:true})}
