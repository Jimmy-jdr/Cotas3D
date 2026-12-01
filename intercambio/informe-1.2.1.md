# Fase 10.2 · Informe de comprobación

El servidor MCP usa JSON-RPC por stdio. El cliente inicia el proceso Python local. La herramienta consultar_placa_freecad consulta GET /consulta en 127.0.0.1:49321; el hilo gráfico de FreeCAD lee el documento compartido de la sesión. Las cotas lineales y la envolvente están en mm, el volumen en mm³. La propiedad valido procede de Shape.isValid(). La autorización de lectura es independiente de la clave de edición de Taller. Se guarda temporalmente en el perfil del usuario al habilitar consultas IA. El servidor escucha solo en loopback. Las aplicaciones ejecutadas bajo esa cuenta pueden acceder al permiso mientras esté activo.

## Comprobaciones reproducibles

Desde la raíz del proyecto con Python 3 y Node.js:
- python3 pruebas/mcp.py: cliente por stdio, servicio HTTP real en puerto de prueba, documento simulado. Comprueba herramienta disponible, medidas tras una edición simulada, documento cerrado, rechazo de edición con clave de lectura, origen, clave caducada y revocación.
- python3 pruebas/conexion-local.py: edición, reversión y segundo envío con documento simulado; compara exactamente las envolventes de referencia para esos datos enteros.
- python3 pruebas/conexion-http.py: autorización, método, origen, formato y tamaño de los envíos.
- node pruebas/conectividad.mjs: estados de la interfaz y recuperación en la pestaña con respuestas simuladas.
- node pruebas/taller-actualizacion.mjs y node pruebas/sin-conexion.mjs: actualización y acceso offline a los recursos en caché simulada.

## Ensayo real y pendientes

El propietario confirmó creación y actualización de la placa con FreeCAD 1.1.4 en macOS y la PWA 1.2.0 instalada desde Chrome. La nueva lectura MCP de la versión 1.2.1 requiere aceptación con un cliente de IA y FreeCAD reales. Seguir intercambio/mcp.html. Comparar ambos pasos y la envolvente con tolerancia absoluta de 0,001 mm para el ensayo manual, coherente con la presentación a tres decimales. Comparar el volumen devuelto con el mostrado por Taller para el mismo documento con 0,001 mm³ de margen por redondeo. La prueba compara dos lecturas del mismo sólido; la comprobación geométrica independiente se documenta en las pruebas de la placa anteriores. Pendiente comprobar persistencia nativa y compatibilidad en Safari, Windows y Linux para esta versión. Fusion y SOLIDWORKS conservan sus importadores JSON.

El intento de cargar el núcleo FreeCAD instalado desde el intérprete incluido terminó durante la detección de NEON en Qt, antes de crear un documento. La prueba automática de consulta usa por ello un documento simulado.
