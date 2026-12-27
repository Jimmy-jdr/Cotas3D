import {descripcion,numeros,titulo} from "./libre.js";
// All sheet coordinates are millimetres, origin at the lower left.
export const pens={CONTORNO:.5,OCULTAS:.25,EJES:.18,COTAS:.25,CORTE:.5,RAYADO:.18,ROTULO:.25,MARCO:.5};
export const dash={OCULTAS:[2,1],EJES:[6,1,1,1]};
const fmt=x=>Number(x.toFixed(3)).toLocaleString("es-ES",{maximumFractionDigits:3,useGrouping:false});
export const ratio=s=>s>=1?s+":1":"1:"+Math.round(1/s);
export function sheet(project,state,opt){
 const A3=opt.format==="A3",portrait=opt.orient==="Vertical";
 const W=(A3?[420,297]:[297,210])[portrait?1:0],H=(A3?[420,297]:[297,210])[portrait?0:1];
 const [[x0,y0,z0],[x1,y1,z1]]=project.bounds;
 const w=x1-x0,d=y1-y0,h=z1-z0,v=state.values,id=state.id;
 const side=opt.side,frontWidth=w+(side?d:0);
 const fits=s=>frontWidth*s+(side?66:42)<=W-30&&(d+h)*s+62<=H-60;
 const s=opt.scale==="auto"?[10,5,2,1,.5,.2,.1,.05].find(fits):Number(opt.scale);
 if(!s||!fits(s))throw Error("Las vistas no caben a esa escala. Usa escala automática, cambia de orientación o elige A3.");
 const list=[],line=(a,b,layer="COTAS")=>list.push({kind:"line",a,b,layer});
 const text=(x,y,value,size=3,layer="ROTULO")=>list.push({kind:"text",a:[x,y],value:String(value),size,layer});
 const rect=(x,y,w,h,layer)=>{line([x,y],[x+w,y],layer);line([x+w,y],[x+w,y+h],layer);line([x+w,y+h],[x,y+h],layer);line([x,y+h],[x,y],layer)};
 const x=20+(W-30-frontWidth*s-(side?30:0))/2+(side?d*s+30:0),base=56+(H-60-(d+h)*s-62)/2+10;
 const fy=base+d*s+30,top=(u,v)=>[x+(u-x0)*s,base+(v-y0)*s],front=(u,z)=>[x+(u-x0)*s,fy+(z-z0)*s];
 function view(key,map){
 for(const layer of ["OCULTAS","CONTORNO"])for(const e of project.views[key]){
 if(e.layer!==layer||layer==="OCULTAS"&&!opt.hidden)continue;
 if(e.kind==="line")line(map(...e.a),map(...e.b),layer);
 else list.push({kind:"circle",layer,c:map(...e.c),r:e.r*s});
 }}
 function arrow(a,ux,uy){
 const n=1.65;line(a,[a[0]+n*ux+.44*uy,a[1]+n*uy-.44*ux]);line(a,[a[0]+n*ux-.44*uy,a[1]+n*uy+.44*ux]);
 }
 function horizontal(l,r,y,off,label){const q=y+off,sign=Math.sign(off);
 for(const a of [l,r])line([a,y+sign],[a,q+sign]);line([l,q],[r,q]);arrow([l,q],1,0);arrow([r,q],-1,0);
 text((l+r)/2-label.length*.8,q+1,label,2.8,"COTAS")}
 function vertical(x,y0,y1,off,label){const q=x+off,sign=Math.sign(off);
 for(const y of [y0,y1])line([x+sign,y],[q+sign,y]);line([q,y0],[q,y1]);arrow([q,y0],0,1);arrow([q,y1],0,-1);text(q+1,(y0+y1)/2+.5,label,2.8,"COTAS")}
 const notes=[];const plate=id==="placa",pin=id==="calibre"&&opt.index===1;
 const round=["arandela","casquillo"].includes(id)||pin||id==="libre"&&v.base==="Cilindro";
 view("top",top);
 if(plate){
 const holes=Array.from({length:v.cols},(_,i)=>(i+.5)*v.pitch);
 const depth=(v.sink-v.bore)/2;
 for(let k=0;k<=holes.length;k++){
 const left=holes[k-1],right=holes[k];
 const poly=[[left===undefined?0:left+v.bore/2,0],[right===undefined?w:right-v.bore/2,0],
 [right===undefined?w:right-v.bore/2,v.height-depth],[right===undefined?w:right-v.sink/2,v.height],
 [left===undefined?0:left+v.sink/2,v.height],[left===undefined?0:left+v.bore/2,v.height-depth]].map(p=>front(...p));
 for(let j=0;j<poly.length;j++)line(poly[j],poly[(j+1)%poly.length],"CONTORNO");
 const intercept=poly.map(([u,y])=>y-u);
 for(let k=Math.ceil(Math.min(...intercept)/2.8)*2.8;k<Math.max(...intercept);k+=2.8){
 const hits=[];poly.forEach((a,i)=>{const b=poly[(i+1)%poly.length],p=a[1]-a[0]-k,q=b[1]-b[0]-k;
 if((p>0)!==(q>0)){const t=p/(p-q);hits.push(a.map((n,j)=>n+t*(b[j]-n)))}});
 if(hits.length>=2)line(hits[0],hits[1],"RAYADO");
 }}
 for(const u of holes){const [cx]=top(u,0);line([cx,fy-1.5],[cx,fy+h*s+1.5],"EJES");line([cx,base-1],[cx,base+d*s+1],"EJES")}
 for(let j=0;j<v.rows;j++){const [,cy]=top(0,(j+.5)*v.pitch);line([x-1,cy],[x+w*s+1,cy],"EJES")}
 const cutY=top(0,v.pitch/2)[1];
 for(const a of [x-6,x+w*s+6]){line([a,cutY-5],[a,cutY],"CORTE");arrow([a,cutY],0,-1);text(a-1,cutY-9,"A")}
 line([x-7,cutY],[x-1,cutY],"CORTE");line([x+w*s+1,cutY],[x+w*s+7,cutY],"CORTE");
 notes.push(v.cols+" × "+v.rows+" taladros pasantes Ø"+fmt(v.bore)+(depth>0?" · avellanado Ø"+fmt(v.sink)+" × 90°":""),
 "Primer centro X/Y: "+fmt(v.pitch/2)+" / "+fmt(v.pitch/2)+" mm desde izquierda y base de planta.",
 "Paso X/Y: "+fmt(v.pitch)+" mm entre centros consecutivos.");
 }else view("front",front);
 if(plate){
 const px=v.pitch*s,first=x+px/2,last=x+(v.cols-.5)*px;
 // Dimension the centre pattern only where labels physically fit on paper.
 if(px>=12){
 horizontal(x,first,base,-5,fmt(v.pitch/2));
 if(v.cols>1)horizontal(first,first+px,base,-5,fmt(v.pitch));
 }
 const left=last-v.bore*s/2,right=last+v.bore*s/2;
 if(right-left>=9)horizontal(left,right,fy,-6,"Ø"+fmt(v.bore));
 if(v.sink>v.bore&&v.sink*s>=10)horizontal(last-v.sink*s/2,last+v.sink*s/2,fy+h*s,6,"Ø"+fmt(v.sink));
 }
 if(side){const sx=x-30-d*s;view("side",(u,z)=>[sx+(u-y0)*s,fy+(z-z0)*s]);text(sx,fy+h*s+5,"Perfil derecho",2.7)}
 text(x,fy+h*s+(plate?13:5),plate?"Corte A-A":"Alzado",2.7);
 text(x,base+d*s+4,"Planta",2.7);
 vertical(x+w*s,fy,fy+h*s,5,fmt(h));
 if(round){horizontal(x,x+w*s,fy,-7,"Ø"+fmt(w));if(id!=="libre")notes.push(pin?"Pasador cilíndrico de la galga.":"Taladro central pasante Ø"+fmt(v.bore)+" mm.");}
 else if(id==="hex"){
 if(Math.abs(w-v.flat)<.001)horizontal(x,x+w*s,base+d*s/2,-d*s/2-6,fmt(v.flat));
 else if(Math.abs(d-v.flat)<.001)vertical(x+w*s/2,base,base+d*s,w*s/2+5,fmt(v.flat));
 notes.push("Hexágono regular · entre caras "+fmt(v.flat)+" mm.","Taladro central pasante Ø"+fmt(v.bore)+" mm.")}
 else{horizontal(x,x+w*s,base,plate&&v.pitch*s>=12?-12:-7,fmt(w));vertical(x+w*s,base,base+d*s,plate?10:5,fmt(d))}
 if(round||id==="hex"){const cx=x+w*s/2,cy=base+d*s/2;line([cx,base-2],[cx,base+d*s+2],"EJES");line([x-2,cy],[x+w*s+2,cy],"EJES")}
 if(id==="llavero")notes.push("Taladro Ø4 pasante; centro a 4 mm del borde izquierdo y a media anchura.","Texto: "+v.text+" · "+v.mode.toLowerCase()+" "+fmt(v.depth)+" mm · cuerpo "+fmt(v.height)+" mm.","DejaVu Sans, tamaño nominal "+fmt(v.font)+" mm; inicio del contorno a X=10 mm, centrado en Y.");
 if(id==="calibre"&&!pin)notes.push("Centros desde esquina inferior izquierda: X=7+12i (i=0…4); Y=7+12j (j=0,1).","Ø taladro = 5 + marca (mm); marcas 0,05 a 0,50 en orden de fila inferior a superior.","Base "+fmt(v.height)+" mm; marcas en relieve 0,4 mm.");
 if(["caja","carcasa","corredera"].includes(id))notes.push("Pared "+fmt(v.wall)+" mm; holgura por lado "+fmt(v.gap)+" mm.",v.closure?"Cierre: "+v.closure+(v.closure==="Tornillos"?" "+v.screw+" · "+v.insert:"")+"; montaje: "+v.mount+".":"Tapa guiada por los dos laterales.");
 if(id==="engranaje")notes.push("Dentado recto · módulo "+fmt(v.module)+" mm · "+(opt.index?v.mate:v.teeth)+" dientes · ángulo de presión "+v.pressure+"°.","Eje nominal Ø"+fmt(v.shaft)+" mm · "+v.key+"; juego tangencial de la pareja "+fmt(v.lash)+" mm.");
 if(id==="bisagra")notes.push("Eje Ø"+fmt(v.pin)+" mm; juego radial y separación axial por extremo "+fmt(v.gap)+" mm.");
 if(id==="abrazadera")notes.push("Tubo Ø"+fmt(v.tube)+" mm; asiento Ø"+fmt(v.tube+2*v.gap)+" mm; pared "+fmt(v.wall)+" mm.");
 if(id==="organizador")notes.push(v.cols+" columnas × "+v.rows+" filas; divisores y base "+fmt(v.wall)+" mm.");
 if(id==="escuadra")notes.push("Dos colisos de ancho "+fmt(v.slot)+" mm; nervio y alas de espesor "+fmt(v.wall)+" mm.");
 if(id==="puente")notes.push("Luz "+fmt(v.span)+" mm; altura libre "+fmt(v.height)+" mm; cara inclinada "+fmt(v.angle)+"° desde la vertical.","Pilares de 4 mm; base y tablero de 2 mm; profundidad 10 mm.");
 if(id==="termica")notes.push(...(opt.index===0?["Cámara entre tabiques "+fmt(v.air)+" mm · paso de hilos "+fmt(v.pass)+" × 3,5 mm.","Ventana USB "+fmt(v.usbW)+" × "+fmt(v.usbH)+" mm.",...(v.hold==="Pestañas"?["Placa fijada con dos pestañas de "+fmt(v.tabW)+" × "+fmt(v.tabT)+" mm · gancho "+fmt(v.tabHook)+" mm."]:[])]:opt.index===1?[v.grille==="Texto"?"Ventilación con texto calado «"+v.vent_text+"» de "+fmt(v.ventSize)+" mm.":"Rejilla de "+v.grille.toLowerCase()+" · abertura "+fmt(v.opening)+" mm"+(v.grille==="Ranuras"&&v.ventA?" · "+fmt(v.ventA)+"°":"")+".","Cierre "+v.fasten+"."]:["Tapa interior independiente · espesor "+fmt(v.wall)+" mm."]));
 if(id==="garita")notes.push("Tres pasos Ø"+fmt(v.rod)+" mm a 120° sobre círculo Ø"+fmt(v.dia-23)+" mm.","Conjunto: "+v.count+" platos intermedios · paso vertical "+fmt(v.spacing)+" mm.");
 if(id==="carril")notes.push("Carril medido "+fmt(v.rail)+" mm · ala "+fmt(v.lip)+" mm.","Holgura por lado "+fmt(v.gap)+" mm · solape del diente "+fmt(v.catch)+" mm.");
 if(id==="libre"){
 const bordes=[["inner","ángulo interior"],["corner",v.base==="Perfil en L"?"puntas de las alas":"esquinas"],["top","borde superior"],["bottom","borde inferior"]].filter(([k])=>v[k]&&v[k]!=="Sin borde").map(([k,t])=>v[k].toLowerCase()+" de "+fmt(v[k+"R"])+" mm en "+t);
 const espesores=v.wall===undefined?[]:["Espesor "+fmt(v.wall)+" mm"+(v.floor===undefined?"":" · suelo "+fmt(v.floor)+" mm")+"."];
 const lineas=[...espesores,...(bordes.length?["Bordes: "+bordes.join("; ")+"."]:[]),...numeros(v).map(n=>titulo(v,n)+": "+descripcion(v,n)+".")];
 notes.push(...(lineas.length>4?[...lineas.slice(0,3),"Hay "+(lineas.length-3)+" operaciones más, con todas sus cotas en la ficha técnica."]:lineas));
 }
 if(id==="viga")notes.push("Sección rectangular constante.");
 rect(20,10,W-30,H-20,"MARCO");
 const right=W-10;line([20,47],[right,47],"MARCO");
 notes.forEach((n,i)=>text(23,43-i*3.4,n,2.45));
 line([20,31],[right,31],"MARCO");line([20,20],[right,20],"ROTULO");
 text(23,25,project.name,3.6);text(W*.56,25,opt.format+" · "+ratio(s)+" · mm · Primer diedro",3);
 text(23,15.7,"Autor: "+(opt.author||"—")+"   Grupo: "+(opt.group||"—"),2.6);text(23,11.8,"Material: "+(opt.material||state.material)+"   Rev.: "+opt.revision+"   Fecha: "+opt.date,2.5);
 text(W*.56,15.7,"Tol. generales: "+(opt.tolerance||"sin especificar"),2.45);
 return {W,H,s,list};
}
