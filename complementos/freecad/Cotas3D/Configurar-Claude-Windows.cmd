@echo off
where py >nul 2>nul
if errorlevel 1 (
  python "%~dp0configurar_claude.py"
) else (
  py -3 "%~dp0configurar_claude.py"
)
pause
