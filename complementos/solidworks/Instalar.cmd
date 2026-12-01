@echo off
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%~dp0"
set "fx=%SystemRoot%\Microsoft.NET\Framework64\v4.0.30319"
set "base=%ProgramFiles%\Cotas3D\SOLIDWORKS"
set "dest=%base%\1.1.1"
set "stage="
tasklist /fi "imagename eq SLDWORKS.exe" | find /i "SLDWORKS.exe" >nul && goto abierto
if not exist "%fx%\csc.exe" goto marco
if not exist "%fx%\RegAsm.exe" goto marco
if exist "%dest%\Cotas3D.dll" goto registrar
set "redist="
for %%P in ("%ProgramFiles%\SOLIDWORKS Corp\SOLIDWORKS\api\redist" "%ProgramFiles%\SOLIDWORKS Corp\SOLIDWORKS") do if exist "%%~P\SolidWorks.Interop.swpublished.dll" set "redist=%%~P"
if defined redist goto verificar
echo Selecciona la carpeta de SOLIDWORKS que contiene SolidWorks.Interop.swpublished.dll.
echo En instalaciones personalizadas busca el archivo dentro de api\redist.
set /p "redist=Ruta de esa carpeta (sin comillas): "
:verificar
for %%I in (sldworks swconst swpublished) do if not exist "%redist%\SolidWorks.Interop.%%I.dll" goto api
if not exist "%base%\" mkdir "%base%"
if not exist "%base%\" goto permisos
set "stage=%base%\preparar-%RANDOM%-%RANDOM%"
mkdir "%stage%" || goto permisos
for %%D in (recursos ejemplos pruebas) do (
 xcopy /e /i /q /y "%%D" "%stage%\%%D" >nul || goto fallo
)
for %%I in (sldworks swconst swpublished) do copy /y "%redist%\SolidWorks.Interop.%%I.dll" "%stage%\" >nul || goto fallo
copy /y "Desinstalar.cmd" "%stage%\" >nul || goto fallo
echo Comprobando el lector JSON y los volumenes de referencia...
"%fx%\csc.exe" /nologo /codepage:65001 /platform:x64 /out:"%stage%\Validar.exe" /r:System.Web.Extensions.dll "src\Contrato.cs" "pruebas\Validar.cs" || goto fallo
"%stage%\Validar.exe" || goto fallo
echo Generando el complemento con las bibliotecas de este equipo...
"%fx%\csc.exe" /nologo /codepage:65001 /platform:x64 /target:library /out:"%stage%\Cotas3D.dll" /r:System.Windows.Forms.dll /r:System.Web.Extensions.dll /r:"%stage%\SolidWorks.Interop.sldworks.dll" /r:"%stage%\SolidWorks.Interop.swconst.dll" /r:"%stage%\SolidWorks.Interop.swpublished.dll" "src\Contrato.cs" "src\Modelo.cs" "src\Secciones.cs" "src\Complemento.cs" || goto fallo
if exist "%dest%\" goto fallo
ren "%stage%" "1.1.1" || goto fallo
set "stage="
:registrar
"%fx%\RegAsm.exe" "%dest%\Cotas3D.dll" /nologo /codebase || goto registro
echo Instalacion terminada. Abre SOLIDWORKS y activa Cotas3D en Herramientas - Complementos.
pause
exit /b 0
:abierto
echo Cierra SOLIDWORKS y vuelve a ejecutar este archivo.
goto error
:marco
echo Falta el compilador o RegAsm de .NET Framework de 64 bits. Consulta al responsable del equipo.
goto error
:api
echo Faltan las tres bibliotecas de la API de escritorio. Revisa la ruta de SOLIDWORKS.
goto error
:permisos
echo Clic derecho en Instalar.cmd y selecciona Ejecutar como administrador.
goto error
:registro
echo No se completo el registro. Revisa los permisos y ejecuta de nuevo Instalar.cmd.
goto error
:fallo
echo No se completo la preparacion. Revisa los mensajes anteriores.
if defined stage if exist "%stage%\" rmdir /s /q "%stage%"
:error
pause
exit /b 1
