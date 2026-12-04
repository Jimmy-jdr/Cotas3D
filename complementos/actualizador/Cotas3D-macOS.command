#!/bin/sh
cd "$(dirname "$0")" || exit 1
python3 actualizar.py --abrir || { printf '\nPulsa Intro para cerrar.'; read -r espera; }
