# Compartir el sólido con Claude

1. Guarda la pieza enviada en un archivo FCStd y cierra FreeCAD. Descomprime Cotas3D-FreeCAD-1.3.2.zip y sustituye la carpeta Cotas3D dentro de Mod. En el Mac de Jaime está en ~/Library/Application Support/FreeCAD/v1-1/Mod/. La carpeta debe contener InitGui.py.
2. Abre FreeCAD, selecciona el banco Cotas3D y abre ese FCStd. Con el documento activo, elige Cotas3D → Compartir documento de sólidos con IA. Anota el UUID y guarda. Repetir el comando conserva el mismo UUID. Solo se ofrecen al cliente los documentos abiertos que has compartido.
3. Activa Conectar o desconectar Taller y Configurar edición IA → preguntar. Pide en Claude «Usa cotas3d-mcp, lista las piezas y mide la del UUID que te indico». Comprueba la envolvente en mm, el número de sólidos y el volumen en mm³. La caja ESP32 + DHT22 inicial debe tener tres sólidos. Cierra y reabre el FCStd y repite la medida del mismo UUID.
4. Los nuevos envíos al banco 1.3.2 se comparten automáticamente. La placa perforada conserva sus herramientas paramétricas. Para los STEP, cambia las cotas en Taller y envía el nuevo diseño. Cada nuevo envío STEP crea un documento independiente.
5. Para publicar la web, descomprime el ZIP completo, combina su contenido con la carpeta de publicación del repositorio y usa Commit y Push origin en GitHub Desktop. Tras el despliegue, comprueba v1.3.2 en Taller. La versión 1.3.1 del Taller también puede enviar al banco nuevo. El servidor MCP usa las herramientas ya configuradas.

## Pruebas

Desde la carpeta del proyecto ejecuta python3 pruebas/step-compartido.py para comprobar el adaptador simulado. Para comprobar almacenamiento y geometría nativos, abre la consola Python de FreeCAD y ejecuta import runpy seguido de runpy.run_path("/ruta/completa/pruebas/freecad-step-compartido.py"). El ensayo usa un FCStd temporal con dos sólidos de medidas conocidas.
