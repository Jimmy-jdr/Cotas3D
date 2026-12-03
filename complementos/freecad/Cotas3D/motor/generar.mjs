import {readFile, writeFile} from "node:fs/promises";
import {validateDesign} from "./js/interchange.js";
let entrada="";
for await(const bloque of process.stdin)entrada+=bloque;
const datos=JSON.parse(entrada);
try {
  validateDesign(datos);
  globalThis.self=globalThis;
  self.location=new URL("./js/engine.js",import.meta.url);
  globalThis.fetch=async url=>new Response(await readFile(new URL(url,self.location)));
  let respuesta;
  self.postMessage=d=>{respuesta=d};
  await import("./js/engine.js");
  async function pedir(type){
    await self.onmessage({data:{...datos,rev:1,type}});
    if(respuesta.type==="error")throw Error(respuesta.message);
    return respuesta;
  }
  await pedir("build");
  const {parts}=await pedir("reference");
  if(!parts.length||parts.some(p=>!p.valid||p.solids!==1||!(p.volumeMm3>0)))throw Error("La geometría contiene un cuerpo inválido.");
  const {blob}=await pedir("step");
  await writeFile("pieza.step",new Uint8Array(await blob.arrayBuffer()));
  await writeFile("medidas.json",JSON.stringify(parts));
} catch(error){console.error(error.message);process.exitCode=1}
