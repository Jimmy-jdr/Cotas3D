from pathlib import Path
import ast,itertools,json,sys
raiz=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(raiz/'complementos/freecad/Cotas3D'))
from cotas3d_fc.operaciones import plan
ops=[];indice={};recetas={}
def postfix(expr):
 def compilar(n):
  if isinstance(n,ast.Constant):return [n.value]
  if isinstance(n,ast.Name):return [n.id]
  if isinstance(n,ast.UnaryOp):return compilar(n.operand)+["neg"]
  if isinstance(n,ast.Call):return compilar(n.args[0])+compilar(n.args[1])+["max"]
  return compilar(n.left)+compilar(n.right)+[{ast.Add:"+",ast.Sub:"-",ast.Mult:"*",ast.Div:"/"}[type(n.op)]]
 return compilar(ast.parse(str(expr),mode='eval').body)
for pieza in ('bisagra','corredera','carril','escuadra','caja'):
 v=json.loads((raiz/'ejemplos/intercambio'/(pieza+'.json')).read_text())['values']
 keys=('closure','mount','vent','pcb','insert','screw','window')
 opciones=[['Labio','Pestañas','Tornillos'],['Sin orejetas','Orejetas','Bocallaves'],['Cerrada','Ranuras'],['Sin postes','Cuatro postes'],['Piloto plástico','Inserto térmico'],['M2','M2.5','M3'],[0,1]]
 for valores in itertools.product(*opciones) if pieza=='caja' else [()]:
  v.update(zip(keys,valores))
  key='|'.join([pieza]+list(map(str,valores)))
  piezas=[]
  for nombre,lista in plan(pieza,v):
   ids=[]
   for titulo,corte,plano,z,h,pts,radio in lista:
    op=[titulo,corte,plano,postfix(z),postfix(h),[[postfix(x),postfix(y)] for x,y in pts],postfix(radio) if radio is not None else None]
    k=json.dumps(op)
    if k not in indice:indice[k]=len(ops);ops.append(op)
    ids.append(indice[k])
   piezas.append([nombre,ids])
  recetas[key]=piezas
(raiz/'complementos/solidworks/recursos/secciones.json').write_text(json.dumps({'operaciones':ops,'recetas':recetas},ensure_ascii=False,separators=(',',':')),encoding='utf8')
