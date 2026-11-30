# Contrato de intercambio de Cotas3D
**Subfase 9.1 · Cotas3D 1.1.0 · esquema 1 · revisión geométrica 1**

Un diseño contiene los valores necesarios para reconstruir la plantilla. El usuario conserva un solo JSON. Una aplicación que necesite dibujar la pieza debe conocer y aplicar las reglas geométricas de esa revisión.

## Archivos y puntos de entrada

| Archivo | Función |
|---|---|
| design-1.schema.json | Esquema estructural JSON Schema Draft 2020-12 con 19 alternativas discriminadas por id. Se distribuye localmente. |
| recetas.json y guia.html | Recetas, referencias al código, unidades, rangos, opciones y ejemplos de cada plantilla. Las fórmulas completas y las ramas condicionales se conservan en los generadores editables. |
| ../js/interchange.js | readDesign(texto) deserializa y valida. validateDesign(objeto) verifica reglas y devuelve el estado con la cama canónica. writeDesign(estado) produce JSON UTF-8 legible. cadInput(estado) obtiene la entrada geométrica para un adaptador. |
| base-1.0.8.json y referencias.json | Volúmenes totales y nombres medidos con el motor anterior. En la nueva edición, volumen, envolvente y validez de cada pieza nominal en posición de impresión. |
| ../ejemplos/intercambio/ y ../pruebas/ | Un diseño completo por plantilla, casos de rechazo y ensayos reproducibles. |

## Lectura, validación y escritura

1. Leer UTF-8, con o sin marca inicial BOM. El máximo de archivo es 100.000 bytes. El separador decimal JSON es el punto. Se conservan los números de doble precisión sin redondearlos a las cifras que presenta la interfaz.
2. Exigir un objeto con schema igual a 1, un id conocido y values con todos los parámetros de esa plantilla. Las opciones invisibles en el formulario también se guardan. Conservar su valor para cuando el usuario active la opción correspondiente. Los retos cotas3d-reto-1 y los historiales de calidad tienen entradas distintas en la PWA.
3. Aplicar los límites, tipos y opciones del esquema. A continuación aplicar las relaciones entre cotas, los límites de la ficha de componente y las reglas de construcción recogidas en el lector y en las recetas. Un JSON puede superar la validación estructural y tener un avellanado imposible. La validez final del sólido se comprueba en el núcleo geométrico.
4. Los diseños 1.0.8 omiten units y templateRevision. Se interpretan como mm y revisión 1. Los JSON nuevos declaran ambos campos. Una revisión o unidad explícita desconocida produce error. El lector 1.0.8 admite los campos adicionales en los archivos que mantienen el esquema 1. Las pruebas de esta entrega cubren su forma exportada y dos archivos originales.
5. Los campos auxiliares compatibles se conservan al leer y escribir. cadInput entrega exclusivamente las dimensiones y opciones declaradas, más las fichas y posiciones de la carcasa. Toda fórmula del adaptador procede de código o definiciones locales versionadas. Los datos del alumno se tratan como valores.
6. Mensajes en español. Un archivo mal formado, un reto, una plantilla desconocida y un valor fuera de dominio se distinguen antes de enviar trabajo al generador.

## Magnitudes y referencias

| Campo | Semántica |
|---|---|
| values | Dimensiones en mm excepto ángulos en grados, recuentos enteros y opciones o textos. pressure mantiene las cadenas “20” y “25” de 1.0.8. Los pasos del deslizador describen la interfaz. Se preservan los reales válidos entre los límites, incluso cuando no caen en su rejilla. |
| plate, bed | Perfil de impresora y tres longitudes X, Y, Z en mm. Para un perfil conocido prevalece su tamaño nominal, como en 1.0.8. Personalizada conserva las tres dimensiones de entrada. |
| rotation | Giro de disposición sobre la cama de 0 a 360°, independiente de los ejes locales del modelo. |
| tolerance, layer, nozzle, material | Holgura diametral global de fabricación, altura de capa, diámetro de boquilla y material. La holgura geométrica de una plantilla se lee de su propio parámetro gap cuando existe. |
| placements | Para carcasa, de 1 a 12 fichas. x e y en mm, turn en 0°, 90°, 180° o 270°. El origen de la ficha en planta es la esquina inferior izquierda antes de girarla. Conservar dimensiones medidas, conectores y taladros del archivo. |
| drawing, qualityProfile, analysis y otros campos auxiliares | Contexto de la PWA. No crean operaciones de CAD. El historial local completo de metrología se exporta por separado desde Calidad. |

El motor usa ejes cartesianos y Z como altura de impresión. Cada plantilla fija su propio origen y plano de boceto. Un soporte puede tener coordenadas negativas. Las cajas se evalúan por pieza en el sistema de referencia correspondiente. Antes de comparar un ensamblaje, aplicar la transformación acordada a un sistema común.

## Implementación posterior de adaptadores

El adaptador recibe id de plantilla, revisión, unidades, parámetros y fichas. Selecciona la receta del par (id, revisión), convierte las unidades una sola vez en su frontera, crea un documento, asigna nombres estables, vincula cotas y operaciones y comprueba la regeneración. Si la receta falla debe conservarse el documento de partida y comunicarse la operación que falló. La salida nativa y las pruebas de persistencia pertenecen a las subfases 9.2–9.5.

| CAD | Longitud para llamadas numéricas | Estrategia prevista |
|---|---|---|
| Autodesk Fusion, Diseño | cm = mm / 10 | Parámetros con unidades explícitas, bocetos restringidos e historial. Para un conjunto en un único F3D, componentes internos en diseño híbrido. |
| SOLIDWORKS de escritorio | m = mm / 1000, salvo indicación específica de API | Variables globales, ecuaciones, operaciones y documentos de pieza referenciados por el ensamblaje. |
| FreeCAD | mm en geometría; usar cantidades explícitas al asignar unidades | Hoja de parámetros con alias, expresiones de Sketcher y operaciones de Part Design. |

Los ángulos de API que requieran radianes se obtienen multiplicando grados por π/180. Convertir también superficies y volúmenes con el factor elevado a 2 o 3. La matriz de aceptación contiene 19 plantillas × 3 programas. En 1.1.0 las 57 celdas están pendientes de implementación y ensayo nativo.

## Variantes y ampliaciones

Para una plantilla nueva se declara un id estable con sus campos en el registro de plantillas, se añade la geometría y su receta, se verifican las reglas cruzadas, se genera el esquema y el ejemplo, y se compara el resultado con su referencia. Un cambio incompatible de significado geométrico requiere una revisión explícita y conservar la lectura de la anterior. Texto tipográfico, dentado discretizado y cambios de número de piezas se ensayarán independientemente. Para los conjuntos se documentan posición local, colocación en cama y montaje. Las transformaciones de montaje pendientes de cada adaptador no se infieren de la posición en cama.

## Referencias

- [JSON Schema 2020-12, especificación](https://json-schema.org/draft/2020-12)
- [Autodesk, unidades internas de Fusion](https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/files/Units_UM.htm) y [tipos de diseño](https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/files/DesignIntent_UM.htm)
- [SOLIDWORKS, unidades de la API](https://help.solidworks.com/2021/english/api/sldworksapiprogguide/Overview/Units.htm)
- [FreeCAD, expresiones nativas](https://github.com/FreeCAD/FreeCAD-documentation/blob/main/wiki/Expressions.md)
- [UNE-EN ISO 129-1:2019](https://tienda.aenor.com/p/norma-une-en-iso-129-1-2019-n0062750) y [modificación A1:2021](https://tienda.aenor.com/p/norma-une-en-iso-129-1-2019-a1-2021-n0065175), presentación de dimensiones y tolerancias. [ISO 1101:2017](https://www.iso.org/standard/66777.html), especificaciones geométricas. Los límites de comparación digital de esta entrega son criterios de ensayo del proyecto.

© 2026 Jaime Díaz Rodríguez (Jimmy-jdr) · CC BY-NC-ND 4.0. Se conservan los avisos y licencias de terceros en licenses/.
