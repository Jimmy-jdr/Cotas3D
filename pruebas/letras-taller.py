"""El texto que dibuja el banco coincide con el del Taller: mismos contornos, separación y volumen, sin Node.js en el banco.

Uso: python letras-taller.py  (con el Python de FreeCAD; necesita Node.js 22 para la referencia).
Construye el llavero con la receta del banco, que usa los contornos de cotas3d_fc/letras.json, y lo compara con el motor del Taller.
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
import FreeCAD
from cotas3d_fc import letras, node, operaciones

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
    (_, volumen, caja), = operaciones.ejecutar_plan("llavero", v)
    assert math.isclose(volumen, parte["volumeMm3"], rel_tol=1e-5), (v, volumen, parte["volumeMm3"])
    assert max(abs(x - y) for x, y in zip(caja, sum(parte["boundsMm"], []), strict=True)) < .001, (v, parte["boundsMm"])

try:
    letras.caras(["A€"], 8, [(0, 0)])
    raise AssertionError("Debía rechazar el carácter")
except ValueError as exc:
    assert "«€»" in str(exc), exc
print(f"{len(casos)} textos dibujados por el banco coinciden con el Taller.")
