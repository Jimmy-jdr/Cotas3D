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
    elif pieza in ('viga','organizador'): w,h=v['length'],v['width']
    elif pieza=='hex': w,h=v['flat'],2*v['flat']/math.sqrt(3)
    elif pieza=='puente':
        w=v['span']+8+v['height']*math.tan(math.radians(v['angle']))
        h=10
    elif pieza=='abrazadera':
        r=v['tube']/2+v['gap']
        R=r+v['wall']
        w=2*R;h=R+math.sqrt(R*R-(.55*r)**2)
    else: w=h=v['outer']
    assert all(abs(a-b)<=.001 for a,b in zip(size,(w,h,v['width'] if pieza=='abrazadera' else v['height']+4 if pieza=='puente' else v['height']))),'Envolvente'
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
        from Cotas3DFusion.operaciones import AMPLIADAS
        from Cotas3DFusion.modelo import comprobar_secciones
        from Cotas3DFusion.contrato import PARAM
        for filename in sorted((base/'ejemplos').glob('*.json'))+sorted((base/'pruebas/secciones').glob('*.json')):
            case={'archivo':filename.name}
            report['casos'].append(case)
            doc=None
            try:
                pieza,v=leer(filename)
                doc=construir(app,pieza,v)
                d=fusion.Design.cast(doc.products.itemByProductType('DesignProductType'))
                if pieza in AMPLIADAS:
                    clave={'escuadra':'length','carril':'width','bisagra':'leaf','corredera':'length','caja':'length','termica':'boardL','garita':'spacing','engranaje':'height','carcasa':'margin'}[pieza]
                    viejo=v[clave]
                    inc=1 if pieza in ('garita','carcasa') else 2
                    v[clave]+=(-inc if filename.stem.endswith('maximo') else inc)
                    d.userParameters.itemByName(PARAM[clave]).expression=f"{v[clave]} mm"
                    d.computeAll()
                    case['editado']=comprobar_secciones(d,pieza,v)
                    path=resultdir/(filename.stem+'.f3d')
                    assert d.exportManager.execute(d.exportManager.createFusionArchiveExportOptions(str(path)))
                    doc.close(False);doc=None
                    doc=app.importManager.importToNewDocument(app.importManager.createFusionArchiveImportOptions(str(path)))
                    d=fusion.Design.cast(doc.products.itemByProductType('DesignProductType'))
                    case['reabierto']=comprobar_secciones(d,pieza,v)
                    v[clave]=viejo;d.userParameters.itemByName(PARAM[clave]).expression=f'{viejo} mm';d.computeAll()
                    case['reeditado']=comprobar_secciones(d,pieza,v)
                    case['resultado']='Correcto'
                    continue
                case['inicial']=medidas(d,pieza,v,volumen(pieza,v))
                key,param=('pitch','Paso') if pieza=='placa' else ('width','Ancho') if pieza=='abrazadera' else ('height','Altura')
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
                segunda,nombre=('width','Ancho') if pieza=='abrazadera' else ('height','Altura')
                v[segunda]+=1
                d.userParameters.itemByName(nombre).expression=f"{v[segunda]} mm"
                d.computeAll()
                case['reeditado']=medidas(d,pieza,v,volumen(pieza,v))
                case['resultado']='Correcto'
            except Exception:
                case['resultado']='Revisar'
                case['detalle']=traceback.format_exc()
            finally:
                logfile.write_text(json.dumps(report,indent=2,ensure_ascii=False),encoding="utf8")
                if doc and doc.isValid: doc.close(False)
    except Exception:
        report['error']=traceback.format_exc()
    finally:
        sys.path.remove(str(base))
        logfile.write_text(json.dumps(report,indent=2,ensure_ascii=False),encoding='utf8')
        app.userInterface.messageBox('Ensayo terminado. Consulta los resultados por pieza en:\n'+str(logfile),'Cotas3D')
