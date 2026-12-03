import {num,errorCota} from "./error-cota.js";
// Dimensions in millimetres. Origin: lower left of the component envelope in plan.
const ref="Envolvente docente orientativa; medir el ejemplar.";
function entry(id,name,w,d,h,holes=[],port=0,source=ref){
 const window=port>0;
 const opening=port||Math.min(8,d-1);
 return {id,name,w,d,h,holes,port:opening,portH:Math.min(4,h),portZ:0,portY:d/2,keep:window?12:8,window,source};
}
const rectangle=(w,d,i=2.5)=>[[i,i],[w-i,i],[i,d-i],[w-i,d-i]];
export const catalog=[
 entry("esp30","ESP32 DevKit V1 · 30 pines USB-C",52,28,10,rectangle(52,28),10),
 entry("esp38","ESP32 · 38 pines",55,28,11,rectangle(55,28),10),
 entry("c3","ESP32-C3 SuperMini",22.5,18,6,[],10),
 entry("uno","Arduino Uno R3",68.6,53.4,16,[[13.97,2.54],[66.04,7.62],[66.04,35.56],[15.24,50.8]],13,"Arduino UNO R3 · docs.arduino.cc/hardware/uno-rev3 · verificar conectores y variante."),
 entry("nano","Arduino Nano clásico",45,18,9,[],9,"Arduino Nano · docs.arduino.cc/hardware/nano · verificar altura y conector."),
 entry("pico","Raspberry Pi Pico",51,21,6,[[2,4.8],[49,4.8],[2,16.2],[49,16.2]],9,"Raspberry Pi Pico datasheet · verificar montaje y salientes."),
 entry("dht22","DHT22 suelto",25,15.1,7.7),entry("dht22m","DHT22 en módulo",38,16,10),
 entry("dht11","DHT11",15.5,12,5.5),entry("bme","BME280 · módulo",15,12,4),
 entry("relay1","Relé de un canal",43,17,19,rectangle(43,17),12),
 entry("relay2","Relé de dos canales",50,38,20,rectangle(50,38),20),
 entry("lcd","LCD 16×2 con I2C",80,36,22,rectangle(80,36,2.5)),
 entry("oled","OLED 0,96 pulgadas · módulo",27,27,5,rectangle(27,27,2)),
 entry("switch","Pulsador de 12 mm · envolvente",14,14,23),
 entry("led","LED de 5 mm · con pestaña",6,6,9),
 entry("terminal","Borne de dos vías",10.16,8,10,[],8),
 entry("jack","Jack DC de panel",15,12,12,[],9),
 entry("cell","18650 con portapilas individual",77,21,22,[],0)
];
export function checkComponent(c){
 if(!c || typeof c.name!=="string" || !c.name.trim() || c.name.length>80)errorCota("name","Indica un nombre de 1 a 80 caracteres.");
 if(typeof c.source!=="string" || c.source.length>300)errorCota("source","La procedencia debe ser un texto de hasta 300 caracteres.");
 const nombres={w:"Largo",d:"Ancho",h:"Altura",port:"Ancho del conector",portH:"Alto del conector",portY:"Centro Y",portZ:"Altura de la base",keep:"Espacio para cable"};
 for(const [k,nombre] of Object.entries(nombres)){
   const min=["w","d","h"].includes(k)?1:0;
   if(!Number.isFinite(c[k]) || c[k]<min || c[k]>300)errorCota(k,nombre+": "+num(c[k])+". El intervalo permitido es de "+min+" a 300 mm.");
 }
 if(c.port>c.d)errorCota("port d","El conector de "+num(c.port)+" mm supera el ancho del componente de "+num(c.d)+" mm.");
 const inicio=c.portY-c.port/2, fin=c.portY+c.port/2;
 if(inicio<0 || fin>c.d)errorCota("portY port d","El conector ocupa desde "+num(inicio)+" hasta "+num(fin)+" mm. Debe quedar entre 0 y "+num(c.d)+" mm.");
 if(c.port && c.portH<=0)errorCota("portH port","Para un conector de ancho "+num(c.port)+" mm, la altura debe superar 0 mm.");
 if(c.port && c.portZ+c.portH>c.h)errorCota("portH portZ h","El conector alcanza "+num(c.portZ+c.portH)+" mm. La altura disponible es "+num(c.h)+" mm.");
 if(!Array.isArray(c.holes) || c.holes.length>12)errorCota("holes","La ficha admite hasta 12 centros de montaje.");
 for(const [i,p] of c.holes.entries()){
   if(!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite)||p[0]<0||p[0]>c.w||p[1]<0||p[1]>c.d)
     errorCota("holes","Centro "+(i+1)+" ("+num(p?.[0])+", "+num(p?.[1])+"). X debe estar entre 0 y "+num(c.w)+" mm e Y entre 0 y "+num(c.d)+" mm.");
 }
}
export const firstPlacement=()=>({component:structuredClone(catalog[0]),x:0,y:0,turn:0});
export function layout(placements,margin,wall){
 if(!Array.isArray(placements)||!placements.length||placements.length>12)throw Error("Coloca entre uno y doce componentes.");
 const raw=placements.map(p=>{
 const c=p.component;checkComponent(c);
 if(![0,90,180,270].includes(p.turn))errorCota("turn","Giro de "+num(p.turn)+"°. Elige 0, 90, 180 o 270°.");
 for(const eje of ["x","y"])if(!Number.isFinite(p[eje])||Math.abs(p[eje])>250)errorCota(eje,"Posición "+eje.toUpperCase()+" de "+num(p[eje])+" mm. El intervalo es de −250 a 250 mm.");
 const swap=p.turn%180!==0;return {...p,w:swap?c.d:c.w,d:swap?c.w:c.d};
 });
 const minX=Math.min(...raw.map(p=>p.x)),minY=Math.min(...raw.map(p=>p.y));
 const W=Math.max(...raw.map(p=>p.x+p.w))-minX+2*(wall+margin),D=Math.max(...raw.map(p=>p.y+p.d))-minY+2*(wall+margin);
 const parts=raw.map(p=>{const c=p.component,x=p.x-minX+wall+margin,y=p.y-minY+wall+margin;
 function point(u,v){const coords={0:[u,v],90:[c.d-v,u],180:[c.w-u,c.d-v],270:[v,c.w-u]}[p.turn];return [x+coords[0],y+coords[1]]}
 return {...p,x,y,holes:c.holes.map(h=>point(...h)),socket:point(0,c.portY)};
 });
 return {W,D,parts};
}
export function conflicts(layout){
 const warnings=[];
 for(const a of layout.parts)for(const b of layout.parts){if(a===b)continue;
 const overlap=(x,y,w,d)=>x<b.x+b.w&&x+w>b.x&&y<b.y+b.d&&y+d>b.y;
 if(overlap(a.x,a.y,a.w,a.d)){if(layout.parts.indexOf(a)<layout.parts.indexOf(b))warnings.push(a.component.name+" y "+b.component.name+" se solapan.");continue}
 const [x,y]=a.socket,c=a.component,k=c.keep;
 const box={0:[x-k,y-c.port/2,k,c.port],90:[x-c.port/2,y-k,c.port,k],180:[x,y-c.port/2,k,c.port],270:[x-c.port/2,y,c.port,k]}[a.turn];
 if(k&&overlap(...box))warnings.push(b.component.name+" invade el espacio del cable de "+c.name+".");
 }return warnings;
}
