"""El texto que dibuja el banco coincide con el del Taller: mismos contornos, separación y volumen, sin Node.js en el banco.

Uso: python letras-taller.py  (con el Python de FreeCAD; necesita Node.js 22 para la referencia).
Construye el llavero con los contornos de cotas3d_fc/letras.json y lo compara con el motor del Taller.
"""
import json
import math
import random
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(BANCO))
import FreeCAD as App
import Part
from cotas3d_fc import letras, node

LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ÁÉÍÓÚÜÑáéíóúüñ -"
azar = random.Random(7)
# Todos los caracteres, pares que otras fuentes juntan y textos al azar.
textos = [LETRAS[i:i + 11] for i in range(0, len(LETRAS), 11)]
textos += ["Lucía", "Ñandú", "AVATAR", "To Ty", "fi fl ffi", "LTVAYo", "UT3", "a", "-"]
textos += ["".join(azar.choice(LETRAS) for _ in range(azar.randint(2, 12))) for _ in range(15)]
casos = [dict(text=t, mode=("Relieve", "Grabado")[i % 2], font=round(azar.uniform(4, 15), 2),
              height=round(azar.uniform(3, 20), 2), depth=round(azar.uniform(.2, 2), 2))
         for i, t in enumerate(textos) if t.strip()]
r = subprocess.run([node.detectar()["ruta"], "pruebas/motor-aislado.mjs", "js/engine.js"], cwd=RAIZ, check=True, capture_output=True,
                   input=json.dumps([dict(id="llavero", values=v) for v in casos]).encode())
for v, ref in zip(casos, json.loads(r.stdout), strict=True):
    assert "error" not in ref, (v, ref)
    parte, = ref["parts"]
    caja = letras.caras([v["text"]], v["font"], [(0, 0)]).optimalBoundingBox(False)
    ancho, fondo = caja.XLength + 14, max(12, caja.YLength + 6)
    relieve = v["mode"] == "Relieve"
    texto = letras.caras([v["text"]], v["font"], [(10 + caja.XLength / 2, fondo / 2)])
    texto = texto.translated(App.Vector(0, 0, v["height"] - (0 if relieve else v["depth"]))).extrude(App.Vector(0, 0, v["depth"]))
    base = Part.makeBox(ancho, fondo, v["height"]).cut(Part.makeCylinder(2, v["height"] + 2, App.Vector(4, fondo / 2, -1)))
    pieza = base.fuse(texto) if relieve else base.cut(texto)
    assert pieza.isValid() and len(pieza.Solids) == 1, v
    assert math.isclose(pieza.Volume, parte["volumeMm3"], rel_tol=1e-5), (v, pieza.Volume, parte["volumeMm3"])
    b = pieza.optimalBoundingBox(False)
    medidas = sum(parte["boundsMm"], [])
    assert max(abs(x - y) for x, y in zip((b.XMin, b.YMin, b.ZMin, b.XMax, b.YMax, b.ZMax), medidas, strict=True)) < .001, (v, medidas)

try:
    letras.caras(["A€"], 8, [(0, 0)])
    raise AssertionError("Debía rechazar el carácter")
except ValueError as exc:
    assert "«€»" in str(exc), exc
print(f"{len(casos)} textos dibujados por el banco coinciden con el Taller.")
