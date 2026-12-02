# Cotas3D 1.2.5 · Creación de placas desde la IA

Entrega acumulativa del 2 de diciembre de 2026. La fase 10.3B añade dos herramientas al servidor común: listar_plantillas y crear_pieza. La primera describe la plantilla Placa perforada y proporciona un UUID para la segunda. La autorización del docente sigue en FreeCAD. La creación comprueba los datos antes de abrir un documento. Tras generarlo, el adaptador mide el B-rep y devuelve un enlace para continuar en Taller con la misma identidad.

![Comparación geométrica de los casos 9 y 10](placas-103b.png)

## Resultados reproducibles de esta entrega

| Prueba | Resultado |
|---|---|
| Caso 9, modo preguntar | Para 60 × 40 × 4 mm y 3 × 2 centros se deduce un paso de 20 mm. La creación devuelve faltan_datos y nombra taladro_mm y avellanado_mm. |
| Caso 10, ambos modos | Para 60 × 45 × 4 mm y 3 × 2 centros se requieren pasos de 20 y 22,5 mm. Se devuelve datos_incoherentes antes de preguntar los diámetros. |
| Caso positivo | Con taladro de 4 mm y avellanado de 8 mm se obtiene un contrato de seis centros. El motor OpenCascade distribuido con el Taller produjo un sólido válido con envolvente de 60 × 40 × 4 mm, dentro de 0,01 mm. |
| Modo proponer | El contrato recoge los diámetros propuestos de 4 y 8 mm del ejemplo y la explicación de ambos. Se conservan las comprobaciones de rango y compatibilidad. |
| Identidad y errores | Con adaptador de prueba se verificaron reserva y reutilización del UUID, enlace, historial, ausencia de documentos ante errores y retirada de la creación tras un fallo de medición simulado. |
| Regresiones | Se ejecutaron geometría del Taller, intercambio y esquema JSON, compatibilidad del lector 1.0.8, 54 casos por cuerpo, recetas CAD, reglas de las 19 plantillas, pruebas del taller sin conexión y de actualización simulada, registro del banco, protocolo TCP local y cliente anterior por STDIO. |
| Fase 6 | El lanzamiento directo de test-phase6.mjs requiere el paquete de desarrollo replicad. En este equipo se ejecutaron los mismos casos y aserciones con el motor compilado que se publica en la aplicación. |

## Cómo comprobarlo

1. **Sin programar:** [guía ilustrada](ia-1.2.5.html) o página 22 del [manual](../docs/manual.pdf). Ejecuta los casos 9 y 10 en tu cliente y prueba la creación válida. Deberías obtener un solo documento para la petición válida, con hoja Parametros y seis taladros. Guarda, cierra, reabre y vuelve a medirlo.
2. **Pruebas independientes:** desde la raíz de la entrega ejecuta `python3 pruebas/creacion-103b.py`, `python3 pruebas/flujo-103b.py` y `node pruebas/creacion-taller.mjs`.
3. **Prueba nativa incluida:** abre FreeCAD con el banco actualizado, ve a Ver → Paneles → Consola Python y ejecuta `import runpy; runpy.run_path(r"RUTA_COMPLETA_A_pruebas/freecad-103b.py", run_name="__main__")`. Sustituye la ruta por la del archivo del ZIP. Usa una carpeta temporal y solo cierra la placa de prueba.
4. **Publicación:** sigue [PUBLICAR-1.2.5.md](../PUBLICAR-1.2.5.md). El comprobador de migración se ejecuta con `python3 pruebas/actualizacion-real.py "ruta a la versión anterior"` y admite 1.2.1 y 1.2.4. Abre en un navegador la dirección que indique. El [ensayo del Taller](../pruebas/taller.html) puede repetirse en la web publicada.

**Alcance de la verificación.** Los casos 9 y 10 se ejecutaron con la lógica del adaptador. La geometría positiva se midió con el núcleo del Taller. En este entorno de macOS, Qt detuvo el arranque del núcleo de FreeCAD y Chrome cerró su proceso de prueba. Quedan pendientes en un puesto de escritorio la creación nativa y reapertura del nuevo FCStd de 10.3B, la interacción en Claude Desktop y el salto efectivo entre cachés en un navegador real. Los ensayos de FreeCAD nativo de 10.3A corresponden al informe anterior.
