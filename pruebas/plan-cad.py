"""Produce un plan geométrico numérico con la receta del complemento, en mm."""
import sys,json
from pathlib import Path
raiz=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(raiz/'complementos/freecad/Cotas3D'))
from cotas3d_fc import perfiles
from cotas3d_fc.operaciones import plan,Cota,AMPLIADAS
datos=json.loads((raiz/'intercambio/ensayos-1.1.4.json').read_text())
out=[]
for k in sorted(AMPLIADAS):
 for caso in datos[k]:
    v=caso['values'].copy()
    if k=='carcasa':v['Distribucion']=json.dumps(caso['placements'])
    def num(x):return Cota(x,v,'').n
    def operacion(titulo,corte,p,z,h,pts,r):
        if p=='CAL':
            # Los perfiles calculados se traducen a puntos o a textos con su centro.
            tipo,d=r;d=perfiles.valores(d,v);x0,y0=map(num,pts[0])
            if tipo=='dentado':return [titulo,corte,'XY',num(z),num(h),[[x+x0,y+y0] for x,y in perfiles.dentado(**d)],None]
            if tipo=='rotulos':textos,centros=d['textos'],d['centros']
            elif tipo=='inscripcion':
                ancho,alto=perfiles.medida(d['texto'],d['tamano']);textos,centros=[d['texto']],[(10+ancho/2,max(alto+6,12)/2)]
            else:raise ValueError('Perfil sin traducir: '+tipo)
            return [titulo,corte,'TXT',num(z),num(h),[[x+x0,y+y0] for x,y in centros],[textos,d['tamano']]]
        return [titulo,corte,p,num(z),[num(i) for i in h] if p=='REV' else num(h),[[num(x),num(y)] for x,y in pts],None if r is None else num(r)]
    piezas=[[operacion(*op) for op in ops] for nombre,ops in plan(k,v)]
    out.append(dict(id=k,caso=caso['caso'],piezas=piezas,refs=caso['parts']))
json.dump(out,sys.stdout)
