"""Creación de una pieza a partir del contrato compartido."""
import base64
import json
import tempfile
from datetime import datetime, timezone
from fractions import Fraction
from pathlib import Path
from cotas3d_catalogo import CAMPOS, ErrorOrden, PLANTILLAS_EDITABLES, campos_creacion
from .contrato import cotas_nuevas, numero

def resolver(a,modo):
    from .reglas_placa import validar_placa, LIMITES
    if a["plantilla"]=="libre":
        from . import libre_ordenes
        return libre_ordenes.crear(a["parametros"],a.get("supuestos",{}),modo)
    if a["plantilla"]!="placa":
        return resolver_plantilla(a,modo)
    p=a["parametros"]
    if not isinstance(p,dict) or set(p)-set(CAMPOS)-{"largo_mm","ancho_mm"}:
        raise ErrorOrden("datos_incoherentes","Revisa los nombres de los parámetros.")
    p=dict(p)
    for k,n in p.items():
        if not numero(n):raise ErrorOrden("datos_incoherentes",k+" debe ser un número finito.")
        if k in CAMPOS:
            regla=LIMITES[CAMPOS[k]]
            if not regla["minimum"]<=n<=regla["maximum"]:
                raise ErrorOrden("fuera_de_rango",f"{k}: {n}. Intervalo {regla['minimum']} a {regla['maximum']}.")
            if regla["type"]=="integer" and int(n)!=n:
                raise ErrorOrden("datos_incoherentes",k+" debe ser entero.")
        elif n<=0:raise ErrorOrden("datos_incoherentes",k+" debe ser positivo.")
    for largo,eje in (("largo_mm","cols"),("ancho_mm","rows")):
        if largo in p and p[largo]>LIMITES[eje]["maximum"]*LIMITES["pitch"]["maximum"]:
            raise ErrorOrden("fuera_de_rango",largo+" supera la envolvente posible de la plantilla.")
    pasos=[]
    if "paso_mm" in p:pasos.append(("paso indicado",Fraction(str(p["paso_mm"]))))
    for longitud,cuenta in (("largo_mm","columnas"),("ancho_mm","filas")):
        if longitud in p and cuenta in p:pasos.append((longitud+" / "+cuenta,Fraction(str(p[longitud]))/int(p[cuenta])))
    if pasos and any(x!=pasos[0][1] for _,x in pasos):
        detalle=", ".join(f"{nombre} = {float(valor):g} mm".replace(".",",") for nombre,valor in pasos)
        raise ErrorOrden("datos_incoherentes","La placa usa un único paso en X e Y: "+detalle+".")
    if pasos:p["paso_mm"]=float(pasos[0][1])
    faltan=[k for k in CAMPOS if k not in p]
    sup=a.get("supuestos",{})
    if not isinstance(sup,dict) or set(sup)-set(a["parametros"]) or any(not isinstance(t,str) or not t.strip() for t in sup.values()):
        raise ErrorOrden("datos_incoherentes","Cada supuesto debe explicar una cota enviada.")
    sup=dict(sup)
    if modo=="proponer":
        valores=ejemplo_placa()["values"]
        for k in ("taladro_mm","avellanado_mm"):
            if k in faltan:
                p[k]=valores[CAMPOS[k]]
                sup[k]=f"Se propone {p[k]} mm del ejemplo oficial de placa."
                faltan.remove(k)
    if modo=="preguntar":faltan+=list(sup)
    if faltan:raise ErrorOrden("faltan_datos","Indica o confirma: "+", ".join(faltan)+".")
    return validar_placa({interno:p[k] for k,interno in CAMPOS.items()}),sup

def resolver_plantilla(a,modo):
    from .contrato import distribucion
    from .parametricas import comprobar
    tipo=a["plantilla"]
    if not isinstance(tipo,str) or tipo not in PLANTILLAS_EDITABLES:
        raise ErrorOrden("datos_incoherentes","Plantilla desconocida.")
    campos=campos_creacion(tipo)
    p=a["parametros"]
    sup=a.get("supuestos",{})
    if not isinstance(p,dict) or set(p)-set(campos):
        raise ErrorOrden("datos_incoherentes","Revisa los nombres de los parámetros de "+tipo+".")
    if not isinstance(sup,dict) or set(sup)-set(p) or any(not isinstance(x,str) or not x.strip() for x in sup.values()):
        raise ErrorOrden("datos_incoherentes","Explica cada supuesto con el nombre de la cota enviada.")
    p=dict(p);sup=dict(sup)
    # Las cotas que se han añadido a una plantilla no se preguntan: su valor de partida deja la pieza como siempre.
    nuevas=cotas_nuevas(tipo) if modo=="preguntar" else {}
    for k,alias in PLANTILLAS_EDITABLES[tipo].items():
        if alias in nuevas and k not in p:p[k]=nuevas[alias]
    faltan=[k for k in campos if k not in p]
    if modo=="preguntar" and (faltan or sup):
        raise ErrorOrden("faltan_datos","Indica o confirma: "+", ".join(faltan+list(sup))+".")
    for k in faltan:
        if k=="componentes":
            p[k]=json.loads(Path(__file__).with_name("componentes-ejemplo.json").read_text(encoding="utf-8"))
            sup[k]="Se propone la disposición del ejemplo oficial de carcasa."
        else:
            p[k]=campos[k]["default"]
            sup[k]="Valor nominal del esquema de la plantilla: "+str(p[k])
    v={alias:p[k] for k,alias in PLANTILLAS_EDITABLES[tipo].items()}
    if tipo=="carcasa":
        v["Distribucion"]=distribucion({"placements":p["componentes"]})
    if v.get("hold")=="Pestañas":
        for k in ("grosor_placa_mm","ancho_pestana_mm","grosor_pestana_mm","gancho_mm"):
            if k not in a["parametros"]:sup.setdefault(k,"Valor de partida de las pestañas: "+str(p[k]))
    if "Texto" in (v.get("vent"),v.get("grille")):
        for k in ("texto_calado","tamano_texto_mm"):
            if k not in a["parametros"]:sup.setdefault(k,"Valor de partida del texto calado: "+str(p[k]))
    return comprobar(tipo,v),sup

def ejemplo_placa():
    ruta=Path(__file__).resolve().parents[1]/"ejemplos"/"placa.json"
    return json.loads(ruta.read_text(encoding="utf-8"))

def crear_documento(ident,v,supuestos,peticion):
    import FreeCAD as App
    from . import modelo
    from .adaptador import compartir, medir, externos
    diseno=ejemplo_placa()
    tipo=peticion["plantilla"]
    diseno.update(id=tipo,values={k:x for k,x in v.items() if k!="Distribucion"},pieza_id=ident,cad="freecad",revision_cad=0)
    if tipo=="carcasa":diseno["placements"]=json.loads(v["Distribucion"])
    diseno["origen"]="creacion_cad"
    if tipo=="libre":
        from .libre_ordenes import resumida
        diseno["values"]=resumida(v)
    serializado=json.dumps(diseno,separators=(",",":"),ensure_ascii=False).encode("utf-8")
    if len(serializado)>9000:
        raise ErrorOrden("datos_incoherentes","La distribución supera el tamaño del enlace de Taller. Reduce los datos de los componentes.")
    if tipo=="libre":
        from . import libre_ordenes
        diseno["values"]=v
        parametros=libre_ordenes.externo(v)
    else:parametros={k:v[alias] for k,alias in PLANTILLAS_EDITABLES[tipo].items()}
    contenido=base64.urlsafe_b64encode(serializado).decode().rstrip("=")
    with tempfile.TemporaryDirectory() as carpeta:
        ruta=Path(carpeta)/"placa.json"
        ruta.write_text(json.dumps(diseno),encoding="utf-8")
        doc=modelo.importar(ruta) if tipo=="placa" else modelo.importar(ruta,compartida=True)
    try:
        if tipo=="placa":
            compartir(doc,ident,v)
            medidas=medir(doc,v)
        else:
            from . import parametricas
            compartir(doc,ident,v,tipo)
            medidas=parametricas.medir(doc,tipo,v)
        doc.Parametros.HistorialCotas=json.dumps([{"fecha":datetime.now(timezone.utc).isoformat(),
            "peticion":{"herramienta":"crear_pieza",**peticion},"aplicado":parametros,
            "supuestos":supuestos,"medidas":medidas,"revision":0}],ensure_ascii=False)
        if App.GuiUp:
            import FreeCADGui as Gui
            vista=Gui.getDocument(doc.Name).activeView()
            vista.viewAxonometric()
            vista.fitAll()
        return {"pieza_id":ident,"plantilla":tipo,"revision":0,"parametros":parametros,
                "medidas":medidas,"supuestos":supuestos,"enlace_taller":"https://jimmy-jdr.github.io/Cotas3D/#d1="+contenido}
    except Exception:
        App.closeDocument(doc.Name)
        raise
