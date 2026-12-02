# Enviar cualquier sólido a FreeCAD

1. Cierra FreeCAD. Descomprime Cotas3D-FreeCAD-1.3.1.zip. En Finder pulsa ⌘⇧G y escribe ~/Library/Application Support/FreeCAD/v1-1/Mod/. Sustituye la carpeta Cotas3D por la nueva. Comprueba que dentro está InitGui.py. Si tu instalación utiliza otro directorio Mod, sustituye el banco donde lo instalaste.
2. En GitHub Desktop abre el repositorio y la rama que publica Pages. Descomprime Cotas3D-1.3.1.zip aparte y copia su contenido donde ya está index.html, combinando carpetas. Revisa Changes, escribe «1.3.1 · Enviar los 19 sólidos a FreeCAD», pulsa Commit y Push origin.
3. Tras el despliegue, abre Taller y confirma v1.3.1 en el pie. En FreeCAD selecciona el banco Cotas3D, activa Conectar Taller y pega el código en Diseño.
4. Selecciona Caja ESP32 + DHT22 con sus valores iniciales y espera al sólido. Pulsa Enviar a FreeCAD. Debe abrirse un documento nuevo con tres sólidos. Contrasta la forma y sus medidas con Taller. Repite con otra plantilla. La placa perforada conserva la sincronización paramétrica con la IA.
5. Con un banco anterior, la web indica que debes actualizarlo para las demás piezas. Conserva el MCP actual y el ZIP registrado de la 1.3.0.

Comprobaciones reproducibles desde la carpeta de la web:
- node pruebas/solidos-envio.mjs genera un STEP para cada plantilla y verifica los cuerpos del Taller.
- node pruebas/taller-contrato.mjs prueba envío, respuesta y compatibilidad con el banco anterior mediante un receptor simulado.
- python3 pruebas/conexion-http.py comprueba el transporte local.
- node pruebas/sin-conexion.mjs verifica la caché.

La recepción y visualización en FreeCAD de escritorio se comprueban con el paso 4.
