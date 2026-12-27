# Historial de la entrega inicial

Para el estado actual consulte VALIDACION-1.1.4.md y compatibilidad.html.

# SOLIDWORKS · informe de la subfase 9.3

PWA 1.1.2 · Complemento 1.0.0 · Destino del piloto: SOLIDWORKS de escritorio 2026 SP5 en Windows 11 x64. Versión comercial y revisión exacta deben anotarse en la primera prueba. Compilación, instalación y ejecución en el programa real quedan pendientes. Las comprobaciones de la PWA se ejecutaron en macOS.

## Reconstrucción y unidades

| Plantilla | Árbol editable y variables activas | Volumen nominal de referencia (mm³) |
|---|---|---:|
| Viga | Perfil rectangular, extrusión, Largo, Ancho, Altura | 24 000 |
| Arandela | Dos circunferencias, diámetros exterior e interior, Altura de extrusión | 703,716754 |
| Casquillo | Dos circunferencias, diámetros exterior e interior, Altura de extrusión | 4 222,300526 |
| Distanciador hexagonal | Seis lados, distancia EntreCaras, taladro y Altura | 1 157,199891 |
| Placa perforada | Perfil, extrusión, plano superior, corte pasante, corte con salida de 45° cuando procede y matriz según filas y columnas | 4 897,345175 |

La entrada local conserva el esquema 1 y admite las exportaciones 1.0.8 sin unidades ni revisión explícitas. Las tres extensiones leen el mismo diseño. Solo se transfieren a la geometría las cotas de la pieza. El giro sobre la cama, el material y los ajustes de impresión siguen siendo datos de fabricación. La API recibe longitudes en metros (mm/1000), ángulos en radianes y devuelve volumen en m³ (×10⁹ para mm³). Las expresiones dimensionales de entrada explicitan mm, y las cantidades de matriz son adimensionales.

Contrato.cs valida y suministra cotas y fórmulas. Modelo.cs dibuja las entidades, construye las operaciones y comprueba propiedades. Complemento.cs implementa ISwAddin, registro COM, botones, creación de documentos, cambios de variables y ensayo de persistencia. La geometría pertenece a una pieza nueva creada desde una plantilla estándar vacía. No se importa un archivo de intercambio de sólidos. La lista blanca del lector y el constructor deben ampliarse conjuntamente para añadir otra plantilla.

Cada croquis usa un punto auxiliar fijo a (-40, -40) mm y cotas horizontales y verticales de posición. El código comprueba que el solver devuelve swFullyConstrained antes de extruir o cortar. Para el hexágono de distancia entre caras F, el radio hasta un vértice es F/√3 y el área exterior √3·F²/2. La placa tiene longitud columnas·paso, ancho filas·paso y centros ((i+½)·paso, (j+½)·paso). Para diámetros d y D la profundidad del asiento de 90° es (D−d)/2. El volumen restado por agujero es el del cilindro de radio d/2 bajo el asiento más el tronco de cono entre d/2 y D/2. La extrusión y la posición del plano superior dependen de Altura.

El cambio de una dirección de patrón entre una y varias instancias y el cambio entre taladro simple y avellanado requieren reimportar el JSON. Al abrir la pieza, edita Paso, diámetros, Altura y cantidades activas en Herramientas → Ecuaciones. Los rangos y relaciones se comprueban al importar. En el editor nativo de ecuaciones el usuario debe respetarlos durante las modificaciones. Una combinación inválida puede producir una advertencia del propio SOLIDWORKS. La orientación es la del modelo de Cotas3D en XYZ. Las cinco plantillas producen .sldprt. No contienen conjuntos que requieran .sldasm.

## Comprobaciones reproducibles

| Entorno | Comprobación | Resultado o criterio |
|---|---|---|
| PWA y OpenCascade | 8 diseños, incluidas las placas 1×1, 1×6 y 6×1, y 10 casos de límite | 18 sólidos válidos y volumen coincidente con la fórmula independiente. Se comprobó también la interpretación de los parámetros sin los dos campos modernos y el rechazo de 4 diseños inválidos. |
| PWA | Regresión del esquema, importación y geometría | Desde la raíz ejecutar node pruebas/intercambio.mjs, node pruebas/geometria.mjs y node pruebas/solidworks.mjs. El primero incluye las 19 plantillas y 444 entradas numéricas incorrectas. |
| Instalador de Windows | Compilación real, referencias COM, registro de 64 bits, alta y baja de la extensión | Pendiente. El instalador ejecuta Validar.exe sobre el lector C#, los 8 ejemplos en ambos formatos, las referencias nominales y 4 entradas incorrectas antes de registrar. |
| SOLIDWORKS | Apertura del JSON, croquis, generación, sólido y ecuaciones | Pendiente. Comprobar instalación Cotas3D ejecuta 8 ejemplos y 10 extremos. Se exige un sólido, Check3 sin fallos, envolvente y volumen. En la placa se comprueban centros, diámetros, bocas y profundidades del asiento. |
| SOLIDWORKS | Regeneración y persistencia | Pendiente. Cada caso edita variables, reconstruye, guarda, cierra, reabre y vuelve a modificar Altura. Conservar los 18 resultados y comprobar visualmente los croquis en FeatureManager. |
| Windows de aula | Instalación con cuenta administradora, uso en otra cuenta, carga al iniciar, retirada | Pendiente. Marcar la carga al inicio por usuario, cerrar y volver a abrir el programa. Para la baja seguir la guía. |

Para revisar los extremos, las probetas usan largos de 20 y 300 mm, las piezas circulares y el hexágono alturas de 1 y 70 mm y la placa 1 y 6 columnas. Las variantes unitarias cambian la topología del patrón. Los ensayos cubren estas combinaciones, no el producto cartesiano de todos los valores. Para probar avisos desde el botón Importar, elige por turno cada JSON de pruebas/invalidos. Deben rechazarse antes de crear una pieza. Abre también un archivo JSON truncado y uno de una plantilla sin implementar. Verifica que el documento que tenías abierto conserva sus datos.

### Tolerancias de comparación

Envolvente, diámetros, altura del asiento y centros: 0,001 mm. Es una milésima de milímetro, superior al redondeo numérico de los modelos nominales y suficiente para detectar errores de centésimas. Para volumen se usa el máximo de 0,01 mm³ y 10⁻⁵ veces el volumen de referencia. El umbral absoluto evita que el criterio dependa del redondeo en piezas pequeñas y el relativo escala con las piezas grandes. Son umbrales de aceptación del proyecto entre modelos digitales y deben contrastarse en el primer ensayo entre núcleos. Una tolerancia de fabricación se especifica por separado en el plano. El número de sólidos, agujeros, conos e instancias requiere coincidencia exacta.

### Fuentes

- [Requisitos de sistema de SOLIDWORKS](https://www.solidworks.com/es/support/system-requirements).
- [Interfaz ISwAddin](https://help.solidworks.com/2026/english/api/swpublishedapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.ISwAddin.html).
- [Creación de grupos en CommandManager](https://help.solidworks.com/2025/English/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ICommandManager~CreateCommandGroup2.html).
- [Estados de restricción de croquis](https://help.solidworks.com/2025/english/api/swconst/SolidWorks.Interop.swconst~SolidWorks.Interop.swconst.swConstrainedStatus_e.html).
- [Corte con inclinación](https://help.solidworks.com/2020/English/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~FeatureCut3.html).
- [Matriz lineal](https://help.solidworks.com/2024/English/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IFeatureManager~FeatureLinearPattern3.html).
- [Validez topológica del cuerpo](https://help.solidworks.com/2023/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBody2~Check3.html).
- [Microsoft: registro de ensamblados con RegAsm](https://learn.microsoft.com/es-es/dotnet/framework/tools/regasm-exe-assembly-registration-tool).
- [Representación de cotas y tolerancias, UNE-EN ISO 129-1:2019/A1:2021](https://tienda.aenor.com/p/norma-une-en-iso-129-1-2019-a1-2021-n0065175). Se consultó la ficha bibliográfica. No se certifica la conformidad de un plano de fabricación.

El ZIP distribuye código propio y recursos del proyecto. Las bibliotecas comerciales de la API se leen de la instalación local con licencia. © 2026 Jaime Díaz Rodríguez (Jimmy-jdr) · CC BY-NC-ND 4.0.
