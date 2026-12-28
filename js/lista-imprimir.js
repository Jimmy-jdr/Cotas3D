import {num} from "./error-cota.js";
import {estimate} from "./manufacturing.js";
import {profiles} from "./mechanics.js";
import {altaYEstrecha,casiNada,fija,REGLAS} from "./postura.js";
// Tarjeta «Lista para imprimir»: una línea por cada cosa que hay que mirar antes de imprimir. Sin DOM.
// Verde: todo bien. Ámbar: se imprime, pero hay algo que mirar. Rojo: así no se puede.
const PESO={bien:0,aviso:1,mal:2},peor=l=>l.reduce((a,b)=>PESO[b]>PESO[a]?b:a,"bien");
const TITULOS={bien:"Lista para imprimir",aviso:"Se puede imprimir, con avisos",mal:"Todavía no se puede imprimir"};
const mm2=x=>num(Math.round(x))+" mm²";
// Densidad de referencia. PLA, PETG y ABS salen de las fichas que ya usa Cálculos; la del TPU es criterio de la app.
export const DENSIDAD={PLA:profiles.PLA.rho,PETG:profiles.PETG.rho,"ABS/ASA":profiles.ABS.rho,TPU:1.21};
const PARTIDA={fill:20,loops:3,flow:6,delay:2};
// Los mismos datos que Cálculos: si el usuario los ha cambiado allí, aquí salen iguales.
export function gasto(d,{volumen,superficie,altos}){
 const a=d.analysis??{},x=(k,min,max)=>{const v=Number(a[k]);return a[k]!==undefined&&a[k]!==""&&v>=min&&v<=max?v:PARTIDA[k]};
 const propia=Number(a.density),densidad=a.designMaterial===d.material&&propia>=.1&&propia<=5?propia:DENSIDAD[d.material];
 const capas=altos.reduce((n,h)=>n+Math.max(1,Math.ceil((h-1e-7)/d.layer)),0);
 const e=estimate(volumen,superficie,d.nozzle,x("loops",1,15),x("fill",0,100),densidad,x("flow",.1,60),capas,x("delay",0,120));
 return {minutos:e.minutes,gramos:e.mass};
}
export function enPalabras({minutos,gramos}){
 const m=minutos<20?Math.max(1,Math.round(minutos)):Math.round(minutos/5)*5,h=Math.floor(m/60),tiempo=h?h+" h"+(m%60?" "+m%60+" min":""):m+" min";
 return {tiempo,peso:gramos<1?"menos de 1 g":Math.round(gramos)+" g"};
}
// «r» es lo que da preparada (postura-textos.js); «solido», {volumen,superficie}; «avisos», los de avisos() (arreglos.js).
export function tarjeta(r,d,solido,avisos=[]){
 const filas=[],fila=(id,nombre,estado,texto)=>filas.push({id,nombre,estado,texto}),varios=r.cuerpos.length>1;
 const medida=c=>c.medidas.find(m=>m.clave===c.clave),cumplen=f=>r.cuerpos.filter(c=>f(medida(c),c));
 // Los cuerpos que tienen el problema, si no son todos.
 const quien=l=>varios&&l.length<r.cuerpos.length?(l.length>2?l.length+" piezas: ":l.map(c=>c.nombre).join(" y ")+": "):"";
 const cama=d.plate==="Personalizada"?"tu impresora":"la "+d.plate.split(" · ")[0],tipo=fija(d.id);
 if(avisos.length)fila("medidas","Medidas","aviso",avisos.length===1?avisos[0].texto:avisos.length+" avisos: "+avisos[0].texto);
 const noCaben=cumplen(m=>!m.cabe);
 if(noCaben.length)fila("cabe","Cabe","mal",quien(noCaben)+"no cabe en "+cama);
 else fila("cabe","Cabe","bien","en "+cama+(r.placas.length>1?", en "+r.placas.length+" placas":""));
 const caen=cumplen((m,c)=>m.cabe&&!m.sostiene&&c.manual&&c.medidas.some(x=>x.cabe&&x.sostiene)),poca=cumplen(m=>m.cabe&&!m.sostiene),altas=cumplen(m=>m.cabe&&m.sostiene&&altaYEstrecha(m));
 if(caen.length)fila("apoyo","Apoyo","mal",quien(caen)+"en esta postura se caería");
 else if(poca.length)fila("apoyo","Apoyo","aviso",quien(poca)+"se apoya en poca superficie");
 else if(altas.length)fila("apoyo","Apoyo","aviso",quien(altas)+"alta y estrecha");
 else fila("apoyo","Apoyo",noCaben.length?"aviso":"bien",noCaben.length?"se mira cuando quepa":"firme");
 const piden=cumplen(m=>m.pide),aire=cumplen(m=>!m.pide&&casiNada(m)),puentes=cumplen(m=>!m.pide&&m.luz>REGLAS.puenteLibre+.01);
 if(tipo==="siempre"&&d.id==="puente")fila("soportes","Soportes","bien","no los pongas: sus voladizos son el ensayo");
 else if(piden.length)fila("soportes","Soportes","aviso",quien(piden)+"actívalos en Bambu Studio ("+mm2(piden.reduce((s,c)=>s+medida(c).pide,0))+")");
 else if(puentes.length)fila("soportes","Soportes","aviso",quien(puentes)+"no los pide, pero mira el puente de "+num(Math.round(Math.max(...puentes.map(c=>medida(c).luz))*10)/10)+" mm");
 else if(aire.length)fila("soportes","Soportes","aviso",quien(aire)+"casi no necesita: mira la previsualización");
 else fila("soportes","Soportes","bien","no necesita");
 const borde=[...new Set([...poca,...altas])],enfria=d.material==="ABS/ASA";
 if(borde.length)fila("borde","Borde de adherencia","aviso",quien(borde)+"ponlo: "+(poca.length?"poca base":"es alta y estrecha"));
 else if(enfria)fila("borde","Borde de adherencia","aviso","ponlo: el ABS y el ASA se levantan por las esquinas");
 else fila("borde","Borde de adherencia","bien","no hace falta");
 fila("material","Material","bien",d.material+(enfria?", con la impresora cerrada":d.material==="TPU"?", despacio y con el rollo seco":""));
 const estado=peor(filas.map(f=>f.estado)),altos=r.placas.map(p=>Math.max(...p.map(x=>medida(r.cuerpos[x.cuerpo]).tam[2]))),g=gasto(d,{...solido,altos}),{tiempo,peso}=enPalabras(g);
 return {estado,titulo:TITULOS[estado],filas,gasto:g,tiempo,peso,resumen:"Unos "+tiempo+" y "+peso+", aproximados"+(piden.length?" y sin contar los soportes":"")+". Suma lo que tarde la impresora en prepararse."};
}
// Lo que hay que hacer en el laminador con esta pieza, en orden.
export function pasosLaminador(t,placas){
 const f=Object.fromEntries(t.filas.map(x=>[x.id,x]));
 return ["Abre el archivo"+(placas>1?" de cada placa":"")+" en Bambu Studio. La pieza ya sale colocada: no la gires.",
  "Elige tu impresora y tu filamento.",
  ...(f.soportes.texto.includes("actívalos")?["Activa los soportes."]:[]),
  ...(f.borde.estado==="aviso"?["Activa el borde de adherencia (brim)."]:[]),
  "Lamina y mira la primera capa en la previsualización. Después, imprime."];
}
