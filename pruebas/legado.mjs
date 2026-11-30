// Ejecutar desde 1.1.0: node pruebas/legado.mjs ../carpeta-de-la-1.0.8
// Usa el lector original aislado de la interfaz gráfica.
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import vm from "node:vm";
import assert from "node:assert/strict";
import {templates as current} from "../js/templates.js";
import {sample,writeDesign} from "../js/interchange.js";
if(!process.argv[2])throw Error("Indica la carpeta de la versión 1.0.8 descomprimida.");
const base=pathToFileURL(resolve(process.argv[2])+"/");
const ui=await readFile(new URL("js/ui.js",base),"utf8");
const start=ui.indexOf("const key=P.name"),end=ui.indexOf("let state=fresh(",start);
assert.ok(start>=0 && end>start,"No se reconoce la interfaz 1.0.8");
const {PROJECT:P}=await import(new URL("js/config.js",base));assert.equal(P.version,"1.0.8");
const {templates,validate,defaults}=await import(new URL("js/templates.js",base));
const {layout,firstPlacement}=await import(new URL("js/catalog.js",base));
const check=vm.runInNewContext(ui.slice(start,end)+"\nchecked",{P,templates,validate,defaults,layout,firstPlacement});
for(const template of current){
 const fresh=sample(template);const data=JSON.parse(writeDesign(fresh));
 const recovered=check(data);assert.deepEqual(recovered.values,fresh.values);
 if(fresh.placements)assert.deepEqual(recovered.placements,fresh.placements);
}
console.log("El lector original 1.0.8 acepta los 19 archivos emitidos por 1.1.0.");
