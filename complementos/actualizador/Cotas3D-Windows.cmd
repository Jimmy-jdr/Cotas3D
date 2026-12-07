@echo off
setlocal DisableDelayedExpansion
cd /d "%~dp0" || exit /b 1
set "interprete="
set "opcion="
if defined COTAS3D_PYTHON if exist "%COTAS3D_PYTHON%" call :probar "%COTAS3D_PYTHON%"
for %%R in ("%ProgramFiles%" "%ProgramW6432%" "%LocalAppData%\Programs" "%ProgramFiles(x86)%") do if not "%%~R"=="" for /d %%D in ("%%~R\FreeCAD*") do if exist "%%~fD\bin\python.exe" if not defined interprete call :probar "%%~fD\bin\python.exe"
for /f "delims=" %%D in ('where.exe py.exe 2^>nul') do if not defined interprete call :probar "%%D" -3
for /f "delims=" %%D in ('where.exe python.exe 2^>nul ^| findstr.exe /i /v /l /c:"\Microsoft\WindowsApps\"') do if not defined interprete call :probar "%%D"
if not defined interprete (
  echo No se ha encontrado Python 3.9 o posterior.
  echo Si FreeCAD esta en otra carpeta, indica la ruta de bin\python.exe
  echo en la variable COTAS3D_PYTHON y vuelve a abrir este lanzador.
  pause
  exit /b 1
)
echo Python seleccionado: "%interprete%"
"%interprete%" %opcion% -B "%~dp0actualizar.py" --abrir
set "resultado=%errorlevel%"
if not "%resultado%"=="0" pause
exit /b %resultado%

:probar
"%~1" %2 -c "import sys; sys.exit(sys.version_info[:2] < (3,9))" >nul 2>nul
if errorlevel 1 exit /b 0
set "interprete=%~1"
set "opcion=%2"
exit /b 0
