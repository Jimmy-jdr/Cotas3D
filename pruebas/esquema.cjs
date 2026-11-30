// Opcional: indicar la ruta a ajv/dist/2020 (Ajv 8) si no está instalado localmente.
const fs=require("node:fs");
const assert=require("node:assert/strict");
const Ajv=require(process.argv[2] || "ajv/dist/2020").default;
const ajv=new Ajv({strict:true,allErrors:true});
const schema=JSON.parse(fs.readFileSync("intercambio/design-1.schema.json"));
assert.ok(ajv.validateSchema(schema),JSON.stringify(ajv.errors));
const matches=ajv.compile(schema);
const read=p=>JSON.parse(fs.readFileSync(p));
const check=(data,expected,what)=>assert.equal(matches(data),expected,what+": "+ajv.errorsText(matches.errors));
for(const name of fs.readdirSync("ejemplos/intercambio")){
 const design=read("ejemplos/intercambio/"+name);check(design,true,name);
 delete design.units;delete design.templateRevision;check(design,true,name+" legado");
}
for(const name of ["caja-esp32-dht22","carcasa-esp32"])check(read("ejemplos/"+name+".json"),true,name);
for(const name of ["reto-viga","reto-nano"])check(read("ejemplos/"+name+".json"),false,name);
for(const name of ["version","columnas","unidades"])check(read("pruebas/invalidos/"+name+".json"),false,name);
check(read("pruebas/invalidos/avellanado.json"),true,"La regla relacional pertenece a la segunda validación");
console.log("Metasquema y validación independiente Draft 2020-12 correctos.");
