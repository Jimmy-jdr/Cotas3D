# Cotas3D · Taller de diseño para FP

Cotas3D permite dimensionar 19 piezas paramétricas, inspeccionar sus sólidos y preparar archivos para fabricación. El alumnado trabaja en milímetros y puede conservar las cotas en JSON. [Abrir el Taller](https://jimmy-jdr.github.io/Cotas3D/)

## Publicar y actualizar el ordenador

La versión 1.3.7 se distribuye con el banco FreeCAD, el MCP, las guías de aula y un lanzador de escritorio. [Guía de publicación y actualización](PUBLICAR-1.3.7.md) · [Actualizador para Windows y macOS](intercambio/actualizar-1.3.7.html)

## Editar la pieza activa con Claude

Selecciona el documento compartido en FreeCAD y pide a Claude cambiar una cota. Las 19 plantillas admiten edición en su modalidad paramétrica. Las piezas nuevas no necesitan Node.js en el equipo de FreeCAD. [Práctica ilustrada](intercambio/edicion-1.3.6.html) · [Instalación y publicación](PUBLICAR-1.3.7.md)

## Empezar en clase

La primera vez, la app abre el **modo guiado**: elige, pon tus medidas, comprueba e imprime. Empieza por **Mi primera pieza**. El botón **Modo completo** abre todo lo demás.

En el modo completo, abre **Taller → Inicio → Abrir ejemplo**. En Inicio puedes filtrar las 19 plantillas por nivel. En móvil alterna **Cotas / Vista 3D**. Espera al sólido y compara las cotas con las medidas de la pieza. Tras la primera carga completa puedes trabajar sin red. Con conexión, las nuevas versiones se descargan automáticamente. La versión instalada figura en el pie.

## Tres prácticas para una Unidad de Trabajo (UT)

1. **Predecir las medidas.** En la placa de 3 × 2, predice el efecto de pasar de 15 a 18 mm entre centros. Confirma la cota con Intro. Contrasta tu predicción con 54 × 36 × 4 mm y explica qué dos dimensiones han variado.
2. **Interpretar un error.** Con taladro de 4 mm, escribe 3 mm de avellanado. Lee el mensaje junto al campo y el arreglo que propone. Escribe 8 mm y comprueba que vuelves a poder exportar.
3. **Del diseño al laminador.** Pulsa **Descargar para imprimir** en Diseño, ábrelo en Bambu Studio y contrasta sus medidas con las del Taller. Guarda también **Más opciones → JSON** y vuelve a cargarlo para continuar en otro equipo.

Activa **Modo ejercicio** en la cabecera para trabajar con los retos y ocultar los resultados durante la actividad.

En **Aula y descargas → Tareas** el profesor crea una tarea y la reparte con un enlace o un QR. Cada alumno recibe sus propios datos y entrega un único PDF con su diseño dentro. Si hay un límite de masa, la tarea fija con qué se calcula. En la misma página, el profesor carga las entregas o el ZIP del aula virtual, revisa la nota propuesta y descarga las notas y los comentarios. La [práctica de ejemplo para una Unidad de Trabajo (UT)](docs/practica-ut.html) trae la tarea, tres entregas ficticias y la solución.

[Crear la primera placa con IA](intercambio/ia-1.2.5.html) · [Manual PDF](docs/manual.pdf) · [Ayuda del Taller](docs/manual.html#movil) · [Qué instalar en cada equipo](intercambio/cierre-1.3.0.html) · [Pruebas de la 1.3.6](intercambio/informe-1.3.6.md) · [Historial](CHANGELOG.md) · [Publicación y comprobaciones](PUBLICAR-1.3.7.md)

© 2026 Jaime Díaz Rodríguez (Jimmy-jdr) · [CC BY-NC-ND 4.0](licenses/licencia.html) · jimmy.jdr112@gmail.com

Registro Safe Creative de Cotas3D 1.3.0 · **2612027826624**.
