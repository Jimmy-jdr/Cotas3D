// node pruebas/disenos-anteriores.mjs "/ruta/a/la/edicion/anterior"
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {PROJECT} from "../js/config.js";
import {templates} from "../js/templates.js";
import {readDesign, sample} from "../js/interchange.js";
import {drawQR, shareURL, sharedState} from "../js/sharing.js";

if (!process.argv[2]) throw Error("Indica la carpeta descomprimida de la edición anterior.");
const raiz = pathToFileURL(resolve(process.argv[2]) + "/");
const anterior = await import(new URL("js/sharing.js", raiz));
const edicion = JSON.parse(await readFile(new URL("package.json", raiz))).version;
const origen = "https://jimmy-jdr.github.io/Cotas3D/";
function matrizQR(dibujar, enlace) {
  const trazos = createHash("sha256");
  const ctx = {fillRect(...coords) { trazos.update(JSON.stringify([this.fillStyle, ...coords])); }};
  const canvas = {getContext() {return ctx;}};
  dibujar(canvas, enlace);
  return [canvas.width, canvas.height, trazos.digest("hex")];
}
for (const plantilla of templates) {
  const archivo = new URL("ejemplos/intercambio/" + plantilla.id + ".json", raiz);
  const estado = readDesign(await readFile(archivo, "utf8"));
  estado.rotation = 90;
  if (plantilla.id === "placa") estado.values.pitch = 18;
  const enlace = anterior.shareURL(estado, origen);
  assert.deepEqual(sharedState(new URL(enlace).hash, sample, v => v), estado, plantilla.id);
  assert.equal(shareURL(estado, origen), enlace);
  assert.deepEqual(matrizQR(drawQR, enlace), matrizQR(anterior.drawQR, enlace));
}
console.log(edicion + " → " + PROJECT.version + ": 19 archivos JSON, 19 enlaces y 19 matrices QR verificados.");
