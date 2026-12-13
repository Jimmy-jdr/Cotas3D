# Archivo · Complementos de Fusion y SOLIDWORKS

Desde el 13 de diciembre de 2026 (fase 1 del plan «solo FreeCAD»), Cotas3D trabaja solo con FreeCAD. Los complementos de Fusion y SOLIDWORKS quedan **congelados**: no se desarrollan ni aparecen en la app, el manual ni la caché sin conexión. No se ha borrado nada. Todo está aquí, con la misma estructura de carpetas que tenía.

## Qué hay

| En el archivo | Ubicación original | Contenido |
|---|---|---|
| `complementos/fusion/` | `complementos/fusion/` | Complemento de Fusion (Cotas3DFusion), ejemplos, pruebas e informes |
| `complementos/solidworks/` | `complementos/solidworks/` | Complemento de SOLIDWORKS (C#), instaladores, ejemplos, pruebas e informes |
| `docs/fusion.html`, `docs/fusion-instalacion.png` | `docs/` | Guía ilustrada de instalación de Fusion |
| `docs/solidworks.html`, `docs/solidworks-instalacion.png` | `docs/` | Guía ilustrada de SOLIDWORKS |
| `descargas/Cotas3D-Fusion-1.0.0/1.1.0/1.1.1.zip` | `descargas/` | Paquetes publicados de Fusion |
| `descargas/Cotas3D-SOLIDWORKS-1.0.0/1.1.0/1.1.1.zip` | `descargas/` | Paquetes publicados de SOLIDWORKS |
| `pruebas/solidworks.mjs` | `pruebas/` | Prueba de las entradas de SOLIDWORKS frente al motor del Taller |
| `pruebas/estabilizacion.py` | `pruebas/` | Versión anterior de la prueba, con la parte de Fusion (la de FreeCAD sigue en `pruebas/`) |
| `scripts/recetas-solidworks.py` | `scripts/` | Generador de recetas de SOLIDWORKS |

## Estado en el momento de archivar

Última versión de ambos complementos: **1.1.1**. Según el manual de la 1.4.0, estaban pendientes de validar en los programas reales. La matriz de desarrollo recogía 17 de 19 plantillas en Fusion y 13 de 19 en SOLIDWORKS. La compilación C# del complemento de SOLIDWORKS y su ensayo en Windows tampoco se habían completado.

## Cómo recuperar el estado completo anterior

- **Commit de partida:** `ea1cc6a` (Cotas3D 1.4.0, 8 de diciembre de 2026), en el historial de la rama `main`. Contiene la app tal como estaba, con Fusion y SOLIDWORKS visibles.
- **Etiqueta:** `archivo-fusion-solidworks-1.4.0`, que apunta a ese mismo commit.

## Cómo retomarlo

1. Devuelve cada carpeta y archivo a su ubicación original (tabla anterior). Las pruebas y scripts usan rutas relativas a esa ubicación y no funcionan desde aquí.
2. Restaura en la app los enlaces retirados en la fase 1. Están en el commit de esa fase, en la rama `freecad-solo`: `index.html`, `docs/manual.html`, `scripts/guide.mjs`, `scripts/cache.mjs`, `intercambio/compatibilidad.html`, `intercambio/estabilizacion.html`, `intercambio/cierre-1.3.0.html`, `intercambio/ia-1.2.4.html` e `intercambio/contrato.md`.
3. Regenera la caché (`node scripts/cache.mjs`), la guía (`node scripts/guide.mjs`) y el manual PDF (`python scripts/manual.py`), y ejecuta la batería (`pruebas/bateria.sh` o `pruebas\bateria.cmd`).
4. Antes de volver a publicarlos, valida ambos complementos en Fusion y SOLIDWORKS reales.

Esta carpeta está en la rama que publica la web. Sus archivos no están enlazados desde la app, pero se pueden descargar con la dirección exacta.
