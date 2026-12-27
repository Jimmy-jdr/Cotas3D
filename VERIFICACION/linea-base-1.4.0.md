# Línea base de Cotas3D 1.4.0 · Fase 0

Fecha: 12 de diciembre de 2026. Commit de partida: `ea1cc6a` (rama `main`). Rama de trabajo: `freecad-solo`.

## Resultado

**68 pruebas correctas, 0 con fallo, 2 omitidas (solo Windows) y 4 manuales.** La batería no modificó ningún archivo del repositorio. El detalle prueba a prueba está en `linea-base-1.4.0-resultados.md` (y en `.json`).

Equipo de la ejecución: contenedor Linux (Ubuntu 24.04, x86_64) con Node.js 22.23.5, Python 3.13.18 y **FreeCAD 1.1.3** (conda-forge, sin interfaz gráfica). El proyecto se ha probado hasta ahora con FreeCAD 1.1.4 en Windows y macOS; la 1.1.4 no está disponible para Linux en conda-forge.

Lo más relevante:

- **«Probar las 19 plantillas» da 19/19 en Linux** (`pruebas/reconocimiento-140.py`, que ejecuta el mismo código que el menú del banco): enviar, medir, simular, aplicar, guardar, cerrar y reabrir, con identidad conservada.
- Las 11 pruebas con FreeCAD real pasan, también la del controlador del aula con Qt.
- Los diseños, enlaces y QR de 8 ediciones anteriores (1.0.8 a 1.3.7) se abren igual en la 1.4.0.
- Las recetas Part Design de las 10 plantillas regenerables coinciden con el Taller en 54 casos (volumen y envolvente).

## Cómo se ha ejecutado

```
sh pruebas/bateria.sh --freecad RUTA/AL/python/DE/FREECAD
```

Duración: unos 16 minutos (3 sin FreeCAD). Preparativos fuera del repositorio, que no se han guardado en él:

- Bibliotecas de desarrollo instaladas aparte con las versiones de `licenses/index.txt`, porque `npm ci` no funciona (ver hallazgos).
- `ajv` 8 instalado aparte para `pruebas/esquema.cjs` (no figura en `package.json`).
- FreeCAD 1.1.3 instalado con micromamba desde conda-forge.

## Hallazgos (no corregidos: se proponen para aprobar)

1. **`npm ci` falla en un equipo limpio**: conflicto entre `three` 0.187 y `@google/model-viewer` 4.4.0 (pide 0.183), y `package-lock.json` fija dos versiones que no existen en npm (`opentype.js` 1.3.6 y `replicad-opencascadejs` 1.2.2).
2. **`npm run build` no reproduce el motor publicado** (`js/engine.js` publicado deja `reference.js` aparte; el `build.mjs` actual lo incrusta). El motor reconstruido es geométricamente correcto, pero `test-phase6.mjs`, `fase-a-extremos.mjs` y `fase-a-verificar.py` fallarían porque fijan la huella del paquete publicado. Afecta a cualquier fase que toque `js/`.
3. **El actualizador se niega a actuar si hay abierto cualquier programa llamado «claude»**, también Claude Code (no solo Claude Desktop), y el mensaje solo menciona Claude Desktop. La batería lo sortea ocultando ese proceso en Linux y macOS; en Windows omite la prueba si Claude está abierto.
4. **En Linux, FreeCAD 1.1.3 da 19/19 con Node disponible.** No he podido simular un equipo sin Node: si la ruta configurada no sirve, el banco busca otra y la encuentra. La causa del 16/19 del equipo de Jaime sigue sin confirmar; conviene revisar el informe de esa ejecución (`resultados.json` de «Probar las 19 plantillas») antes de decidir la fase 2.
5. `Cotas3D-Windows.cmd` del actualizador tiene finales de línea de Linux en el repositorio (en el ZIP publicado son de Windows, correcto). Si se regenera el ZIP desde el repositorio, saldría mal.
6. `pruebas/esquema.cjs` necesita `ajv`, que no está en `package.json`.
7. Tres pruebas dependen de Fusion o SOLIDWORKS y habrá que adaptarlas en la fase 1: `pruebas/solidworks.mjs`, `pruebas/estabilizacion.py` (importa `complementos/fusion`) y `pruebas/sin-conexion.mjs` (exige que `docs/solidworks.html` y el ZIP de SOLIDWORKS estén en caché).

## Respuestas a «pendiente de confirmar con el código real» del plan

| Pregunta | Respuesta |
|---|---|
| Qué pruebas se ejecutan sin FreeCAD | 46 en cualquier equipo, 2 con bibliotecas de desarrollo y 2 con el historial de Git. Ver `pruebas/INVENTARIO.md`. |
| Rama que publica Pages y flujo de Actions | Rama `main`, raíz del repositorio, con el despliegue automático estándar «pages build and deployment». No hay flujo propio en `.github/workflows`. |
| Más lugares con la versión escrita a mano | Sí: unos 25 archivos. Lista completa en `PUBLICAR.md`, apartado 4. |
| Si algún dato guardado menciona Fusion o SOLIDWORKS | No. Ningún archivo de `js/` los menciona, las claves de `localStorage`/`sessionStorage` no los usan y el formato de diseño solo admite `cad: "freecad"`. Retirarlos no afecta a JSON, enlaces, QR ni borradores. |

## Pendiente para Jaime (no se puede ejecutar aquí)

1. **En Windows y en macOS, dentro de FreeCAD 1.1.4:** Cotas3D → Herramientas de prueba → **Probar las 19 plantillas**. Anotar el resultado y guardar la carpeta del informe que indica.
2. **En Windows**, desde la carpeta del repositorio, con Claude Desktop y FreeCAD cerrados: doble clic en `pruebas\bateria.cmd`. Ejecuta las dos pruebas exclusivas de Windows (`fase-a-configurar-windows.py`, `permisos-windows-140.py`).
3. **Opcional, batería con FreeCAD en Windows o macOS** (no comprobado fuera de Linux): añadir `--freecad` y la ruta al `python` que trae FreeCAD. Rutas habituales, a comprobar en cada equipo: `C:\Program Files\FreeCAD 1.1\bin\python.exe` y `/Applications/FreeCAD.app/Contents/Resources/bin/python`.
4. **Manuales:** `pruebas/taller.html` en una ventana privada del navegador; `pruebas/actualizacion-real.py` con una edición anterior; y Claude Desktop real con FreeCAD abierto.
