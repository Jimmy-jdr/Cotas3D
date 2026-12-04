import {readFile} from "node:fs/promises";
import {cargarMotorPublicado} from "./motor-publicado.mjs";
const {oc,generate,measureVolume}=await cargarMotorPublicado();
const filas=[];
for(const id of ["arandela","casquillo","abrazadera"]){
  const {values}=JSON.parse(await readFile("ejemplos/intercambio/"+id+".json","utf8"));
  const forma=generate(id,values)[0].shape;
  forma.mesh({tolerance:0.1});
  function extremos(exactos){
    const caja=new oc.Bnd_Box();
    if(exactos)oc.BRepBndLib.AddOptimal(forma.wrapped,caja,false,false);
    else oc.BRepBndLib.Add(forma.wrapped,caja,true);
    const inferior=caja.CornerMin(), superior=caja.CornerMax();
    try{return [inferior.X(),inferior.Y(),inferior.Z(),superior.X(),superior.Y(),superior.Z()];}
    finally{inferior.delete();superior.delete();caja.delete();}
  }
  filas.push({id,values,volumen:measureVolume(forma),malla:extremos(false),exacta:extremos(true)});
}
console.log(JSON.stringify(filas));
