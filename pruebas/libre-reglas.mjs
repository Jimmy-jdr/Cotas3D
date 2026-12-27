// «Pieza nueva»: reglas de la base, los bordes y las operaciones, sin construir sólidos.
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import * as L from "../js/libre.js";
const falla=(v,campo,texto)=>assert.throws(()=>L.validarLibre(v),e=>{
 assert.match(e.message,texto);assert.ok(e.campos.includes(campo),campo+" no está en "+e.campos);return true});
const placa=(extra={})=>({...L.nueva(),...extra});
const con=(v,tipo,extra={})=>{const r=L.anadir(v,tipo);for(const [k,x] of Object.entries(extra))r.values["op"+r.n+"_"+k]=x;return r.values};

// Todo lo que entra con «Añadir» cabe, también en las bases más pequeñas que lo permiten.
const BASES=Object.keys(L.CATALOGO.bases),TIPOS=Object.keys(L.CATALOGO.operaciones);
for(const base of BASES)for(const lado of [14,50,250])for(const tipo of TIPOS){
 let v=L.cambiarBase(placa(),base);
 for(const k of ["length","width","outer","flat"])if(k in v)v[k]=lado;
 v=con(v,tipo);L.validarLibre(v);
 assert.deepEqual(L.completar(L.resumida(v)),v);
}
// Una de cada, juntas, caben en todas las bases, y cada una puede pasar a cualquier cara y volver.
for(const base of BASES){
 const v=TIPOS.reduce((x,t)=>con(x,t),L.cambiarBase(placa(),base));L.validarLibre(v);
 for(const n of L.numeros(v))for(const c of L.caras(base,v["op"+n+"_type"])){const x=L.cambiarCara(v,n,c);L.validarLibre(x);assert.equal(x["op"+n+"_face"],c);L.validarLibre(L.cambiarCara(x,n,L.caras(base)[0]))}
 // Y la pieza entera pasa de una base a otra sin quedarse con cotas imposibles.
 for(const otra of BASES){const x=L.cambiarBase(v,otra);L.validarLibre(x);assert.equal(L.numeros(x).length,TIPOS.length)}
}
// Los números no se reutilizan y quitar una operación no renombra las demás.
{let v=con(con(con(placa(),"Taladro"),"Hueco"),"Rejilla");v=L.quitar(v,2);assert.deepEqual(L.numeros(v),[1,3]);
 assert.equal(L.anadir(v,"Taladro").n,4);assert.equal(L.anadir(L.quitar(v,3),"Taladro",3).n,4);assert.equal(L.titulo(v,3),"Rejilla 3")}
// Bordes: el aviso nombra el borde y su máximo.
falla(placa({corner:"Redondeo",cornerR:30}),"cornerR",/Esquinas: 30 mm no cabe\. El máximo es 24,6 mm/);
falla(placa({top:"Chaflán",topR:3,bottom:"Redondeo",bottomR:3}),"bottomR",/suman 6 mm/);
falla(placa({corner:"Redondeo",cornerR:1,top:"Redondeo",topR:2}),"topR",/Con esquinas de 1 mm/);
falla(placa({length:16.3,corner:"Chaflán",cornerR:7.6,top:"Redondeo",topR:1.4}),"topR",/Con esquinas de 7,6 mm, el máximo es 1,2 mm/);
L.validarLibre(placa({corner:"Redondeo",cornerR:4,top:"Chaflán",topR:1,bottom:"Redondeo",bottomR:1}));
// Operaciones: cada aviso nombra la operación.
falla(con(placa(),"Taladro",{end:"Ciego",depth:4.8}),"op1_depth",/^Taladro 1\. La profundidad.*4,6 mm/);
falla(con(placa(),"Taladro",{seat:"Avellanado",sink:4}),"op1_sink",/mayor que el taladro/);
falla(con(placa(),"Taladro",{place:"En las esquinas",margin:2}),"op1_margin",/No cabe en la cara/);
falla(con(placa(),"Hueco",{w:49.5,l:10,cols:2,px:30}),"op1_px",/al menos 49,9 mm/);
falla(con(placa(),"Hueco",{place:"Desde los bordes",x:5}),"op1_x",/No cabe/);
falla(con(L.cambiarBase(placa(),"Cilindro"),"Taladro",{place:"En círculo",pcd:48}),"op1_pcd",/No cabe/);
falla(con(L.cambiarBase(placa(),"Cilindro"),"Taladro",{place:"En círculo",pcd:10,count:12}),"op1_count",/se tocan/);
falla(con(placa({length:250,width:250}),"Rejilla",{w:200,l:200,mesh:"Agujeros",opening:2,bar:2}),"op1_opening",/200 formas/);
{let v=placa({length:250,width:250});for(let i=0;i<21;i++)v=con(v,"Taladro");falla(v,"base",/20 operaciones/)}
falla(con(placa(),"Taladro",{place:"En las esquinas",margin:24}),"op1_margin",/se tocan/);
falla(con(placa(),"Taladro",{d:5.7,sink:8.7,seat:"Avellanado",end:"Ciego",depth:1.5}),"op1_sink",/debe quedar por encima de 1,5 mm/);
// El borde inferior cuenta para lo que llega hasta él.
falla(con(placa({bottom:"Chaflán",bottomR:3}),"Taladro",{place:"Desde los bordes",x:5,y:25}),"op1_x",/No cabe/);
L.validarLibre(con(placa({bottom:"Chaflán",bottomR:3}),"Taladro",{place:"Desde los bordes",x:5,y:25,end:"Ciego",depth:2}));
// Cambiar de base conserva las operaciones y centra las que ya no tienen sentido.
{const v=L.cambiarBase(con(placa(),"Taladro",{place:"En las esquinas"}),"Cilindro");assert.equal(v.op1_place,"Centrado");assert.ok(!("length" in v)&&v.outer===50)}
assert.throws(()=>L.parametros({base:"Cubo"}),/Elige una base/);
assert.throws(()=>L.parametros({...placa(),op1_type:"constructor"}),/Operación desconocida/);
// Bases con paredes: el aviso nombra la cota y su máximo.
const perfil=extra=>({...L.cambiarBase(placa(),"Perfil en L"),...extra}),caja=extra=>({...L.cambiarBase(placa(),"Caja abierta"),...extra});
falla(perfil({wall:45}),"wall",/Espesor: 45 mm no cabe/);
falla(perfil({inner:"Redondeo",innerR:20,corner:"Redondeo",cornerR:20}),"cornerR",/suman 40 mm/);
falla(caja({wall:30}),"wall",/Espesor de las paredes: 30 mm no cabe\. El máximo es 24,5 mm/);
falla(caja({corner:"Chaflán",cornerR:4}),"cornerR",/Esquinas: 4 mm no cabe\. El máximo es 3,4 mm/);
falla(caja({corner:"Redondeo",cornerR:2,bottom:"Chaflán",bottomR:2}),"bottomR",/el máximo es 1,9 mm/);
// Salientes y textos.
falla(con(placa(),"Saliente",{bore:"Con taladro",bd:9.5}),"op1_bd",/0,4 mm de pared en el saliente/);
falla(con(placa(),"Saliente",{bore:"Con taladro",end:"Ciego",depth:9.8}),"op1_depth",/El máximo es 9,6 mm/);
falla(con(placa(),"Texto",{mode:"Grabado",carve:4.8}),"op1_carve",/El máximo es 4,6 mm/);
falla(con(placa(),"Texto",{text:"Mecanizado",size:20}),"op1_size",/^Texto 1\. No cabe/);
falla(con(con(placa(),"Taladro"),"Saliente",{place:"Centrado"}),"op1_place",/Se cruza con «Saliente 2»/);
falla(con(con(perfil(),"Saliente",{place:"Desde los bordes",x:40,y:40}),"Saliente",{face:"Ala vertical",place:"Desde los bordes",x:40,y:12,rise:12}),"op1_y",/Se cruza/);
// Pestañas: solo en caras horizontales, con sitio para doblarse y sin partirse.
for(const base of BASES)assert.deepEqual(L.parametros(con(L.cambiarBase(placa(),base),"Pestaña")).find(p=>p.id==="op1_face").choices,[L.caras(base)[0]]);
assert.equal(L.interviene(con(caja(),"Pestaña"),"op1_face"),false);
falla(con(caja(),"Pestaña",{under:2,tt:2}),"op1_tt",/^Pestaña 1\. La pestaña se doblaría un 9,7 % y se partiría\. El máximo es 4 %/);
falla(con(caja(),"Pestaña",{place:"Desde los bordes",x:76,y:25}),"op1_x",/No cabe en la cara/);
falla(con(caja(),"Pestaña",{rows:2,py:4}),"op1_py",/al menos 4,4 mm/);
falla(con(con(caja(),"Taladro",{place:"Desde los bordes",x:41,y:25}),"Pestaña",{place:"Centrado"}),"op1_x",/Se cruza con «Pestaña 2»/);
assert.deepEqual(L.avisosLibre(con(caja(),"Pestaña"),.4,"PETG"),[]);
assert.match(L.avisosLibre(con(caja(),"Pestaña",{under:4}),.4,"PLA")[0],/^Pestaña 1: se dobla un 2,3 % .*En PLA conviene no pasar del 1,5 %/);
assert.match(L.avisosLibre(con(caja(),"Pestaña"),.4,"TPU")[0],/en TPU cede demasiado/);
assert.match(L.descripcion(con(caja(),"Pestaña",{look:"Detrás"}),1),/gancho hacia detrás · placa de 1,6 a 6 mm de alto · ancho 4 · en el centro/);
// Los huecos sí pueden cruzarse entre ellos, y lo que está en caras distintas no se estorba.
L.validarLibre(con(con(placa(),"Hueco"),"Taladro",{place:"Desde los bordes",x:45,y:25}));
// Avisos que no impiden construir.
assert.match(L.avisosLibre(caja({wall:1}),.6)[0],/^Espesor: 1 mm es una pared fina/);
assert.deepEqual(L.avisosLibre(con(placa(),"Taladro"),.4),[]);
assert.match(L.avisosLibre(con(placa(),"Taladro",{place:"En las esquinas",margin:3}),.4)[0],/pared fina hasta el borde/);
assert.match(L.avisosLibre(con(con(placa(),"Taladro"),"Taladro",{place:"Desde los bordes",x:45.5,y:25}),.4)[0],/Taladro 1 y Taladro 2/);
// Las ranuras quitan exactamente su material, a lo largo y a lo ancho.
const ranuras=[[6,16],[16,6],[20,10],[10,20],[5,5.1],[10,10]].map(([w,l])=>({w,l,id:"libre",values:con(placa({length:80,width:50,height:5}),"Hueco",{w,l,shape:"Redondeados"})}));
const solidos=JSON.parse(execFileSync(process.execPath,["pruebas/motor-aislado.mjs","js/engine.js"],{input:JSON.stringify(ranuras),maxBuffer:1e8}));
ranuras.forEach(({w,l},i)=>{const a=Math.min(w,l),b=Math.max(w,l),v=20000-5*(Math.PI*a*a/4+(b-a)*a);
 assert.ok(!solidos[i].error&&Math.abs(solidos[i].parts[0].volumeMm3-v)<.01,w+" × "+l+": "+JSON.stringify(solidos[i]).slice(0,120))});
console.log("Reglas de la pieza nueva: correctas");
