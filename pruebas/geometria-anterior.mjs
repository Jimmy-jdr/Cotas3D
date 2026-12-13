// Compara la geometría de los diseños de ejemplo de una edición anterior construidos con su motor y con el actual.
// Uso: node pruebas/geometria-anterior.mjs carpeta-de-la-edicion-anterior
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {readFileSync,readdirSync} from "node:fs";
import {join,resolve} from "node:path";
import {readDesign} from "../js/interchange.js";

if(!process.argv[2])throw Error("Indica la carpeta descomprimida de la edición anterior.");
const raiz=resolve(process.argv[2]);
const carpeta=join(raiz,"ejemplos/intercambio");
const archivos=readdirSync(carpeta).filter(n=>n.endsWith(".json")).sort();
const casos=archivos.map(n=>{
 const d=readDesign(readFileSync(join(carpeta,n),"utf8"));
 return {id:d.id,values:d.values,...(d.placements?{placements:d.placements}:{})};
});
const medir=engine=>JSON.parse(execFileSync(process.execPath,["pruebas/motor-aislado.mjs",engine],{input:JSON.stringify(casos),maxBuffer:1<<26}));
const antes=medir(join(raiz,"js/engine.js")), ahora=medir("js/engine.js");
archivos.forEach((n,i)=>{
 assert.equal(antes[i].error,undefined,n+": no se construye con el motor anterior: "+antes[i].error);
 assert.deepEqual(ahora[i],antes[i],n+": la geometría difiere de la edición anterior.");
});
console.log(archivos.length+" diseños de ejemplo de la edición anterior: misma geometría (sólidos, validez, volumen y envolvente) con el motor actual.");
