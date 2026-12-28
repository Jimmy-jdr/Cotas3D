import {num} from "./error-cota.js";
import {altaYEstrecha,casiNada,caraEnCama,contornoDe,decidir,fija,REGLAS} from "./postura.js";
import {caraDe,numeros,operacion,siluetas,sobresale,titulo} from "./libre.js";
// Lo que la app dice de cada postura. Solo afirma «no necesita soportes» si la medida lo respalda.
const mm=x=>num(Math.round(x*10)/10)+" mm",mm2=x=>num(Math.round(x))+" mm²";
export const cara=(clave,d)=>{const c=caraEnCama(clave,d.id,d.values);return c.startsWith("lado")||c.startsWith("arista")?"el "+c:"la cara "+c}; // «el lado 2», «la cara inferior».
const apoyada=(clave,d)=>"Apoyada en "+cara(clave,d).replace("el arista","la arista");
const PORQUE={cabe:"porque así cabe en la impresora",vuelca:"porque en la postura del diseño se caería",soportes:"porque no necesita soportes",menos:"porque necesita menos soporte",
 estrecha:"porque en la postura del diseño queda alta y estrecha",carga:"porque así las capas resisten mejor la carga",altura:"porque queda más baja y tarda menos"};
export const ESBELTA="Es una pieza alta y estrecha: puede despegarse al imprimir. Añade un borde de adherencia.";

const altura=m=>(m.alto-m.bajo<1?"a "+mm(m.bajo):"entre "+num(Math.round(m.bajo*10)/10)+" y "+mm(m.alto))+" de altura";
export function explicar(c,d){
 const m=c.medidas.find(x=>x.clave===c.clave),diseno=c.medidas.find(x=>x.clave==="+Z"),frases=[],tipo=fija(d.id);let estado="bien";
 const mal=t=>{estado="mal";frases.push(t)},aviso=t=>{if(estado==="bien")estado="aviso";frases.push(t)};
 if(tipo==="siempre"&&d.id==="puente"){
  frases.push("Postura fija: sus voladizos son el ensayo. Imprímela sin soportes.");
  if(!m.cabe)mal("No cabe en la impresora.");if(!m.sostiene)aviso("Se apoya en poca superficie. Añade un borde de adherencia.");return {estado,frases};
 }
 if(!m.cabe)mal(c.medidas.some(x=>x.cabe)?"En esta postura no cabe en la impresora.":"No cabe en la impresora en ninguna postura.");
 if(tipo==="siempre")frases.push("Se imprime montada, de una vez y sin girar. La holgura entre sus piezas no lleva soportes.");
 else if(tipo==="ensayo")(c.manual?aviso:t=>frases.push(t))(c.manual?"Has cambiado lo que mide el ensayo: la fuerza ya no actúa igual sobre las capas.":"La postura forma parte del ensayo.");
 else if(c.manual)frases.push(apoyada(c.clave,d)+". La has cambiado a mano.");
 if(!m.sostiene&&m.cabe)(c.manual&&c.medidas.some(x=>x.cabe&&x.sostiene)?mal:aviso)(c.manual?"Así no se sostiene: se caería al imprimir.":"Se apoya en poca superficie. Añade un borde de adherencia.");
 if(m.pide){
  aviso("Necesita soportes: "+mm2(m.pide)+", "+altura(m)+". Es la zona naranja de la vista.");
  const validas=c.medidas.filter(x=>x.cabe&&x.sostiene);
  if(validas.some(x=>!x.pide)){if(c.manual)frases.push("La postura recomendada no los necesita.")}
  else if(c.medidas.length>1)frases.push("Ninguna postura los evita"+(validas.every(x=>x.pide>=m.pide*.95)?"; esta es la que menos pide.":c.manual?".":"; las que piden menos se apoyan peor o apenas mejoran."));
  const como=consejo(c,d);if(como)frases.push(como);
 }else if(!tipo&&!c.manual&&m.cabe){
  const poco=casiNada(m),por=c.motivo==="puentes"?"porque evita un puente de "+mm(diseno.luz):PORQUE[c.motivo]||PORQUE.soportes;
  frases.push(apoyada(c.clave,d)+" "+(poco&&por===PORQUE.soportes?"porque casi no necesita soportes":por)+"."+(por===PORQUE.soportes?c.motivo==="soportes"?" En la postura del diseño pediría "+mm2(diseno.pide)+".":"":poco?"":" No necesita soportes."));
 }else if(!casiNada(m))frases.push("No necesita soportes.");
 if(casiNada(m))aviso("Quedan "+mm2(m.soporte)+" en el aire, "+altura(m)+": míralos en la previsualización de Bambu Studio.");
 if(m.luz>REGLAS.puenteLibre+.01)aviso("Tiene un puente de "+mm(m.luz)+": míralo en la previsualización de Bambu Studio.");
 if(altaYEstrecha(m))aviso(ESBELTA);
 return {estado,frases};
}
// Qué cota reduce el soporte.
export function consejo(c,d){
 const v=d.values;
 if(d.id==="garita"){const paso=Math.ceil(v.thick+8.81);return "Con un desnivel del alero de 8 mm"+(v.spacing<v.thick+8.81?" y un paso vertical de "+paso+" mm":"")+" no harían falta."}
 if(d.id==="caja")return v.window>REGLAS.puente?"Con una ventana de "+REGLAS.puente+" mm de ancho o menos no harían falta.":"";
 if(d.id==="termica")return "Ninguna cota los evita: son las dos repisas donde se apoya la tapa interior.";
 if(d.id!=="libre"||!c.zona)return "";
 const puntos=[];for(let i=0;i<c.zona.length;i+=3*Math.max(1,Math.floor(c.zona.length/3000)))puntos.push(enModelo(c,c.zona[i],c.zona[i+1],c.zona[i+2]));
 let mejor={cuantos:0};
 for(const n of numeros(v)){
  const o=operacion(v,n),f=caraDe(v,o),formas=siluetas(v,o),alto=o.rise??o.carve??(o.type==="Pestaña"?1e3:0),z=sobresale(o)?[0,alto]:[-1e4,0];
  const cuantos=puntos.filter(p=>{const q=p.map((x,i)=>x-f.o[i]),[x,y,h]=[f.u,f.v,f.n].map(e=>e[0]*q[0]+e[1]*q[1]+e[2]*q[2]);
   return h>=z[0]-1&&h<=z[1]+1&&formas.some(s=>Math.abs(x-s.x)<=(s.r??s.w/2)+1&&Math.abs(y-s.y)<=(s.r??s.l/2)+1)}).length;
  if(cuantos>mejor.cuantos)mejor={cuantos,n,o};
 }
 const borde=v.bottom==="Redondeo"&&puntos.filter(p=>p[2]<=v.bottomR).length;
 if(borde>mejor.cuantos)return c.clave==="+Z"?"Los pide el redondeo del borde inferior: con un chaflán no harían falta ahí.":"Los pide el redondeo del borde inferior (ahora "+mm(v.bottomR)+"). Se reducen con menos tamaño.";
 if(mejor.cuantos<puntos.length/4)return "";
 const {o,n}=mejor,quien="Los pide sobre todo «"+titulo(v,n)+"». ";
 if(o.type==="Pestaña")return quien+"Se reducen con un gancho menor o cambiando la pestaña de cara.";
 if(o.type==="Texto"&&!sobresale(o)||!sobresale(o))return quien+"Se reducen con un hueco más estrecho: hasta "+REGLAS.puente+" mm se salva como puente.";
 return quien+"Se reducen con menos altura (ahora "+mm(o.rise??o.carve)+"): hasta "+num(REGLAS.repisa)+" mm no hacen falta.";
}
// Punto de la zona, medido con la pieza ya en su postura, en las coordenadas del modelo.
export function enModelo(c,x,y,z){const m=c.medidas.find(q=>q.clave===c.clave),h=z+m.suelo;return [0,1,2].map(k=>c.giro[0][k]*x+c.giro[1][k]*y+c.giro[2][k]*h)}

// Una línea por postura, para comparar.
export function resumen(m){
 const partes=!m.cabe?["no cabe"]:!m.sostiene?["no se sostiene"]:[m.pide?"soportes "+mm2(m.pide):casiNada(m)?mm2(m.soporte)+" en el aire":m.luz>REGLAS.puenteLibre+.01?"puente de "+mm(m.luz):"sin soportes"];
 return [...partes,mm(m.tam[2])+" de alto"].join(" · ");
}
// Las X1 y P1 no imprimen en una esquina de 18 × 28 mm, delante a la izquierda.
export function pisaEsquina(placa,contornos,plate){
 if(plate!=="X1 / P1")return false;
 const R=[[0,0],[18,0],[18,28],[0,28]];
 return placa.some(s=>{const a=s.giro*Math.PI/180,C=Math.cos(a),S=Math.sin(a),H=contornos[s.cuerpo].map(([x,y])=>[x*C-y*S+s.x,x*S+y*C+s.y]),ejes=[[1,0],[0,1],...H.map((p,i)=>{const q=H[(i+1)%H.length];return [q[1]-p[1],p[0]-q[0]]})];
  return ejes.every(([u,w])=>{const p=H.map(([x,y])=>x*u+y*w),q=R.map(([x,y])=>x*u+y*w);return Math.min(...p)<Math.max(...q)-1e-6&&Math.min(...q)<Math.max(...p)-1e-6});
 });
}
// Todo lo que necesita la pantalla: posturas, placas, explicaciones y avisos.
export function preparada(medidos,d){
 const r=decidir(medidos,d),contornos=r.cuerpos.map((c,i)=>contornoDe(medidos[i],c.clave));
 for(const c of r.cuerpos){c.texto=explicar(c,d);for(const m of c.medidas){m.resumen=resumen(m);m.cara=cara(m.clave,d)}}
 for(const s of r.placas.flat())if(!r.fuera.includes(s.cuerpo)&&s.giro!==(d.rotation||0)%360)r.cuerpos[s.cuerpo].texto.frases.push("Girada "+num(s.giro)+"° sobre la cama para que quepa.");
 r.esquinas=r.placas.map(p=>pisaEsquina(p,contornos,d.plate));
 return r;
}
