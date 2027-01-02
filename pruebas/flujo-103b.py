"""Integración del catálogo y la creación sin FreeCAD. Se sustituyen las llamadas nativas."""
import base64,json,sys,tempfile
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"complementos/freecad/Cotas3D"))
from cotas3d_fc.contrato import leer
docs={}
def importar(ruta):
    plantilla,v=leer(ruta);assert plantilla=="placa"
    doc=SimpleNamespace(Name="prueba",Label="Placa",Parametros=SimpleNamespace(),v=v)
    docs[doc.Name]=doc;return doc
app=SimpleNamespace(listDocuments=lambda:docs,GuiUp=False,closeDocument=lambda nombre:docs.pop(nombre))
sys.modules.update({"FreeCAD":app,"Part":SimpleNamespace(),"cotas3d_fc.modelo":SimpleNamespace(importar=importar)})
from cotas3d_fc import adaptador
def vincular(doc,ident,v):
    doc.Parametros.PiezaId=ident;doc.Parametros.Cad="freecad"
def medir(doc,v):
    assert doc.v==v
    return adaptador.prevision(v)
with tempfile.TemporaryDirectory() as carpeta, patch.object(adaptador,"compartir",vincular), patch.object(adaptador,"medir",medir):
    motor=adaptador.Adaptador(carpeta)
    def orden(n,**a):
        return motor.ejecutar(dict(protocolo="1.0",herramienta=n,argumentos=dict(cad="freecad",**a)))
    info=orden("listar_plantillas");ident=info["pieza_id"];assert info["plantillas"][0]["id"]=="placa"
    datos=dict(columnas=3,filas=2,largo_mm=60,ancho_mm=40,altura_mm=4)
    def crear(**cambios):
        return orden("crear_pieza",pieza_id=ident,plantilla="placa",parametros={**datos,**cambios})
    assert crear()["error"]=="faltan_datos" and not docs
    assert crear(ancho_mm=45)["error"]=="datos_incoherentes" and not docs
    with patch.object(adaptador,"medir",side_effect=ValueError("fallo inducido")):
        assert crear(taladro_mm=4,avellanado_mm=8)["error"]=="regeneracion_fallida" and not docs
    motor.modo="proponer";res=crear()
    assert res["medidas"]=={"envolvente_mm":[60,40,4],"taladros":6} and len(res["supuestos"])==2 and len(docs)==1
    assert crear()["error"]=="datos_incoherentes" and len(docs)==1
    assert res["enlace_taller"].startswith("https://cotas3d.jaimakes.com/#d1="),res["enlace_taller"][:60]
    data=json.loads(base64.urlsafe_b64decode(res["enlace_taller"].split("#d1=")[1]+"==="))
    assert data["pieza_id"]==ident and data["values"]["pitch"]==20
    assert orden("listar_piezas")["piezas"][0]["pieza_id"]==ident
    assert len((Path(carpeta)/"historial.jsonl").read_text().splitlines())>=6
print("Despacho, historial, UUID, reintento, propuestas y reversión con adaptador simulado correctos.")
