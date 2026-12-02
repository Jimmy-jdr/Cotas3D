"""Creación de una placa a partir del contrato compartido."""
import base64
import json
import tempfile
from datetime import datetime, timezone
from fractions import Fraction
from pathlib import Path
from cotas3d_catalogo import CAMPOS, ErrorOrden
from .contrato import numero

def resolver(a,modo):
    from .reglas_placa import validar_placa, LIMITES
    if a["plantilla"]!="placa":
        raise ErrorOrden("datos_incoherentes","La plantilla de creación disponible es placa.")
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

def ejemplo_placa():
    ruta=Path(__file__).resolve().parents[1]/"ejemplos"/"placa.json"
    return json.loads(ruta.read_text(encoding="utf-8"))

def crear_documento(ident,v,supuestos,peticion):
    import FreeCAD as App
    from . import modelo
    from .adaptador import compartir, medir, externos
    diseno=ejemplo_placa()
    diseno.update(values=v,pieza_id=ident,cad="freecad",revision_cad=0)
    with tempfile.TemporaryDirectory() as carpeta:
        ruta=Path(carpeta)/"placa.json"
        ruta.write_text(json.dumps(diseno),encoding="utf-8")
        doc=modelo.importar(ruta)
    try:
        compartir(doc,ident,v)
        medidas=medir(doc,v)
        doc.Parametros.HistorialCotas=json.dumps([{"fecha":datetime.now(timezone.utc).isoformat(),
            "peticion":{"herramienta":"crear_pieza",**peticion},"aplicado":externos(v),
            "supuestos":supuestos,"medidas":medidas,"revision":0}],ensure_ascii=False)
        if App.GuiUp:
            import FreeCADGui as Gui
            vista=Gui.getDocument(doc.Name).activeView()
            vista.viewAxonometric()
            vista.fitAll()
        diseno["origen"]="creacion_cad"
        contenido=base64.urlsafe_b64encode(json.dumps(diseno,separators=(",",":")).encode()).decode().rstrip("=")
        return {"pieza_id":ident,"plantilla":"placa","revision":0,"parametros":externos(v),
                "medidas":medidas,"supuestos":supuestos,"enlace_taller":"https://jimmy-jdr.github.io/Cotas3D/#d1="+contenido}
    except Exception:
        App.closeDocument(doc.Name)
        raise
