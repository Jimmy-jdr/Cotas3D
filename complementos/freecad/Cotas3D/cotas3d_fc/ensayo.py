"""Ensayo dentro de FreeCAD. Cierra únicamente los documentos creados aquí."""
from .medicion import envolvente
import json
import platform
import tempfile
import traceback
from pathlib import Path
import FreeCAD as App
from .contrato import PARAM, leer
from .modelo import importar, verificar, valores_actuales

def editar(doc,v,clave,nuevo):
    celda=doc.Parametros.getCellFromAlias(PARAM[clave])
    doc.Parametros.set(celda,str(nuevo)+("" if clave in ("cols","rows") else " mm"))
    v[clave]=nuevo
    verificar(doc,doc.Cuerpo.PlantillaCotas3D,v)

def ejecutar(destino):
    base=Path(__file__).resolve().parents[1]
    carpeta=Path(tempfile.mkdtemp(prefix="Cotas3D-FreeCAD-",dir=destino))
    archivos=sorted((base/"ejemplos").glob("*.json"))+sorted((base/"pruebas/extremos").glob("*.json"))
    archivos+=sorted((base/"pruebas/secciones").glob("*.json"))
    from .operaciones import AMPLIADAS
    referencias=json.loads((base/"pruebas/medidas-pwa.json").read_text())
    informe={"FreeCAD":App.Version(),"sistema":platform.platform(),"casos":[]}
    ruta=carpeta/"resultados.json"
    fallos=0
    for archivo in archivos:
        doc=None
        caso={"archivo":archivo.name}
        try:
            pieza,v=leer(archivo)
            doc=importar(archivo)
            vol=verificar(doc,pieza,v)
            caso["volumen_inicial_mm3"]=vol
            if pieza in AMPLIADAS:
                clave={"escuadra":"length","carril":"width","bisagra":"leaf","corredera":"length","caja":"length","termica":"boardL","garita":"spacing","engranaje":"height","carcasa":"margin"}[pieza]
                viejo=v[clave]
                ajuste=1 if pieza in ("garita","carcasa") else 2
                editar(doc,v,clave,viejo-ajuste if archivo.stem.endswith("maximo") else viejo+ajuste)
                fich=carpeta/(archivo.stem+".FCStd")
                doc.saveAs(str(fich));App.closeDocument(doc.Name);doc=None
                doc=App.openDocument(str(fich));verificar(doc,pieza,v)
                if valores_actuales(doc,pieza)!=v:
                    raise ValueError("Las cotas reabiertas difieren de las guardadas.")
                editar(doc,v,clave,viejo)
                caso["resultado"]="CORRECTO"
            else:
                medidas=referencias[archivo.name]
                ref=medidas["volumen"]
                b=envolvente(doc.Cuerpo.Shape)
                if max(abs(x-y) for x,y in zip((b.XMin,b.YMin,b.ZMin,b.XMax,b.YMax,b.ZMax),sum(medidas["envolvente"],[])))>.001:
                    raise ValueError("Envolvente distinta de la referencia PWA.")
                if abs(ref-vol)>max(.01,ref*1e-5):
                    raise ValueError("Volumen distinto de la referencia PWA.")
                clave={"abrazadera":"gap","puente":"span","organizador":"length","placa":"pitch","hex":"flat","arandela":"outer","casquillo":"bore","viga":"width"}[pieza]
                from .contrato import SCHEMA, validar_cotas
                reglas=next(r for r in SCHEMA["oneOf"] if r["properties"]["id"]["const"]==pieza)["properties"]["values"]["properties"]
                def variar(k,paso):
                    delta=paso if v[k]+paso<=reglas[k]["maximum"] else -paso
                    nuevo=round(v[k]+delta,8)
                    validar_cotas(pieza,dict(v,**{k:nuevo}))
                    editar(doc,v,k,nuevo)
                variar(clave,.1 if clave=="gap" else 1)
                if pieza=="placa" and v["cols"]>1:
                    editar(doc,v,"cols",3 if v["cols"]!=3 else 4)
                fich=carpeta/(archivo.stem+".FCStd")
                doc.saveAs(str(fich))
                App.closeDocument(doc.Name)
                doc=None
                doc=App.openDocument(str(fich))
                verificar(doc,pieza,v)
                if valores_actuales(doc,pieza)!=v:
                    raise ValueError("Las cotas reabiertas difieren de las guardadas.")
                segunda="width" if pieza=="abrazadera" else "height"
                variar(segunda,1)
                caso["resultado"]="CORRECTO"
        except Exception:
            fallos+=1
            caso.update(resultado="REVISAR",detalle=traceback.format_exc())
        finally:
            if doc is not None:
                App.closeDocument(doc.Name)
        informe["casos"].append(caso)
        ruta.write_text(json.dumps(informe,ensure_ascii=False,indent=2),encoding="utf8")
    return ruta,fallos

def probar_placa(destino):
    """Prueba breve en documentos nuevos; conserva el informe incluso al fallar."""
    carpeta = Path(tempfile.mkdtemp(prefix="Cotas3D-placa-", dir=destino))
    archivo = Path(__file__).resolve().parents[1] / "ejemplos" / "placa.json"
    informe = {"FreeCAD": App.Version(), "complemento": "1.4.0", "etapas": []}
    ruta = carpeta / "resultados.json"
    doc = None
    etapa = "Importar"
    try:
        pieza, valores = leer(archivo)
        doc = importar(archivo)

        def medir(nombre, paso):
            reales = valores_actuales(doc, pieza)
            if reales != valores or abs(reales["pitch"] - paso) > 1e-8:
                raise ValueError("Los parámetros leídos difieren de los previstos.")
            volumen = verificar(doc, pieza, reales)
            caja = envolvente(doc.Cuerpo.Shape)
            medidas = [caja.XLength, caja.YLength, caja.ZLength]
            if any(abs(a-b) > .001 for a,b in zip(medidas,[3*paso,2*paso,4])):
                raise ValueError("La placa no tiene las dimensiones previstas.")
            informe["etapas"].append({"etapa": nombre, "paso_mm": paso,
                "envolvente_mm": medidas, "volumen_mm3": volumen})

        medir(etapa, 15)
        etapa = "Cambiar el paso"
        editar(doc, valores, "pitch", 20)
        medir(etapa, 20)
        etapa = "Guardar y reabrir"
        from .aula import reconocer
        ident = reconocer(doc)
        if not ident or valores["cols"] * valores["rows"] != 6:
            raise ValueError("Revisa la identificación y los seis taladros de la placa.")
        nativo = carpeta / "Placa-paso-20.FCStd"
        doc.saveAs(str(nativo))
        App.closeDocument(doc.Name)
        doc = None
        doc = App.openDocument(str(nativo))
        if doc.Parametros.PiezaId != ident:
            raise ValueError("El identificador cambió al reabrir el FCStd.")
        informe.update(pieza_id=ident,taladros=6)
        medir(etapa, 20)
        etapa = "Editar después de reabrir"
        editar(doc, valores, "pitch", 15)
        medir(etapa, 15)
        informe["resultado"] = "CORRECTO"
    except Exception:
        informe.update(resultado="REVISAR", etapa_fallida=etapa, detalle=traceback.format_exc())
    finally:
        ruta.write_text(json.dumps(informe, ensure_ascii=False, indent=2), encoding="utf8")
        if doc is not None:
            App.closeDocument(doc.Name)
    return ruta, informe["resultado"]
