# Cotas3D · Cómo se publica hoy (procedimiento vigente, 1.4.0)

Este documento describe lo que hay en el repositorio en la 1.4.0 (commit `ea1cc6a`), comprobado el 12 de diciembre de 2026. No cambia nada: sirve de punto de partida. Al final hay una propuesta de mejora **pendiente de aprobación**.

Sustituye como referencia a `PUBLICAR-1.3.7.md`, que describe el paso de la 1.3.7 con un ZIP acumulativo preparado fuera del repositorio.

## 1. Dónde se publica

- **GitHub Pages publica la rama `main`, desde la raíz del repositorio.** Lo hace el despliegue automático estándar de GitHub («pages build and deployment»). No hay ningún flujo propio en `.github/workflows`.
- Consecuencia: **cualquier cambio que llegue a `main` queda publicado para el alumnado en pocos minutos.** El trabajo se hace en otra rama (ahora `freecad-solo`) y solo se fusiona con `main` cuando Jaime lo aprueba.
- No existe el archivo `.nojekyll`, así que Pages procesa el sitio con Jekyll. Hoy no afecta a ningún archivo, pero Jekyll omite los que empiezan por `_`.

## 2. Qué se genera y cómo

| Paso | Orden | Qué produce | Estado comprobado |
|---|---|---|---|
| 1. Paquetes de la web | `npm run build` (`build.mjs`) | `app.js`, `traer.js`, `js/engine.js`, bloque de identidad de `index.html`, `manifest.json` | Reproduce exactamente los archivos del repositorio (`pruebas/build-reproducible.mjs`) |
| 2. Motor del banco | lo llama `build.mjs` (`scripts/sincronizar-motor.mjs`) | Copia el motor de la web en `complementos/freecad/Cotas3D/motor/` | Correcto: coinciden los SHA-256 (`pruebas/fase-a-motor.mjs`) |
| 3. Contrato | lo llama `build.mjs` (`scripts/contract.mjs`) | `intercambio/design-1.schema.json`, `ejemplos/intercambio/*.json`, `pruebas/invalidos/*.json` | Sin cambios al regenerarlo |
| 4. Guía | lo llama `build.mjs` (`scripts/guide.mjs`) | `intercambio/guia.html` | Sin cambios al regenerarlo |
| 5. Caché sin conexión | lo llama `build.mjs` (`scripts/cache.mjs`) | `service-worker.js` (lista de recursos y huella de caché) | La lista de recursos está escrita a mano dentro del script, con los nombres de los ZIP de la versión |
| 6. ZIP del banco | `python3 scripts/publicar-escritorio.py` | `descargas/Cotas3D-FreeCAD-<versión>.zip` | `pruebas/manifiesto-escritorio.mjs` comprueba que coincide con `complementos/freecad/Cotas3D`. El mismo script pone al día el ZIP del MCP (`Cotas3D-MCP-<versión>.zip`) |
| 7. Manifiesto del actualizador | lo escribe el mismo script | `descargas/cotas3d-estable.json` (versión y huellas del banco y del actualizador) | Correcto (`pruebas/manifiesto-escritorio.mjs`) |
| 8. ZIP del actualizador | lo empaqueta el mismo script | `descargas/Cotas3D-Actualizador-escritorio.zip` | Correcto. Conserva los finales de línea de Windows de `Cotas3D-Windows.cmd` |
| 9. Manual PDF | `python scripts/manual.py` (Pillow, lxml, reportlab) | `docs/manual.pdf` desde `docs/manual.html` | No regenerado en la fase 0 |

Después, Jaime sube los cambios con GitHub Desktop (commit y push a `main`) y comprueba el despliegue en **Actions** y en la web publicada.

## 3. Orden de publicación y problemas pendientes

Tras cualquier cambio, en este orden: `python3 scripts/publicar-escritorio.py` (ZIP y manifiesto) y después `npm run build` (la caché sin conexión incluye la huella de los ZIP).

`npm ci` y `npm run build` ya funcionan en un equipo limpio y reproducen lo publicado (corregido en la 1.4.0). Queda pendiente:

1. **La versión está escrita a mano en muchos sitios** (apartado 4).
2. **El ZIP del MCP se empaqueta a mano.**
3. **`pruebas/motor-publicado.mjs` fija la huella de `js/engine.js`.** Si cambia el motor hay que actualizarla, junto con los nombres internos que usa.

## 4. Dónde aparece la versión («1.5.0») escrita a mano

Hay que cambiarla en todos estos sitios en cada versión (o generarla desde una sola fuente, ver propuesta).

**Fuentes de la web y del banco (cambian el comportamiento):**

- `package.json` (`version`) y `package-lock.json` (2 veces)
- `js/config.js` → `PROJECT.version` (de aquí salen la caché y el texto «Cotas3D 1.5.0»)
- `js/taller-local.js` → versión mínima del banco para ocultar el aviso de actualización (`compararVersion(datos.version,"1.5.0")`), y `NOVEDADES`: marca y texto del aviso que ve una vez quien ya usaba la app. Cámbialos en cada publicación con novedades, aunque la versión sea la misma
- `complementos/freecad/Cotas3D/package.xml` → `<version>`
- `complementos/freecad/Cotas3D/cotas3d_fc/servidor.py` → versión que el banco anuncia en `/estado`
- `complementos/freecad/Cotas3D/cotas3d_fc/ensayo.py` → versión del complemento en los informes
- `complementos/freecad/Cotas3D/cotas3d_mcp.py` → `serverInfo.version` y el mensaje «Instala el banco FreeCAD 1.5.0»
- `complementos/actualizador/actualizar.py` → `AGENTE`, el nombre con el que el actualizador se presenta al descargar
- `descargas/cotas3d-estable.json` → versión del manifiesto del actualizador
- `scripts/cache.mjs` → nombres de `Cotas3D-FreeCAD-1.5.0.zip` y `Cotas3D-MCP-1.5.0.zip`
- `scripts/manual.py` → título y pie del PDF (2 veces)
- `index.html` → enlaces de descarga del banco y del MCP. La guía `intercambio/actualizar-1.4.0.html` conserva su nombre mientras sus pasos no cambien

**Documentación (títulos y texto):** `docs/manual.html`, `docs/freecad.html`, `complementos/freecad/Cotas3D/Guia.html`, `Guia-IA.html`, `LEEME.txt`, `intercambio/conexion.html`, `intercambio/ia-1.2.5.html`.

**Generados (se actualizan solos al reconstruir):** `app.js`, `service-worker.js`.

**Pruebas que fijan la versión:** `pruebas/fase-b-mcp-zip.py`, `pruebas/sin-conexion.mjs`, `pruebas/actualizacion-real.py`, `pruebas/actualizacion-real.html`.

**Historial (no se cambia):** `CHANGELOG.md`.

## 5. Antes de publicar, siempre

1. Ejecutar la batería: `sh pruebas/bateria.sh` (Linux y macOS) o `pruebas\bateria.cmd` (Windows). Con FreeCAD instalado, añadir `--freecad` y la ruta al `python` de FreeCAD.
2. En FreeCAD, en Windows y macOS: **Cotas3D → Herramientas de prueba → Probar las 19 plantillas** debe dar 19/19 CORRECTO.
3. Revisar en GitHub Desktop la lista de cambios de la rama de trabajo.
4. Fusionar con `main` solo tras la aprobación de Jaime. Comprobar el despliegue en **Actions** y abrir la web publicada.
5. Para deshacer: en GitHub Desktop, **History → Revert** del commit de fusión y push.

## 6. Propuesta para aprobar (no aplicada)

1. **Una sola fuente de versión:** `package.json`. Un script la copia al resto de sitios del apartado 4 y una prueba comprueba que no queda ninguna versión distinta.
2. **Un único script de publicación** (`scripts/publicar.mjs`) que, en este orden: comprueba la versión; ejecuta `npm run build`; crea los ZIP del banco, del MCP y del actualizador; escribe `cotas3d-estable.json` con el SHA-256; regenera la caché; ejecuta la batería; y lista lo que ha cambiado. Sustituiría a `scripts/empaquetar-fase-a.py` y `scripts/empaquetar-fase-b.py`.
3. **Adaptar `pruebas/motor-publicado.mjs`** para que no dependa de la huella exacta del motor.
4. Añadir `.gitattributes` para que los `.cmd` conserven los finales de línea de Windows, y `.nojekyll` para que Pages publique los archivos tal cual.
