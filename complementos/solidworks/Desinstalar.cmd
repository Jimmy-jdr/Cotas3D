@echo off
setlocal EnableExtensions
set "dest=%ProgramFiles%\Cotas3D\SOLIDWORKS\1.1.0"
tasklist /fi "imagename eq SLDWORKS.exe" | find /i "SLDWORKS.exe" >nul && goto abierto
if not exist "%dest%\Cotas3D.dll" goto ausente
"%SystemRoot%\Microsoft.NET\Framework64\v4.0.30319\RegAsm.exe" "%dest%\Cotas3D.dll" /unregister /nologo || goto fallo
cd /d "%TEMP%"
echo Registro retirado. Se eliminara la carpeta del complemento.
pause
rmdir /s /q "%dest%"
exit /b
:ausente
echo No se ha encontrado el complemento en la carpeta de instalacion.
goto fin
:abierto
echo Cierra SOLIDWORKS antes de desinstalar.
goto fin
:fallo
echo No se pudo retirar el registro. Ejecuta este archivo como administrador.
:fin
pause
exit /b 1
