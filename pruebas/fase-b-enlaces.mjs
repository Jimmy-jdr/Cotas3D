import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {readFile} from "node:fs/promises";
import {sharedState} from "../js/sharing.js";
import {sample,validateDesign} from "../js/interchange.js";
const links=JSON.parse(execFileSync(process.env.PYTHON||"python3",["-B","pruebas/fase-b-creacion.py"]));
assert.equal(Object.keys(links).length,19);
for(const [tipo,[url,uuid]] of Object.entries(links)){
 const d=sharedState(new URL(url).hash,sample,validateDesign);
 const esperado=JSON.parse(await readFile("ejemplos/intercambio/"+tipo+".json","utf8"));
 assert.deepEqual(d.values,esperado.values,tipo);
 assert.deepEqual(d.cotas_cad,d.values);
 assert.equal(d.pieza_id,uuid);assert.equal(d.revision_cad,0);
 if(tipo==="carcasa")assert.deepEqual(d.placements,esperado.placements);
}
console.log("19 altas por el adaptador simulado, 19 enlaces abiertos por Taller, UUID, revisión y componentes conservados.");
