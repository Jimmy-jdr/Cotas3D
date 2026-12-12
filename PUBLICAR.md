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
| 1. Paquetes de la web | `npm run build` (`build.mjs`) | `app.js`, `js/engine.js`, bloque de identidad de `index.html`, `manifest.json` | **No reproduce los archivos publicados** (ver apartado 3) |
| 2. Motor del banco | lo llama `build.mjs` (`scripts/sincronizar-motor.mjs`) | Copia el motor de la web en `complementos/freecad/Cotas3D/motor/` | Correcto: coinciden los SHA-256 (`pruebas/fase-a-motor.mjs`) |
| 3. Contrato | lo llama `build.mjs` (`scripts/contract.mjs`) | `intercambio/design-1.schema.json`, `ejemplos/intercambio/*.json`, `pruebas/invalidos/*.json` | Sin cambios al regenerarlo |
| 4. Guía | lo llama `build.mjs` (`scripts/guide.mjs`) | `intercambio/guia.html` | Sin cambios al regenerarlo |
| 5. Caché sin conexión | lo llama `build.mjs` (`scripts/cache.mjs`) | `service-worker.js` (lista de recursos y huella de caché) | La lista de recursos está escrita a mano dentro del script, con los nombres de los ZIP de la versión |
| 6. ZIP del banco y del MCP | **no hay script vigente** | `descargas/Cotas3D-FreeCAD-<versión>.zip`, `descargas/Cotas3D-MCP-<versión>.zip` | Los de la 1.4.0 coinciden archivo a archivo con `complementos/freecad/Cotas3D` (149 y 10 archivos). `scripts/empaquetar-fase-a.py` y `-fase-b.py` siguen apuntando a 1.3.7-A y 1.3.7-B |
| 7. Manifiesto del actualizador | a mano | `descargas/cotas3d-estable.json` (versión y SHA-256 del ZIP del banco) | Correcto: el SHA-256 coincide con el ZIP 1.4.0 |
| 8. ZIP del actualizador | a mano | `descargas/Cotas3D-Actualizador-escritorio.zip` | Coincide con `complementos/actualizador`, salvo que en el ZIP `Cotas3D-Windows.cmd` tiene finales de línea de Windows (correcto) y en el repositorio no |
| 9. Manual PDF | `python scripts/manual.py` (Pillow, lxml, reportlab) | `docs/manual.pdf` desde `docs/manual.html` | No regenerado en la fase 0 |

Después, Jaime sube los cambios con GitHub Desktop (commit y push a `main`) y comprueba el despliegue en **Actions** y en la web publicada.

## 3. Problemas que impiden reproducir hoy la publicación

1. **`npm ci` falla en un equipo limpio.** Dos motivos:
   - Conflicto de versiones: `@google/model-viewer` 4.4.0 pide `three` 0.183 y el proyecto usa 0.187. Se salta con `npm ci --legacy-peer-deps`.
   - `package-lock.json` fija dos versiones que **no existen** en el registro npm: `opentype.js` 1.3.6 y `replicad-opencascadejs` 1.2.2. Con ellas no se puede instalar.
   - Las licencias (`licenses/index.txt`) declaran `replicad` 1.2.1, `replicad-opencascadejs` 1.2.1, `fflate` 0.8.3 y `opentype.js` 2.0.0, distintas del archivo de bloqueo.
2. **`npm run build` no reproduce el motor publicado.** El `js/engine.js` publicado deja `./reference.js` como archivo aparte; el `build.mjs` actual lo incrusta. Con las versiones de las licencias, el motor reconstruido supera las pruebas geométricas (`geometria.mjs`, `freecad.mjs`), pero:
   - `test-phase6.mjs`, `pruebas/fase-a-extremos.mjs` y, a través de esta, `pruebas/fase-a-verificar.py` **fallan** porque fijan la huella SHA-256 del motor publicado y los nombres internos del paquete minimizado (`pruebas/motor-publicado.mjs`).
   - `app.js` también cambia.
   - Por tanto, el primer cambio en `js/` obligará a decidir cómo se construye el motor y a actualizar esas tres pruebas.
3. **La versión está escrita a mano en muchos sitios** (apartado 4).
4. **No hay un script único** que reconstruya los ZIP, el manifiesto y la caché con la versión correcta.

## 4. Dónde aparece «1.4.0» escrita a mano

Hay que cambiarla en todos estos sitios en cada versión (o generarla desde una sola fuente, ver propuesta).

**Fuentes de la web y del banco (cambian el comportamiento):**

- `package.json` (`version`) y `package-lock.json` (2 veces)
- `js/config.js` → `PROJECT.version` (de aquí salen la caché y el texto «Cotas3D 1.4.0»)
- `js/ui.js` → encabezado «Cotas3D 1.4.0» de las novedades
- `js/taller-local.js` → versión mínima del banco para ocultar el aviso de actualización (`compararVersion(datos.version,"1.4.0")`)
- `complementos/freecad/Cotas3D/package.xml` → `<version>`
- `complementos/freecad/Cotas3D/cotas3d_fc/servidor.py` → versión que el banco anuncia en `/estado`
- `complementos/freecad/Cotas3D/cotas3d_fc/ensayo.py` → versión del complemento en los informes
- `complementos/freecad/Cotas3D/cotas3d_mcp.py` → `serverInfo.version` y el mensaje «Instala el banco FreeCAD 1.4.0»
- `descargas/cotas3d-estable.json` → versión del manifiesto del actualizador
- `scripts/cache.mjs` → nombres de `Cotas3D-FreeCAD-1.4.0.zip` y `Cotas3D-MCP-1.4.0.zip`
- `scripts/manual.py` → título y pie del PDF (2 veces)
- `index.html` → enlaces de descarga del banco y del MCP, y de `intercambio/actualizar-1.4.0.html`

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
3. **Arreglar la instalación de dependencias:** corregir `package-lock.json` a versiones que existen (las de `licenses/index.txt`) y resolver el conflicto de `three`, para que `npm ci` funcione sin opciones.
4. **Decidir cómo se construye el motor** (incrustar `reference.js` o mantenerlo aparte) y adaptar `pruebas/motor-publicado.mjs` para que no dependa de la huella exacta del paquete.
5. Añadir `.gitattributes` para que los `.cmd` conserven los finales de línea de Windows, y `.nojekyll` para que Pages publique los archivos tal cual.
