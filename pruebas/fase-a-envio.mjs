import assert from "node:assert/strict";
import {iniciarConexion} from "../js/taller-local.js";
import {readFile} from "node:fs/promises";
import {pasaDeAntes} from "../js/medidas.js";
import {validateDesign} from "../complementos/freecad/Cotas3D/motor/js/interchange.js";
const uuid="11111111-2222-4333-8444-555555555555";
async function envio(id, values, estado, elegir, enlazada=false){
  const campos=new Map(), solicitudes=[], avisos=[];
  globalThis.document={addEventListener(){},getElementById(id){
    if(!campos.has(id))campos.set(id,{dataset:{},addEventListener(){}});
    return campos.get(id);
  }};
  globalThis.sessionStorage={getItem:()=>"prueba"};
  globalThis.window={confirm(texto){avisos.push(texto);return elegir;}};
  globalThis.setTimeout=()=>0;
  globalThis.fetch=async url=>{
    solicitudes.push(url.split("/").pop());
    return {ok:true,json:async()=>url.endsWith("/estado")?estado:{documento:"Ensayo",solidos:1,pieza_id:uuid}};
  };
  const diseno={id,values,...(enlazada?{pieza_id:uuid}:{})};
  let exportaciones=0;
  iniciarConexion(()=>JSON.stringify(diseno),()=>{},{pasaDeAntes,step:async()=>{exportaciones++;return "STEP";}});
  await campos.get("enviarFreeCAD").onclick();
  return {solicitudes,avisos,exportaciones,mensaje:campos.get("resultadoFreeCAD").textContent};
}
const casos=[
  ["caja",{}, {version:"1.3.2",parametricas:[]},/actualiz/i],
  ["termica",{mark:"UT"}, {version:"1.3.6",parametricas:["termica"]},/grabado/i],
  ["caja",{}, {version:"1.3.7",parametricas:[],requieren_node:["caja"],node_ok:false},/Node/i]
];
for(const [id,v,info,razon] of casos){
 for(const aceptar of [false,true]){
  const r=await envio(id,v,{...info,envio_solidos:true},aceptar);
  assert.match(r.avisos[0]??"",razon);
  assert.match(r.avisos[0],/STEP/);
  assert.equal(r.exportaciones,Number(aceptar));
  assert.deepEqual(r.solicitudes,aceptar?["estado","solido"]:["estado"]);
 }
}
const enlazada=await envio("termica",{mark:"UT"},{version:"1.3.6",parametricas:["termica"],envio_solidos:true},true,true);
assert.deepEqual(enlazada.solicitudes,["estado"]);
assert.match(enlazada.mensaje,/grabado/i);
// Un banco anterior a las medidas ampliadas no recibe una pieza que rechazaría: se pide actualizarlo.
for(const [width,grandes,pide] of [[100,undefined,true],[100,true,false],[20,undefined,false]]){
 const r=await envio("abrazadera",{tube:18,width,wall:2,gap:.25},{version:"1.2.1",parametricas:["abrazadera"],medidas_grandes:grandes},false);
 assert.equal(/anterior a las medidas ampliadas/.test(r.mensaje),pide,width+" "+grandes+": "+r.mensaje);
}
// Ni uno anterior al avellanado por las dos caras. Con las demás bocas se envía como siempre.
for(const [seat,dos,pide] of [["Avellanado por las dos caras",undefined,true],["Avellanado por las dos caras",true,false],["Avellanado",undefined,false],["Sin avellanar",undefined,false]]){
 const r=await envio("libre",{base:"Placa",op1_type:"Taladro",op1_seat:seat},{version:"1.2.1",parametricas:["libre"],pestanas:true,ventilacion:true,medidas_grandes:true,avellanado_doble:dos},false);
 assert.equal(/anterior al avellanado por las dos caras de «Pieza nueva»\. Actualízalo/.test(r.mensaje),pide,seat+" "+dos+": "+r.mensaje);assert.equal(r.solicitudes.length,pide?1:2,seat+" "+dos+": "+r.solicitudes);
}
const caja=JSON.parse(await readFile("ejemplos/intercambio/caja.json","utf8"));
validateDesign({...caja,pieza_id:uuid,cad:"freecad"});
console.log("STEP requiere consentimiento; cancelar conserva el diseño. UUID aceptado por el motor.");
