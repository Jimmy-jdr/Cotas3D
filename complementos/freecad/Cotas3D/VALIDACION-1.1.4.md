# Cotas3D 1.1.4 · Validación conjunta

Las recetas implementadas cubren 47 de las 57 combinaciones de plantilla y CAD al menos en parte. La matriz adjunta identifica cada una. La validación en los programas reales queda abierta. La reconstrucción del texto con contornos y métricas tipográficas equivalentes sigue pendiente. En SOLIDWORKS quedan además por implementar la carcasa por componentes, el par de engranajes, la caja térmica y la garita.

## Evidencia obtenida

- 54 casos de referencia calculados a partir de las 19 plantillas de la PWA. Se conservaron volumen, número de sólidos y seis coordenadas de la envolvente para cada cuerpo antes del giro de impresión.
- 38 combinaciones de las nueve recetas por secciones reproducidas con OpenCascade y comparadas con el generador original, incluidas las cuatro versiones de la carcasa y las variantes de tapa a presión y con insertos. Cada cuerpo debió ser topológicamente válido. En esta prueba se ejecutaron los planes geométricos numéricos de los adaptadores Python. El solver de restricciones y los ensamblajes propios de cada CAD requieren ensayos distintos.
- Para las ocho plantillas de una pieza se comprobaron las fórmulas independientes con 27 entradas nominales y extremas, los diseños heredados y los cuatro rechazos de datos. El lector de Fusion se probó también con datos de tipo y dominio incorrectos.
- Tolerancias digitales: 0,001 mm para los extremos en cada eje. Para volumen, el mayor de 0,01 mm³ y 10⁻⁵ del valor de referencia en el ensayo geométrico. El mínimo absoluto cubre el redondeo en sólidos pequeños. Fusion usa 10⁻⁴ para sus propiedades físicas. Son umbrales de comparación digital. Las tolerancias de fabricación corresponden al plano.

## Reproducción y aceptación

Desde la raíz de la PWA: node pruebas/conjunto.mjs, node pruebas/geometria.mjs, node pruebas/freecad.mjs, node pruebas/solidworks.mjs y node pruebas/sin-conexion.mjs. Para reproducir la comparación por operaciones, instalar las dependencias de desarrollo del proyecto y ejecutar python3 pruebas/plan-cad.py > plan.json y node pruebas/ejecutar-recetas.mjs plan.json. La tabla de operaciones distribuida con SOLIDWORKS se regenera con python3 scripts/recetas-solidworks.py. Las fuentes de las geometrías originales son js/cad.js, js/level-cad.js y js/advanced-cad.js.

Fusion: iniciar EnsayoCotas3D y conservar resultados.json. SOLIDWORKS: ejecutar Comprobar instalación Cotas3D y conservar resultados.txt y las piezas. FreeCAD: ejecutar Probar los diseños de ejemplo y conservar resultados.json. Para cerrar la aceptación se requieren instalación, carga al reiniciar, dimensiones, centros, croquis definidos, regeneración, mínimos, máximos, errores esperados, posiciones de las piezas y reapertura de los formatos nativos. Las ediciones que cambian de topología se describen en compatibilidad.html. En condiciones distintas a los casos de referencia se comprueba la validez del sólido; cuando no hay referencia registrada debe contrastarse manualmente el valor en la PWA.

FreeCAD 1.1.4 de macOS no llegó a iniciar su motor en esta sesión (Qt detuvo el arranque en la detección de NEON). No se dispuso de Autodesk Fusion ni de SOLIDWORKS de escritorio. La DLL de SOLIDWORKS se compila localmente con Instalar.cmd. Los resultados del motor web y los del CAD real deben registrarse por separado.

## Fuentes

- [Autodesk, extensión de extrusión](https://help.autodesk.com/cloudhelp/ENU/Fusion-360-API/files/fusion_ExtrudeFeatureInput_setOneSideExtent.htm).
- [Dassault Systèmes, API de operaciones](https://help.solidworks.com/2026/english/api/sldworksapi/).
- [FreeCAD, documentación de Part Design](https://github.com/FreeCAD/FreeCAD-documentation/blob/main/wiki/PartDesign_Workbench.md).
- [UNE-EN ISO 129-1:2019/A1:2021, representación de dimensiones](https://tienda.aenor.com/p/norma-une-en-iso-129-1-2019-a1-2021-n0065175). Consulta bibliográfica; las tolerancias de comparación anteriores son del proyecto.

## Corrección de arranque (01/12/2026)

FreeCAD 1.1.4 podía emitir NameError: name interfaz is not defined al ejecutar InitGui.py con ámbitos independientes. Se resuelve el icono en la clase y se importan los comandos dentro de Initialize. La prueba pruebas/inicializacion.py reproduce esos ámbitos y verifica los tres comandos mediante una interfaz simulada. La prueba con la GUI real queda pendiente.
