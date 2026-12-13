#!/bin/sh
# Batería de regresión de Cotas3D. Uso, desde cualquier carpeta: sh pruebas/bateria.sh
# Requisitos: Node.js 22, git, python3 y las dependencias de npm instaladas en la raíz.
# La prueba en navegador (pruebas/llavero-web.mjs) necesita Playwright con Chromium; sin él se marca como omitida.
cd "$(dirname "$0")/.." || exit 1
exec node pruebas/bateria.mjs "$@"
