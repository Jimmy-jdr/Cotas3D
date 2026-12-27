// El manifiesto que leen los ordenadores (descargas/cotas3d-estable.json) coincide con lo publicado.
// Uso, desde la raíz del repositorio: node pruebas/manifiesto-escritorio.mjs
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync,readdirSync} from "node:fs";
import {unzipSync} from "fflate";

const sha=b=>createHash("sha256").update(b).digest("hex");
const m=JSON.parse(readFileSync("descargas/cotas3d-estable.json","utf8"));
const version=JSON.parse(readFileSync("package.json","utf8")).version;
assert.deepEqual(Object.keys(m).sort(),["actualizador","sha256","version"],"Campos inesperados en cotas3d-estable.json");
assert.equal(m.version,version,"La versión del manifiesto difiere de package.json");

// Banco: la huella es la del ZIP de esta versión y su package.xml declara la misma versión.
const banco=readFileSync(`descargas/Cotas3D-FreeCAD-${m.version}.zip`);
assert.equal(m.sha256,sha(banco),"cotas3d-estable.json no lleva la huella del banco publicado");
const archivos=unzipSync(new Uint8Array(banco));
assert.match(new TextDecoder().decode(archivos["Cotas3D/package.xml"]),new RegExp(`<version>${m.version.replaceAll(".","\\.")}</version>`));
for(const [nombre,datos] of Object.entries(archivos)){
 if(nombre.endsWith("/"))continue;
 assert.ok(Buffer.from(datos).equals(readFileSync("complementos/freecad/"+nombre)),"El banco publicado difiere del repositorio: "+nombre);
}
// Y al revés: ningún archivo del banco se queda fuera del ZIP.
for(const e of readdirSync("complementos/freecad/Cotas3D",{recursive:true,withFileTypes:true})){
 const nombre=(e.parentPath.replaceAll("\\","/")+"/"+e.name).replace("complementos/freecad/","");
 if(e.isFile()&&!nombre.includes("__pycache__"))assert.ok(archivos[nombre],"Falta en el banco publicado: "+nombre);
}

// Servidor de Claude suelto: sus archivos son los del banco.
for(const [nombre,datos] of Object.entries(unzipSync(new Uint8Array(readFileSync(`descargas/Cotas3D-MCP-${m.version}.zip`))))){
 const propio=readFileSync("complementos/freecad/Cotas3D/"+nombre),texto=b=>nombre.endsWith(".cmd")?Buffer.from(b).toString("latin1").replaceAll("\r\n","\n"):Buffer.from(b).toString("latin1");
 assert.ok(nombre.endsWith("/")||texto(datos)===texto(propio),"El servidor de Claude publicado difiere del repositorio: "+nombre);
}

// Actualizador: la huella es la de actualizar.py dentro de su ZIP, idéntico al del repositorio.
const actualizador=unzipSync(new Uint8Array(readFileSync("descargas/Cotas3D-Actualizador-escritorio.zip")));
const script=actualizador["actualizador/actualizar.py"];
assert.ok(Buffer.from(script).equals(readFileSync("complementos/actualizador/actualizar.py")),"El actualizar.py publicado difiere del repositorio");
assert.equal(m.actualizador,sha(script),"cotas3d-estable.json no lleva la huella del actualizador publicado");
console.log("Manifiesto de escritorio "+m.version+": huellas del banco ("+m.sha256.slice(0,8)+") y del actualizador ("+m.actualizador.slice(0,8)+") correctas.");
