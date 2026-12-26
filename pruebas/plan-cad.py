"""Produce un plan geométrico numérico con la receta del complemento, en mm."""
import sys,json
from pathlib import Path
raiz=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(raiz/'complementos/freecad/Cotas3D'))
from cotas3d_fc.operaciones import plan,Cota,AMPLIADAS
datos=json.loads((raiz/'intercambio/ensayos-1.1.4.json').read_text())
out=[]
for k in sorted(AMPLIADAS):
 for caso in datos[k]:
    v=caso['values'].copy()
    if k=='carcasa':v['Distribucion']=json.dumps(caso['placements'])
    def num(x):return Cota(x,v,'').n
    piezas=[]
    for nombre,ops in plan(k,v):
        piezas.append([[titulo,corte,p,num(z),[num(i) for i in h] if p=='REV' else num(h),[[num(x),num(y)] for x,y in pts],[r[0],num(r[1])] if p=='TXT' else None if r is None else num(r)] for titulo,corte,p,z,h,pts,r in ops])
    out.append(dict(id=k,caso=caso['caso'],piezas=piezas,refs=caso['parts']))
json.dump(out,sys.stdout)
