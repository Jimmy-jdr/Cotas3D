# Cotas3D · Taller de diseño para FP

Cotas3D permite dimensionar 19 piezas paramétricas, inspeccionar sus sólidos y preparar archivos para fabricación. El alumnado trabaja en milímetros y puede conservar las cotas en JSON. [Abrir el Taller](https://jimmy-jdr.github.io/Cotas3D/)

## Enviar a FreeCAD

El banco FreeCAD 1.3.1 recibe las 19 plantillas desde Diseño. La placa perforada conserva sus parámetros y sincronización con IA. Las demás se envían como sólidos STEP en un documento nuevo, con un objeto por sólido. Edita sus cotas en Taller y vuelve a enviarlas. [Descargar el banco](descargas/Cotas3D-FreeCAD-1.3.1.zip).

## Empezar en clase

Abre **Taller → Inicio → Abrir ejemplo**. En Inicio puedes filtrar las 19 plantillas por nivel. En móvil alterna **Cotas / Vista 3D**. Espera al sólido y compara las cotas con la envolvente. Tras la primera carga completa puedes trabajar sin red. Con conexión, las nuevas versiones se descargan automáticamente. La versión instalada figura en el pie.

## Tres prácticas para una Unidad de Trabajo (UT)

1. **Predecir la envolvente.** En la placa de 3 × 2, predice el efecto de pasar de 15 a 18 mm entre centros. Confirma la cota con Intro. Contrasta tu predicción con 54 × 36 × 4 mm y explica qué dos dimensiones han variado.
2. **Interpretar un error.** Con taladro de 4 mm, escribe 3 mm de avellanado. Lee el mensaje junto al campo. Corrige a 8 mm y comprueba que vuelves a poder exportar.
3. **Del diseño al laminador.** Descarga **3MF (Bambu)** desde Diseño, ábrelo en Bambu Studio y contrasta sus medidas con las del Taller. Guarda también **Más → JSON** y vuelve a cargarlo para continuar en otro equipo.

Activa **Modo ejercicio** en la cabecera para trabajar con los retos y ocultar los resultados durante la actividad.

[Crear la primera placa con IA](intercambio/ia-1.2.5.html) · [Manual PDF](docs/manual.pdf) · [Ayuda del Taller](docs/manual.html#movil) · [Qué instalar en cada equipo](intercambio/cierre-1.3.0.html) · [Informe 1.3.0](intercambio/informe-1.3.0.md) · [Historial](CHANGELOG.md) · [Publicación y comprobaciones](PUBLICAR-1.3.0.md)

© 2026 Jaime Díaz Rodríguez (Jimmy-jdr) · [CC BY-NC-ND 4.0](licenses/licencia.html) · jimmy.jdr112@gmail.com

Registro Safe Creative de Cotas3D 1.3.0 · **2612027826624**.
