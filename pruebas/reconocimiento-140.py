"""Comprueba el reconocimiento durante la construcción y la identidad de las 19 piezas."""
import FreeCAD as App
import argparse
import json
from pathlib import Path
import sys
from unittest.mock import patch


banco = Path(__file__).resolve().parents[1] / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(banco))
from cotas3d_fc import aula, modelo, prueba19, regenerador

def ejecutar(destino):
    verificar = regenerador.verificar
    verificar_nativa = modelo.verificar
    reconocimientos = set()
    def en_construccion(doc, tipo):
        if doc and doc.Name in modelo.documentos_en_construccion:
            assert aula.reconocer(doc) is None
            assert not getattr(doc.Parametros, "PiezaId", None)
            reconocimientos.add(tipo)
    def durante_recalculo(forma, tipo, valores):
        en_construccion(App.ActiveDocument, tipo)
        return verificar(forma, tipo, valores)
    def nativa(doc, tipo, valores):
        en_construccion(doc, tipo)
        return verificar_nativa(doc, tipo, valores)
    with patch.object(regenerador, "verificar", durante_recalculo), patch.object(modelo, "verificar", nativa):
        ruta = prueba19.ejecutar(destino)
    datos = prueba19.leer(ruta / "resultados.json")
    print("Informe:", ruta, flush=True)
    assert datos["correctas"] == 19, {k:v.get("detalle") for k,v in datos["plantillas"].items() if v["estado"]!="OK"}
    assert len(reconocimientos) == 19, reconocimientos
    assert not modelo.documentos_en_construccion
    print("19/19. Identidad conservada tras guardar, cerrar y reabrir.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destino", type=Path)
    ejecutar(parser.parse_args().destino)

