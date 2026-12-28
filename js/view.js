import {thermalDims} from "./advanced-designs.js";
import {layout} from "./catalog.js";
import {colocada} from "./postura.js";
import * as T from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
export function createView(host){
 // «marco» sigue a la primera pieza: lleva lo que se dibuja en las coordenadas del modelo.
 const group=new T.Group(), marco=new T.Group(), zonas=new T.Group(), cotas=new T.Group(), scene=new T.Scene(), camera=new T.PerspectiveCamera(34,1,.1,4000);
 scene.background=new T.Color(0xe3efea); camera.up.set(0,0,1); scene.add(group,marco,zonas,cotas);marco.matrixAutoUpdate=false;
 const material=new T.MeshStandardMaterial({color:0x36ac99,roughness:.58,metalness:.15,side:T.DoubleSide});
 scene.add(new T.HemisphereLight(0xffffff,0x6a8f85,2));
 const sun=new T.DirectionalLight(0xffffff,3);sun.position.set(-40,-100,180);scene.add(sun);
 let renderer,controls,plate,mallas=[],marcadas=[],box=new T.Box3(),size=new T.Vector3(),center=new T.Vector3();
 try{renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));host.prepend(renderer.domElement);controls=new OrbitControls(camera,renderer.domElement);controls.addEventListener("change",render);
 new ResizeObserver(()=>{if(host.clientWidth){renderer.setSize(host.clientWidth,host.clientHeight);const a=host.clientWidth/host.clientHeight,otra=Math.abs(a/camera.aspect-1)>.05;camera.aspect=a;
 // La pieza queda un poco por encima del centro: abajo va el rótulo de la cota.
 camera.setViewOffset(host.clientWidth,host.clientHeight,0,18,host.clientWidth,host.clientHeight);if(otra&&controls&&!box.isEmpty()){const d=camera.position.clone().sub(controls.target).normalize();camera.position.copy(controls.target).addScaledVector(d,distancia(d));controls.update()}render()}}).observe(host);
 }catch{host.append("Vista 3D no disponible. Puedes seguir editando y exportando.");}
 function render(){renderer?.render(scene,camera)}
 function remove(obj){if(obj){obj.removeFromParent();obj.geometry?.dispose();obj.material?.dispose()}}
 function setCamera(mode="Isométrica"){
 if(!controls)return;const dir={"Alzado":[0,-1,0],"Planta":[0,-.0001,1],"Perfil":[1,0,0],"Isométrica":[1,-1.45,1.1],"Debajo":[.8,-1.3,-.9]}[mode];
 const d=new T.Vector3(...dir).normalize();camera.position.copy(center).addScaledVector(d,distancia(d));controls.target.copy(center);controls.update();render();
 }
 // Lo más cerca que se puede poner la cámara en esa dirección para que la pieza se vea entera, con un margen.
 function distancia(d){
 const lado=new T.Vector3().crossVectors(camera.up,d).normalize(),alto=new T.Vector3().crossVectors(d,lado),k=host.clientHeight||300,v=Math.tan(camera.fov*Math.PI/360)*Math.min(.72,(k-48)/k),h=Math.tan(camera.fov*Math.PI/360)*camera.aspect*.86;let l=Math.max(size.x,size.y,size.z,16)*.9;
 for(let i=0;i<8;i++){const p=new T.Vector3(i&1?.5:-.5,i&2?.5:-.5,i&4?.5:-.5).multiply(size);l=Math.max(l,p.dot(d)+Math.max(Math.abs(p.dot(lado))/h,Math.abs(p.dot(alto))/v))}
 return l;
 }
 function update(meshes,state){
 for(const m of group.children.slice()){m.geometry.dispose();group.remove(m)}
 for(const m of meshes){
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(m.vertices,3));g.setAttribute("normal",new T.Float32BufferAttribute(m.normals,3));g.setIndex(m.triangles);
 const mesh=new T.Mesh(g,material);mesh.name=m.name;group.add(mesh);
 }
 mallas=meshes;marcadas=[];pintarMedida();const [w,d]=state.bed;
 remove(plate);
 const lines=[];for(let x=0;x<w;x+=10)lines.push(x,0,-.12,x,d,-.12);for(let y=0;y<d;y+=10)lines.push(0,y,-.12,w,y,-.12);
 lines.push(w,0,-.12,w,d,-.12,0,d,-.12,w,d,-.12);
 const grid=new T.BufferGeometry();grid.setAttribute("position",new T.Float32BufferAttribute(lines,3));plate=new T.LineSegments(grid,new T.LineBasicMaterial({color:0xafc7bd}));scene.add(plate);
 // Mientras se mide la postura, el conjunto se ve como está en el diseño.
 const giro=new T.Matrix4().makeRotationZ(state.rotation*Math.PI/180);poner(()=>giro);
 const c=box.getCenter(new T.Vector3()),sitio=new T.Matrix4().makeTranslation(w/2-c.x,d/2-c.y,-box.min.z).multiply(giro);poner(()=>sitio);setCamera();
 return size.toArray();
 }
 function poner(matriz){
 for(const z of zonas.children.slice()){z.geometry.dispose();z.material.dispose();zonas.remove(z)}
 box.makeEmpty();
 group.children.forEach((m,i)=>{const M=matriz(i);m.visible=!!M;if(!M)return;M.decompose(m.position,m.quaternion,m.scale);m.userData.z=m.position.z;m.updateMatrixWorld(true);box.expandByObject(m,true)});
 const primera=matriz(0);marco.visible=!!primera;if(primera){marco.matrix.copy(primera);marco.matrixWorldNeedsUpdate=true}
 box.getCenter(center);box.getSize(size);
 }
 // Lleva cada cuerpo de una placa a su postura y a su sitio, y pinta en naranja lo que necesita soporte.
 function colocar(r,n){
 const placa=r.placas[n],M=new Map();
 for(const s of placa){const c=r.cuerpos[s.cuerpo];for(const i of c.mallas){const {giro:[p,q,t],origen:[x,y,z]}=colocada({vertices:[],triangles:[]},c,s);M.set(i,new T.Matrix4().set(...p,x,...q,y,...t,z,0,0,0,1))}}
 poner(i=>M.get(i));
 for(const s of placa){const c=r.cuerpos[s.cuerpo];if(!c.zona?.length)continue;
 const paso=c.medidas.find(m=>m.clave===c.clave).paso/2,V=new Float32Array(c.zona.length*6);
 for(let i=0,o=0;i<c.zona.length;i+=3)for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){V[o++]=c.zona[i]+a*paso;V[o++]=c.zona[i+1]+b*paso;V[o++]=c.zona[i+2]-.05}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(V,3));
 const z=new T.Mesh(g,new T.MeshBasicMaterial({color:0xe06400,transparent:true,opacity:.55,side:T.DoubleSide,depthTest:false}));z.renderOrder=5;z.position.set(s.x,s.y,0);z.rotation.z=s.giro*Math.PI/180;zonas.add(z)}
 pintarMedida();setCamera();
 }
 // Las piezas de una placa, como se guardan en los archivos.
 const piezas=(r,n)=>r.placas[n].flatMap(s=>{const c=r.cuerpos[s.cuerpo];return c.mallas.map(i=>({...colocada(mallas[i],c,s),...(c.mallas.length>1?{bloque:s.cuerpo,nombreBloque:c.nombre}:{})}))});
 // Señala lo que mide una cota (senalar.js). Las líneas llevan un borde claro para verse sobre cualquier color, y también a través de la pieza.
 // Devuelve cuántas marcas se ven: ninguna si su cuerpo está en otra placa.
 function medida(marcas){marcadas=marcas??[];const n=pintarMedida();render();return n}
 function pintarMedida(){
 for(const m of cotas.children.slice()){m.geometry.dispose();m.material.dispose();m.dispose();cotas.remove(m)}
 const r=Math.max(size.x,size.y,size.z,16)*.0085,tramos=[],puntas=[],arriba=new T.Vector3(0,1,0);let vistas=0;
 for(const {cuerpo,linea,contorno} of marcadas){
 const malla=group.children[cuerpo];if(!malla?.visible)continue;vistas++;malla.updateMatrixWorld(true);
 const p=(linea??contorno).map(q=>new T.Vector3(...q).applyMatrix4(malla.matrixWorld));
 if(contorno){p.forEach((a,i)=>tramos.push([a,p[(i+1)%p.length],.62]));continue}
 const [a,b]=p,d=b.clone().sub(a),l=d.length();if(l)d.divideScalar(l);else continue;
 // Una medida pequeña se señala desde fuera, como en un plano: flechas hacia dentro.
 const h=r*5;if(l>h*2.6){puntas.push([a,d.clone().negate()],[b,d]);tramos.push([a.clone().addScaledVector(d,h*.8),b.clone().addScaledVector(d,-h*.8),1])}
 else{puntas.push([a,d],[b,d.clone().negate()]);tramos.push([a.clone().addScaledVector(d,-h*2.6),a.clone().addScaledVector(d,-h*.8),1],[b.clone().addScaledVector(d,h*.8),b.clone().addScaledVector(d,h*2.6),1],[a,b,.6])}
 }
 // Cada punta acaba justo en el extremo de la medida.
 for(const [color,ancho,orden] of [[0xffffff,1.9,20],[0x8a2b00,1,21]]){
 const pon=(geo,l,matriz)=>{if(!l.length){geo.dispose();return}const m=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color,depthTest:false,transparent:true}),l.length);l.forEach((x,i)=>m.setMatrixAt(i,matriz(x)));m.renderOrder=orden;m.frustumCulled=false;cotas.add(m)};
 pon(new T.CylinderGeometry(1,1,1,8),tramos,([a,b,g])=>{const d=b.clone().sub(a),l=d.length()||1e-6;return new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(arriba,d.clone().divideScalar(l)),new T.Vector3(r*g*ancho,l+r*g*(ancho-1),r*g*ancho))});
 pon(new T.ConeGeometry(1,1,14),puntas,([q,d])=>{const h=r*5*(ancho>1?1.22:1),e=ancho>1?r*.5:0;return new T.Matrix4().compose(q.clone().addScaledVector(d,e-h/2),new T.Quaternion().setFromUnitVectors(arriba,d),new T.Vector3(r*(ancho>1?2.9:2.1),h,r*(ancho>1?2.9:2.1)))});
 }
 return vistas;
 }
 // Contorno de la operación que se está editando, con sus puntos en las coordenadas de la pieza.
 let marca;
 function outline(contornos){
 remove(marca);marca=null;
 if(contornos?.length){
 const p=contornos.flatMap(c=>c.flatMap((a,i)=>{return [...a,...c[(i+1)%c.length]]}));
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));
 marca=new T.LineSegments(g,new T.LineBasicMaterial({color:0xd04a00,depthTest:false}));marca.renderOrder=11;marco.add(marca);
 }render()}
 const refs=new T.Group();marco.add(refs);
 function references(s){
 for(const m of refs.children.slice()){m.geometry.dispose();m.material.dispose();refs.remove(m)}
 const v=s.values;
 function block(x,y,z,w,d,h,color,opacity){const geo=new T.BoxGeometry(w,d,h),mat=new T.MeshStandardMaterial({color,transparent:true,opacity});const mesh=new T.Mesh(geo,mat);mesh.position.set(x+w/2,y+d/2,z+h/2);refs.add(mesh)}
 if(s.id==="termica"){
 const {boardX,boardY,sensorX,sensorY,stand}=thermalDims(v);
 block(boardX,boardY,v.wall+stand,v.boardL,v.boardW,v.boardT,0xd89935,.9);
 block(boardX,boardY,v.wall+stand+v.boardT,v.boardL,v.boardW,v.boardH-v.boardT,0xe2ac4d,.25);
 block(sensorX,sensorY,v.wall,v.sensorW,v.sensorL,v.sensorH,0x5779af,.7);
 }
 if(s.id==="carcasa"){const L=layout(s.placements,v.margin,v.wall);
 for(const p of L.parts){const c=p.component,z=v.wall+v.stand;if(p.holes.length){
 const outline=new T.Shape();outline.moveTo(p.x,p.y);outline.lineTo(p.x+p.w,p.y);outline.lineTo(p.x+p.w,p.y+p.d);outline.lineTo(p.x,p.y+p.d);outline.closePath();
 for(const [hx,hy] of p.holes){const rad=Math.min(1.3,hx-p.x,p.x+p.w-hx,hy-p.y,p.y+p.d-hy);if(rad>.1){const hole=new T.Path();hole.absarc(hx,hy,rad,0,Math.PI*2,true);outline.holes.push(hole)}}
 const thick=Math.min(1.6,c.h);const board=new T.Mesh(new T.ExtrudeGeometry(outline,{depth:thick,bevelEnabled:false}),new T.MeshStandardMaterial({color:0xd89935}));board.position.z=z;refs.add(board);
 if(c.h>thick)block(p.x,p.y,z+thick,p.w,p.d,c.h-thick,0xffbc52,.24);
 }else block(p.x,p.y,z,p.w,p.d,c.h,0xd89935,.65);
 if(c.port){const [cx,cy]=p.socket,w=c.port,depth=Math.min(3,p.w,p.d);
 const metal={0:[cx,cy-w/2,depth,w],90:[cx-w/2,cy,w,depth],180:[cx-depth,cy-w/2,depth,w],270:[cx-w/2,cy-depth,w,depth]}[p.turn];
 block(metal[0],metal[1],z+c.portZ,metal[2],metal[3],c.portH,0x596776,1)}

 if(c.port&&c.keep){const [x,y]=p.socket,k=c.keep,W=c.port;const q={0:[x-k,y-W/2,k,W],90:[x-W/2,y-k,W,k],180:[x,y-W/2,k,W],270:[x-W/2,y,W,k]}[p.turn];block(q[0],q[1],z+c.portZ,q[2],q[3],c.portH,0x9d62e8,.35)}
 }}
 render();
 }
 // Imagen de la placa que se ve, en JPEG, para el PDF de la entrega. Deja la vista como estaba.
 function foto(w,h){
 if(!renderer||box.isEmpty())return null;const antes=renderer.getSize(new T.Vector2()),pr=renderer.getPixelRatio(),cam=camera.clone(),planos=material.clippingPlanes,tapados=[marca,cotas,refs].filter(x=>x?.visible);
 try{
 cam.clearViewOffset();cam.aspect=w/h;cam.position.copy(center).addScaledVector(new T.Vector3(1,-1.45,1.1).normalize(),Math.max(size.length(),16)/2/Math.sin(cam.fov*Math.PI/360)*1.02);cam.lookAt(center);cam.updateProjectionMatrix();
 for(const x of tapados)x.visible=false;material.clippingPlanes=[];renderer.setPixelRatio(1);renderer.setSize(w,h,false);renderer.render(scene,cam);
 const url=renderer.domElement.toDataURL("image/jpeg",.85);if(!url.startsWith("data:image/jpeg"))return null;
 return {jpeg:Uint8Array.from(atob(url.split(",")[1]),c=>c.charCodeAt(0)),px:[w,h]};
 }finally{for(const x of tapados)x.visible=true;material.clippingPlanes=planos;renderer.setPixelRatio(pr);renderer.setSize(antes.x,antes.y,false);render()}
 }
 return {foto,update,colocar,piezas,outline,references,setCamera,medida,explode(on){group.children.forEach((m,i)=>{m.position.z=(m.userData.z||0)+(on&&i?size.z*.8:0)});group.updateMatrixWorld(true);pintarMedida();render()},transparent(on){material.transparent=on;material.opacity=on?.42:1;render()},section(fraction){if(!renderer)return;renderer.localClippingEnabled=true;material.clippingPlanes=fraction<1?[new T.Plane(new T.Vector3(0,0,-1),box.min.z+size.z*fraction)]:[];render()}};
}
