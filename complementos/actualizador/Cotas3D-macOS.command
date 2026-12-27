#!/bin/sh
cd "$(dirname "$0")" || exit 1
# Se usa el Python que trae FreeCAD: un Mac nuevo no tiene python3 hasta instalar las herramientas de Apple.
interprete=
for p in "$COTAS3D_PYTHON" /Applications/FreeCAD*.app/Contents/Resources/bin/python "$HOME"/Applications/FreeCAD*.app/Contents/Resources/bin/python python3; do
  [ -n "$p" ] && "$p" -c 'import sys; sys.exit(sys.version_info[:2] < (3,9))' >/dev/null 2>&1 && { interprete=$p; break; }
done
if [ -z "$interprete" ]; then
  printf 'No se ha encontrado FreeCAD en Aplicaciones. Instala FreeCAD y vuelve a abrir este acceso.\n\nPulsa Intro para cerrar.'
  read -r espera
  exit 1
fi
printf 'Python seleccionado: "%s"\n' "$interprete"
# Si ese Python no encuentra los certificados para descargar, se usan los de macOS.
if [ -z "$SSL_CERT_FILE" ] && [ -f /etc/ssl/cert.pem ] &&
   ! "$interprete" -c 'import ssl, sys; sys.exit(not ssl.create_default_context().cert_store_stats()["x509"])' >/dev/null 2>&1; then
  SSL_CERT_FILE=/etc/ssl/cert.pem
  export SSL_CERT_FILE
fi
"$interprete" -B actualizar.py --abrir || { printf '\nPulsa Intro para cerrar.'; read -r espera; exit 1; }
