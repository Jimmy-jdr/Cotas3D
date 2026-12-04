@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
 python actualizar.py --abrir
) else (
 py -3 actualizar.py --abrir
)
if errorlevel 1 pause
