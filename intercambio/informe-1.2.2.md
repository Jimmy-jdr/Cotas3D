# Cotas3D 1.2.2 · Informe de entrega

**2 de diciembre de 2026.** El alumnado puede corregir una cota, ver cuánto cambia la envolvente y exportar desde la misma pestaña Diseño. El aviso de nueva versión y la actualización funcionan automáticamente. El manual incluye estas operaciones y el README reúne tres prácticas para una Unidad de Trabajo (UT).

## Comprobación en clase

Abre **Taller → Inicio → Abrir ejemplo**. La placa inicial tiene tres columnas, dos filas, 15 mm entre centros, taladro de 4 mm, avellanado de 8 mm y altura de 4 mm.

| Acción | Qué debe ocurrir |
|---|---|
| Observar la tarjeta de Diseño | Envolvente de **45 × 30 × 4 mm**. |
| Escribir **3** en avellanado | El campo conserva el 3. Aparece un mensaje rojo que compara 3 mm con el diámetro del taladro de 4 mm. Los cinco formatos esperan a que corrijas la cota. |
| Corregir a **8**, pasar el paso de **15** a **18** y pulsar Intro | Aparecen **54 × 36 × 4 mm** y los cambios **Largo 45 → 54 mm** y **Ancho 30 → 36 mm**. |
| Usar la barra inferior de Diseño | 3MF (Bambu) y STL están a la vista. En **Más** se ofrecen STEP, JSON y ZIP. El ZIP de la placa incluye sus cuatro archivos de diseño/fabricación y la ficha PDF. |
| Pulsar **Deshacer** | Vuelve la envolvente de **45 × 30 × 4 mm**. |
| Activar **Modo ejercicio** en la cabecera | Puedes volver a Diseño y trabajar con la solución oculta. Desactiva el interruptor para consultar la tarjeta. |

La relación se puede comprobar sin CAD. En esta plantilla, el largo es el número de columnas por el paso y el ancho es el número de filas por el mismo paso. En la ilustración del manual se cambia de 15 a **20** mm, por lo que la segunda placa mide **60 × 40 × 4 mm**.

![Placa perforada del ejemplo con paso de 15 y de 20 mm](placa-paso.png)

## Pruebas ejecutadas

| Alcance | Resultado |
|---|---|
| Geometría y reglas | 19 plantillas, 38 configuraciones extremas y 54 casos con comprobación por cuerpo. Geometría de placa, volúmenes, valores fuera de rango y relaciones entre cotas aprobados. |
| Intercambio y compatibilidad | 19 idas y vueltas JSON, dos diseños históricos, 444 entradas numéricas inválidas y reglas geométricas. Se contrastó la compatibilidad con el lector original 1.0.8. El 3MF exportado contenía 1688 vértices y su envolvente era de 54 × 36 × 4 mm. Las carpetas de ejemplos y los ZIP de los complementos coinciden byte a byte con la 1.2.1. |
| WebKitGTK | En vistas de 960 y 375 píxeles de ancho y 812 de alto se generaron 3MF, STL, STEP, JSON y ZIP. Se comprobaron el campo inválido, el bloqueo de exportación, los cambios de envolvente, la tarjeta en modo ejercicio, la carga de la pieza desde el enlace, la generación de QR y Deshacer. |
| Actualización | En WebKitGTK, migración desde la caché real de la 1.2.1, con el paso editado conservado al reabrir. En la 1.2.2 se ensayó la publicación de otra caché, la desconexión a mitad de descarga, dos vistas abiertas con diseños distintos, la espera por una cota inválida y la regeneración de una placa con el servidor de archivos indisponible. |
| Accesibilidad básica | Los controles principales de exportación y el interruptor miden al menos 44 × 44 píxeles CSS en ambas vistas. El error está asociado al campo, indica la causa en texto y marca el campo con aria-invalid. El menú Más aceptó el foco y lo devolvió al cerrarse con Escape. Contraste del texto de error sobre el panel calculado a partir del CSS: 7,88:1 en claro y 7,66:1 en oscuro. |
| FreeCAD | Con FreeCAD 1.0.0 en Linux se ejecutó el ensayo nativo de la placa. Medidas del cuerpo: **45 × 30 × 4** al importar, **60 × 40 × 4** tras cambiar el paso a 20, las mismas al reabrir el FCStd y **45 × 30 × 4 mm** tras volver a editar. |
| Complementos | Pruebas del contrato de CAD, registro de los seis comandos de FreeCAD, protocolo local por TCP y consulta MCP por stdio aprobadas. Las pruebas de mensajería usan documentos simulados. |

Se actualizaron dos pruebas heredadas. La de inicio del banco aún esperaba cinco comandos y el banco de la 1.2.1 ya registraba seis. La comparación de volúmenes admite cuatro épsilon de máquina relativos para diferencias de redondeo entre plataformas. Los valores geométricos de referencia y el motor de sólidos se conservan.

Los ensayos del navegador se hicieron en Linux. Para contrastar la instalación en Chrome, Safari o en un teléfono físico, repite la tabla superior y la prueba sin red de la [guía de publicación](../PUBLICAR-1.2.2.md). Para el laminador, abre el 3MF exportado en Bambu Studio y contrasta sus medidas con la tarjeta. La [guía ilustrada de FreeCAD](../docs/freecad.html) explica cómo repetir el ensayo de la placa en el programa de escritorio.

## Repetir las pruebas

- **Sin instalar herramientas.** Abre [Comprobar el Taller](../pruebas/taller.html) desde el sitio publicado en una ventana privada. Pulsa **Ejecutar comprobaciones** y espera al mensaje **Prueba completada**. La prueba genera los archivos en memoria.
- **Con el código fuente.** Desde la carpeta del proyecto, instala las dependencias con `npm ci`. Ejecuta `npm run test:intercambio`, `node pruebas/cotas-1.2.2.mjs`, `node pruebas/conjunto.mjs`, `node pruebas/taller-actualizacion.mjs` y `node pruebas/sin-conexion.mjs`. Para el banco de FreeCAD, utiliza **Probar placa de referencia** siguiendo la guía del complemento.

- **Transición entre dos versiones reales.** Con Python 3 y la 1.2.1 descomprimida, ejecuta desde la raíz de la 1.2.2: `python3 pruebas/actualizacion-real.py /ruta/a/la/carpeta/1.2.1` (en Windows, `py` en lugar de `python3`; usa comillas si la ruta contiene espacios). Abre la dirección local indicada en una ventana aparte y mantenla visible. La prueba cambia la versión servida solo en ese puerto. Pulsa Ctrl+C en la terminal al terminar.
