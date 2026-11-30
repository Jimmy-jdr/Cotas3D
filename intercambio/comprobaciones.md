# Cotas3D 1.1.0 · Informe de la subfase 9.1

**Resultado.** Los 19 diseños nominales se reconstruyen con los mismos nombres de pieza y volúmenes totales que en el motor distribuido con 1.0.8. Los 32 objetos nominales contienen un sólido cada uno y superan la comprobación de validez de OpenCascade. La entrega cubre el intercambio dentro de Cotas3D. La reconstrucción y la persistencia en los tres CAD de escritorio quedan para sus correspondientes subfases.

**Base utilizada.** Copia de Cotas3D-1.0.8.zip, 10.030.804 bytes, SHA-256 86c16b67bad92b02c74089bdf4607e79a92b7e9fda1ccddf5ebe908030896d05. La versión y el tamaño coinciden con la referencia aportada. La identidad byte a byte con la segunda copia denominada Cotas3D-1.0.8(1).zip no se verificó. Se conservaron los generadores de geometría y el WASM del paquete original.

| Evidencia | Método y resultado |
|---|---|
| Formato | Metasquema Draft 2020-12 y validación independiente con Ajv 8.20.0. Aceptados los 19 ejemplos, las 19 variantes sin units ni templateRevision y los dos ejemplos legados. Rechazados retos, unidades incompatibles, recuento fraccionario y versión desconocida. |
| Ida y vuelta | Serialización, lectura, selección de campos para CAD, preservación de medidas personalizadas, ajustes y campos auxiliares. Los 19 archivos exportados también fueron aceptados por la función de lectura original 1.0.8, ejecutada sin interfaz gráfica. |
| Entradas erróneas | 444 mutaciones numéricas inválidas, falta de parámetros, opciones desconocidas, tamaño, sintaxis, revisiones, retos, posiciones y relaciones incompatibles. Incluye ejemplos reproducibles en pruebas/invalidos. El caso de avellanado pasa el esquema estructural y falla en la comprobación relacional prevista. |
| Volumen, envolvente y topología | Motor de distribución ejecutado en Node con sus propios archivos JS, WASM y fuente. Para cada pieza se guardaron volumen B-rep en mm³, caja envolvente en mm, conteo de sólidos y resultado de BRepCheck_Analyzer. Los 19 volúmenes globales coinciden con el motor anterior dentro de 0,000001 mm³. El total de cada diseño coincide con la suma de sus partes. |
| Extremos geométricos | 38 construcciones adicionales, dos valores límite válidos de un parámetro por plantilla. Se comprueban el conteo por pieza, la validez y el volumen positivo. Se probaron ambos diseños ESP32 de ejemplo originales. Este muestreo deja combinaciones de opciones y límites por ensayar. |
| Verificación matemática | Volúmenes de viga, casquillo y hexágono. En placa, cinco combinaciones con paso 15, 20 o 35 mm, matrices de una fila o columna y avellanado de profundidad cero. Se verificaron las envolventes y el volumen por sustracción de cilindro y tronco de cono. |
| Regresión existente | Superadas las pruebas distribuidas de las fases 2, 4 y 7. Se ejecutó una exportación STEP real de la caja térmica y se comprobó su cabecera ISO-10303-21. El ensayo original independiente test-phase6.mjs y la recompilación limpia con npm quedan pendientes en un entorno con las dependencias instaladas. |
| Distribución y offline | Se ejercitaron los eventos de instalación, activación y petición del service worker en una simulación local: descarga inicial, eliminación de caché 1.0.8, conservación de otra caché y lectura de todos los recursos con red desactivada. Revisados el contenido del ZIP, las cinco áreas y los vínculos locales de la guía. |
| Manual | 11 páginas. Revisión visual del PDF rasterizado y comprobación de la página de intercambio, el índice y la versión. |

## Referencia para el aula

Con la placa nominal de tres columnas, dos filas, paso de 15 mm, diámetro de taladro de 4 mm, diámetro de asiento de 8 mm y espesor de 4 mm, la caja envolvente mide 45 × 30 × 4 mm. El volumen medido es 4.897,345175 mm³. El primer centro se encuentra en (7,5; 7,5) mm. El avellanado tiene una profundidad de 2 mm. A un paso de 20 mm, el primer centro queda en (10; 10) y la placa mide 60 × 40 × 4 mm. Los centros son posiciones calculadas de la receta; esta fase verifica numéricamente la envolvente y el volumen.

## Umbrales

La referencia nominal utiliza el sólido B-rep anterior al giro de cama. Límites propuestos para una futura comparación entre núcleos: 0,001 mm por coordenada o dimensión, 0,001° por ángulo y, para el volumen de cada pieza, el mayor de 0,01 mm³ y 0,00001 veces el volumen de referencia. La parte absoluta cubre piezas pequeñas y la relativa crece con su tamaño. El ensayo de regresión entre dos ejecuciones del mismo motor emplea una tolerancia más estricta para el volumen total. Los umbrales digitales quedan sujetos a calibración en cada CAD. El ajuste del mallado de visualización de 0,045 mm y la holgura de impresión tienen otros usos.

## Cómo reproducir las pruebas

Desde la raíz extraída, con Node moderno con fetch y Blob (en esta entrega se usó Node 26.13.0):

1. Ejecutar `node pruebas/intercambio.mjs` para leer y reescribir ejemplos y examinar entradas inválidas.
2. Ejecutar `node pruebas/geometria.mjs` para medir los cuerpos con el motor publicado y confrontarlos con ambas referencias. La opción de mantenimiento `--registrar` reemplaza la referencia por pieza. Reservarla para una revisión deliberada de la geometría.
3. Ejecutar `node pruebas/sin-conexion.mjs` para simular el funcionamiento de caché. Ejecutar también `node test-phase2.mjs`, `node test-phase4.mjs` y `node test-phase7.mjs`.
4. Si está disponible Ajv 8, ejecutar `node pruebas/esquema.cjs`. Admite la ruta al módulo ajv/dist/2020 como argumento opcional. Para comprobar la lectura inversa, ejecutar `node pruebas/legado.mjs RUTA_A_LA_1.0.8_DESCOMPRIMIDA`.
5. Para regenerar la documentación de datos desde las fuentes, ejecutar `node scripts/contract.mjs`, `node scripts/guide.mjs` y por último `node scripts/cache.mjs`.

## Comprobaciones pendientes en dispositivos y CAD

- En la publicación de prueba o tras subir el ZIP, abrir la PWA en Safari de iPhone, Chrome de Android y un navegador de PC. Comprobar instalación, actualización desde 1.0.8, acceso a las cinco áreas y lectura sin conexión. Verificar la descarga mediante el diálogo nativo del sistema. La simulación no ejecuta un navegador gráfico.
- Con la placa de ejemplo, descargar STEP, STL, 3MF, JSON y ZIP. Abrir los archivos desde Descargas y comprobar las dimensiones. Verificar el contenido del ZIP de diseño y las dos vistas de la placa del manual. El ZIP de publicación que contiene la PWA se entrega por separado.
- En Fusion, SOLIDWORKS y FreeCAD quedan pendientes las 57 combinaciones de plantilla y programa. En cada una se comprobarán dimensiones, agujeros, volumen por pieza, topología, parámetros conductores, cambios de estructura, posición de montaje y guardado, cierre y reapertura. Los valores de esta entrega son referencias de Cotas3D.
- Se conserva la fuente del proyecto. Su cargador tipográfico emite un aviso sobre ciertas reglas de composición contextual; las pruebas nominales incluyen la placa identificativa y la galga. La equivalencia de contornos para todos los textos y para las fuentes de los CAD se ensayará más adelante.
