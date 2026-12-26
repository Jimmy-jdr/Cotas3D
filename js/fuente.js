// DejaVu Sans trae en los glifos u, ú, ü e í un contorno de un solo punto, sin trazo.
// replicad lo convierte en un contorno sin curvas y falla al agrupar los contornos del texto
// («Cannot read properties of undefined (reading 'value')»). Se descartan los contornos
// cuyos puntos coinciden todos con el inicial: no aportan geometría, así que el resto de
// textos se construye igual que antes.
const tolerancia=1e-9; // la misma con la que replicad descarta puntos repetidos
const mismoPunto=(a,b)=>Math.abs(a.x-b.x)<tolerancia&&Math.abs(a.y-b.y)<tolerancia;
export function sinContornosVacios(comandos){
 const salida=[];let contorno=[];
 const cerrar=()=>{
  if(contorno.length&&contorno.slice(1).some(c=>c.type!=="Z"&&!mismoPunto(c,contorno[0])))salida.push(...contorno);
  contorno=[];
 };
 for(const c of comandos){
  if(c.type==="M")cerrar();
  contorno.push(c);
  if(c.type==="Z")cerrar();
 }
 cerrar();
 return salida;
}
export function filtrarContornosVacios(fuente){
 const getPath=fuente.getPath.bind(fuente);
 fuente.getPath=(...args)=>{
  const trazado=getPath(...args);
  trazado.commands=sinContornosVacios(trazado.commands);
  return trazado;
 };
 return fuente;
}
