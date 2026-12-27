import {num,errorCota,hasta,MAYOR} from "./error-cota.js";
import {validarVentilacion,ANGULO_PARED,motivoAngulo} from "./ventilacion.js";
const mm = (id,label,value,min,max,help,step=.1) => ({id,label,value,min,max,step,help});
const choices = (id,label,options) => ({id,label,value:options[0],choices:options});
const wall=mm("wall","Espesor de pared",2,1.6,3.2,"También define el espesor de las tapas.");
const gap=mm("gap","Holgura por lado",.3,.1,.7,"Comprueba el ajuste con una probeta del mismo material.",.05);
export const levelFour=[
 {id:"termica",name:"Caja ESP32 + DHT22",level:4,goal:"Separar el sensor del calor del ESP32 y medir el efecto de una cámara de aire.",params:[
 {...hasta(mm("boxH","Altura de la caja",24,24,100,"Se ajusta sola a la placa. Si pones más, los apoyos, las pestañas y la ventana USB suben en proporción."),MAYOR),nueva:true},
 mm("boardL","Largo de la placa ESP32",52,40,65,"DevKit de 30 pines. Mide el cuerpo, sin el cable."),
 mm("boardW","Ancho de la placa ESP32",28,20,36,"Comprueba el apoyo en los bordes y el espacio para los pines."),
 mm("boardH","Altura sobre el apoyo de la placa",10,5,19,"Incluye el componente más alto."),
 mm("stand","Altura de apoyo sobre el fondo",6,3,12,"Deja espacio bajo la placa para sus soldaduras."),
 {...choices("hold","Sujeción de la placa",["Bridas","Pestañas"]),nueva:true},
 {...mm("boardT","Grosor de la placa",1.6,.8,2.4,"Mide solo la placa, sin componentes."),nueva:true},
 {...mm("tabW","Ancho de cada pestaña",4,3,8,"Hay dos, en las esquinas del extremo contrario al USB. No deben tocar el módulo de la antena."),nueva:true},
 {...mm("tabT","Grosor de la pestaña",1,.8,2,"Más grosor sujeta más y cuesta más doblarla."),nueva:true},
 {...mm("tabHook","Cuánto pisa el gancho",.6,.3,1,"Lo que entra sobre el borde de la placa.",.05),nueva:true},
 mm("sensorL","Largo del cuerpo del sensor",25.3,18,42,"Excluye los terminales. Mide también el módulo si lo usas."),
 mm("sensorW","Ancho del sensor",15.4,11,25,"El sensor descansa en una cuna abierta hacia el paso de cable."),
 mm("sensorH","Altura del sensor",7.8,5,16,"Mide sobre el plano de apoyo."),wall,gap,
 mm("air","Cámara de aire",3,1.5,8,"Distancia entre caras interiores de los dos tabiques."),
 mm("pass","Ancho del paso inferior de hilos",5,3,10,"Paso entre compartimentos. Mantén la sección que requieren los hilos."),
 mm("usbW","Ancho de ventana USB-C",12,8,18,"Mide el cuerpo del enchufe que debe atravesar la pared."),
 mm("usbH","Alto de ventana USB-C",6,4,10,"Incluye la holgura de inserción."),
 mm("usbZ","Centro USB sobre el apoyo",3,1,7,"Distancia vertical entre el asiento de la placa y el eje del conector."),
 mm("usbY","Descentrado lateral del USB",0,-4,4,"Cero centra el conector en el ancho de la placa."),
 choices("gland","Paso exterior adicional",["Cerrado","Pasacables"]),
 mm("glandD","Diámetro de montaje del pasacables",8,5,12,"Usa la ficha de tu pasacables."),
 choices("grille","Rejilla del sensor",["Ranuras","Hexágonos","Agujeros","Texto"]),
 mm("opening","Abertura libre de rejilla",3,1.5,5,"Ancho de ranura, diámetro o distancia entre caras del hexágono."),
 {...mm("ventA","Ángulo de las ranuras de la tapa (°)",0,-90,90,"La tapa se imprime tumbada y admite cualquier ángulo.",.5),nueva:true},
 {id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al revés porque la tapa se imprime boca abajo.",nueva:true},
 {...mm("ventSize","Tamaño del texto calado",10,8,100,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:true},
 {...mm("wallA","Ángulo de las ranuras de las paredes (°)",0,-ANGULO_PARED,ANGULO_PARED,"Desde la vertical. Con más de "+ANGULO_PARED+"° el plástico se descolgaría al imprimir.",.5),motivo:motivoAngulo,nueva:true},
 choices("fasten","Cierre de la tapa superior",["M3 con insertos","A presión"]),
 mm("pilotD","Taladro para inserto M3",4,3.5,5,"Adapta diámetro y profundidad al inserto real."),
 mm("pilotL","Profundidad de alojamiento",6,4,10,"Incluye la reserva de profundidad indicada por el fabricante."),
 choices("mount","Fijación mural",["Orejetas","Sin orejetas"]),
 {id:"mark",label:"Texto grabado opcional",value:"",help:"Hasta 12 letras o cifras. Deja en blanco para omitirlo."}
 ]},
 {id:"garita",name:"Garita de platos para DHT22",level:4,goal:"Estudiar cómo el sol, la ventilación y la separación entre platos afectan a la lectura.",params:[
 hasta(mm("dia","Diámetro exterior de los platos",72,64,100,"Incluye el alero. El techo cubre la cámara por arriba."),400),
 mm("count","Platos intermedios",4,2,7,"Se generan las piezas de la base al techo.",1),
 mm("spacing","Paso vertical entre platos",10,8,18,"Distancia entre planos homólogos consecutivos del conjunto montado."),
 mm("skirt","Desnivel del alero",5,3,8,"Una pendiente descendente protege la abertura lateral."),
 mm("thick","Espesor axial de cada plato",1.8,1.4,2.8,"Espesor medido en vertical."),
 mm("rod","Diámetro de paso para tres varillas",3.5,3.2,4.2,"Paso libre para el montaje con tres varillas M3.")
 ]},
 {id:"carril",name:"Soporte con clip para carril DIN",level:4,goal:"Ajustar la retención de un clip a las alas de un perfil TH 35 y ensayar su repetibilidad.",params:[
 mm("rail","Ancho real entre alas",35,34.5,35.5,"Mide el perfil TH 35 de la práctica."),
 mm("lip","Espesor real del ala",1,.7,1.6,"Mide la chapa en el borde de enganche."),gap,
 mm("arm","Longitud libre hasta el asiento",9,7,14,"Longitud entre el dorso y la superficie de apoyo del ala."),
 mm("spring","Espesor de la patilla",1.8,1.2,2.8,"Ensaya el material y la orientación que vas a utilizar."),
 mm("catch","Solape del diente",1.2,.6,1.8,"Penetración respecto al borde nominal del ala."),
 hasta(mm("width","Ancho axial del clip",18,12,32,"En la placa de impresión corresponde a la altura Z."),MAYOR)
 ]}
];
export function thermalDims(v){
 const t=v.wall,g=v.gap;
 const divide=t+v.boardL+8, chamberEnd=divide+2*t+v.air;
 const W=chamberEnd+v.sensorW+15+t,D=Math.max(v.boardW+18,v.sensorL+18)+2*t;
 const H0=Math.max(t+v.stand+v.boardH+2*t+6,t+v.sensorH+8,24),H=Math.max(H0,v.boxH);
 // Los apoyos crecen con la caja; las pestañas y la ventana USB parten de ellos.
 return {W,D,H,H0,stand:v.stand*H/H0,divide,chamberEnd,boardX:t+g,boardY:(D-v.boardW)/2,sensorX:chamberEnd+7,sensorY:(D-v.sensorL)/2};
}
// Las dos pestañas flexibles que fijan la placa por el extremo contrario al USB. Perfil en XZ.
export function thermalTabs(v){
 const {boardX,boardY,stand}=thermalDims(v),t=v.wall,reach=v.gap+v.tabHook;
 const x=boardX+v.boardL+v.gap,tip=t+stand+v.boardT+.1+v.tabHook,top=tip+.4+2*reach,back=x+v.tabT;
 const L=tip-t;
 return {ys:[boardY+.5,boardY+v.boardW-.5-v.tabW],bend:150*v.tabT*v.tabHook/L**2,
 profile:[[x,t],[x,tip-reach],[x-reach,tip],[x-reach,tip+.4],[x,top],[back,top],[back,t+.8],[back+.8,t]]};
}
const flexible={PLA:1.5,PETG:2.5,"ABS/ASA":2};
export function tabNotice(v,material){
 if(v.hold!=="Pestañas")return "";
 const {bend}=thermalTabs(v),limit=flexible[material];
 if(!limit)return "En TPU las pestañas ceden demasiado y no sujetan la placa. Usa bridas u otro material.";
 return bend>limit?"Las pestañas se doblan un "+num(bend)+" % al encajar la placa. En "+material+" conviene no pasar del "+num(limit)+" %: sube los apoyos o reduce el grosor o el gancho.":"";
}
export function validateLevelFour(id,v){
 if(id==="termica"){
 if(typeof v.mark!=="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{0,12}$/.test(v.mark))errorCota("mark","La marca admite hasta 12 letras, cifras, espacios o guiones. Longitud introducida: "+(v.mark?.length??0)+".");
 const under=thermalDims(v).stand+v.usbZ-v.usbH/2;
 if(under<.8)errorCota("stand usbZ usbH","Bajo la ventana USB quedan "+num(under)+" mm. Deben quedar al menos 0,8 mm.");
 if(v.hold==="Pestañas"){const {bend}=thermalTabs(v);if(bend>4)errorCota("tabT tabHook stand boardT","Las pestañas se doblarían un "+num(bend)+" % y se partirían. El máximo es 4 %: sube los apoyos o reduce el grosor o el gancho.");}
 validarVentilacion(id,v);
 }
 if(id==="garita"&&v.spacing<=v.thick+v.skirt+.8)errorCota("spacing thick skirt","Para dejar ventilación, el paso de "+num(v.spacing)+" mm debe superar "+num(v.thick+v.skirt+.8)+" mm (espesor + desnivel + 0,8 mm).");
}
