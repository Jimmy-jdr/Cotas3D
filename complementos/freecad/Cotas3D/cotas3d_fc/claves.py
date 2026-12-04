"""Protege la carpeta y el fichero temporal antes de escribir la clave de sesión."""
import os
from pathlib import Path
import secrets
import subprocess
import tempfile

_ACL = r"""
$ErrorActionPreference = 'Stop'
$p = $env:COTAS3D_ACL_PATH
$sid = [Security.Principal.WindowsIdentity]::GetCurrent().User
$flags = if (Test-Path -LiteralPath $p -PathType Container) { 'OICI' } else { '' }
$section = [Security.AccessControl.AccessControlSections]::Access
$acl = Get-Acl -LiteralPath $p
if ($acl.GetOwner([Security.Principal.SecurityIdentifier]).Value -ne $sid.Value) {
    throw 'El usuario actual debe ser propietario del archivo.'
}
$acl.SetSecurityDescriptorSddlForm(('D:P(A;' + $flags + ';FA;;;' + $sid.Value + ')'),$section)
Set-Acl -LiteralPath $p -AclObject $acl
$actual = Get-Acl -LiteralPath $p
$rules = @($actual.GetAccessRules($true,$true,[Security.Principal.SecurityIdentifier]))
if (!$actual.AreAccessRulesProtected -or $rules.Count -ne 1 -or
    $rules[0].IdentityReference.Value -ne $sid.Value -or
    $rules[0].AccessControlType -ne 'Allow' -or
    $rules[0].FileSystemRights -ne 'FullControl') { throw 'ACL no verificada' }
"""

def proteger(ruta):
    if os.name != "nt":
        os.chmod(ruta,0o700 if ruta.is_dir() else 0o600)
        return
    powershell = Path(os.environ["SystemRoot"])/"System32/WindowsPowerShell/v1.0/powershell.exe"
    try:
        proceso=subprocess.run([str(powershell),"-NoProfile","-NonInteractive","-Command",_ACL],
                               env=dict(os.environ,COTAS3D_ACL_PATH=str(ruta)),
                               capture_output=True,timeout=20,creationflags=subprocess.CREATE_NO_WINDOW)
    except (OSError,subprocess.TimeoutExpired) as exc:
        raise OSError("No se pudieron comprobar los permisos privados de "+str(ruta)) from exc
    if proceso.returncode:
        raise OSError("No se ha podido garantizar el acceso exclusivo del usuario a "+str(ruta))

def crear(archivo):
    archivo.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
    proteger(archivo.parent)
    with tempfile.NamedTemporaryFile(dir=archivo.parent,delete=False) as salida:
        temporal=Path(salida.name)
    try:
        proteger(temporal)
        clave=secrets.token_urlsafe(32)
        temporal.write_text(clave,encoding="ascii")
        os.replace(temporal,archivo)
        return clave
    finally:
        temporal.unlink(missing_ok=True)
