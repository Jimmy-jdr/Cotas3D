# Cotas3D 1.3.3 · Entrega acumulativa para probar y conservar

Puedes guardar este ZIP hasta que decidas publicar. Incluye la 1.3.2 y las descargas anteriores. El registro 2612027826624 corresponde a la obra 1.3.0.

## Comprobar antes de publicar

1. Guarda una copia de tu diseño original en JSON. Instala el banco y servidor 1.3.3 como indica la [guía ilustrada](intercambio/edicion-1.3.3.html). En un equipo con el servidor incluido en Mod/Cotas3D basta sustituir la carpeta del banco con Claude y FreeCAD cerrados.
2. **Prueba local sin publicar y sin programar.** Abre FreeCAD, selecciona el banco Cotas3D y elige **Cotas3D → Importar diseño Cotas3D**. Abre tu JSON original o el archivo **ejemplos/intercambio/termica.json** del ZIP completo. Con ese documento activo pulsa **Cotas3D → Compartir documento de sólidos con IA** y guarda el FCStd. El banco reconoce su hoja de parámetros y conserva el modelo editable. Repite con **ejemplos/intercambio/arandela.json**. Activa **Conectar o desconectar Taller** y **Configurar edición IA → preguntar**. En Claude, solicita listar las piezas y usa el UUID del modelo que quieres editar.
3. Sigue las órdenes de la guía. Para ejecutar la batería nativa automáticamente con documentos temporales, utiliza en la consola `import runpy; runpy.run_path(r"/ruta/a/Cotas3D/pruebas/freecad-parametricas-133.py")`. Esta prueba incluye un fallo inducido dentro de la transacción y la reapertura del archivo.
4. La sincronización de extremo a extremo desde el navegador requiere servir el Taller 1.3.3 en el origen oficial autorizado. Antes de publicar puedes probar desde FreeCAD como se indica arriba. Para seguir usando un FCStd STEP anterior, mantenlo como referencia y genera el modelo editable a partir del diseño del Taller o de su JSON.

## Publicación cuando decidas hacerlo

En GitHub Desktop selecciona Cotas3D y la rama que publica Pages. Abre Repository → Show in Finder. Descomprime el ZIP en otra carpeta y copia los archivos que están junto a index.html sobre la carpeta que ya sirve el sitio. Combina las carpetas y conserva los archivos del repositorio. Revisa Changes, pulsa Commit y luego Push origin. Espera al despliegue. Abre el Taller con conexión y comprueba v1.3.3. Si esperas a una entrega posterior acumulativa podrás subir esa entrega directamente.

## Alcance de las pruebas

El ensayo `node pruebas/parametricas-133.mjs` compara seis configuraciones con el motor OpenCascade distribuido. Verifica los tres ejes de la envolvente y de cada cuerpo con tolerancia de 0,01 mm. Incluye despacho simulado, revisión, deshacer y validaciones. `node pruebas/taller-contrato.mjs` comprueba la selección de transporte y lectura posterior con receptor simulado. La ejecución nativa de FreeCAD en este entorno macOS se detuvo al cargar Qt. Las funciones de FreeCAD, Claude Desktop y la sincronización con el dominio publicado quedan para validación en el puesto.
