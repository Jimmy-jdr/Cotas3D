"""Reproduce un tiempo de espera transitorio y verifica la ejecución de Node desde Windows."""
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from unittest.mock import patch
from types import SimpleNamespace

root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'complementos/freecad/Cotas3D'))
from cotas3d_fc import node

with tempfile.TemporaryDirectory() as t:
    exe=Path(t)/'node con espacios.exe'
    exe.touch()
    with patch.object(node,'candidatos',return_value=[exe]),patch.object(node.subprocess,'run') as ejecutar:
        ejecutar.side_effect=[subprocess.TimeoutExpired([str(exe)],20),SimpleNamespace(returncode=0,stdout='v26.14.0')]
        node.detectar.cache_clear()
        assert not node.detectar()['ok']
        assert node.detectar()['ok']
        assert node.detectar()['version']=='v26.14.0' and ejecutar.call_count==2
        args=ejecutar.call_args.kwargs
        assert args['timeout']==20 and args['stdin']==subprocess.DEVNULL and args['cwd']==str(exe.parent)
        assert args['creationflags']==(subprocess.CREATE_NO_WINDOW if os.name=='nt' else 0)
    node.detectar.cache_clear()

if os.name=='nt' and Path(r'C:\Program Files\nodejs\node.exe').is_file():
    with patch.object(node,'candidatos',return_value=[Path(r'C:\Program Files\nodejs\node.exe')]):
        assert node.detectar()['ok'],node.detectar()['detalle']
        print(node.detectar()['detalle'])
print('Tiempo de espera transitorio, reintento sin reiniciar, caché de éxito y proceso sin consola: correctos.')
