@echo off
setlocal
py -3 -c "import sys; sys.exit(sys.version_info < (3,8))" >nul 2>nul
if not errorlevel 1 (
  py -3 "%~dp0configurar_claude.py"
  goto fin
)
python -c "import sys; sys.exit(sys.version_info < (3,8))" >nul 2>nul
if errorlevel 1 (
  echo Instala Python 3.8 o posterior y vuelve a abrir este archivo.
  exit /b 1
)
python "%~dp0configurar_claude.py"
:fin
set "resultado=%errorlevel%"
pause
exit /b %resultado%
