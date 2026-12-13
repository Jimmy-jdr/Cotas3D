# Historial de la entrega inicial

Para el estado actual consulte VALIDACION-1.1.4.md y compatibilidad.html.

# Cotas3D para Autodesk Fusion 1.0.0 · Subfase 9.2

**Instalación ilustrada:** abre fusion.html en tu navegador. El complemento se carga desde la carpeta Cotas3DFusion. La herramienta opcional EnsayoCotas3D se carga por separado como script. Ambas funcionan con la API integrada de Fusion. Se distribuye únicamente código propio y el esquema de Cotas3D. Licencia del proyecto en LICENCIA.html.

## Diseño y alcance

Un evento de interfaz elige el JSON. Un evento personalizado en la cola principal ejecuta la creación del documento fuera de la transacción del botón. El lector usa los rangos y unidades del esquema 1 de Cotas3D. Se genera un documento paramétrico nuevo con un componente interno. Los bocetos se anclan al origen. Sus puntos se fijan mediante relaciones geométricas y cotas conductoras, no mediante un bloqueo global. El hexágono conserva la distancia entre caras en X y entre vértices en Y. Las longitudes para coordenadas iniciales se convierten de mm a cm; las expresiones de usuario declaran mm o cantidades adimensionales. Se ignora el giro de cama en la pieza nativa.

Se comprueba el grado de restricción de los bocetos, la salud del historial, la presencia de un cuerpo cerrado y el volumen teórico al importar. Fallar en una operación cancela el documento nuevo. Al editar posteriormente, Fusion gestiona el solucionador y la regeneración con los parámetros almacenados. Para pasar entre una única instancia y varias en un eje, o entre presencia y ausencia de avellanado, se reconstruye desde el JSON; esos cambios de estructura son una limitación de esta entrega. Las 14 plantillas adicionales aún no están implementadas.

## Comprobaciones

| Alcance | Evidencia |
|---|---|
| Contrato y volumen | Ocho archivos de ejemplo, en dos variantes del contrato (con y sin los campos opcionales de 1.1). Dieciséis lecturas y 151 rechazos comprobados. Volúmenes de las ocho piezas recalculados con el motor de la PWA, cotejados con fórmulas independientes en Python, desviación inferior a 0,00001 mm³. |
| Casos frontera de placa | 1 × 1 sin avellanado, 1 × 6 y 6 × 1 avellanados; caso nominal 3 × 2. Para probar otros extremos se pueden exportar desde la PWA diseños con las cotas mínimas y máximas permitidas. |
| Modelo de Fusion | Preparado un ensayo de ocho casos que crea un documento, edita una dimensión, mide el B-rep, guarda F3D, reabre y modifica otra dimensión. Comprueba envolvente, volumen, centros y diámetros cilíndricos de placa, sólidos y bocetos. **Pendiente de ejecución en Fusion real**. |
| Distribución | Código Python analizado sintácticamente, manifiestos, ejemplos, ZIP y recursos de caché comprobados. El esquema distribuido es el de la PWA. |
| Compatibilidad | Objetivo: Fusion de escritorio en Windows y macOS con las API citadas, incluido preciseBoundingBox para el ensayo. No hay compilación ni sistema operativo de Fusion certificado aún. El informe generado por el ensayo registra ambos. Inicio automático, botón, orientación de los taladros, resolución real de las restricciones, reversión ante error, descarga en móvil y recepción de estadísticas en producción requieren prueba en el equipo correspondiente. |

### Tolerancias y mediciones

Posiciones y envolvente se contrastan en mm con umbral de 0,001 mm. La API de propiedades físicas documenta ±0,01 % en VeryHighCalculationAccuracy. Por ello el criterio de volumen en Fusion es el mayor de 0,01 mm³ y 0,0001 × volumen. La comparación analítica con el motor original usa un umbral más estricto. Un error de cota, forma o cantidad no se compensa con un volumen global parecido. El ensayo manual incluye inspeccionar el avellanado (90°), medir el tramo cilíndrico y comprobar el árbol. En la placa nominal la profundidad del avellanado es 2 mm y el tramo cilíndrico también 2 mm. La coincidencia de topología entre núcleos y todas las ediciones extremas siguen pendientes de ensayo real.

### Cómo repetir

Para alumnos y docentes, seguir fusion.html. Para mantenimiento, ejecutar con Python 3: `python pruebas/comprobar.py`. Los valores nominales y de frontera están en pruebas/referencia.json. EnsayoCotas3D escribe en una carpeta temporal nueva y cierra únicamente los documentos que crea. Conserva el JSON de resultados y anota las incidencias de instalación por sistema operativo y versión.

### Fuentes oficiales

- [Gestión de scripts y complementos](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-MANAGE-SCRIPTS-ADD-INS.htm)
- [Unidades internas](https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/files/Units_UM.htm)
- [Creación de documentos y límites durante eventos de comando](https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/files/core_Documents_add.htm)
- [Parámetros nativos](https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/files/fusion_UserParameters_add.htm)
- [Taladro avellanado](https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/files/fusion_HoleFeatures_createCountersinkInput.htm)
- [Patrón rectangular](https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/files/fusion_RectangularPatternFeatures_createInput.htm)
- [Precisión de propiedades físicas](https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/files/fusion_CalculationAccuracy.htm)
- La representación de cotas y tolerancias se remite a UNE-EN ISO 129-1:2019 y A1:2021, documentadas en el manual de la PWA. Los umbrales anteriores son comparaciones digitales del proyecto.

© 2026 Jaime Díaz Rodríguez (Jimmy-jdr). Proyecto personal e independiente, CC BY-NC-ND 4.0.
