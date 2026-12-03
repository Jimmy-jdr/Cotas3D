# Cotas3D 1.3.5 · Instalación y publicación

El ZIP es acumulativo. Puedes probar esta versión en FreeCAD y guardar el paquete hasta que quieras publicar.

1. Guarda los documentos y cierra FreeCAD y Claude Desktop con ⌘Q. Descomprime descargas/Cotas3D-FreeCAD-1.3.5.zip. En Finder pulsa ⌘⇧G, abre ~/Library/Application Support/FreeCAD/v1-1/Mod/ y sustituye la carpeta Cotas3D. Debe quedar Mod/Cotas3D/InitGui.py.
2. Si Claude apunta al servidor de esa carpeta, vuelve a abrirlo para cargar el catálogo nuevo. Si apunta a otra carpeta, descomprime el ZIP MCP 1.3.5 en esa instalación. Conserva el nombre y la ruta que ya utilizabas.
3. Sigue la [prueba ilustrada del casquillo y el organizador](intercambio/edicion-1.3.5.html). Puedes utilizar directamente los JSON de ejemplos/intercambio sin publicar la web. El UUID se registra automáticamente al usar Compartir documento de sólidos con IA sobre el modelo nativo.
4. Cuando quieras publicar, selecciona el repositorio y la rama de Pages en GitHub Desktop. Abre Repository → Show in Finder. Descomprime el ZIP completo en otra carpeta y copia el contenido que está junto a index.html sobre el sitio existente. Combina carpetas y conserva los archivos del repositorio. Revisa Changes y pulsa Commit y Push origin.
5. Tras el despliegue, comprueba v1.3.5 en el pie. Activa la conexión con FreeCAD, abre el organizador en Diseño y pulsa Enviar a FreeCAD. Pide en Claude cambiar a cuatro columnas y comprueba la sincronización en Taller. Mantén archivada la edición 1.3.0 registrada.
