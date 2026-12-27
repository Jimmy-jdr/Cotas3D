#!/bin/sh
cd "$(dirname "$0")" || exit 1
# Se usa el Python que trae FreeCAD: un Mac nuevo no tiene python3 hasta instalar las herramientas de Apple.
interprete=python3
for p in "$COTAS3D_PYTHON" /Applications/FreeCAD*.app/Contents/Resources/bin/python "$HOME"/Applications/FreeCAD*.app/Contents/Resources/bin/python; do
  [ -n "$p" ] && [ -x "$p" ] && { interprete=$p; break; }
done
"$interprete" -B configurar_claude.py
printf '\nPulsa Intro para cerrar.'
read fin
