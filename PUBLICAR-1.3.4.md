# Usar en Claude el documento activo de FreeCAD

Esta entrega es acumulativa. Puedes probar la selección de pieza en tu Mac antes de publicar la web.

1. Guarda los documentos y cierra FreeCAD y Claude Desktop (⌘Q). Descomprime descargas/Cotas3D-FreeCAD-1.3.4.zip. En Finder pulsa ⌘⇧G, abre ~/Library/Application Support/FreeCAD/v1-1/Mod/ y sustituye la carpeta Cotas3D. Debe quedar Mod/Cotas3D/InitGui.py.
2. Si Claude usa el servidor incluido en esa carpeta, la actualización del banco ya incluye ambos componentes. Si Claude apunta a otra carpeta, descomprime descargas/Cotas3D-MCP-1.3.4.zip allí. Conserva la configuración que ya funcionaba.
3. Abre FreeCAD y dos documentos compartidos. Puedes usar tu caja STEP guardada con UUID y una arandela. Para compartir un documento compatible ya abierto, elige Cotas3D → Compartir documento de sólidos con IA y guarda. Activa Conectar o desconectar Taller y Configurar edición IA → preguntar.
4. Selecciona la pestaña de la caja en FreeCAD. Abre Claude y pide «Mide esta pieza en FreeCAD y dime su nombre». Vuelve a FreeCAD, selecciona la pestaña de la arandela y repite la frase. Cada respuesta debe identificar el documento correspondiente. Si seleccionas un documento sin compartir, el banco indica que debes seleccionar uno compartido.
5. Con un modelo paramétrico activo pide simular un cambio. Selecciona otro documento y pide «Aplica esa simulación a esta pieza». El banco debe rechazar el cruce de documentos. Para aplicar el cambio original, vuelve a su pestaña. Las órdenes que señalan explícitamente una pieza conservan ese destino.

Las 19 plantillas admiten reconocimiento cuando están abiertas como documentos compartidos. Cada pestaña identifica un documento completo, incluidos sus cuerpos. La edición de parámetros está disponible para placa perforada, arandela y caja ESP32 + DHT22 sin grabado cuando se han enviado como modelos paramétricos. Los STEP compartidos conservan las funciones de consulta, medida y guardado.

Prueba reproducible: desde la carpeta descomprimida, ejecuta `python3 pruebas/documento-activo.py`. El ensayo utiliza el servidor MCP y el adaptador de la entrega con documentos simulados. La comprobación de las pestañas reales está descrita en los pasos 3–5.

## Publicar más adelante

Selecciona en GitHub Desktop el repositorio y la rama que publica Pages. Abre Repository → Show in Finder. Combina el contenido del ZIP completo con la carpeta que ya contiene el index.html publicado. Revisa Changes, pulsa Commit y Push origin. Cuando termine el despliegue, comprueba v1.3.4 en el pie. La obra registrada conserva la referencia de la edición 1.3.0.
