@echo off
rem Bateria de pruebas de Cotas3D para Windows.
rem Uso: pruebas\bateria.cmd [--freecad "C:\Program Files\FreeCAD 1.1\bin\python.exe"] [--salida CARPETA]
rem Toda la logica esta en pruebas\bateria.mjs.
setlocal
cd /d "%~dp0.."
where node >nul 2>nul
if errorlevel 1 (
  echo No encuentro Node.js. Instala Node.js 22 o posterior y vuelve a ejecutar la bateria.
  pause
  exit /b 2
)
node pruebas\bateria.mjs %*
set RESULTADO=%ERRORLEVEL%
pause
exit /b %RESULTADO%
