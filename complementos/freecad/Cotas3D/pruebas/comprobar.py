from pathlib import Path
import json
import sys
import tempfile
base=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(base))
from cotas3d_fc.contrato import leer, volumen
refs=json.loads((base/"pruebas/medidas-pwa.json").read_text())
archivos=list((base/"ejemplos").glob("*.json"))+list((base/"pruebas/extremos").glob("*.json"))
with tempfile.TemporaryDirectory() as folder:
    tmp=Path(folder)/"entrada.json"
    for path in archivos:
        pieza,v=leer(path)
        ref=refs[path.name]["volumen"]
        assert abs(volumen(pieza,v)-ref)<=max(.01,ref*1e-5),path
        viejo=json.loads(path.read_text())
        viejo.pop("units");viejo.pop("templateRevision")
        tmp.write_text(json.dumps(viejo))
        assert leer(tmp)==(pieza,v)
    for path in (base/"pruebas/invalidos").glob("*.json"):
        try: leer(path)
        except ValueError: continue
        raise AssertionError(path)
print(f"{len(archivos)} diseños, versiones antiguas, volúmenes y cuatro rechazos verificados.")
