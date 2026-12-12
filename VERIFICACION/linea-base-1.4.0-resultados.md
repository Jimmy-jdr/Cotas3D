# Batería de pruebas de Cotas3D

- Fecha: 2026-12-12T12:21:38.709Z
- Sistema: linux (x64)
- Node v22.23.5 · Python 3.13.18 · FreeCAD 1.1.3
- Commit: ea1cc6a70539cbfd2d1ac3e92009645716edd50d
- Resultado: 68 correctas, 0 con fallo, 2 omitidas, 4 manuales
- Repositorio sin cambios tras la batería: sí

| Estado | Prueba | s | Detalle |
|---|---|---|---|
| CORRECTA | `pruebas/intercambio.mjs` | 0 | 19 idas y vueltas, dos diseños 1.0.8, retos, 444 entradas numéricas inválidas y relaciones geométricas verificados. |
| CORRECTA | `pruebas/geometria.mjs` | 40 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `pruebas/conjunto.mjs` | 47 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `pruebas/cotas-1.2.2.mjs` | 0 | Límites de las 19 plantillas y relaciones geométricas correctos. |
| CORRECTA | `pruebas/solidos-envio.mjs` | 14 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `pruebas/parametricas-133.mjs` | 7 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `pruebas/seis-plantillas-135.mjs` | 1 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `pruebas/creacion-taller.mjs` | 1 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `pruebas/fase-b-enlaces.mjs` | 0 | 19 altas por el adaptador simulado, 19 enlaces abiertos por Taller, UUID, revisión y componentes conservados. |
| CORRECTA | `pruebas/sin-conexion.mjs` | 0 | 151 recursos accesibles sin red en la simulación; actualización y aislamiento de caché correctos. |
| CORRECTA | `pruebas/taller-actualizacion.mjs` | 0 | Inicio, red, retorno, espera de edición y una sola recarga por versión. |
| CORRECTA | `pruebas/descargas.py` | 0 | 21 enlaces únicos con destino, tres accesos principales en orden, controles de escritorio y móvil e identidad PWA correctos. |
| CORRECTA | `test-phase2.mjs` | 0 | Verificados momento, tensión, flecha, anisotropía, sección parcial, dominio y masa. |
| CORRECTA | `test-phase4.mjs` | 0 | Desviación, extremos inclusivos, zona indeterminada y entradas inválidas verificados. |
| CORRECTA | `test-phase6.mjs` | 8 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `test-phase7.mjs` | 0 | Datos CAD, cuestionarios, variantes, empates y fronteras comprobados. |
| CORRECTA | `pruebas/conectividad.mjs` | 0 | Correcto: diagnóstico, restauración de pestaña, caducidad y recuperación sin reenvíos. |
| CORRECTA | `pruebas/reconexion-140.mjs` | 0 | Perfil recuperado tras expirar el código. Reconexión con espera creciente correcta. |
| CORRECTA | `pruebas/fase-b-taller.mjs` | 0 | Conflicto en la revisión, dos elecciones, retorno a la pestaña, emparejar, reiniciar y olvidar el perfil. |
| CORRECTA | `pruebas/taller-contrato.mjs` | 0 | Envío identificado y recepción de la revisión del adaptador correctos. |
| CORRECTA | `pruebas/fase-a-envio.mjs` | 0 | STEP requiere consentimiento; cancelar conserva el diseño. UUID aceptado por el motor. |
| CORRECTA | `pruebas/fase-a-movil.mjs` | 0 | Panel móvil: oculta controles locales y activa enlace, QR y exportación JSON. |
| CORRECTA | `pruebas/freecad.mjs` | 3 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `pruebas/fase-a-motor.mjs` | 0 | Coinciden los SHA-256 de los recursos compartidos de Taller y FreeCAD. |
| CORRECTA | `pruebas/solidworks.mjs` | 2 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `pruebas/conexion-http.py` | 0 | Las autorizaciones de navegador se mantienen separadas del alta de perfiles. |
| CORRECTA | `pruebas/conexion-local.py` | 1 | Loopback real: importación, edición del mismo documento simulado, medición, reversión y segundo envío correctos. |
| CORRECTA | `pruebas/configurar-cliente.py` | 0 | Configuración temporal de Claude: rutas, copia, conservación y repetición correctas. |
| CORRECTA | `pruebas/documento-activo.py` | 0 | 19 destinos activos, destino explícito, cambio entre simulación y aplicación, duplicado, documento privado y cierre verificados. |
| CORRECTA | `pruebas/estabilizacion.py` | 0 | Cotas3DFusion 38 referencias y 152 rechazos correctos |
| CORRECTA | `pruebas/fase-a-claves.py` | 0 | Clave privada y rechazo antes de guardar una credencial si falla la protección. |
| CORRECTA | `pruebas/fase-a-node.py` | 0 | Rutas de gestores verificadas en la plataforma de ejecución. |
| CORRECTA | `pruebas/node-arranque-140.py` | 0 | Tiempo de espera transitorio, reintento sin reiniciar, caché de éxito y proceso sin consola: correctos. |
| CORRECTA | `pruebas/fase-a-verificar.py` | 1 | Font "default": skipping contextual composition rules unsupported by opentype.js 2.0 (GSUB type 6, formats 1/2). Some combining marks may render differently. |
| CORRECTA | `pruebas/fase-b-adopcion-deshacer.py` | 0 | Hoja de placa: adopción en revisión 1, historial con origen, deshacer en revisión 2 y UUID intacto. |
| CORRECTA | `pruebas/fase-b-arranque.py` | 0 | Inicio desactivado por defecto, restauración opcional, rotación de clave, indicador y retirada. |
| CORRECTA | `pruebas/fase-b-catalogo.py` | 0 | 19 contratos MCP, límites, relaciones, FDM, supuestos y valores nominales verificados. |
| CORRECTA | `pruebas/fase-b-cola.py` | 0 | Alta denegada o aprobada por el docente; un trabajo con perfil revocado se rechaza antes de modificar el CAD. |
| CORRECTA | `pruebas/fase-b-hoja.py` | 0 | Adopción explícita, validación previa, origen y estado para deshacer. |
| CORRECTA | `pruebas/fase-b-mcp-zip.py` | 0 | Servidor MCP extraído por separado: initialize, tools/list, 11 herramientas y 19 plantillas. |
| CORRECTA | `pruebas/fase-b-preferencias.py` | 0 | Persistencia, huellas, revocación por perfil y conservación de la configuración de Node. |
| CORRECTA | `pruebas/flujo-103b.py` | 0 | Despacho, historial, UUID, reintento, propuestas y reversión con adaptador simulado correctos. |
| CORRECTA | `pruebas/mcp.py` | 1 | Correcto: MCP por stdio, puerto local, lectura actual, permisos separados y revocación. |
| CORRECTA | `pruebas/step-compartido.py` | 0 | Registro explícito, UUID estable, aislamiento, consulta y bloqueo de edición correctos. |
| CORRECTA | `pruebas/actualizador-140.py` | 0 | Instalación, segunda ejecución, migración y copias de seguridad correctas. (se ocultó el proceso «claude» de esta sesión) |
| CORRECTA | `complementos/freecad/Cotas3D/pruebas/comprobar.py` | 0 | 27 diseños, versiones antiguas, volúmenes y cuatro rechazos verificados. |
| CORRECTA | `complementos/freecad/Cotas3D/pruebas/inicializacion.py` | 0 | Orden del menú y barra de herramientas verificados. |
| CORRECTA | `pruebas/ejecutar-recetas.mjs` | 18 | termica maximo 3 |
| CORRECTA | `pruebas/esquema.cjs` | 0 | Metasquema y validación independiente Draft 2020-12 correctos. |
| CORRECTA | `pruebas/legado.mjs (1.0.8)` | 0 | El lector original 1.0.8 acepta los 19 archivos emitidos por 1.1.0. |
| CORRECTA | `pruebas/disenos-anteriores.mjs (1.1.0)` | 0 | 1.1.0 → 1.4.0: 19 archivos JSON, 19 enlaces y 19 matrices QR verificados. |
| CORRECTA | `pruebas/disenos-anteriores.mjs (1.1.4)` | 0 | 1.1.4 → 1.4.0: 19 archivos JSON, 19 enlaces y 19 matrices QR verificados. |
| CORRECTA | `pruebas/disenos-anteriores.mjs (1.2.1)` | 0 | 1.2.1 → 1.4.0: 19 archivos JSON, 19 enlaces y 19 matrices QR verificados. |
| CORRECTA | `pruebas/disenos-anteriores.mjs (1.2.4)` | 0 | 1.2.4 → 1.4.0: 19 archivos JSON, 19 enlaces y 19 matrices QR verificados. |
| CORRECTA | `pruebas/disenos-anteriores.mjs (1.3.1)` | 0 | 1.3.1 → 1.4.0: 19 archivos JSON, 19 enlaces y 19 matrices QR verificados. |
| CORRECTA | `pruebas/disenos-anteriores.mjs (1.3.6)` | 0 | 1.3.6 → 1.4.0: 19 archivos JSON, 19 enlaces y 19 matrices QR verificados. |
| CORRECTA | `pruebas/disenos-anteriores.mjs (1.3.7)` | 0 | 1.3.7 → 1.4.0: 19 archivos JSON, 19 enlaces y 19 matrices QR verificados. |
| CORRECTA | `pruebas/fase-a-freecad.py` | 80 | FreeCAD ['1', '1', '3'] · 19 /19. Fallos: [] |
| CORRECTA | `pruebas/freecad-103a.py` | 2 | FreeCAD ['1', '1', '3'] · casos 1–8, rollback, topología, UUID, revisión y modos correctos. |
| CORRECTA | `pruebas/freecad-103b.py` | 1 | Conformidad 10.3B nativa correcta. |
| CORRECTA | `pruebas/freecad-136.py` | 121 | calibre OK 2 |
| CORRECTA | `pruebas/freecad-parametricas-133.py` | 169 | termica · simulación, reversión, medida, UUID, reapertura y deshacer correctos. |
| CORRECTA | `pruebas/freecad-parametricas-135.py` | 172 | organizador · simulación, reversión, medida, UUID, reapertura y deshacer correctos. |
| CORRECTA | `pruebas/freecad-step-compartido.py` | 0 | UUID conservado, dos sólidos, 14 × 3 × 2 mm y 48 mm³. |
| CORRECTA | `pruebas/mcp-nativo-103a.py` | 2 | MCP stdio, nueve herramientas, autorización separada, sincronización y aislamiento de dos documentos nativos correctos. |
| CORRECTA | `pruebas/envio-activo-136.py` | 8 | Envío de dos contratos, destino activo sin UUID, aislamiento y aplicación correctos. |
| CORRECTA | `pruebas/aula-140.py` | 1 | Modos y migración, tres estados, corte y recuperación, menú dinámico y asistente correctos. |
| CORRECTA | `pruebas/reconocimiento-140.py` | 266 | 19/19. Identidad conservada tras guardar, cerrar y reabrir. |
| OMITIDA | `pruebas/fase-a-configurar-windows.py` | 0 | Solo en Windows. |
| OMITIDA | `pruebas/permisos-windows-140.py` | 0 | Solo en Windows. |
| MANUAL | `pruebas/taller.html` | 0 | Abrir en una ventana privada del navegador. |
| MANUAL | `pruebas/actualizacion-real.py` | 0 | python3 pruebas/actualizacion-real.py CARPETA_EDICION_ANTERIOR y abrir la dirección que muestra. |
| MANUAL | `pruebas/actualizacion-real.html` | 0 | No se abre sola. |
| MANUAL | `Claude Desktop real` | 0 | Lo ejecuta Jaime en Windows y en macOS. |
