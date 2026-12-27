// Ventilación girada y con texto en las cajas y en «Pieza nueva», en el Taller.
// Uso: node pruebas/ventilacion.mjs
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {existsSync,mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join,resolve} from "node:path";
import {readDesign,sample,validateDesign} from "../js/interchange.js";
import {anadir,avisosLibre,cambiarCara,nueva,operacion,parametros,pasoRejilla,interviene} from "../js/libre.js";
import {firstPlacement} from "../js/catalog.js";
import {calado,medidaTexto} from "../js/letras-caja.js";
import {defaults,plantilla,templates,validate} from "../js/templates.js";
import {areaTiras,mayorTexto,pasoAire,tiras} from "../js/ventilacion.js";

const cerca=(a,b,texto,margen=1e-6)=>assert(Math.abs(a-b)<=margen,texto+": "+a+" y se esperaba "+b);
const de=(id,cambios)=>({...defaults(plantilla(id)),...cambios});

// Las tiras: rectas son las de siempre, no salen del rectángulo y guardan su separación.
assert.deepEqual(tiras(10,15,2,2,0).map(p=>p[0][0]),[-5,-1,3]);
cerca(areaTiras(tiras(10,15,2,2,0)),90,"ranuras rectas");
cerca(areaTiras(tiras(10,16,2,2,90)),80,"a 90° son las horizontales");
let azar=7;const r=(a,b)=>{azar=azar*16807%2147483647;return a+(b-a)*azar/2147483647};
for(let i=0;i<400;i++){
 const w=r(5,80),l=r(5,80),o=r(.5,Math.min(w,l,8)),b=r(.4,6),a=r(-90,90),lista=tiras(w,l,o,b,a),c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);
 assert(lista.length,"alguna ranura con "+[w,l,o,b,a]);
 const tramos=lista.map(p=>{for(const [x,y] of p)assert(Math.abs(x)<=w/2+1e-9&&Math.abs(y)<=l/2+1e-9);const d=p.map(([x,y])=>x*c-y*s);return [Math.min(...d),Math.max(...d)]});
 tramos.forEach((t,k)=>{assert(t[1]-t[0]<=o+1e-9);if(k)assert(t[0]-tramos[k-1][1]>=b-1e-9,"separación")});
}

// Límites. En pared, 45° y se explica el motivo; en la tapa, cualquier ángulo.
const t=plantilla("termica");
for(const wallA of [-45,0,22.5,45])validate(t,de("termica",{wallA}));
assert.throws(()=>validate(t,de("termica",{wallA:46})),/-45 a 45.*se descolgaría/);
validate(t,de("termica",{ventA:-90}));validate(t,de("termica",{ventA:90}));
assert.throws(()=>validate(t,de("termica",{ventA:91})));
assert.throws(()=>validate(t,de("termica",{grille:"Texto",vent_text:" "})),/Texto calado admite/);
assert.throws(()=>validate(t,de("termica",{grille:"Texto",ventSize:30})),/no cabe calado.*máximo es/);
assert.throws(()=>validate(t,de("termica",{grille:"Texto",vent_text:"MMMMMMMMMMMM"})),/menos letras/);
const conCaja=(id,cambios)=>validateDesign({...sample(plantilla(id)),values:de(id,cambios)});
conCaja("caja",{vent:"Texto"});conCaja("caja",{vent:"Texto",closure:"Tornillos",width:60});
assert.throws(()=>conCaja("caja",{vent:"Texto",ventSize:40}),/máximo es/);
assert.throws(()=>conCaja("carcasa",{vent:"Texto",ventSize:90}),/máximo es/);
cerca(mayorTexto("H",{w:100,l:14.6}),20,"tamaño máximo de una H");

// Un diseño anterior no trae estas cotas y sigue igual; las de «Pieza nueva» también se completan.
for(const id of ["termica","caja","carcasa"]){
 const viejo=sample(plantilla(id)),nuevas=["ventA","vent_text","ventSize","wallA"].filter(k=>k in viejo.values);
 assert.equal(nuevas.length,id==="termica"?4:3);
 for(const k of nuevas)delete viejo.values[k];
 assert.deepEqual(readDesign(JSON.stringify(viejo)).values,de(id,{}));
}
const placa=(face,cambios={})=>({...anadir({...nueva(),height:40,length:120,width:80},"Rejilla").values,op1_face:face,...cambios});
const libre=values=>validateDesign({...sample(plantilla("libre")),values});
{
 const v=placa("Superior",{op1_dir:"A lo largo de X"});for(const k of ["ang","text","size"])delete v["op1_"+k];
 const leido=libre(v).values;assert.deepEqual([leido.op1_ang,leido.op1_text,leido.op1_size],[0,"AIRE",10]);
}
// En pared, el campo llega a 45°. Las horizontales guardadas se abren con aviso y no se pueden volver a elegir.
const caras=parametros(placa("Superior")).find(p=>p.id==="op1_face").choices,pared=caras.find(c=>c!=="Superior");
assert(pared);
const enPared=c=>placa(pared,{op1_w:40,op1_l:20,...c});
libre(enPared({op1_ang:45}));
assert.throws(()=>libre(enPared({op1_ang:60})),/-45 a 45.*se descolgaría/);
libre(placa("Superior",{op1_ang:60}));
const tumbada=enPared({op1_dir:"A lo largo de X"});libre(tumbada);
assert.match(avisosLibre(tumbada,.4).join(" "),/ranuras horizontales pueden descolgarse/);
assert(interviene(tumbada,"op1_dir")&&!interviene(tumbada,"op1_ang"));
assert(!interviene(enPared({}),"op1_dir")&&interviene(enPared({}),"op1_ang"));
const girada=cambiarCara(placa("Superior",{op1_w:40,op1_l:20,op1_ang:80}),1,pared);
assert.equal(girada.op1_ang,45,"al pasar a una pared, el ángulo baja al máximo");
assert.equal(cambiarCara(placa("Superior",{op1_dir:"A lo largo de X"}),1,pared).op1_dir,"A lo largo de Y");
assert.throws(()=>libre(enPared({op1_mesh:"Texto",op1_size:60})),/no cabe calado ahí. El tamaño máximo es/);
// El tamaño máximo que se anuncia cabe, y 0,1 mm más ya no.
for(const cambios of [{op1_text:"WWWWWWWWWWWW"},{op1_text:"Ñu",op1_place:"Desde los bordes",op1_x:30,op1_y:25}]){
 const con=op1_size=>placa("Superior",{op1_mesh:"Texto",...cambios,op1_size});let max;
 try{libre(con(99))}catch(e){max=Number(/máximo es ([\d,]+) mm/.exec(e.message)[1].replace(",","."))}
 libre(con(max));assert.throws(()=>libre(con(Math.round(max*10+1)/10)));
}

// Sólidos: cada caja sigue siendo una sola pieza por cuerpo y el hueco mide lo que dice el paso de aire.
const TEXTOS=["AIRE","BOQUERON","ÁÓáéó","0469 8","PQRD-ab","deg opq"];
const casos=[
 ...[{ventA:30,wallA:-45},{ventA:-90,wallA:20},{grille:"Texto",vent_text:"ESP32",wallA:45},{grille:"Texto",vent_text:"DHT22",fasten:"A presión",ventSize:8}].map(c=>["termica",c]),
 ...[{ventA:45},{ventA:90},{vent:"Texto",ventSize:12},{vent:"Texto",vent_text:"BOX",closure:"Tornillos",width:70},{vent:"Texto",length:40,width:100,vent_text:"ROD 8"}].map(c=>["caja",c]),
 ["carcasa",{vent:"Texto"}],["carcasa",{ventA:-30}]
].map(([id,c])=>({id,values:de(id,c),...(id==="carcasa"?{placements:[firstPlacement()]}:{})}));
const deLibre=[placa("Superior",{op1_ang:30}),placa("Superior",{op1_ang:-75,op1_opening:4}),enPared({op1_ang:45}),enPared({op1_ang:-20,op1_bar:1}),enPared({op1_mesh:"Texto",op1_text:"R8",op1_size:18}),
 ...TEXTOS.map(op1_text=>placa("Superior",{op1_mesh:"Texto",op1_text,op1_size:12}))];
casos.push(...deLibre.map(values=>({id:"libre",values})));
for(const c of casos)validateDesign({...sample(plantilla(c.id,c.values)),...c});
const cerrados=casos.map(({id,values,...c})=>({id:id,...c,values:id==="libre"?Object.fromEntries(Object.entries(values).filter(([k])=>!k.startsWith("op1_"))):
 id==="termica"?{...values,grille:"Ranuras",ventA:0,wallA:0}:{...values,vent:"Cerrada"}}));
const medir=lista=>JSON.parse(execFileSync(process.execPath,["pruebas/motor-aislado.mjs","js/engine.js"],{input:JSON.stringify(lista),maxBuffer:1<<27}));
const abiertas=medir(casos),lisas=medir(cerrados);
casos.forEach((c,i)=>{
 const m=abiertas[i],texto=c.id+" "+JSON.stringify(Object.fromEntries(Object.entries(c.values).filter(([k,x])=>/^op1|vent|grille|wallA/.test(k)))).slice(0,200);
 assert.equal(m.error,undefined,texto+": "+m.error);
 for(const p of m.parts)assert(p.valid&&p.solids===1,texto+": "+p.name+" queda en "+p.solids+" trozos");
 const suma=x=>x.parts.reduce((s,p)=>s+p.volumeMm3,0),quita=suma(lisas[i])-suma(m);
 let aire,grueso;
 if(c.id==="libre"){const o=operacion(c.values,1);aire=pasoRejilla(o);grueso=o.face==="Superior"?c.values.height:pared.match(/delan|tras|front/i)?c.values.width:c.values.length}
 else{const a=pasoAire(c.id,c.values),b=c.id==="termica"?pasoAire(c.id,cerrados[i].values):{tapa:0};aire=c.id==="carcasa"?null:a.tapa+(a.paredes||0)-b.tapa-(b.paredes||0);grueso=c.values.wall}
 if(aire!==null)cerca(quita/grueso,aire,texto+", paso de aire",Math.max(.02,Math.abs(aire)*2e-4));
});
// Una caja guardada como bloque antes de estas cotas se sigue pudiendo cambiar: el motor del banco las completa.
for(const id of ["caja","carcasa","termica"]){
 const d=sample(plantilla(id));for(const p of plantilla(id).params)if(p.nueva)delete d.values[p.id];
 if(id==="carcasa")d.placements=[firstPlacement()];
 const carpeta=mkdtempSync(join(tmpdir(),"cotas3d-"));
 try{execFileSync(process.execPath,[resolve("complementos/freecad/Cotas3D/motor/generar.mjs")],{input:JSON.stringify(d),cwd:carpeta,stdio:["pipe","ignore","pipe"]});assert(existsSync(join(carpeta,"pieza.step")),id)}
 finally{rmSync(carpeta,{recursive:true,force:true})}
}
for(const texto of TEXTOS){const {tiras,area}=calado(texto,10);assert(area>0&&tiras.length&&medidaTexto(texto,10).w>0)}
assert.equal(templates.length,19);
console.log("Ventilación: ángulos, texto calado, límites, diseños anteriores y "+casos.length+" piezas de un solo cuerpo.");
