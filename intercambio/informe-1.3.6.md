# Cotas3D 1.3.6 · Informe de comprobación

Las diez plantillas incorporadas se probaron con el núcleo FreeCAD 1.0.0 en Linux y Node.js 24.22.3. Cada ensayo compara los sólidos de FreeCAD con la referencia producida por el motor del Taller, en mm y mm³. Se comprueban las seis coordenadas de la envolvente de cada sólido con tolerancia de 0,01 mm y su volumen con tolerancia de 0,01 mm³ o 0,001 %, la mayor de las dos.

| Diseño | Cambio probado |
| --- | --- |
| Soporte en L | Largo a 65 mm |
| Clip TH 35 | Ancho a 22 mm |
| Bisagra | Ancho de hoja a 24 mm |
| Caja deslizante | Largo a 85 mm |
| Caja configurable | Largo a 83 mm |
| Garita de platos | De cuatro a cinco platos |
| Pareja de engranajes | Altura a 7 mm |
| Carcasa de componentes | Margen a 9 mm conservando la distribución |
| Placa identificativa | Inscripción FP a UT3 |
| Galga de holguras | Espesor de 4 a 5 mm |

Se ensayaron simulación, fallo inducido con reversión, aplicación, guardado, cierre, reapertura, recuperación del UUID y deshacer. En otra prueba se enviaron dos documentos por el mismo controlador que usa Taller y se llamó a las herramientas del servidor MCP con el documento activo. Al cambiar de pestaña entre simular y aplicar, el banco rechazó el cruce de piezas.

Se ejecutaron también la prueba nativa de la placa y las ocho plantillas de la batería anterior. La regresión incluye 34 programas de prueba, con intercambio JSON, enlace y QR, envío de sólidos, selección activa, geometría, exportación y funcionamiento sin red. En Chromium se comprobó la actualización automática 1.3.5 → 1.3.6 con dos pestañas, descarga interrumpida, conservación del borrador y reapertura sin red.

## Repetir en el puesto de aula

Abre la [guía ilustrada](edicion-1.3.6.html). Para ejecutar la batería completa de las diez incorporaciones, descomprime el ZIP completo e instala el banco de esa versión. En la consola de Python de FreeCAD pega estas dos líneas, ajustando la ruta al archivo extraído.

```python
import runpy
runpy.run_path("/ruta/a/Cotas3D/pruebas/freecad-136.py")
```

Los documentos de ensayo son temporales. En esa misma carpeta están freecad-parametricas-135.py y freecad-103a.py para repetir las comprobaciones del resto de plantillas. La interacción visual entre Claude Desktop y FreeCAD en macOS queda para el puesto del usuario. Aquí se utilizó el servidor MCP y el núcleo real de FreeCAD sin la interfaz de Claude.
