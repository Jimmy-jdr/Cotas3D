import {ProjectionCamera,makeProjectedEdges} from "replicad";

function point(edge,t){
 const v=edge.pointAt(t);
 try{return v.toTuple().slice(0,2)}finally{v.delete()}
}
function entities(edge){
 const a=point(edge,0),b=point(edge,1);
 if(edge.geomType==="LINE")return [{kind:"line",a,b}];
 if(edge.geomType==="CIRCLE"&&Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6){
 const m=point(edge,.5),c=a.map((v,k)=>(v+m[k])/2);
 return [{kind:"circle",c,r:Math.hypot(c[0]-a[0],c[1]-a[1])}];
 }
 // Subdivide curved letter outlines until chord error is below 0.015 mm.
 const out=[];
 function segment(t0,p0,t1,p1,depth){
 const tm=(t0+t1)/2,pm=point(edge,tm);
 const error=Math.hypot(...pm.map((v,k)=>v-(p0[k]+p1[k])/2));
 if(error>.015&&depth<12){segment(t0,p0,tm,pm,depth+1);segment(tm,pm,t1,p1,depth+1)}
 else out.push({kind:"line",a:p0,b:p1});
 }
 let last=a;for(let i=1;i<=4;i++){const next=i===4?b:point(edge,i/4);segment((i-1)/4,last,i/4,next,0);last=next}return out;
}
export function projections(part){
 const views={};
 for(const [key,dir,x] of [["top",[0,0,1],[1,0,0]],["front",[0,-1,0],[1,0,0]],["side",[1,0,0],[0,1,0]]]){
 const camera=new ProjectionCamera([0,0,0],dir,x);
 try{const edges=makeProjectedEdges(part.shape,camera,true),items=[];
 for(const [type,list] of Object.entries(edges))for(const e of list){try{for(const item of entities(e))items.push({...item,layer:type==="hidden"?"OCULTAS":"CONTORNO"})}finally{e.delete()}}
 views[key]=items;}finally{camera.delete()}
 }
 return {views,bounds:part.shape.boundingBox.bounds,name:part.name};
}
