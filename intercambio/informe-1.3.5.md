# Cotas3D 1.3.5 · Informe de comprobación

El cambio afecta al envío paramétrico desde Diseño, al banco FreeCAD y al catálogo MCP. Se añaden seis plantillas a las tres editables. La identificación por documento activo sigue disponible en las 19. Un STEP antiguo se puede medir. Para editarlo, abre su JSON original o envía de nuevo el diseño desde Taller. El informe se refiere al paquete previo a publicación.

| Comprobación | Resultado |
| --- | --- |
| Batería de regresión | 34 programas de ensayo superados. Cubren geometría, intercambio, validación de cotas, caché, contratos MCP y adaptadores. |
| Seis plantillas nuevas | 20 configuraciones regeneradas con OpenCascade del Taller. Se contrastaron la validez, los sólidos, la envolvente a 0,01 mm y el volumen con la previsión. |
| Destino automático | Servidor MCP y adaptador con documentos de prueba. Se verificaron los 19 destinos, la simulación de las seis incorporaciones y el rechazo al cambiar de documento entre simular y aplicar. |
| Diseños anteriores | Para cada una de las versiones 1.2.1, 1.3.0, 1.3.2 y 1.3.4 se leyeron los 19 JSON, los enlaces y las matrices QR. |
| Actualización de la aplicación | Renovación y aislamiento de caché superados en el ensayo simulado. Chrome se cerró antes de abrir el ensayo visual de migración en este entorno. |
| FreeCAD de escritorio | Pendiente de comprobación en el equipo de aula. El ejecutable de prueba se detuvo al cargar Qt. El ciclo nativo de regeneración, reversión y reapertura de FCStd se entrega con guion y valores esperados. |

## Repetir las comprobaciones

Desde la carpeta del ZIP que contiene index.html, con Node.js y Python 3, ejecuta las siguientes órdenes.

```sh
node pruebas/seis-plantillas-135.mjs
python3 -B pruebas/documento-activo.py
node pruebas/sin-conexion.mjs
```

Para probar el adaptador en FreeCAD, sigue la [práctica ilustrada](edicion-1.3.5.html). También puedes ejecutar la batería nativa desde **Ver → Paneles → Consola de Python** en FreeCAD. Sustituye la ruta de ejemplo por la ruta absoluta de la carpeta descomprimida.

```python
import runpy
runpy.run_path("/ruta/a/Cotas3D/pruebas/freecad-parametricas-135.py")
```

El ensayo utiliza documentos temporales. Comprueba simulación, fallo inducido con reversión, aplicación, medidas, guardado, persistencia del UUID y deshacer tras reabrir. La placa dispone de su batería anterior.
