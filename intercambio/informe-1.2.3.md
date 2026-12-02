# Cotas3D 1.2.3 · Informe de entrega

**2 de diciembre de 2026.** La entrega reúne U3, U6, U7 y U8 e incluye las mejoras de la 1.2.2. Se puede publicar directamente sobre la 1.2.1.

![Tres capturas del Taller con el catálogo, el visor de una placa y la conexión a FreeCAD](taller-movil-1.2.3.png)

| Qué probar | Resultado esperado |
|---|---|
| En un móvil, abrir Inicio y seleccionar Nivel 2 | La primera tarjeta se ve sin desplazarse. Aparecen solo las plantillas de nivel 2. Todos recupera las 19. |
| Abrir ejemplo, cambiar el paso de 15 a 18 mm y confirmar | La envolvente de la placa pasa de 45 × 30 × 4 a 54 × 36 × 4 mm. Vista 3D enseña el sólido y Cotas recupera el campo editado. En escritorio se ven ambos paneles a la vez. |
| Usar los cuatro pasos | Elegir devuelve al catálogo. Dimensionar lleva al formulario. Comprobar abre los cálculos de Ingeniería. Fabricar o enviar permite elegir Fabricación, Exportar o FreeCAD. |
| Abrir la web publicada en el mismo ordenador que FreeCAD | En el banco Cotas3D activa **Conectar o desconectar Taller**. Pulsa el indicador de la cabecera y pega el código. Debe pasar a **Conectado**, incluso si cierras el panel. Desactiva la conexión en el banco y espera al siguiente sondeo. Debe volver a **Sin conexión**. |
| Seleccionar una plantilla distinta de Placa perforada | El panel explica la compatibilidad y desactiva el envío directo. Los formatos de exportación siguen disponibles para diseños válidos. |
| Abrir en el dispositivo del alumno | Instalar aplicación se ofrece al recibir la señal del navegador. La aplicación instalada oculta el botón. En iPhone, la instalación manual se describe en el manual. |

## Resultados reproducibles

- **Navegador.** Se ejecutó la [prueba del Taller](../pruebas/taller.html) en WebKitGTK con ventanas de diseño de 375 × 812 y 960 × 812. Pasaron filtro por los cuatro niveles, visibilidad de la primera tarjeta, navegación, recuperación del foco, envolvente, modo ejercicio, errores de cotas, cinco exportaciones, enlace compartido, QR y Deshacer. La prueba simula el evento de instalación del navegador y comprueba que la petición se consume una sola vez. Las capturas superiores corresponden a la aplicación real.
- **Migración.** En WebKitGTK se instaló primero la edición 1.2.1 y se guardó una placa con paso de 18 mm. Tras servir directamente la 1.2.3, se conservó la envolvente de 54 × 36 × 4 mm al reabrir. También se ensayaron una descarga incompleta, una actualización con dos vistas abiertas y la regeneración sin servicio de archivos. Se puede repetir con Python 3 mediante `python3 pruebas/actualizacion-real.py "ruta a la carpeta de la 1.2.1"`.
- **Geometría e intercambio.** Pasaron 54 casos comparados por cuerpo, 38 extremos geométricos, los 19 recorridos de lectura y escritura JSON y 444 entradas numéricas inválidas. Se comprobó la compatibilidad con el lector original 1.0.8 y con los ejemplos y complementos distribuidos.
- **Conexión.** `node pruebas/conectividad.mjs` verifica el indicador con respuestas simuladas de sesión válida y caducada y con el panel cerrado. `python3 pruebas/conexion-local.py` verifica el protocolo por TCP local con un documento simulado. La comprobación de extremo a extremo desde el dominio publicado hasta el FreeCAD del aula está descrita en la cuarta fila y en la [guía ilustrada](../docs/manual.html#movil).
- **Accesibilidad.** Se comprobaron etiquetas, errores asociados a campos, estado seleccionado de los paneles, foco recuperable, manejo de Más con Escape, dimensiones de los controles y ausencia de desbordamiento de la barra inferior. El estado de FreeCAD se expresa con texto. La revisión móvil usó una ventana de navegador en Linux. La instalación nativa y la experiencia con teclado virtual requieren la comprobación en el teléfono del aula.

[Guía de publicación](../PUBLICAR-1.2.3.md) · [Manual PDF](../docs/manual.pdf) · [Documentación del evento de instalación](https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeinstallprompt_event)
