# Historial de la entrega inicial

Para el estado actual consulte VALIDACION-1.1.4.md y compatibilidad.html.

# Cotas3D 1.1.3 · Informe de FreeCAD

## Alcance

El banco 1.0.0 interpreta localmente el contrato de diseño 1 con revisión geométrica 1. Acepta diseños 1.0.8 que omiten units y templateRevision. Valida UTF-8, tamaño, campos, números finitos, dimensiones, unidades, ajustes de impresión y relaciones entre cotas antes de crear un documento. La orientación de impresión pertenece a la cama, mientras la pieza conserva los ejes XYZ del diseño. Si falla la construcción, el importador cierra su documento nuevo.

| Plantilla | Geometría y relaciones | Volumen nominal (mm³) |
|---|---|---:|
| Viga | Rectángulo situado desde el origen, largo × ancho × altura | 24 000 |
| Casquillo | Perfil anular, diámetros concéntricos y extrusión | 4 222,300526 |
| Arandela | Perfil anular y altura independiente | 703,716754 |
| Distanciador hexagonal | Caras paralelas al eje Y, entrecaras F, radio circunscrito F/√3 y taladro centrado | 1 157,199891 |
| Placa | Base de columnas·paso por filas·paso, taladro pasante, avellanado de 90° si D>d, matrices activas | 4 897,345175 |

La placa tiene centros en ((i+½)·paso, (j+½)·paso). Para radios r=d/2 y R=D/2 y asiento de profundidad z=R−r, el volumen retirado en cada centro es πr²(h−z)+πz(R²+Rr+r²)/3. La altura del plano de taladros depende de la altura de la base. El primer y el último centro de una matriz se separan (n−1)·paso. La hoja Parametros guarda las longitudes con mm y los recuentos sin unidad. Las entidades de Sketcher reciben restricciones y expresiones. El cuerpo termina en Pad, Hole, LinearPattern o MultiTransform según el modelo. El archivo FCStd contiene operaciones estándar y expresiones sin objetos proxy que dependan del complemento.

Un cambio que crea o elimina una dirección de matriz o el avellanado requiere volver a importar (incluido pasar entre 1 y 2 instancias). Las 14 plantillas restantes, los ensamblajes y sus posiciones quedan fuera de esta entrega. Las cinco plantillas contienen un solo sólido. Las condiciones del JSON se validan al importar y al usar Comprobar pieza actual; la edición directa de la hoja de FreeCAD permite valores que el usuario deberá corregir.

## Pruebas y estado

| Prueba | Resultado |
|---|---|
| Lector Python del complemento | 8 ejemplos + 10 extremos, los mismos 18 diseños con campos de versión antiguos, comprobación del volumen calculado y rechazo de 4 archivos incorrectos. Ejecutado. |
| Geometría original | Ejecutado en el motor OpenCascade de la PWA. Un sólido válido por cada uno de los 18 casos, con volumen contrastado mediante fórmulas independientes. Volúmenes y envolventes guardados en pruebas/medidas-pwa.json. |
| FreeCAD real | El paquete del Mac identifica FreeCAD 1.1.4 ARM64. El arranque del motor desde la sesión se interrumpe en Qt 6.8.3 durante la detección de NEON, antes de crear un documento. Sin resultados nativos certificados. |
| Ensayo preparado en FreeCAD | 18 importaciones, comprobación de solver, topología, medidas y volumen, edición de parámetros, guardado FCStd, cierre, reapertura y segunda edición. Pendiente en Windows, macOS y Linux. |
| Instalación y distribución | Importación local diseñada para FreeCAD 1.1.x de escritorio, documentación y metadatos incluidos. Instalación, icono, persistencia al reiniciar, retirada, catálogo Addon Manager y descarga desde el sitio publicado pendientes de verificación. |

La prueba nativa exige un croquis completamente definido, un sólido válido y ninguna operación con estado Invalid. Contrasta los límites de la envolvente y en la placa los centros, diámetros y profundidad del asiento. Usa 0,001 mm para dimensiones y el mayor de 0,01 mm³ y 10⁻⁵ × volumen para volumen. El margen lineal es inferior a una centésima y superior al redondeo de estas referencias digitales. El mínimo absoluto de volumen cubre piezas pequeñas y el relativo escala con su tamaño. Se trata de tolerancias de comparación de modelos. La ficha de UNE-EN ISO 129-1 se usa para la representación de dimensiones; no establece estos umbrales de software.

## Repetición

1. Desde el banco Cotas3D sigue Guia.html. Prueba los ocho ejemplos y los diez límites con el comando de ensayo. Guarda el informe resultados.json, la versión y el sistema. Las alturas extremas son 1 y 70 mm para las piezas anulares y el hexágono, el largo de viga 20 y 300 mm y las columnas de placa 1 y 6. Comprueba también las tres disposiciones unitarias del paquete.
2. Prueba desde el botón los cuatro JSON de pruebas/invalidos y una plantilla omitida. Verifica los avisos y que el documento abierto conserva sus datos. En una placa válida modifica un diámetro hasta invadir un agujero vecino; ejecuta Comprobar pieza actual, deshaz el cambio y recalcula.
3. Reabre una pieza con el banco desinstalado, cambia una cota y comprueba su regeneración en Part Design. Registra por separado este resultado, el de instalación y la carga del botón.
4. En mantenimiento, desde la raíz de la PWA ejecuta node pruebas/freecad.mjs y python3 complementos/freecad/Cotas3D/pruebas/comprobar.py. El primer ensayo usa el motor entregado con la PWA. Sólo usa --registrar para regenerar intencionadamente las referencias.

## Arquitectura y distribución

InitGui.py registra el banco y los comandos. cotas3d_fc/contrato.py y design-1.schema.json describen el intercambio. modelo.py implementa las recetas, enlaces y comprobaciones. interfaz.py gestiona la selección de archivo y presenta los errores. ensayo.py ejecuta las pruebas dentro de FreeCAD. Para ampliar el catálogo, añade una receta y su verificación geométrica, declara la plantilla admitida en el lector e incorpora sus referencias y casos de regeneración. La PWA sirve el ZIP desde descargas, con código editable bajo complementos/freecad/Cotas3D. Su publicación en Jimmy-jdr/Cotas3D queda en manos del titular. Para solicitar la inclusión en Addon Manager, la distribución del banco debe exponer package.xml e InitGui.py desde una ubicación de repositorio que entienda el catálogo. El registro oficial es independiente de GitHub Pages.

## Fuentes

- [FreeCAD · distribuciones de escritorio](https://www.freecad.org/downloads.php?lang=es_ES).
- [Creación de bancos de trabajo](https://github.com/FreeCAD/FreeCAD-documentation/blob/main/wiki/Workbench_creation.md) e [instalación](https://github.com/FreeCAD/FreeCAD-documentation/blob/main/wiki/How_to_install_additional_workbenches.md).
- [Hoja de cálculo](https://github.com/FreeCAD/FreeCAD-documentation/blob/main/wiki/Spreadsheet_Workbench.md) y [expresiones](https://github.com/FreeCAD/FreeCAD-documentation/blob/main/wiki/Expressions.md).
- [Pruebas oficiales de Part Design](https://github.com/FreeCAD/FreeCAD/tree/main/src/Mod/PartDesign/PartDesignTests). Se consultaron además los ejemplos TestHole.py, TestLinearPattern.py y TestMultiTransform.py de la distribución local 1.1.4.
- [Catálogo de complementos](https://github.com/FreeCAD/FreeCAD-addons).
- [UNE-EN ISO 129-1:2019/A1:2021, ficha de representación de cotas y tolerancias](https://tienda.aenor.com/p/norma-une-en-iso-129-1-2019-a1-2021-n0065175).

© 2026 Jaime Díaz Rodríguez (Jimmy-jdr) · Proyecto personal e independiente · CC BY-NC-ND 4.0.
