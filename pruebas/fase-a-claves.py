import os
import sys
import stat
import tempfile
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"))
from cotas3d_fc import claves
with tempfile.TemporaryDirectory() as tmp:
    destino=Path(tmp)/"prueba"/"edicion.key"
    clave=claves.crear(destino)
    assert destino.read_text()==clave
    if os.name!="nt":
        assert stat.S_IMODE(destino.stat().st_mode)==0o600
        assert stat.S_IMODE(destino.parent.stat().st_mode)==0o700
    destino.unlink()
    with patch.object(claves,"proteger",side_effect=OSError("ACL no comprobada")):
        try: claves.crear(destino)
        except OSError: pass
        else: raise AssertionError("El fallo debe impedir la activación")
    assert not list(destino.parent.iterdir())
print("Clave privada y rechazo antes de guardar una credencial si falla la protección.")
