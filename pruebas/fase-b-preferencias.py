import sys,tempfile,json
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"))
from cotas3d_fc import preferencias as p
with tempfile.TemporaryDirectory() as home,patch.object(Path,"home",return_value=Path(home)):
    assert p.leer()=={}
    p.modificar(lambda c:c.update(node="Node de prueba",autoconectar=True))
    t1=p.emparejar("Aula");t2=p.emparejar("Casa")
    assert p.recordado(t1) and p.recordado(t2) and not p.recordado("desconocido")
    raw=(Path(home)/".cotas3d/config.json").read_text()
    assert t1 not in raw and t2 not in raw and json.loads(raw)["node"]=="Node de prueba"
    perfiles=p.leer()["talleres"]
    p.revocar(next(k for k,v in perfiles.items() if v=="Aula"))
    assert not p.recordado(t1) and p.recordado(t2)
    assert p.leer()["autoconectar"]
print("Persistencia, huellas, revocación por perfil y conservación de la configuración de Node.")
