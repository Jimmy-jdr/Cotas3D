// Diseños al azar de «Pieza nueva» con lo que responde el Taller, para comparar con el banco de FreeCAD.
// Uso: node pruebas/pieza-nueva-casos.mjs SEMILLA SECUENCIAS PASOS REGLAS   (con MOTOR=no, solo los diseños, sin construirlos)
import {execFileSync} from "node:child_process";
import * as L from "../js/libre.js";
import {validate,plantilla} from "../js/templates.js";
const [semilla,secuencias,pasos,reglas]=process.argv.slice(2).map(Number);
let h=semilla>>>0;const azar=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const entre=(a,b)=>Math.round((a+azar()*(b-a))*10)/10,uno=l=>l[Math.floor(azar()*l.length)];
export const mensaje=v=>{try{validate(plantilla("libre",v),v);return null}catch(e){return e.message}};
const BASES=Object.keys(L.CATALOGO.bases),TIPOS=Object.keys(L.CATALOGO.operaciones),TEXTOS=["A","Ñu 7","A-B","80 mm","Lucía","B8","iii"];
const agitar=(v,p)=>p.choices?uno(p.choices):p.min===undefined?uno(TEXTOS):p.step===1?Math.round(p.min+azar()*(Math.min(p.max,6)-p.min)):entre(p.min,p.id==="height"?20:Math.min(p.max,/depth|sink|_d$|_bd$|R$|wall|floor|rise/.test(p.id)?8:/opening|bar|carve/.test(p.id)?4:/size/.test(p.id)?14:60));
function base(cual=uno(BASES)){
 const v=L.cambiarBase(L.nueva(),cual),fina="wall" in v;
 for(const k of ["length","width","outer","flat"])if(k in v)v[k]=entre(20,120);
 v.height=fina?entre(12,60):entre(1,15);
 for(const k of ["wall","floor"])if(k in v)v[k]=entre(.8,5);
 for(const k of ["inner","corner","top","bottom"])if(k in v){const previo={...v};v[k]=uno(["Sin borde","Redondeo","Chaflán"]);v[k+"R"]=entre(.3,k==="corner"?10:4);if(mensaje(v))Object.assign(v,previo)}
 return v;
}
function variar(v){
 const n=L.numeros(v),que=azar();
 if(que<.3&&n.length<5)return L.anadir(v,uno(TIPOS)).values;
 if(que<.4&&n.length)return L.quitar(v,uno(n));
 if(que<.45)return L.cambiarBase(v,uno(BASES.filter(b=>b!==v.base)));
 if(que<.5&&n.length){const k=uno(n);return L.cambiarCara(v,k,uno(L.caras(v.base,v["op"+k+"_type"])))}
 const nuevo={...v};
 for(const p of [...L.parametros(v)].filter(p=>p.id!=="base"&&!p.id.endsWith("_type")&&L.interviene(v,p.id)).sort(()=>azar()-.5).slice(0,1+Math.floor(azar()*3)))nuevo[p.id]=agitar(v,p);
 return nuevo;
}
// Lleva una cota de los bordes a su máximo, que es donde se rompería la pieza.
function apurar(v){
 const libres=["inner","corner","top","bottom"].filter(k=>v[k]&&v[k]!=="Sin borde");if(!libres.length)return v;
 const k=uno(libres)+"R";let x={...v};
 for(let r=v[k];r<=60;r=Math.round((r+.1)*10)/10){const y={...v,[k]:r};if(mensaje(y))break;x=y}
 return x;
}
// Medidas pequeñas y posiciones dentro de la cara, para que quepa en cualquier colocación.
function dimensionar(x,n){
 const pon=(id,a,b)=>{const c="op"+n+"_"+id;if(c in x)x[c]=Math.max(minimo[id],entre(a,b))},minimo=Object.fromEntries(L.CATALOGO.operaciones[x["op"+n+"_type"]].map(p=>[p.id,p.min])),o=L.operacion(x,n),c=L.caraDe(x,o),d=(x.outer??x.flat??0)/2;
 const [x0,y0,x1,y1]=c.rect||[-d*.6,-d*.6,d*.6,d*.6],m=Math.min(x1-x0,y1-y0),g=t=>Math.min(1,m/22)*t;
 pon("d",g(2),g(6));pon("sink",g(6.5),g(9));pon("depth",.4,c.fondo);pon("margin",g(4),m*.3);pon("w",g(3),g(12));pon("l",g(3),g(9));pon("opening",g(.8),g(3));pon("bar",.6,3);
 pon("rise",.4,8);pon("bd",g(1),g(3));pon("size",3,Math.max(3,g(9)));pon("carve",.2,Math.min(1.5,c.fondo*.6));
 for(const [k,a,b] of [["x",x0,x1],["y",y0,y1]])if("op"+n+"_"+k in x)x["op"+n+"_"+k]=entre(a+(b-a)*.2,b-(b-a)*.2);
 pon("under",3,15);pon("board",.8,3);pon("tw",g(2),g(8));pon("tt",.8,1.5);pon("hook",.3,1);pon("gap",.1,.5);
 pon("pcd",d*.8,d*1.4);if("op"+n+"_text" in x)x["op"+n+"_text"]=uno(TEXTOS);
}
// Todas las opciones deben salir a menudo: la mitad de las veces, una operación nueva llega con las suyas al azar.
function sortear(v){
 const n=L.numeros(v).at(-1);if(!n||azar()<.5)return v;
 const x={...v};for(const p of L.parametros(v))if(p.id.startsWith("op"+n+"_")&&p.choices&&!p.id.endsWith("_type"))x[p.id]=uno(p.choices);
 dimensionar(x,n);
 return x;
}
const valida=v=>{for(let i=0;i<400;i++){const x=sortear(variar(v));if(JSON.stringify(x)!==JSON.stringify(v)&&!mensaje(x)&&L.totalAgujeros(x)<=60)return x}return v};
// Cada secuencia empieza con una combinación asignada, y se sortean medidas hasta que cabe.
const parejas=(tipos,lugares)=>lugares.flatMap(l=>tipos.filter(t=>L.lugares("Placa",t,"Superior").includes(l)||L.lugares("Cilindro",t,"Superior").includes(l)).map(t=>[t,l]));
const PLANAS=BASES.flatMap(b=>L.caras(b).filter(c=>L.CATALOGO.caras[b][c].rect).map(c=>[b,c])),REDONDAS=BASES.flatMap(b=>L.caras(b).filter(c=>!L.CATALOGO.caras[b][c].rect).map(c=>[b,c]));
const SUELTAS=TIPOS.filter(t=>t!=="Pestaña"),enPlana=parejas(SUELTAS,["Desde los bordes","En las esquinas","Centrado"]),enRedonda=parejas(SUELTAS,["Desde el centro","En círculo"]);
// Cada cara, con una operación y una colocación distintas: 18 planas, 6 en caras redondas y una pestaña en cada base.
const mezcla=[...PLANAS.map((c,i)=>[...c,...enPlana[i%enPlana.length]]),...enRedonda.map((o,i)=>[...REDONDAS[i%REDONDAS.length],...o]),
 ...BASES.map((b,i)=>[b,L.caras(b)[0],"Pestaña",L.lugares(b,"Pestaña",L.caras(b)[0])[i%2]])];
const combos=mezcla.map((_,i)=>mezcla[(i*7+semilla)%mezcla.length]);
function arranque(i){
 const [b,face,tipo,place]=combos[i%combos.length];
 for(let k=0;k<20000;k++){
  const v=L.anadir(base(b),tipo).values,n=L.numeros(v).at(-1),x={...v,["op"+n+"_face"]:face,["op"+n+"_place"]:place};dimensionar(x,n);
  // Las opciones se alternan, para que ninguna dependa de la suerte.
  L.CATALOGO.operaciones[tipo].filter(p=>p.choices&&p.id!=="place"&&p.id!=="face").forEach((p,j)=>x["op"+n+"_"+p.id]=p.choices[(i+(semilla>>j))%p.choices.length]);
  // Los tres tipos de boca, por turno. El avellanado por las dos caras solo va en un taladro pasante.
  if(tipo==="Taladro"){const k=combos.slice(0,i%combos.length).filter(c=>c[2]===tipo).length,bocas=L.CATALOGO.operaciones.Taladro.find(p=>p.id==="seat").choices;x["op"+n+"_seat"]=bocas[(k+semilla)%3];if(L.bocas(L.operacion(x,n))===2)x["op"+n+"_end"]="Pasante"}
  // Las ranuras se giran con el ángulo; «A lo largo de X» solo queda en diseños anteriores y nunca en una pared.
  // La forma va por turno entre las que no están tumbadas.
  if(tipo==="Rejilla"){const lista=combos.slice(0,i%combos.length+1).filter(c=>c[2]===tipo),tumbadas=lista.reduce((l,c)=>[...l,!L.esPared(c[0],c[1])&&l.filter((_,j)=>!L.esPared(lista[j][0],lista[j][1])).length%2===0],[]),tumbada=tumbadas.at(-1),pared=L.esPared(b,face);
   Object.assign(x,{["op"+n+"_mesh"]:tumbada?"Ranuras":["Texto","Agujeros","Ranuras"][tumbadas.slice(0,-1).filter(t=>!t).length%3],["op"+n+"_dir"]:tumbada?"A lo largo de X":"A lo largo de Y",["op"+n+"_ang"]:pared?entre(-45,45):entre(-90,90),["op"+n+"_size"]:8+Math.floor(azar()*4)})}
  if(tipo==="Pestaña")x["op"+n+"_look"]=L.CATALOGO.operaciones[tipo].find(p=>p.id==="look").choices[combos.slice(0,i%combos.length).filter(c=>c[2]===tipo).length%4];
  // El fondo de un saliente solo cuenta si lleva taladro.
  if(tipo==="Saliente"){const k=combos.slice(0,i%combos.length).filter(c=>c[2]===tipo).length;Object.assign(x,{["op"+n+"_form"]:k%2?"Cilíndrico":"Rectangular",["op"+n+"_bore"]:k===2?"Macizo":"Con taladro",["op"+n+"_end"]:k%4===1?"Pasante":"Ciego"})}
  for(const c of ["cols","rows"])if("op"+n+"_"+c in x&&azar()<.4){x["op"+n+"_"+c]=2+Math.floor(azar()*2);x["op"+n+"_p"+(c==="cols"?"x":"y")]=entre(10,18)}
  if(!mensaje(x)&&L.totalAgujeros(x)<=60)return x;
 }
 throw Error("Sin medidas válidas para "+combos[i%combos.length]);
}
const listas=Array.from({length:secuencias},(_,i)=>{
 let v=i%4===3?apurar(arranque(i)):arranque(i);
 const lista=[v];for(let i=1;i<pasos;i++)lista.push(v=valida(v));return lista});
const casos=listas.flat().map(values=>({id:"libre",values}));
const medidas=casos.length&&process.env.MOTOR!=="no"?JSON.parse(execFileSync(process.execPath,["pruebas/motor-aislado.mjs",process.env.MOTOR||"js/engine.js"],{input:JSON.stringify(casos),maxBuffer:1e8})):[];
let v=base();
const revisar=Array.from({length:reglas},()=>{let x=variar(v);if(azar()<.3)x=variar(x);
 if(azar()<.04){const p=uno(L.parametros(x).filter(p=>!p.choices));x={...x,[p.id]:uno([p.min-1,p.max+1,p.step===1?2.5:p.min-.1])}}const m=mensaje(x);if(!m||azar()<.02)v=m?base():x;return {values:x,mensaje:m,cuentan:L.parametros(x).filter(p=>L.interviene(x,p.id)).map(p=>p.id),enlace:L.resumida(x)}});
// El avellanado por las dos caras, con el espesor justo y con algo que sobresale en la cara de enfrente.
if(reglas)for(let i=0;i<120;i++){
 const [b,cara,enfrente]=uno([["Placa","Frontal","Trasera"],["Placa","Izquierda","Derecha"],["Hexágono","Lado 2","Lado 5"],["Placa","Superior","Frontal"],["Caja abierta","Trasera","Suelo"],["Perfil en L","Ala vertical","Ala horizontal"]]);
 let x=L.anadir({...L.cambiarBase(L.nueva(),b),...(b==="Placa"||b==="Hexágono"?{height:entre(8,30)}:{wall:entre(1,6)})},"Taladro").values;x=L.anadir(x,uno(["Saliente","Texto","Hueco"])).values;
 const d=entre(1,6),sitio={x:entre(2,60),y:entre(3,20)};
 x={...x,op1_face:cara,op1_place:"Desde los bordes",op1_x:sitio.x,op1_y:sitio.y,op1_d:d,op1_sink:Math.round((d+entre(-.5,6))*10)/10,op1_seat:"Avellanado por las dos caras",op1_end:azar()<.9?"Pasante":"Ciego",op2_face:enfrente,op2_place:"Desde los bordes",op2_x:entre(2,78),op2_y:entre(3,20)};
 const m=mensaje(x);revisar.push({values:x,mensaje:m,cuentan:L.parametros(x).filter(p=>L.interviene(x,p.id)).map(p=>p.id),enlace:L.resumida(x)});
}
// Con bastantes diseños, ninguna opción puede quedarse sin probar.
if(secuencias*pasos>=60){
 const vistas=new Set(listas.flat().flatMap(v=>L.parametros(v).filter(p=>p.choices&&L.interviene(v,p.id)).map(p=>p.id.replace(/^op\d+_/,v["op"+p.n+"_type"]+".")+"="+v[p.id])));
 const caras=new Set(listas.flat().flatMap(v=>L.numeros(v).map(n=>v.base+"."+v["op"+n+"_face"])));
 const faltan=[...enPlana,...enRedonda].map(([t,l])=>t+".place="+l).concat(Object.entries(L.CATALOGO.operaciones).flatMap(([t,ps])=>ps.filter(p=>p.choices&&p.id!=="place"&&p.id!=="face").flatMap(p=>p.choices.map(c=>t+"."+p.id+"="+c)))).filter(x=>x!=="Rejilla.dir=A lo largo de Y"&&!vistas.has(x))
  .concat([...PLANAS,...REDONDAS].map(c=>c.join(".")).filter(c=>!caras.has(c)));
 if(faltan.length)throw Error("Opciones sin probar: "+faltan.join(", "));
}
console.log(JSON.stringify({listas,medidas,reglas:revisar}));
