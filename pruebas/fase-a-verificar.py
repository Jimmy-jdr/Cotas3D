"""Verificador del banco con medidas reales de OCCT y un documento de prueba."""
import json
import subprocess
import sys
from pathlib import Path
from types import SimpleNamespace as NS
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"complementos/freecad/Cotas3D"))
class Cilindro:
    def __init__(self,d):
        self.Radius=d/2
        self.Center=NS(x=0,y=0)
        self.Axis=NS(z=1)
with patch.dict(sys.modules,{"FreeCAD":NS(Vector=None),"Sketcher":NS(Constraint=None),"Part":NS(Cylinder=Cilindro)}):
    from cotas3d_fc import modelo
    salida=subprocess.check_output(["node","pruebas/fase-a-extremos.mjs"],cwd=ROOT,text=True)
    for fila in json.loads(salida.splitlines()[-1]):
        def caja(nombre):
            return NS(**dict(zip(("XMin","YMin","ZMin","XMax","YMax","ZMax"),fila[nombre])))
        v=fila["values"]
        forma=NS(BoundBox=caja("malla"),optimalBoundingBox=lambda triangular:caja("malla" if triangular else "exacta"),
                 Solids=[1],Volume=fila["volumen"],isNull=lambda:False,isValid=lambda:True,isPartner=lambda otra:False,
                 Faces=[NS(Surface=Cilindro(v[k])) for k in ("bore","outer") if k in v])
        base=NS(Name="Base",Label="Base",TypeId="PartDesign::Pad",State=[],Shape=forma,BaseFeature=None,isDerivedFrom=lambda t:t=="PartDesign::Feature")
        cuerpo=NS(Name="Cuerpo",Label="Cuerpo",PlantillaCotas3D=fila["id"],Group=[base],Tip=base,Shape=forma)
        doc=NS(recompute=lambda:None,Objects=[base,cuerpo],Cuerpo=cuerpo,findObjects=lambda t:[cuerpo],getObject=lambda n:None)
        modelo.verificar(doc,fila["id"],v)
        print(fila["id"],"verificación correcta tras triangular")
