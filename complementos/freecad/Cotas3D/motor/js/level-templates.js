const n=(id,label,value,min,max,step=.1,help="")=>({id,label,value,min,max,step,help});
const choice=(id,label,value,choices)=>({id,label,value,choices});
const width=n("width","Ancho",40,20,120),length=n("length","Longitud",60,30,160),height=n("height","Altura",30,16,80),wall=n("wall","Espesor de pared",2,1.2,4);
const gap=n("gap","Holgura por lado",.25,.1,.8,.05);
const closure=[choice("closure","Cierre","Labio",["Labio","Pestañas","Tornillos"]),choice("screw","Tornillo","M3",["M2","M2.5","M3"]),choice("insert","Alojamiento","Piloto plástico",["Piloto plástico","Inserto térmico"]),n("insertD","Taladro para inserto según ficha",4.1,2,6),n("insertL","Profundidad para inserto",5,2,9),choice("vent","Ventilación","Ranuras",["Ranuras","Texto","Cerrada"]),
 {...n("ventA","Ángulo de las ranuras (°)",0,-90,90,.5,"La tapa se imprime tumbada y admite cualquier ángulo."),nueva:true},
 {id:"vent_text",label:"Texto calado",value:"AIRE",help:"De 1 a 12 letras o cifras. El aire pasa por ellas. En pantalla se ve al revés porque la tapa se imprime boca abajo.",nueva:true},
 {...n("ventSize","Tamaño del texto calado",10,8,100,.1,"Una tira fina sujeta el centro de letras como la A o la O."),nueva:true},
 choice("mount","Montaje exterior","Sin orejetas",["Sin orejetas","Orejetas","Bocallaves"])];
function item(id,name,level,goal,params){return {id,name,level,goal,params}}
export const advanced=[
 item("escuadra","Soporte en L con nervio",2,"Distribuir la carga con un nervio y ajustar la fijación mediante colisos.",[length,width,height,wall,n("slot","Ancho del coliso",4,2,6)]),
 item("abrazadera","Abrazadera para tubo",2,"Relacionar diámetro, abertura y flexibilidad de la abrazadera.",[n("tube","Diámetro del tubo",18,6,50),n("width","Ancho axial",10,4,25),wall,gap]),
 item("organizador","Organizador",2,"Distribuir el espacio útil descontando paredes y divisores.",[length,width,height,wall,n("cols","Columnas",3,1,6,1),n("rows","Filas",2,1,5,1)]),
 item("corredera","Caja con tapa deslizante",2,"Ajustar las guías y la holgura de una tapa.",[length,width,height,wall,gap]),
 item("caja","Caja con tapa configurable",3,"Comparar cierre por labio, presión o tornillos y escoger el montaje.",[length,width,height,wall,gap,...closure,choice("pcb","Postes de PCB","Sin postes",["Sin postes","Cuatro postes"]),n("pitchX","Paso entre postes X",30,6,130),n("pitchY","Paso entre postes Y",20,6,90),n("stand","Altura del poste",5,2,12),n("pilot","Taladro piloto PCB",2,1,3),n("window","Ventana lateral · ancho (0 = cerrada)",0,0,60),n("windowH","Altura de ventana",5,2,25)]),
 item("carcasa","Carcasa de componentes",3,"Dimensionar la envolvente, los apoyos y el acceso a los conectores.",[wall,gap,n("margin","Margen libre de montaje",8,3,25),n("stand","Altura de los postes PCB",5,3,12),n("pilot","Diámetro piloto de los postes PCB",2,1,3),n("headroom","Espacio libre sobre el componente",4,2,20),...closure]),
 item("bisagra","Bisagra print-in-place",3,"Separar eje y casquillo para imprimir una articulación cautiva.",[n("height","Longitud de la articulación",24,15,50),n("leaf","Ancho de cada hoja",18,10,35),n("pin","Diámetro del eje",5,3,9),wall,gap]),
 item("engranaje","Engranajes rectos",3,"Relacionar módulo, dientes, ángulo de presión y distancia entre ejes.",[n("module","Módulo (mm)",1.5,.8,3,.1),n("teeth","Dientes del piñón",20,12,50,1),n("mate","Dientes de la rueda",30,12,60,1),choice("pressure","Ángulo de presión (°)","20",["20","25"]),n("lash","Juego tangencial total en el primitivo",.15,0,.45,.05),n("height","Ancho de dentado",6,3,20),n("shaft","Diámetro del eje",5,2,12),choice("key","Forma del alojamiento","Circular",["Circular","Eje en D","Chavetero"]),n("keyW","Ancho del chavetero",2,1,4),n("keyD","Profundidad de chavetero / plano D",1,.3,2)])
];
