"""Cambios manuales en la hoja: el banco los adopta solo al recibir una orden de Taller o de Claude.
Uso: python3 pruebas/adopcion-automatica-140.py   (no necesita FreeCAD: la hoja y la medición se simulan)"""
import json,sys,tempfile
from pathlib import Path
from types import SimpleNamespace as NS
from unittest.mock import patch
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/"complementos/freecad/Cotas3D"))
from cotas3d_fc.contrato import PARAM

def ejemplo(tipo):return json.loads((root/f"ejemplos/intercambio/{tipo}.json").read_text())["values"]
hojas={}
def documento(tipo,ident):
    nom=ejemplo(tipo);hojas[ident]=dict(nom)
    h=NS(PiezaId=ident,Cad="freecad",PlantillaContrato=tipo,RevisionCotas="0",ContratoCotas=json.dumps(nom),HistorialCotas="[]",DeshacerCotas="[]",
         getCellFromAlias=lambda alias:next(k for k in nom if PARAM[k]==alias),set=lambda k,v:hojas[ident].update({k:float(v.split()[0])}))
    return NS(Parametros=h,Objects=[],findObjects=lambda t:[],getObject=lambda n:h if n=="Parametros" else None,Label=tipo,openTransaction=lambda n:None,commitTransaction=lambda:None,abortTransaction=lambda:None,recompute=lambda:None)
placa=documento("placa","9da8c69f-761c-4111-be21-a226d3a570ed")
arandela=documento("arandela","2f0c6a52-6b0e-4d55-9c9a-6c3b1f0e8a11")
modelo=NS(valores_actuales=lambda doc,t:dict(hojas[doc.Parametros.PiezaId]))
sys.modules.update({"FreeCAD":NS(listDocuments=lambda:{"placa":placa,"arandela":arandela}),"Part":NS(),"cotas3d_fc.modelo":modelo})
from cotas3d_fc import adaptador,parametricas

def aplicar(doc,tipo,nuevo,historial,pila,orden):
    h=doc.Parametros
    h.ContratoCotas=json.dumps(nuevo);h.RevisionCotas=str(int(h.RevisionCotas)+1)
    h.HistorialCotas=json.dumps(historial+[{**orden}]);h.DeshacerCotas=json.dumps(pila)
    return parametricas.previsto(tipo,nuevo)

with tempfile.TemporaryDirectory() as tmp,patch.object(adaptador,"medir",side_effect=lambda d,v:adaptador.prevision(v)),patch.object(parametricas,"aplicar",side_effect=aplicar),patch.object(parametricas,"medir",side_effect=lambda d,t,v:parametricas.previsto(t,v)):
    motor=adaptador.Adaptador(tmp)
    def orden(doc,n,**a):
        return motor.ejecutar({"protocolo":"1.0","herramienta":n,"argumentos":{"cad":"freecad","pieza_id":doc.Parametros.PiezaId,**a}})

    # Placa: el alumno cambia el paso a mano y Claude pide medir. Antes: datos_incoherentes.
    hojas[placa.Parametros.PiezaId]["pitch"]=18
    r=orden(placa,"medir")
    assert "error" not in r,r
    h=placa.Parametros
    assert h.RevisionCotas=="1" and json.loads(h.ContratoCotas)["pitch"]==18,(h.RevisionCotas,h.ContratoCotas)
    assert json.loads(h.HistorialCotas)[-1]["origen"]=="FreeCAD (manual)"
    # Sin más cambios manuales no se registra otra revisión.
    assert "error" not in orden(placa,"estado_pieza") and h.RevisionCotas=="1"
    # El cambio manual se puede deshacer como cualquier otro.
    r=orden(placa,"deshacer",revision=1)
    assert "error" not in r and hojas[h.PiezaId]["pitch"]==ejemplo("placa")["pitch"],r

    # Cota manual no válida: aviso claro, sin revisión nueva y sin tocar la hoja.
    hojas[h.PiezaId]["pitch"]=1
    r=orden(placa,"estado_pieza")
    assert r.get("error") and "hoja" in r["mensaje"] and h.RevisionCotas=="2",r
    hojas[h.PiezaId]["pitch"]=ejemplo("placa")["pitch"]

    # Plantilla paramétrica (arandela), también por la vía de Taller con simular y aplicar.
    hojas[arandela.Parametros.PiezaId]["outer"]=30
    r=orden(arandela,"estado_pieza")
    a=arandela.Parametros
    assert "error" not in r and a.RevisionCotas=="1" and json.loads(a.ContratoCotas)["outer"]==30,r
    sim=orden(arandela,"simular_cambio",cambios={"diametro_exterior_mm":28})
    assert "error" not in sim,sim
    hojas[a.PiezaId]["outer"]=26
    r=orden(arandela,"aplicar_cambio",simulacion_id=sim["simulacion_id"])
    assert r.get("error")=="datos_incoherentes" and a.RevisionCotas=="2",r
print("Adopción automática de la hoja: placa y arandela, cota no válida, deshacer y simulación desfasada.")
