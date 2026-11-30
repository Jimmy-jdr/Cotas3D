"""Ensayo opcional para ejecutar desde la pestaña Scripts del propio Fusion."""
import json
import math
import sys
import tempfile
import traceback
from pathlib import Path
import adsk.core as core
import adsk.fusion as fusion

def medidas(design,pieza,v,esperado):
    comp=design.rootComponent.occurrences.item(0).component
    assert comp.bRepBodies.count==1 and comp.bRepBodies.item(0).isSolid,'Número o tipo de sólidos'
    assert all(s.isFullyConstrained for s in comp.sketches),'Boceto con grados de libertad'
    body=comp.bRepBodies.item(0)
    volume=body.getPhysicalProperties(fusion.CalculationAccuracy.VeryHighCalculationAccuracy).volume*1000
    assert abs(volume-esperado)<=max(.01,esperado*.0001),'Volumen'
    box=body.preciseBoundingBox
    size=[10*(getattr(box.maxPoint,k)-getattr(box.minPoint,k)) for k in 'xyz']
    if pieza=='placa':
        w,h=v['cols']*v['pitch'],v['rows']*v['pitch']
        cilindros=[core.Cylinder.cast(face.geometry) for face in body.faces]
        centers={(round(c.origin.x*10,3),round(c.origin.y*10,3)) for c in cilindros if c and abs(c.radius*20-v['bore'])<.001}
        assert centers=={(round((x+.5)*v['pitch'],3),round((y+.5)*v['pitch'],3))
                         for x in range(int(v['cols'])) for y in range(int(v['rows']))},'Centros o diámetros'
    elif pieza=='viga': w,h=v['length'],v['width']
    elif pieza=='hex': w,h=v['flat'],2*v['flat']/math.sqrt(3)
    else: w=h=v['outer']
    assert all(abs(a-b)<=.001 for a,b in zip(size,(w,h,v['height']))),'Envolvente'
    return {'volumen_mm3':volume,'envolvente_mm':size}

def run(context):
    app=core.Application.get()
    base=Path(__file__).resolve().parents[1]
    resultdir=Path(tempfile.mkdtemp(prefix='Cotas3D-Fusion-'))
    logfile=resultdir/'resultados.json'
    report={'fusion':app.version,'sistema':sys.platform,'casos':[]}
    sys.path.insert(0,str(base))
    try:
        from Cotas3DFusion.contrato import leer,volumen
        from Cotas3DFusion.modelo import construir
        for filename in sorted((base/'ejemplos').glob('*.json')):
            pieza,v=leer(filename)
            case={'archivo':filename.name}
            report['casos'].append(case)
            doc=None
            try:
                doc=construir(app,pieza,v)
                d=fusion.Design.cast(doc.products.itemByProductType('DesignProductType'))
                case['inicial']=medidas(d,pieza,v,volumen(pieza,v))
                key,param=('pitch','Paso') if pieza=='placa' else ('height','Altura')
                v[key]+=5 if key=='pitch' else 1
                d.userParameters.itemByName(param).expression=f'{v[key]} mm'
                d.computeAll()
                case['editado']=medidas(d,pieza,v,volumen(pieza,v))
                path=resultdir/(filename.stem+'.f3d')
                opts=d.exportManager.createFusionArchiveExportOptions(str(path))
                assert d.exportManager.execute(opts),'Exportación F3D'
                doc.close(False)
                doc=None
                doc=app.importManager.importToNewDocument(app.importManager.createFusionArchiveImportOptions(str(path)))
                d=fusion.Design.cast(doc.products.itemByProductType('DesignProductType'))
                case['reabierto']=medidas(d,pieza,v,volumen(pieza,v))
                v['height']+=1
                d.userParameters.itemByName('Altura').expression=f"{v['height']} mm"
                d.computeAll()
                case['reeditado']=medidas(d,pieza,v,volumen(pieza,v))
                case['resultado']='Correcto'
            except Exception:
                case['resultado']='Revisar'
                case['detalle']=traceback.format_exc()
            finally:
                if doc and doc.isValid: doc.close(False)
    except Exception:
        report['error']=traceback.format_exc()
    finally:
        sys.path.remove(str(base))
        logfile.write_text(json.dumps(report,indent=2,ensure_ascii=False),encoding='utf8')
        app.userInterface.messageBox('Ensayo terminado. Consulta los resultados por pieza en:\n'+str(logfile),'Cotas3D')
