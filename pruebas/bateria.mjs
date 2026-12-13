// Batería de regresión de Cotas3D: ejecuta todas las pruebas de Node de pruebas/ y las test-phase*.mjs de la raíz.
// Uso, desde la raíz del repositorio: node pruebas/bateria.mjs   (o sh pruebas/bateria.sh)
// Necesita git (para extraer las ediciones anteriores del historial), python3 y las dependencias de npm.
// Las pruebas .py no entran: requieren FreeCAD, Windows o un equipo con el banco instalado.
import {execFileSync,execSync,spawnSync} from "node:child_process";
import {mkdtempSync,readdirSync,rmSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";

// Ediciones anteriores del historial que algunas pruebas usan como referencia.
const ediciones={"1.0.8":"6b4be90","1.3.7":"287844b","1.4.0":"37c59ac"};
// Módulos auxiliares que no son pruebas por sí mismos.
const auxiliares=new Set(["motor-aislado.mjs","bateria.mjs"]);

const temporal=mkdtempSync(join(tmpdir(),"cotas3d-bateria-"));
const carpeta={};
for(const [version,commit] of Object.entries(ediciones)){
 carpeta[version]=join(temporal,version);
 execSync(`mkdir -p "${carpeta[version]}" && git archive ${commit} | tar -x -C "${carpeta[version]}"`,{stdio:["ignore","ignore","inherit"]});
}
const plan=join(temporal,"plan.json");
writeFileSync(plan,execFileSync("python3",["pruebas/plan-cad.py"],{env:{...process.env,PYTHONDONTWRITEBYTECODE:"1"}}));

const argumentos={
 "pruebas/legado.mjs":[carpeta["1.0.8"]],
 "pruebas/disenos-anteriores.mjs":[carpeta["1.3.7"]],
 "pruebas/ejecutar-recetas.mjs":[plan],
 "pruebas/geometria-anterior.mjs":[carpeta["1.4.0"]],
 "pruebas/llavero-caracteres.mjs":[carpeta["1.4.0"]]
};
const pruebas=[
 ...readdirSync("pruebas").filter(n=>n.endsWith(".mjs")&&!auxiliares.has(n)).sort().map(n=>"pruebas/"+n),
 ...readdirSync(".").filter(n=>/^test-phase\d+\.mjs$/.test(n)).sort()
];

const resultado={bien:[],omitidas:[],fallos:[]};
for(const prueba of pruebas){
 const inicio=Date.now();
 const r=spawnSync(process.execPath,[prueba,...(argumentos[prueba]??[])],{encoding:"utf8",maxBuffer:1<<26,env:{...process.env,PYTHONDONTWRITEBYTECODE:"1"}});
 const segundos=((Date.now()-inicio)/1000).toFixed(0)+" s";
 const ultima=(r.stdout||"").trim().split("\n").filter(Boolean).at(-1)??"";
 if(r.status===0){resultado.bien.push(prueba);console.log("BIEN     "+prueba+" ("+segundos+") "+ultima.slice(0,160))}
 else if(r.status===77){resultado.omitidas.push(prueba);console.log("OMITIDA  "+prueba+" · "+ultima)}
 else{
  resultado.fallos.push(prueba);
  console.log("FALLA    "+prueba+" ("+segundos+")");
  console.log((r.stdout+"\n"+r.stderr).trim().split("\n").slice(-25).map(l=>"         "+l).join("\n"));
 }
}
rmSync(temporal,{recursive:true,force:true});
console.log(`\n${pruebas.length} pruebas: ${resultado.bien.length} bien, ${resultado.fallos.length} fallos, ${resultado.omitidas.length} omitidas.`);
if(resultado.omitidas.length)console.log("Omitidas: "+resultado.omitidas.join(", "));
if(resultado.fallos.length){console.log("Fallos: "+resultado.fallos.join(", "));process.exitCode=1}
