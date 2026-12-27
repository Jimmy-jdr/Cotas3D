# Fase 2 · Piloto: escuadra, carril y corredera sin Node.js

> El objetivo de la fase 2 cambió el 26 de diciembre de 2026: que todas las plantillas se puedan modificar por dentro en FreeCAD. Quitar Node.js es una consecuencia, no la meta. El plan vigente está en `fase2-objetivo.md`.

Publicado el 27 de diciembre de 2026. Equipo de pruebas: Linux, FreeCAD 1.1.3 (conda-forge), Node.js 22.

## Qué cambia

Solo el banco de FreeCAD. La web, el MCP y el ZIP publicado del banco (1.4.0) no cambian.

| Archivo | Cambio |
|---|---|
| `complementos/freecad/Cotas3D/cotas3d_catalogo.py` | Nuevas listas `NATIVAS` (escuadra, carril, corredera) y `REQUIEREN_NODE` (las otras 7). |
| `complementos/freecad/Cotas3D/cotas3d_fc/modelo.py` | Las piezas enviadas desde el Taller de esas tres plantillas usan la receta nativa de Part Design en lugar del motor con Node. Al crearlas se comparan, cuerpo a cuerpo, con la receta ejecutada con sólidos de OpenCascade. |
| `complementos/freecad/Cotas3D/cotas3d_fc/operaciones.py` | `ejecutar_plan` y `prevision`: la receta ejecutada con sólidos de OpenCascade, sin croquis ni Node. Da el volumen y la envolvente previstos. |
| `complementos/freecad/Cotas3D/cotas3d_fc/parametricas.py` | «Simular cambio» y «aplicar cambio» de las tres plantillas usan esa previsión y comprueban también el volumen. Los documentos creados con el banco 1.4.0 siguen el camino anterior, con Node. |
| `complementos/freecad/Cotas3D/cotas3d_fc/servidor.py` | El estado que lee el Taller declara 7 plantillas con Node en lugar de 10. |
| `complementos/freecad/Cotas3D/Guia.html` | Indica qué siete plantillas requieren Node.js. |
| `pruebas/fase2-piloto.py` (nueva), `pruebas/conexion-http.py`, `pruebas/bateria.mjs`, `pruebas/INVENTARIO.md` | Prueba del piloto y ajuste de la prueba del estado: sin Node, 12 plantillas en lugar de 9. |
| `CHANGELOG.md`, `service-worker.js` | Entrada «Sin publicar · Fase 2 (piloto)». La caché se regenera porque incluye el CHANGELOG. |

El Taller no necesita cambios: ya decide qué plantillas piden Node según lo que declara el banco (`js/taller-local.js`, `requieren_node`).

## Cómo se garantiza que la pieza es la del Taller

- **Con Node presente (pruebas):** la receta nativa se compara con el motor del Taller. La tolerancia es la que ya usaba el banco: volumen 1·10⁻⁵ relativo (mínimo 0,01 mm³) y envolvente 0,001 mm.
- **Sin Node (uso real):** el banco compara la pieza de Part Design con la misma receta ejecutada directamente con sólidos de OpenCascade. Así detecta croquis mal resueltos, operaciones fallidas o expresiones rotas.
- **Lo que cambia respecto a la 1.4.0:** sin Node ya no se compara cada pieza con el motor del Taller en el momento. Esa equivalencia queda garantizada por las pruebas, en lugar de comprobarse en cada pieza. Es un criterio de la app, no una norma.

## Pruebas ejecutadas

| Prueba | Resultado |
|---|---|
| Receta frente al Taller: 12 combinaciones por plantilla (mínimos, máximos y 10 al azar), 36 en total | Coinciden. Peor diferencia de volumen 2·10⁻¹⁵ relativa y de envolvente 2·10⁻¹⁵ mm. |
| Piezas enviadas desde el Taller **sin Node** y editadas en la hoja: 6 por plantilla | Coinciden con el Taller. |
| «Probar las 19 plantillas» **sin Node** (enviar, medir, simular, aplicar, guardar, cerrar, reabrir, deshacer) | **12/19.** Pasan las 9 nativas de siempre y escuadra, carril y corredera. Las 7 restantes avisan de que falta Node.js. Las tres plantillas piloto no llaman a Node en ningún paso. |
| FCStd de escuadra, carril y corredera creados con el banco 1.4.0 (`ea1cc6a`) | Sin Node se abren y conservan su forma, y avisan de que falta Node.js. Con Node se editan como antes. |
| «Probar las 19 plantillas» con Node | 19/19. |
| Comparación: banco 1.4.0 publicado, sin Node | **9/19** (medido). Fallan las 10 que hoy dependen de Node. |
| Banco 1.4.0 publicado con un FCStd creado por el piloto | Se abre y conserva la forma, pero no deja editarlo desde el Taller ni con la IA («Envía el diseño desde Taller o ábrelo con Importar diseño para edición IA»). |
| Batería completa | Ver `fase2-piloto-resultados.md`. |

## Lo que queda pendiente para Jaime

1. En Windows y en macOS, **sin Node instalado** (o con la ruta de Node mal configurada): FreeCAD → Cotas3D → Herramientas de prueba → «Probar las 19 plantillas». Resultado esperado: 12/19, con escuadra, carril y corredera en OK. Guarda la carpeta del informe.
2. En los mismos equipos, **con Node**: la misma prueba. Resultado esperado: 19/19.
3. En Windows: `pruebas\bateria.cmd --freecad "RUTA\FreeCAD\bin\python.exe"`.
4. Desde el Taller, con FreeCAD sin Node: envía una escuadra, cambia el largo y comprueba que FreeCAD la actualiza sin pedir Node.

## Esfuerzo medido y estimación para las otras 7

- **El piloto:** unas 75 líneas en 5 archivos del banco, más una prueba nueva. Casi todo el trabajo fue comprobar, no programar. Funcionó a la primera porque las recetas ya existían y ya coincidían con el Taller.
- **Sondeo con medidas al azar, solo al crear la pieza:**

| Plantilla | Receta nativa frente al Taller | Estimación |
|---|---|---|
| Bisagra | 5 de 5 coinciden. Todas sus cotas son numéricas. | **Baja**: como el piloto. |
| Garita | 5 de 5 coinciden. Cambiar el número de platos cambia la forma del árbol. | **Media**: hay que reconstruir al aplicar, como ya hace la caja térmica. |
| Caja | 5 de 5 coinciden. Cierre, ventilación, orejetas y postes cambian el árbol. | **Media**: reconstruir al aplicar. |
| Carcasa | No sondeada. Depende de la distribución de componentes. | **Media-alta**. |
| Engranaje | La receta nativa no termina en más de 9 minutos con el ejemplo de 20 y 30 dientes; con Node tarda segundos. Tampoco cubre el «Eje en D». | **Alta**: hay que rehacer la receta. |
| Llavero y galga (calibre) | FreeCAD dibuja las letras con la misma fuente, pero con otra escala (factor 1,29) y otro espaciado entre letras. | **Alta**: hay que reproducir la maquetación del texto del Taller, y el resultado es incierto. |

## Hallazgo ajeno al piloto (ya existía en la 1.4.0)

El motor del Taller (el mismo en la web y en el banco) **no construye el llavero si la inscripción lleva «u» minúscula, «ü» o «í»**, por ejemplo «Lucía». El error es «Cannot read properties of undefined (reading 'value')». En cambio, «Ñ», «ñ», «á», «é», «ó», «Ú» y «Ü» funcionan. La validación admite esas letras. No se ha tocado; queda propuesto como tarea aparte.

## Cómo revertirlo

Mientras no se fusione con `main`, basta con no fusionar el commit del piloto. Si se hubiera fusionado: GitHub Desktop → History → clic derecho en el commit «Fase 2 (piloto)» → Revert. Los FCStd creados con el banco del piloto contienen cuerpos de Part Design normales. Con el banco 1.4.0 se abren y conservan la forma, pero sus cotas no se pueden editar desde el Taller ni con la IA. Habría que volver a enviar la pieza desde el Taller.

## Para decidir antes de publicar

Cuando se publique el banco 1.4.1, todos los ordenadores del aula deben actualizarse a la vez. Un FCStd de escuadra, carril o corredera creado con la 1.4.1 no se puede editar desde el Taller en un ordenador que siga con la 1.4.0. Al revés no hay problema: la 1.4.1 edita los FCStd de la 1.4.0, con Node.
