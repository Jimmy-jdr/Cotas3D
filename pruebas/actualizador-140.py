"""Instala y repite la actualización sobre un perfil temporal con datos anteriores."""
from pathlib import Path
import tempfile,subprocess,sys,os,json
s=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as h:
    root=Path(h);mod=root/'perfil/Mod';antiguo=mod/'Cotas3D';antiguo.mkdir(parents=True)
    (antiguo/'InitGui.py').write_text('# anterior')
    cfg=root/'claude_desktop_config.json';cfg.write_text('{"mcpServers":{"docente":{"command":"docencia"}},"tema":"oscuro"}')
    p=root/'.cotas3d/config.json';p.parent.mkdir();p.write_text('{"modo_ia":"Desactivada","autoconectar":false,"talleres":{"perfil":"Aula"},"otro":3}')
    pieza=root/'pieza.FCStd';pieza.write_bytes(b'prueba de conservacion')
    for intento in range(2):
        subprocess.run([sys.executable,'-B',str(s/'complementos/actualizador/actualizar.py'),'--desde',str(s/'descargas'),'--perfil',str(mod.parent),'--claude',str(cfg)],check=True,env={**os.environ,'HOME':h,'USERPROFILE':h,'APPDATA':h,'LOCALAPPDATA':h})
    assert (mod/'Cotas3D/cotas3d_fc/aula.py').is_file() and pieza.read_bytes()==b'prueba de conservacion'
    assert any(p.read_text()=='# anterior' for p in (mod.parent/'Copias-Cotas3D').glob('Banco-*/InitGui.py'))
    actual=json.loads(p.read_bytes());assert actual['otro']==3 and actual['talleres']=={'perfil':'Aula'} and not actual['autoconectar'] and actual['modo_ia']=='Desactivada'
    actual=json.loads(cfg.read_bytes());assert actual['tema']=='oscuro' and actual['mcpServers']['docente']=={'command':'docencia'} and len(actual['mcpServers'])==2
print("Instalación, segunda ejecución, migración y copias de seguridad correctas.")
