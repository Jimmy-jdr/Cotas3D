"""Registro y consulta del STEP. Dobles del documento y de la geometría nativa."""
import sys,tempfile
from pathlib import Path
from types import SimpleNamespace as NS
from uuid import UUID
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"))
docs={}
forma=NS(BoundBox=NS(XMin=0,YMin=0,ZMin=0,XMax=4,YMax=3,ZMax=2),Solids=[1],Volume=24,isNull=lambda:False,isValid=lambda:True,isPartner=lambda otra:False)
forma.optimalBoundingBox=lambda triangular:forma.BoundBox
def compuesto(formas):
    assert formas == [forma,forma]
    return NS(Solids=[1,2],BoundBox=NS(XLength=8,YLength=3,ZLength=2))
sys.modules.update(FreeCAD=NS(listDocuments=lambda:docs),Part=NS(makeCompound=compuesto))
sys.modules['cotas3d_fc.modelo']=NS()
from cotas3d_fc.adaptador import Adaptador, compartir_solidos
class Documento:
    def __init__(self):
        self.Label="Caja"
        self.Objects=[NS(TypeId="Part::Feature",Shape=forma) for _ in range(2)]
    def getObject(self,n):return getattr(self,n,None)
    def addObject(self,t,n):
        self.Parametros=NS(addProperty=lambda *a:None,setEditorMode=lambda *a:None)
        return self.Parametros
    def openTransaction(self,n):pass
    def recompute(self):pass
    def commitTransaction(self):pass
with tempfile.TemporaryDirectory() as carpeta:
    d=Documento();docs["a"]=d
    adaptador=Adaptador(carpeta)
    def orden(n,**a):
        return adaptador.ejecutar(dict(protocolo="1.0",herramienta=n,argumentos=dict(cad="freecad",**a)))
    assert not orden("listar_piezas")["piezas"]
    ident=compartir_solidos(d);assert UUID(ident).version==4 and compartir_solidos(d)==ident
    docs["b"]=Documento();otro=compartir_solidos(docs["b"]);assert otro!=ident
    assert {p["pieza_id"] for p in orden("listar_piezas")["piezas"]}=={ident,otro}
    assert orden("medir",pieza_id=ident)["medidas"]==dict(envolvente_mm=[4,3,2],solidos=2,volumen_mm3=48)
    assert orden("simular_cambio",pieza_id=ident,cambios={"paso_mm":18})["error"]=="regla_incumplida"
    del docs["a"];assert orden("medir",pieza_id=ident)["error"]=="pieza_desconocida"
print("Registro explícito, UUID estable, aislamiento, consulta y bloqueo de edición correctos.")
