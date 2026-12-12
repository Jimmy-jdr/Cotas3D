#!/bin/sh
# Batería de pruebas de Cotas3D para Linux y macOS.
# Uso: sh pruebas/bateria.sh [--freecad RUTA_AL_PYTHON_DE_FREECAD] [--salida CARPETA]
# Toda la lógica está en pruebas/bateria.mjs.
cd "$(dirname "$0")/.." || exit 2
if ! command -v node >/dev/null 2>&1; then
  echo "No encuentro Node.js. Instala Node.js 22 o posterior y vuelve a ejecutar la batería."
  exit 2
fi
exec node pruebas/bateria.mjs "$@"
