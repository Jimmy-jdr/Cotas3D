import {thermalDims} from "./advanced-designs.js";
import {caras,centros,numeros,operacion,titulo} from "./libre.js";
// Numerical comparisons use a sub-nanometre guard only for binary rounding.
export function inspect(nominal,measured,low,high,U){
 if(!Number.isFinite(nominal)||nominal<=0||!Number.isFinite(measured)||measured<=0)throw Error("Introduce una medida positiva en mm.");
 if((low===null)!==(high===null))throw Error("Completa los dos límites o deja ambos vacíos.");
 if(low!==null&&(!Number.isFinite(low)||!Number.isFinite(high)||low<0||high<low))throw Error("Revisa el intervalo de aceptación.");
 if(U!==null&&(!Number.isFinite(U)||U<=0))throw Error("Introduce una incertidumbre expandida positiva o deja el campo vacío.");
 const delta=measured-nominal,eps=1e-9;
 let decision="Sin límites de aceptación";
 if(low!==null){
 if(U===null)decision=measured>=low-eps&&measured<=high+eps?"Dentro de límites (lectura)":"Fuera de límites (lectura)";
 else if(measured-U>=low-eps&&measured+U<=high+eps)decision="Intervalo de medida dentro de límites";
 else if(measured+U<low-eps||measured-U>high+eps)decision="Intervalo de medida fuera de límites";
 else decision="Indeterminado por incertidumbre";
 }
 return {delta,absolute:Math.abs(delta),relative:100*delta/nominal,decision};
}
export function features(s,meshes){
 const v=s.values,items=[];
 function dim(key,label,n,a,b,plane="XY",kind="longitud",part=0){items.push({key,label,n,a,b,plane,kind,part})}
 function diameter(key,label,n,x,y,kind="agujero",part=0){dim(key,label,n,[x-n/2,y],[x+n/2,y],"XY",kind,part)}
 function height(n,x=0){dim("height","Altura / espesor del cuerpo",n,[x,0],[x,n],"XZ","altura")}
 if(["casquillo","arandela","hex"].includes(s.id)){
 diameter("bore","Diámetro interior",v.bore,0,0);if(v.outer)diameter("outer","Diámetro exterior",v.outer,0,0,"exterior");
 else{const xs=meshes[0].vertices.filter((_,i)=>i%3===0);let min=Infinity,max=-Infinity;for(const x of xs){min=Math.min(min,x);max=Math.max(max,x)}
 const f=v.flat/2,alongX=Math.abs(max-min-v.flat)<.01;
 dim("flat","Distancia entre caras",v.flat,alongX?[-f,0]:[0,-f],alongX?[f,0]:[0,f],"XY","exterior")}
 height(v.height); }
 if(s.id==="placa"){const w=v.pitch*v.cols,d=v.pitch*v.rows,c=v.pitch/2;
 dim("length","Longitud X",w,[0,0],[w,0]);dim("width","Anchura Y",d,[0,0],[0,d]);diameter("bore","Taladro pasante · medir por la cara inferior",v.bore,c,c);
 if(v.cols>1)dim("pitch","Paso X entre centros",v.pitch,[c,c],[c+v.pitch,c]);height(v.height)}
 if(s.id==="viga"){dim("length","Longitud",v.length,[0,0],[v.length,0]);dim("width","Ancho",v.width,[0,0],[0,v.width]);height(v.height)}
 if(s.id==="llavero"){let ymax=-Infinity;for(let i=1;i<meshes[0].vertices.length;i+=3)ymax=Math.max(ymax,meshes[0].vertices[i]);diameter("bore","Agujero del llavero",4,4,ymax/2);height(v.height)}
 if(s.id==="libre"){
 if(v.base==="Hexágono")dim("flat","Distancia entre caras",v.flat,[0,-v.flat/2],[0,v.flat/2]);
 else if(v.base!=="Cilindro"){dim("length","Largo",v.length,[0,v.width/2],[v.length,v.width/2]);dim("width","Ancho",v.width,[v.length/2,0],[v.length/2,v.width])}
 else diameter("outer","Diámetro exterior",v.outer,0,0,"exterior");
 if(v.base==="Perfil en L")dim("wall","Espesor",v.wall,[0,0],[0,v.wall],"XZ","altura");
 height(v.height);
 // Se acotan las de la cara principal; las demás van en la ficha técnica con su cara.
 for(const n of numeros(v).filter(n=>v["op"+n+"_face"]===caras(v.base)[0])){
  const o=operacion(v,n),[x,y]=centros(v,o)[0],nombre=titulo(v,n);
  if(o.type==="Taladro")diameter("op"+n+"_d",nombre+" · diámetro",o.d,x,y);
  if(o.type==="Hueco"){dim("op"+n+"_w",nombre+" · medida en X",o.w,[x-o.w/2,y],[x+o.w/2,y],"XY","interior");dim("op"+n+"_l",nombre+" · medida en Y",o.l,[x,y-o.l/2],[x,y+o.l/2],"XY","interior")}
  if(o.type==="Saliente"&&o.form==="Cilíndrico")diameter("op"+n+"_d",nombre+" · diámetro",o.d,x,y,"exterior");
  else if(o.type==="Saliente"){dim("op"+n+"_w",nombre+" · medida en X",o.w,[x-o.w/2,y],[x+o.w/2,y]);dim("op"+n+"_l",nombre+" · medida en Y",o.l,[x,y-o.l/2],[x,y+o.l/2])}
 }}
 if(s.id==="puente"){dim("span","Luz libre entre pilares",v.span,[4,4],[4+v.span,4],"XZ","interior");dim("clear","Altura libre bajo el tablero",v.height,[5,2],[5,v.height+2],"XZ","altura")}
 if(s.id==="calibre"){diameter("pin","Diámetro del pasador",5,69,12,"exterior",1);
 for(let i=0;i<10;i++){const gap=(i+1)*.05;diameter("hole"+i,"Agujero · marca "+gap.toFixed(2).replace(".",","),5+gap,7+i%5*12,7+Math.floor(i/5)*12)}height(v.height)}
 if(s.id==="organizador")dim("bay","Luz del primer compartimento X",v.cols===1?v.length-2*v.wall:v.length/v.cols-1.5*v.wall,[v.wall,v.wall],[v.cols===1?v.length-v.wall:v.length/v.cols-v.wall/2,v.wall],"XY","interior");
 if(["carcasa","caja","corredera"].includes(s.id))dim("wall","Pared del cuerpo",v.wall,[0,v.wall+1],[v.wall,v.wall+1],"XY","exterior");
 if(s.id==="abrazadera")diameter("inner","Diámetro interior de asiento",v.tube+2*v.gap,0,0);
 if(s.id==="escuadra")dim("slot","Ancho del coliso",v.slot,[v.length*.5,v.width*.23-v.slot/2],[v.length*.5,v.width*.23+v.slot/2],"XY","interior");
 if(s.id==="engranaje")dim("face","Ancho de dentado",v.height,[0,0],[0,v.height],"XZ","altura");
 if(s.id==="bisagra")dim("leafspan","Longitud axial",v.height,[0,0],[0,v.height],"XZ","altura");
 if(s.id==="termica"){
 const {divide,D}=thermalDims(v),x=divide+v.wall;
 dim("air","Separación entre tabiques",v.air,[x,D*.3],[x+v.air,D*.3],"XY","interior");
 dim("pass","Ancho del paso de hilos",v.pass,[x,D/2-v.pass/2],[x,D/2+v.pass/2],"XY","interior");
 }
 if(s.id==="garita"){
 diameter("rod","Paso de varilla en la base",v.rod,v.dia/2-11.5,0);
 dim("pitchZ","Altura del plato con separador",v.spacing,[v.dia+4,0],[v.dia+4,v.spacing],"XZ","altura",1);
 }
 if(s.id==="carril"){
 const e=v.rail/2+v.gap,y=2.8+v.arm+.3;
 dim("jaw","Luz interior entre patillas",2*e,[-e,y],[e,y],"XY","interior");
 dim("tips","Boca entre dientes",v.rail-2*v.catch,[-v.rail/2+v.catch,y+v.lip+v.gap],[v.rail/2-v.catch,y+v.lip+v.gap],"XY","interior");
 }
 if(!items.length||s.placements||["organizador","caja","corredera","escuadra","bisagra","engranaje","abrazadera","termica","garita","carril"].includes(s.id)){
 for(const [i,m] of meshes.entries()){const low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity];
 for(let j=0;j<m.vertices.length;j++){const k=j%3;low[k]=Math.min(low[k],m.vertices[j]);high[k]=Math.max(high[k],m.vertices[j])}
 dim("ancho"+i,m.name+" · extensión X",high[0]-low[0],[low[0],(low[1]+high[1])/2],[high[0],(low[1]+high[1])/2],"XY","longitud",i);
 dim("alto"+i,m.name+" · altura Z",high[2]-low[2],[low[0],low[2]],[low[0],high[2]],"XZ","altura",i);}
 }
 return items;
}
