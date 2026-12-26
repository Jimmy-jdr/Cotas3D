# Fase 2 · Objetivo: modificar todas las plantillas por dentro en FreeCAD

Acordado con Jaime el 26 de diciembre de 2026. Rama `freecad-solo`, sin publicar.

## Requisito

Cualquiera de las 19 plantillas enviada desde el Taller debe poder modificarse en FreeCAD no solo en su envolvente, sino también en su estructura:

1. **Parámetros interiores.** Paredes, taladros, holguras, postes y demás cotas se cambian desde la hoja, el Taller o Claude.
2. **Árbol abierto.** La pieza llega con sus croquis y operaciones, no como un bloque cerrado.
3. **Cambios propios.** Lo que el alumno añade se conserva, y el Taller y Claude siguen funcionando con esa pieza.

Quitar Node.js deja de ser la meta: es una consecuencia del punto 2.

## Estado

| Plantillas | 1. Parámetros | 2. Árbol abierto | 3. Cambios propios |
|---|---|---|---|
| Arandela, casquillo, distanciador hexagonal, viga, puente, abrazadera, organizador, placa, térmica, escuadra, carril, corredera | Sí | Sí | Sí, en el mismo cuerpo |
| Bisagra, caja, carcasa, garita | Sí | No: bloque | Solo en un cuerpo propio apoyado en el bloque |
| Engranaje, llavero, calibre | Sí | No: bloque | Solo en un cuerpo propio apoyado en el bloque |

## Pasos

1. **Aceptar los cambios propios.** Hecho. Prueba: `pruebas/cambios-propios.py`.
2. **Abrir bisagra, caja, carcasa y garita.** Sus recetas con croquis ya existen. Falta usarlas al enviar desde el Taller y rehacerlas cuando un cambio altera el árbol. Quedarían 16 de 19.
3. **Engranaje, llavero y calibre.** Difíciles: la receta del engranaje tarda más de 9 minutos y el texto no coincide con el del Taller. Resultado sin asegurar.

## Cómo funciona el paso 1

`cotas3d_fc/receta.py` separa las operaciones de Cotas3D de las del alumno. Al crear la pieza se anotan en la hoja (`OperacionesCotas`). Las comprobaciones de volumen, envolvente y croquis se hacen sobre la última operación de Cotas3D, y las medidas que se devuelven son las de la pieza final.

- **Cambio solo de cotas:** se recalcula la hoja y las operaciones propias siguen a la pieza.
- **Cambio que altera el árbol** (columnas de la placa, compartimentos, opciones de la térmica): se rehacen las operaciones de Cotas3D y las propias vuelven al final, en su orden.
- **Operación propia apoyada en una cara o arista que hay que rehacer, o que falla con las cotas nuevas:** el cambio se deshace entero y el aviso la nombra.
- **Operación de Cotas3D modificada o cambiada de sitio:** se rechaza, con la indicación de deshacer y usar una operación nueva.

## Limitaciones

- Las operaciones propias intercaladas entre las de Cotas3D no se admiten: tienen que ir al final del árbol.
- Los documentos con cambios propios no se pueden seguir usando con el banco 1.4.0 publicado, que los rechaza. Hay que actualizar todos los equipos a la vez.
- Probado en Linux con FreeCAD 26.3 y 1.1.3. Falta probarlo en Windows.
