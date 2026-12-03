export function gearInfo(v){
 const m=v.module,alpha=Number(v.pressure)*Math.PI/180,a=m*(v.teeth+v.mate)/2;
 const reach=z=>Math.sqrt((m*(z+2)/2)**2-(m*z*Math.cos(alpha)/2)**2);
 return {distance:a,ratio:v.mate/v.teeth,contact:(reach(v.teeth)+reach(v.mate)-a*Math.sin(alpha))/(Math.PI*m*Math.cos(alpha)),minTeeth:Math.ceil(2/Math.sin(alpha)**2-1e-9)};
}
export function gearSummary(v){const g=gearInfo(v);return "Pareja de módulo "+v.module+" mm y presión "+v.pressure+"°. Relación z₂/z₁ = "+g.ratio.toFixed(3)+"; distancia nominal entre ejes "+g.distance.toFixed(2)+" mm; relación de contacto transversal ideal "+g.contact.toFixed(2)+". Las ruedas se exportan separadas para imprimir."}
