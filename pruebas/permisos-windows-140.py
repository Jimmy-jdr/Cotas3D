"""Verifica en disco la protección de las carpetas y claves tras crearlas o reemplazarlas."""
import os
from pathlib import Path
import subprocess
import sys
import tempfile

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"))
from cotas3d_fc import claves

LECTURA = r"""
$ErrorActionPreference='Stop'
$p=$env:COTAS3D_ACL_PATH
$sid=[Security.Principal.WindowsIdentity]::GetCurrent().User
$sec=[Security.AccessControl.AccessControlSections]'Owner, Access'
$acl=if([IO.Directory]::Exists($p)){[IO.Directory]::GetAccessControl($p,$sec)}else{[IO.File]::GetAccessControl($p,$sec)}
$reglas=@($acl.GetAccessRules($true,$true,[Security.Principal.SecurityIdentifier]))
if($acl.GetOwner([Security.Principal.SecurityIdentifier]).Value -ne $sid.Value -or
    !$acl.AreAccessRulesProtected -or $reglas.Count -ne 1 -or $reglas[0].IdentityReference.Value -ne $sid.Value -or
    $reglas[0].IsInherited -or $reglas[0].FileSystemRights -ne 'FullControl' -or
    $reglas[0].AccessControlType -ne 'Allow') {throw 'No se verificó la DACL privada en disco.'}
"""

def inspeccionar(ruta, programa):
    ps=Path(os.environ["SystemRoot"])/"System32/WindowsPowerShell/v1.0/powershell.exe"
    r=subprocess.run([str(ps),"-NoProfile","-NonInteractive","-Command",programa],
                     env=dict(os.environ,COTAS3D_ACL_PATH=str(ruta)),capture_output=True,timeout=30)
    if r.returncode:
        linea=r.stderr.decode("mbcs",errors="replace").strip().splitlines()
        raise AssertionError(linea[0] if linea else "Falló la inspección de la DACL.")

if __name__=="__main__":
    with tempfile.TemporaryDirectory() as carpeta:
        for modo in (0o777, 0o700):
            directorio=Path(carpeta)/("perfil de práctica "+oct(modo))
            directorio.mkdir(mode=modo)
            archivo=directorio/"consulta.key"
            for _ in range(2):
                anterior=archivo.read_bytes() if archivo.exists() else None
                try:
                    clave=claves.crear(archivo)
                except OSError:
                    inspeccionar(directorio,claves._ACL)
                    raise
                assert archivo.read_bytes()==clave.encode("ascii") and archivo.read_bytes()!=anterior
                inspeccionar(directorio,LECTURA)
                inspeccionar(archivo,LECTURA)
    print("Carpetas predeterminadas y privadas, claves nuevas y reemplazadas: permisos verificados en disco.")
