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
$directorio = [IO.Directory]::Exists($p)
$tipo = if ($directorio) { [IO.Directory] } else { [IO.File] }
$herencia = if ($directorio) {
    [Security.AccessControl.InheritanceFlags]'ContainerInherit, ObjectInherit'
} else { [Security.AccessControl.InheritanceFlags]::None }
$section = [Security.AccessControl.AccessControlSections]::Access
$registro = $tipo::GetAccessControl($p, ($section -bor [Security.AccessControl.AccessControlSections]::Owner))
if ($registro.GetOwner([Security.Principal.SecurityIdentifier]).Value -ne $sid.Value) {
    throw 'El usuario actual debe ser propietario del archivo.'
}
function EsPrivado($actual) {
    $rules = @($actual.GetAccessRules($true,$true,[Security.Principal.SecurityIdentifier]))
    return ($actual.AreAccessRulesProtected -and $rules.Count -eq 1 -and
        !$rules[0].IsInherited -and $rules[0].IdentityReference.Value -eq $sid.Value -and
        $rules[0].AccessControlType -eq 'Allow' -and $rules[0].FileSystemRights -eq 'FullControl' -and
        $rules[0].InheritanceFlags -eq $herencia -and $rules[0].PropagationFlags -eq 'None')
}
if (EsPrivado $registro) { exit 0 }
# Un descriptor nuevo modifica únicamente la DACL. No lee ni escribe la auditoría (SACL).
$privado = if ($directorio) {
    [Security.AccessControl.DirectorySecurity]::new()
} else { [Security.AccessControl.FileSecurity]::new() }
$privado.SetAccessRuleProtection($true, $false)
$permiso = [Security.AccessControl.FileSystemAccessRule]::new(
    $sid, [Security.AccessControl.FileSystemRights]::FullControl, $herencia,
    [Security.AccessControl.PropagationFlags]::None, [Security.AccessControl.AccessControlType]::Allow)
$privado.AddAccessRule($permiso)
$tipo::SetAccessControl($p, $privado)
if (!(EsPrivado ($tipo::GetAccessControl($p,$section)))) {
    throw 'Windows no ha confirmado la protección del archivo.'
}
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
