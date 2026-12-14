"""El actualizador distingue Claude Desktop de Claude Code al comprobar los programas abiertos.
Uso: python3 pruebas/actualizador-procesos-140.py   (no necesita Windows ni Mac: las listas de procesos se simulan)"""
import runpy
from pathlib import Path
root=Path(__file__).resolve().parents[1]
act=runpy.run_path(str(root/"complementos/actualizador/actualizar.py"))
abiertos=act["programas_abiertos"]

windows_desktop=("claude.exe",r"C:\Users\Lucía\AppData\Local\AnthropicClaude\app-0.14.3\claude.exe")
windows_tienda=("claude.exe",r"C:\Program Files\WindowsApps\Claude_0.14.3.0_x64__pzs8sxrjxfjjc\app\claude.exe")
windows_code=("claude.exe",r"C:\Users\Lucía\.local\bin\claude.exe")
windows_code_winget=("claude.exe",r"C:\Users\Lucía\AppData\Local\Microsoft\WinGet\Packages\Anthropic.ClaudeCode_Microsoft.Winget.Source_8wekyb3d8bbwe\claude.exe")
windows_code_desktop=("claude.exe",r"C:\Users\Lucía\AppData\Roaming\Claude\claude-code\2.1.3\claude.exe")
mac_desktop=("Claude","/Applications/Claude.app/Contents/MacOS/Claude")
mac_code=("claude","/Users/lucia/.local/bin/claude")
linux_code=("claude","/root/.local/share/claude/versions/2.1.3")
otros=[("explorer.exe",r"C:\Windows\explorer.exe"),("node.exe",r"C:\Program Files\nodejs\node.exe"),("Finder","/System/Library/CoreServices/Finder.app/Contents/MacOS/Finder")]

# Claude Code abierto (instalación nativa, WinGet, Mac, Linux o la copia que trae Claude Desktop) no bloquea.
for code in (windows_code,windows_code_winget,windows_code_desktop,mac_code,linux_code):
    assert abiertos(otros+[code])==[],code
# Claude Desktop sí bloquea, también instalado desde Microsoft Store y en Mac.
for desktop in (windows_desktop,windows_tienda,mac_desktop):
    assert abiertos(otros+[windows_code,desktop])==["Claude Desktop"],desktop
# Sin ruta (proceso de otro usuario o sistema que no la da) se trata como Claude Desktop, por prudencia.
assert abiertos([("claude.exe","")])==["Claude Desktop"]
# FreeCAD, con o sin consola, en cualquier sistema.
for freecad in (("FreeCAD.exe",r"C:\Program Files\FreeCAD 1.1\bin\FreeCAD.exe"),("freecadcmd.exe",""),("FreeCAD","/Applications/FreeCAD.app/Contents/MacOS/FreeCAD")):
    assert abiertos(otros+[freecad])==["FreeCAD"],freecad
assert abiertos([windows_desktop,("FreeCAD.exe","")])==["FreeCAD","Claude Desktop"]
assert abiertos(otros)==[]

# Lectura de la salida de PowerShell en Windows (nombre|ruta por línea; ruta vacía si no se puede leer).
leidos=act["leer_procesos_windows"]("System Idle Process|\r\nclaude.exe|C:\\Users\\Lucía\\.local\\bin\\claude.exe\r\n\r\nFreeCAD.exe|C:\\FreeCAD\\bin\\FreeCAD.exe\r\n")
assert leidos==[("System Idle Process",""),("claude.exe",r"C:\Users\Lucía\.local\bin\claude.exe"),("FreeCAD.exe",r"C:\FreeCAD\bin\FreeCAD.exe")],leidos
# Windows completo: tasklist con nombres y PowerShell con la ruta de claude.exe.
import subprocess
tasklist='"System Idle Process","0","Services","0","8 K"\r\n"explorer.exe","4120","Console","1","90.000 K"\r\n"claude.exe","5120","Console","1","60.000 K"\r\n'.encode("cp1252")
def salida(ps_texto=None,falla=False):
    def ejecutar(orden):
        if orden[0]=="tasklist":return tasklist
        assert orden[0]=="powershell" and "claude.exe" in orden[-1]
        if falla:raise subprocess.CalledProcessError(1,orden)
        return ps_texto.encode("utf-8")
    return ejecutar
pw=lambda s:act["procesos_windows"](s,"cp1252")
assert abiertos(pw(salida("claude.exe|C:\\Users\\Lucía\\.local\\bin\\claude.exe\r\n")))==[]
assert abiertos(pw(salida("claude.exe|C:\\Users\\Lucía\\AppData\\Local\\AnthropicClaude\\app-0.14.3\\claude.exe\r\n")))==["Claude Desktop"]
# PowerShell falla o no devuelve nada: se mantiene el criterio prudente de antes.
assert abiertos(pw(salida(falla=True)))==["Claude Desktop"]
assert abiertos(pw(salida("")))==["Claude Desktop"]
# Sin claude.exe en tasklist no se llama a PowerShell.
tasklist=tasklist.replace(b'"claude.exe"',b'"notepad.exe"')
assert abiertos(pw(salida(falla=True)))==[]
# La lista real de este equipo se puede leer sin error.
assert isinstance(abiertos(),list)
print("Claude Desktop y FreeCAD bloquean la instalación; Claude Code no. Lectura de procesos en Windows correcta.")
