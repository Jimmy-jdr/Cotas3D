// Postura de impresión: medida, orden de decisión, reparto en la cama, textos y dato guardado. Sin motor CAD ni navegador.
// Uso: node pruebas/postura.mjs
import assert from "node:assert/strict";
import * as P from "../js/postura.js";
import {preparada} from "../js/postura-textos.js";
import {readDesign,sample,validateDesign} from "../js/interchange.js";
import {sharedState,shareURL} from "../js/sharing.js";
import {plantilla,templates} from "../js/templates.js";

// Mallas de prueba: cajas que se tocan. Un cuerpo es la suma de las suyas.
function caja(x,y,z,w,d,h){
 const vertices=[],normals=[],triangles=[],e=[w,d,h];
 for(const k of [0,1,2])for(const s of [0,1]){
  const i=(k+1)%3,j=(k+2)%3,n=[0,0,0];n[k]=s?1:-1;const b=vertices.length/3;
  for(const [a,c] of s?[[0,0],[1,0],[1,1],[0,1]]:[[0,0],[0,1],[1,1],[1,0]]){const p=[x,y,z];p[k]+=s*e[k];p[i]+=a*e[i];p[j]+=c*e[j];vertices.push(...p);normals.push(...n)}
  triangles.push(b,b+1,b+2,b,b+2,b+3);
 }
 return {vertices,normals,triangles};
}
const unir=(name,...l)=>l.reduce((r,m)=>{const b=r.vertices.length/3;r.vertices.push(...m.vertices);r.normals.push(...m.normals);r.triangles.push(...m.triangles.map(i=>i+b));return r},{name,vertices:[],normals:[],triangles:[]});
function cilindro(r,h,n=96){
 const m={vertices:[],normals:[],triangles:[]},p=i=>[r*Math.cos(2*Math.PI*i/n),r*Math.sin(2*Math.PI*i/n)],v=(a,b)=>{m.vertices.push(...a);m.normals.push(...b);return m.vertices.length/3-1};
 for(let i=0;i<n;i++){const [a,b]=[p(i),p(i+1)],na=[a[0]/r,a[1]/r,0],nb=[b[0]/r,b[1]/r,0];
  const q=[v([...a,0],na),v([...b,0],nb),v([...b,h],nb),v([...a,h],na)];m.triangles.push(q[0],q[1],q[2],q[0],q[2],q[3]);
  m.triangles.push(v([0,0,0],[0,0,-1]),v([...b,0],[0,0,-1]),v([...a,0],[0,0,-1]),v([0,0,h],[0,0,1]),v([...a,h],[0,0,1]),v([...b,h],[0,0,1]))}
 return m;
}
const X1={bed:[256,256,256],plate:"X1 / P1",rotation:0},libre={id:"libre",values:{base:"Placa"},...X1};
const ver=(mallas,d=libre)=>preparada(P.medirDiseno(d.id,d.values,mallas),d),uno=(...l)=>ver([unir("Pieza",...l)]).cuerpos[0];
const m=(c,k="+Z")=>c.medidas.find(x=>x.clave===k),cerca=(a,b,t,q)=>assert(Math.abs(a-b)<=t,q+": "+a+" y se esperaba "+b);

// --- Giros: cada sentido lleva la dirección elegida hacia arriba, sin reflejar la pieza. ---
for(const k of [...Object.keys(P.EJES),"30°","150°","210°","330°"]){
 const R=P.giro(k),u=P.vector(k),det=R[0][0]*(R[1][1]*R[2][2]-R[1][2]*R[2][1])-R[0][1]*(R[1][0]*R[2][2]-R[1][2]*R[2][0])+R[0][2]*(R[1][0]*R[2][1]-R[1][1]*R[2][0]);
 cerca(det,1,1e-12,k);R.forEach((f,i)=>cerca(f[0]*u[0]+f[1]*u[1]+f[2]*u[2],i===2?1:0,1e-12,k));
}
assert.equal(P.vector("toString"),null);

// --- Medidas con respuesta conocida ---
{const c=uno(caja(0,0,0,30,20,10));assert.equal(c.clave,"+Z");assert.equal(c.motivo,"");cerca(m(c).apoyo,600,15,"apoyo");assert.equal(m(c).soporte,0);assert.equal(c.texto.estado,"bien");
 assert.deepEqual(c.texto.frases,["Apoyada en la cara inferior porque no necesita soportes."]);}
// Una T: del derecho, dos alas de 15 × 30 en el aire; del revés, nada.
{const c=uno(caja(15,0,0,10,30,20),caja(0,0,20,40,30,4));cerca(m(c).soporte,900,30,"alas");assert.equal(c.clave,"-Z");assert.equal(c.motivo,"soportes");assert.equal(m(c,"-Z").soporte,0);
 assert.match(c.texto.frases[0],/^Apoyada en la cara superior porque no necesita soportes\. En la postura del diseño pediría \d+ mm²\.$/);}
// Mesas de 8, 15 y 30 mm de luz: puente corto, puente con aviso y soporte.
for(const [luz,clase] of [[8,"libre"],[15,"aviso"],[30,"soporte"]]){
 const c=uno(caja(0,0,0,5,20,10),caja(5+luz,0,0,5,20,10),caja(0,0,10,10+luz,20,3)),d=m(c);
 if(clase==="soporte"){cerca(d.soporte,luz*20,30,"mesa");assert.equal(d.puente,0)}else{assert.equal(d.soporte,0);cerca(d.puente,luz*20,30,"puente");cerca(d.luz,luz,.8,"luz")}
 assert.equal(c.clave==="+Z",clase==="libre","una mesa de "+luz+" mm: "+c.clave);
}
// Una repisa de 1 mm se tolera; una de 4, no.
for(const [vuelo,pide] of [[1,false],[4,true]])assert.equal(m(uno(caja(0,0,0,20,20,10),caja(0,0,10,20+vuelo,20,3))).soporte>10,pide,"repisa de "+vuelo);
// Lo que empieza en el aire pide soporte aunque sea pequeño.
{const c=uno(caja(0,0,0,20,20,2),caja(0,0,2,2,20,20),caja(2,0,20,3,20,2),caja(4,9,18.5,1,1,1.5));assert(m(c).isla>=.5,"isla "+m(c).isla)}
// Un cilindro tumbado toca en una línea: no es un apoyo.
{const c=ver([{name:"Eje",...cilindro(5,40)}]).cuerpos[0];assert.equal(c.clave,"+Z");for(const k of ["+X","-X","+Y","-Y"])assert.equal(m(c,k).sostiene,false,k)}
// Volcaría: un poste con la cabeza muy descentrada va tumbado.
{const c=uno(caja(0,0,0,4,4,30),caja(-1.2,0,30,40,4,2));assert.notEqual(c.clave,"+Z");assert.equal(c.motivo,"vuelca");assert.equal(m(c).sostiene,false);assert.match(c.texto.frases[0],/se caería/)}
// Casi nada en el aire no es «no necesita soportes».
{const c=uno(caja(0,0,0,20,20,5),caja(20,8,4,3,3,1));if(c.clave==="+Z"){assert.equal(c.texto.estado,"aviso");assert(!/(?<!casi )no necesita/i.test(c.texto.frases.join(" ")),c.texto.frases.join(" "))}}

// --- Orden de decisión, con medidas inventadas ---
{const M=(clave,x)=>({clave,tam:[40,40,20],soporte:0,isla:0,puente:0,repisa:0,luz:0,apoyo:1000,margen:15,...x}),e=(l,o)=>P.elegir(Object.fromEntries(l.map(x=>[x.clave,x])),o);
 const igual=(l,o,clave,motivo)=>assert.deepEqual(e(l,o),{clave,motivo});
 igual([M("+Z"),M("-Z"),M("+X")],{},"+Z","");
 igual([M("+Z"),M("+X",{soporte:50,tam:[40,20,40]})],{cabe:x=>x.clave==="+X"},"+X","cabe"); // Caber va primero.
 igual([M("+Z",{margen:0}),M("+X",{soporte:50})],{},"+X","vuelca");
 igual([M("+Z",{soporte:300}),M("-Z",{soporte:200}),M("+X",{soporte:180})],{},"+Z",""); // Sin mejora clara, la del diseño.
 igual([M("+Z",{soporte:300}),M("-Z",{soporte:100})],{},"-Z","menos");
 igual([M("+Z",{soporte:300}),M("-Z",{soporte:100,apoyo:400})],{},"+Z",""); // Menos soporte con mucho menos apoyo no compensa.
 igual([M("+Z",{tam:[10,10,80]}),M("+X",{tam:[80,10,10]})],{},"+X","estrecha");
 igual([M("+Z",{tam:[40,20,40]}),M("+X",{tam:[40,40,20]})],{carga:["+Z","-Z"]},"+Z",""); // La carga manda sobre la altura.
 igual([M("+Z",{puente:300,luz:15}),M("+X",{tam:[40,40,24]})],{},"+X","puentes");igual([M("+Z",{puente:300,luz:9}),M("+X",{tam:[40,40,24]})],{},"+Z","");
 igual([M("+Z",{tam:[20,40,40]}),M("+X",{tam:[40,40,20]})],{},"+X","altura");igual([M("+Z",{tam:[40,40,21]}),M("+X",{tam:[40,40,20]})],{},"+Z","");
}

// --- Reparto en la cama ---
const cajas=(...l)=>l.map(([n,...x])=>unir(n,caja(...x))),plana=P.rectangulo;
{// Lo que ya venía bien separado conserva su disposición; se centra en la cama.
 const r=ver(cajas(["A",0,0,0,60,40,10],["B",70,0,0,30,40,10]));assert.equal(r.placas.length,1);const [a,b]=r.placas[0];assert.deepEqual([a.x,a.y,b.x,b.y],[78,108,78,108]);}
{// Solapados en planta: se separan 5 mm.
 const r=ver(cajas(["A",0,0,0,60,40,10],["B",10,10,20,30,20,5])),q=r.placas[0].map(s=>{const l=[[0,0,60,40],[10,10,40,30]][s.cuerpo];return [l[0]+s.x,l[1]+s.y,l[2]+s.x,l[3]+s.y,s.z]});
 assert(q[0][0]-q[1][2]>=5-1e-6||q[1][0]-q[0][2]>=5-1e-6);assert.equal(Math.min(...r.placas[0].map(s=>s.z)),-20);}
{// Cinco de 150 mm no caben juntas en una A1 mini.
 const d={...libre,plate:"A1 mini",bed:[180,180,180]},r=ver(cajas(...[1,2,3,4,5].map(n=>["Pieza "+n,0,0,0,150,100,5])),d);assert.equal(r.placas.length,5);assert.deepEqual(r.fuera,[]);assert.equal(new Set(r.placas.flat().map(s=>s.cuerpo)).size,5);}
{// Una barra larga se cruza en diagonal, y se dice.
 const r=ver(cajas(["Barra",0,0,0,300,20,10])),s=r.placas[0][0];assert.deepEqual(r.fuera,[]);assert(s.giro%90,"gira "+s.giro);assert.match(r.cuerpos[0].texto.frases.at(-1),/^Girada \d+° sobre la cama para que quepa\.$/);
 const f=ver(cajas(["Barra",0,0,0,500,20,10]));assert.deepEqual(f.fuera,[0]);assert.equal(f.cuerpos[0].texto.estado,"mal");assert.match(f.cuerpos[0].texto.frases[0],/^No cabe en la impresora en ninguna postura\.$/);}
assert.equal(P.giroQueCabe(plana(300,20),[256,256],0)!==null,true);assert.equal(P.giroQueCabe(plana(250,10),[256,256],90),90,"el giro del usuario se respeta si cabe");assert.equal(P.giroQueCabe(plana(300,200),[256,256]),null);
// La esquina de la X1 y la P1.
{const llena=ver(cajas(["Base",0,0,0,250,250,4]));assert.deepEqual(llena.esquinas,[true]);assert.deepEqual(ver(cajas(["Base",0,0,0,100,100,4])).esquinas,[false]);
 assert.deepEqual(ver(cajas(["Base",0,0,0,250,250,4]),{...libre,plate:"A1"}).esquinas,[false]);}

// --- Siempre lo mismo: al repetir, al cambiar el orden de los triángulos y al cambiar el de los cuerpos. ---
{const l=[unir("T",caja(15,0,0,10,30,20),caja(0,0,20,40,30,4)),...cajas(["A",100,0,0,60,40,10],["B",170,0,0,30,60,10],["C",210,0,0,30,60,10])];
 const limpio=r=>r.placas.map(p=>p.map(s=>[r.cuerpos[s.cuerpo].nombre,r.cuerpos[s.cuerpo].clave,s.giro,s.x,s.y,s.z]).sort((a,b)=>a[0]<b[0]?-1:1)),r=limpio(ver(l));
 assert.deepEqual(limpio(ver(l)),r);
 const revuelta=x=>{const t=[];for(let i=x.triangles.length-3;i>=0;i-=3)t.push(x.triangles[i+1],x.triangles[i+2],x.triangles[i]);return {...x,triangles:t}};
 assert.deepEqual(limpio(ver(l.map(revuelta))),r);assert.deepEqual(limpio(ver([l[2],l[0],l[3],l[1]])),r);}

// --- Excepciones y cambio a mano ---
{const viga=sample(plantilla("viga")),mesa=[unir("Viga",caja(0,0,0,100,10,4))],r=ver(mesa,viga);assert.equal(r.cuerpos[0].clave,"+Z");assert.match(r.cuerpos[0].texto.frases[0],/forma parte del ensayo/);
 const n=ver(mesa,{...viga,postura:[{cuerpo:"Viga",arriba:"+Y"}]}).cuerpos[0];assert.equal(n.clave,"+Y");assert.equal(n.manual,true);assert.match(n.texto.frases[0],/Has cambiado lo que mide/);
 const p=ver([unir("Puente",caja(0,0,0,5,10,10),caja(5,0,8,30,10,2))],{...sample(plantilla("puente")),postura:[{cuerpo:"Puente",arriba:"-Z"}]}).cuerpos[0];assert.equal(p.clave,"+Z");assert.equal(p.medidas.length,1);assert.match(p.texto.frases[0],/sus voladizos son el ensayo/);
 const b=ver([unir("Hoja 1",caja(0,0,0,20,10,30)),unir("Hoja 2",caja(20.4,0,0,20,10,30))],sample(plantilla("bisagra")));assert.equal(b.cuerpos.length,1);assert.deepEqual(b.cuerpos[0].mallas,[0,1]);}
{const t=[unir("Pieza",caja(15,0,0,10,30,20),caja(0,0,20,40,30,4))],c=ver(t,{...libre,postura:[{cuerpo:"Pieza",arriba:"+Z"}]}).cuerpos[0];
 assert.deepEqual([c.clave,c.recomendada,c.manual],["+Z","-Z",true]);assert.equal(c.texto.estado,"aviso");assert.match(c.texto.frases.join(" "),/La has cambiado a mano\. Necesita soportes: \d+ mm².*La postura recomendada no los necesita\./);assert(c.zona.length>0);
 const d=ver(t,{...libre,postura:[{cuerpo:"Otra",arriba:"+Z"},{cuerpo:"Pieza",arriba:"30°"}]}).cuerpos[0];assert.deepEqual([d.clave,d.manual],["-Z",false],"un cuerpo o un lado que no existe se ignora");}

// --- El dato guardado es opcional y se valida ---
const base=sample(plantilla("libre")),con=postura=>JSON.stringify({...base,postura});
for(const t of [...templates,plantilla("libre")])assert(!("postura" in readDesign(JSON.stringify(sample(t)))),t.id);
assert.deepEqual(readDesign(con([{cuerpo:"Pieza",arriba:"-Z",sobra:1}])).postura,[{cuerpo:"Pieza",arriba:"-Z"}]);
for(const mala of ["-Z",{},[1],[{}],[{cuerpo:"",arriba:"+Z"}],[{cuerpo:"A",arriba:"Z"}],[{cuerpo:"A",arriba:"45°"}],[{cuerpo:"A".repeat(61),arriba:"+Z"}],[{cuerpo:5,arriba:"+Z"}],Array(41).fill({cuerpo:"A",arriba:"+Z"}),null])
 assert.throws(()=>readDesign(con(mala)),/postura de impresión no es válida/,JSON.stringify(mala)?.slice(0,60));
{const abrir=u=>sharedState(new URL(u).hash,t=>sample(t),validateDesign),d=validateDesign({...base,postura:[{cuerpo:"Pieza",arriba:"-Y"}]});
 assert.deepEqual(abrir(shareURL(d,"https://ejemplo.invalid/")).postura,d.postura);assert(!("postura" in abrir(shareURL(base,"https://ejemplo.invalid/"))));}
console.log("Medida, decisión, reparto, textos y dato guardado de la postura: correctos.");
