"""Verifica en el adaptador de FreeCAD los datos de referencia y el rechazo de medidas corruptas."""
from pathlib import Path
import importlib
import json
import sys
ROOT = Path(__file__).resolve().parents[1]
refs = json.loads((ROOT/'intercambio/ensayos-1.1.4.json').read_text())
# La parte de Fusion está archivada en archivo/fusion-solidworks/pruebas/estabilizacion.py.
for carpeta, paquete in [('freecad/Cotas3D','cotas3d_fc')]:
    sys.path.insert(0,str(ROOT/'complementos'/carpeta))
    op = importlib.import_module(paquete+'.operaciones')
    total = 0
    for pieza in sorted(op.AMPLIADAS):
        for caso in refs[pieza]:
            v = dict(caso['values'])
            if pieza=='carcasa':
                v['Distribucion'] = json.dumps(caso['placements'])
            medidas = [(p['volumeMm3'],sum(p['boundsMm'],[])) for p in caso['parts']]
            assert op.contrastar(pieza,v,medidas)
            vol,caja = medidas[0]
            for mal in [(vol,[]),(vol,[float('nan')]+caja[1:]),(vol*1.1,caja),(vol,[caja[0]+1]+caja[1:])]:
                try:
                    op.contrastar(pieza,v,[mal]+medidas[1:])
                except ValueError:
                    pass
                else:
                    raise AssertionError((pieza,caso['caso'],mal))
            total += 1
    print(paquete,total,'referencias y',4*total,'rechazos correctos')
