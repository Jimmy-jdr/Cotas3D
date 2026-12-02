# Cotas3D 1.2.4 · Fase 10.3A

**Entrega acumulativa del 2 de diciembre de 2026.** Contiene el Taller, el banco Cotas3D de FreeCAD, el servidor común MCP, el configurador de Claude Desktop y las mejoras de las versiones 1.2.2 y 1.2.3. La edición por IA admite la plantilla Placa perforada. Las otras 18 plantillas conservan sus usos anteriores.

## Resultado de conformidad

| Caso | Resultado medido o comprobado |
|---|---|
| 1 · Medir | Envolvente 45 × 30 × 4 mm y seis taladros. |
| 2 · Paso 18 | Simulación sin editar el CAD. Aplicación con seis taladros y envolvente 54 × 36 × 4 mm. |
| 3 · Cuatro columnas | 72 × 36 × 4 mm y ocho taladros. |
| 4 · Avellanado 3 | regla_incumplida. El taladro mide 4 mm. El sólido conservó las medidas anteriores. |
| 5 · Paso 500 | fuera_de_rango. La plantilla usa el intervalo de 5 a 35 mm. |
| 6 · Deshacer | 54 × 36 × 4 mm y seis taladros. |
| 7 · FCStd | Archivo guardado, documento cerrado y reabierto con el mismo UUID y las cotas nativas. Medida posterior de 54 × 36 × 4 mm. |
| 8 · Dos piezas | Se modificó únicamente la segunda placa. Primera de 54 × 36 × 4 mm y segunda de 45 × 30 × 5 mm. |

Se ejecutaron los ocho casos sobre documentos reales con el núcleo FreeCAD **1.0.0 en Linux**, sin interfaz gráfica. El ensayo adicional conectó un proceso MCP por STDIO, el puerto local, la cola de FreeCAD y dos documentos nativos. Se midieron los tres ejes del B-rep y se contaron los centros de los bordes circulares de salida. Se comparó la envolvente con la prevista a 0,01 mm y se ejecutaron también las verificaciones geométricas más estrictas heredadas del banco.

Se inyectó un fallo dentro de una transacción: al abortar se recuperaron las cotas y la geometría previas. También se ensayaron la caducidad de una simulación por revisión, el rechazo de UUID cruzados y de versiones desconocidas, el paso a una sola fila y columna sin avellanado, su reconstrucción y los dos modos docentes. El modo preguntar rechaza supuestos declarados. La interpretación que haga cada modelo de una frase del alumno se comprueba por separado en el cliente elegido.

## Repetir y publicar

- [Publicación desde GitHub Desktop](../PUBLICAR-1.2.4.md) y [manual PDF](../docs/manual.pdf), páginas 20 y 21.
- [Guía ilustrada del cliente y batería completa](ia-1.2.4.html). Repite las ocho órdenes en tu equipo para comprobar el cliente, los permisos del sistema y la conexión desde el dominio publicado. Se verificó el cliente de prueba STDIO. Queda por comprobar la interfaz de Claude Desktop y sus diálogos de autorización en Windows y macOS.
- Para repetir la prueba nativa individual desde la consola Python de FreeCAD, localiza el archivo **pruebas/freecad-103a.py** del ZIP completo y ejecuta `import runpy; runpy.run_path(r"RUTA_COMPLETA_AL_ARCHIVO", run_name="__main__")`. Crea y cierra únicamente sus documentos y usa una carpeta temporal.
- La prueba de transporte nativo es **pruebas/mcp-nativo-103a.py**. Se ejecuta con el intérprete Python del sistema que carga los módulos de FreeCAD y PySide, desde la raíz de la entrega. El cliente usa un puerto aleatorio y una autorización temporal.
- [Prueba del Taller](../pruebas/taller.html). En WebKitGTK se probó a 375 × 812 y 960 × 812, incluyendo asociación del UUID, recuperación de cotas, edición, exportaciones y apertura del enlace. La prueba web utiliza un adaptador simulado para no editar los documentos del docente.
- Migración directa desde la **1.2.1** probada en WebKitGTK. Tras reabrir, la placa conservó el paso de 18 mm. Se probaron descarga interrumpida, espera con una edición pendiente, dos vistas abiertas y reapertura sin red. Para repetirla: `python3 pruebas/actualizacion-real.py "ruta a la 1.2.1"`.
- Geometría e intercambio: 19 plantillas, 38 extremos geométricos, 54 casos por cuerpo, 444 entradas numéricas inválidas, diseños históricos y contratos de los complementos. Los nuevos paquetes FreeCAD y MCP se distribuyen junto a las descargas anteriores.

El catálogo de 10.3A tiene nueve herramientas. **estado_conexion** y **listar_piezas** son operaciones de descubrimiento sobre el adaptador. Las otras siete exigen **pieza_id**. Los casos 9 y 10 corresponden a **crear_pieza**, previsto para 10.3B.
