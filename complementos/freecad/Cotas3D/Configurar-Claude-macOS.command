#!/bin/sh
cd "$(dirname "$0")" || exit 1
python3 configurar_claude.py
printf '\nPulsa Intro para cerrar.'
read fin
