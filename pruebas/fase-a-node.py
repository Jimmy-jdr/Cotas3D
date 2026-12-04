import os
import sys
import tempfile
import json
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"))
from cotas3d_fc import node
with tempfile.TemporaryDirectory() as tmp:
    home=Path(tmp)
    (home/".cotas3d").mkdir()
    config=home/".cotas3d/config.json"
    falso=home/"node con espacios"
    falso.touch()
    config.write_text(json.dumps({"node":str(falso)}))
    with patch.object(Path,"home",return_value=home),patch.object(node.subprocess,"run") as run:
        run.return_value.returncode=0
        run.return_value.stdout="v22.7.1"
        assert node.detectar()["ruta"]==str(falso)
        assert node.detectar()["version"]=="v22.7.1" and run.call_count==1
        node.detectar.cache_clear()
        run.return_value.stdout="v18.0.0"
        assert not node.detectar()["ok"]
        assert str(falso) in node.detectar()["detalle"]
        assert "config.json" in node.detectar()["detalle"]
print("Node: ruta configurada con espacios, versión mínima, caché y diagnóstico.")

with tempfile.TemporaryDirectory() as tmp:
    home=Path(tmp)
    base=home/".nvm/versions/node/v24.1.0/bin"
    base.mkdir(parents=True)
    (base/"node").touch()
    with patch.object(node.os,"name",node.os.name),patch.dict(os.environ,{},clear=True):
        if os.name!="nt":
            candidatos=list(node.candidatos({},home))
            assert base/"node" in candidatos and home/".volta/bin/node" in candidatos
            fnm=home/"Library/Application Support/fnm/node-versions/v22/installation/bin"
            fnm.mkdir(parents=True);(fnm/"node").touch()
            assert fnm/"node" in list(node.candidatos({},home))
print("Rutas de gestores verificadas en la plataforma de ejecución.")
