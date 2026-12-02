# Cotas3D 1.3.0 · Informe de cierre

**2 de diciembre de 2026.** La entrega reúne el Taller, las 19 plantillas, los ejercicios, los ejemplos, los complementos y las pruebas. El manual tiene 23 páginas. La última explica qué actualizar en cada puesto. [Manual ilustrado](../docs/manual.pdf) · [Guía de publicación](../PUBLICAR-1.3.0.md)

| Qué se comprobó | Resultado y alcance |
|---|---|
| Taller en navegador | A 375 × 812 y 960 × 812 se ejecutó el formulario real con el motor publicado. Pasaron el filtro de nivel, las cotas, la envolvente, los errores, el modo ejercicio, el enlace, el QR, deshacer y la generación de 3MF, STL, STEP, JSON y ZIP. El ensayo usa un adaptador simulado para el indicador de FreeCAD. |
| Accesibilidad básica | Se comprobaron etiquetas y asociación del error con el campo, recuperación del foco, cierre con Escape y objetivos táctiles de al menos 44 × 44 píxeles en los controles comprobados. La nueva guía tiene foco visible, enlaces de texto y descripción de la ilustración. |
| Actualización | En navegador se probaron tres saltos directos a la 1.3.0, desde la 1.2.1, la 1.2.4 y la 1.2.5. Los tres se completaron sin botón. Se comprobó conservación del diseño, descarga interrumpida, dos vistas con cotas distintas y reapertura sin red. Son ensayos locales sobre las distribuciones, anteriores al despliegue en GitHub Pages. |
| JSON y QR heredados | Se abrieron los 19 ejemplos con el lector actual y se recuperaron enlaces generados por las ediciones 1.2.1, 1.2.2, 1.2.4 y 1.2.5. Se comparó la matriz completa del QR generado para cada enlace. |
| Geometría | Se comprobaron los 19 ejemplos con el motor OpenCascade de la distribución, las referencias por cuerpo, los diseños heredados y la exportación STEP. El ensayo de conjunto verificó 54 casos por cuerpo. Pasaron 444 entradas numéricas inválidas y las relaciones de las plantillas. La fase 6 también ejecuta sus aserciones directamente con el motor distribuido. |
| FreeCAD 10.3A, casos 1–8 | Se conserva la evidencia nativa del informe 1.2.4 en FreeCAD 1.0.0 para Linux, incluida la medida del B-rep con tolerancia de 0,01 mm. En este cierre se repitieron los ensayos automatizados del contrato, el transporte y el adaptador simulado. [Resultados nativos 1–8](informe-1.2.4.md) |
| FreeCAD 10.3B, casos 9–10 | En modo preguntar, faltan los diámetros para 60 × 40 × 4 mm con patrón 3 × 2. Para 60 × 45 × 4 mm se detectan dos pasos incompatibles, 20 y 22,5 mm. Ambas respuestas se ensayaron automáticamente. Con ambos diámetros, Jaime confirmó en su puesto con Claude y FreeCAD 1.2.5 que se conservaron los 60 × 40 × 4 mm y el UUID después de guardar y reabrir el FCStd. |
| Compatibilidad de las descargas | Comparación binaria de los ZIP de los complementos con la entrega 1.2.5. La conexión de edición por IA admite la placa perforada. Fusion y SOLIDWORKS conservan su intercambio anterior. |

## Repetir las comprobaciones

Para el aula, abre la [guía del puesto](cierre-1.3.0.html) y sigue las dos pruebas antes de clase. El [ensayo interactivo del Taller](../pruebas/taller.html) genera la placa y revisa los cinco formatos. Puedes elegir el ensayo de [375 píxeles](../pruebas/taller.html?ancho=375) o el de [960 píxeles](../pruebas/taller.html?ancho=960). Usa una ventana privada para separar el diseño de ensayo de tu sesión habitual.

Para reproducir el control técnico, abre una terminal en la carpeta que contiene index.html. Ejecuta las órdenes de una en una. En los dos últimos comandos sustituye la ruta entre comillas por la carpeta descomprimida de una edición anterior. El comprobador de actualización muestra una dirección local. Ábrela y espera a «Prueba completada».

```sh
node pruebas/intercambio.mjs
node pruebas/geometria.mjs
node pruebas/conjunto.mjs
node test-phase6.mjs
node pruebas/cotas-1.2.2.mjs
node pruebas/sin-conexion.mjs
node pruebas/taller-actualizacion.mjs
python3 pruebas/creacion-103b.py
python3 pruebas/flujo-103b.py
node pruebas/disenos-anteriores.mjs "/ruta/a/Cotas3D-1.2.5"
python3 pruebas/actualizacion-real.py "/ruta/a/Cotas3D-1.2.5"
```

Para repetir la prueba nativa de FreeCAD y configurar el cliente, sigue las guías ilustradas de [edición, casos 1–8](ia-1.2.4.html) y [creación, casos 9–10](ia-1.2.5.html). En esta ejecución automática de macOS, Qt detuvo el arranque de FreeCAD antes del ensayo. La confirmación de reapertura indicada arriba procede de la prueba de Jaime. Queda para después de la publicación verificar la versión y el registro en la URL pública con un equipo del aula.
