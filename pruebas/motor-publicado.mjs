// Adaptador de ensayo para la distribución sin node_modules. La huella protege
// la correspondencia entre los nombres internos del compilador y las APIs CAD.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile} from "node:fs/promises";

export async function cargarMotorPublicado() {
  const motor = new URL("../js/engine.js", import.meta.url);
  const codigo = await readFile(motor, "utf8");
  assert.equal(createHash("sha256").update(codigo).digest("hex"),
    "f613afd90615fd3a070e15579f85c4b34bc0789e0a510887062a0e54e5e4c6c2",
    "El motor publicado ha cambiado. Revisa las exportaciones del adaptador de ensayo.");
  globalThis.self = globalThis;
  self.location = motor;
  globalThis.fetch = async ruta => new Response(await readFile(new URL(ruta, motor)));
  const referencia = new URL("./reference.js", motor).href;
  const modulo = codigo.replaceAll("import.meta.url", JSON.stringify(motor.href)).replace('"./reference.js"', JSON.stringify(referencia))
    + "\nexport {Ky as kernel, df as generate, Mh as exportSTEP, oc as measureVolume};";
  const herramientas = await import("data:text/javascript;base64," + Buffer.from(modulo).toString("base64"));
  return {...herramientas, oc: await herramientas.kernel};
}
