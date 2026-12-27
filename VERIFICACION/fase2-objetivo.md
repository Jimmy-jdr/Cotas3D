# Fase 2 · Objetivo: modificar todas las plantillas por dentro en FreeCAD

Acordado con Jaime el 26 de diciembre de 2026. Publicado el 27 de diciembre de 2026.

## Requisito

Cualquiera de las 19 plantillas enviada desde el Taller debe poder modificarse en FreeCAD no solo en su envolvente, sino también en su estructura:

1. **Parámetros interiores.** Paredes, taladros, holguras, postes y demás cotas se cambian desde la hoja, el Taller o Claude.
2. **Árbol abierto.** La pieza llega con sus croquis y operaciones, no como un bloque cerrado.
3. **Cambios propios.** Lo que el alumno añade se conserva, y el Taller y Claude siguen funcionando con esa pieza.

Quitar Node.js deja de ser la meta: es una consecuencia del punto 2.

## Estado

| Plantillas | 1. Parámetros | 2. Árbol abierto | 3. Cambios propios |
|---|---|---|---|
| Arandela, casquillo, distanciador hexagonal, viga, puente, abrazadera, organizador, placa, térmica, escuadra, carril, corredera, bisagra, caja, carcasa, garita, galga, llavero, engranaje | Sí | Sí | Sí, en el mismo cuerpo |

## Pasos

1. **Aceptar los cambios propios.** Hecho. Prueba: `pruebas/cambios-propios.py`.
2. **Abrir bisagra, caja, carcasa y garita.** Hecho. Prueba: `pruebas/fase2-piloto.py`, que compara cada pieza con el motor del Taller al crearla y al cambiar todas sus cotas y opciones.
3. **Abrir galga, llavero y engranaje.** Hecho: 19 de 19. Prueba: la misma.

## Cómo funciona el paso 1

`cotas3d_fc/receta.py` separa las operaciones de Cotas3D de las del alumno. Al crear la pieza se anotan en la hoja (`OperacionesCotas`). Las comprobaciones de volumen, envolvente y croquis se hacen sobre la última operación de Cotas3D, y las medidas que se devuelven son las de la pieza final.

- **Cambio solo de cotas:** se recalcula la hoja y las operaciones propias siguen a la pieza.
- **Cambio que altera el árbol** (columnas de la placa, compartimentos, opciones de la térmica): se rehacen las operaciones de Cotas3D y las propias vuelven al final, en su orden.
- **Cuerpos aparte** (tapas, platos): cada uno se dibuja respecto a su propio origen (`OrigenX`, `OrigenY`), que depende de la hoja. Lo que el alumno añade se mueve con su cuerpo.
- **Perfiles calculados** (`perfiles.py`): el texto, el dentado y el eje en D no son croquis, sino perfiles que el banco calcula a partir de la hoja. FreeCAD tardaría más de 9 minutos en acotar cada punto de un engranaje.
  - *Texto:* usa los contornos de `letras.json`. FreeCAD no puede usar su propio texto, porque ajusta la altura de las letras a una rejilla y junta los pares, y el Taller no. Los diez rótulos de la galga van en una operación: una por texto tarda diez veces más. Prueba: `pruebas/letras-taller.py`.
  - *Llavero:* la placa lee del perfil el ancho y el alto del texto. El perfil se coloca a sí mismo: si su posición fuera una expresión de su propio ancho, iría un recálculo por detrás.
- **Cantidad de cuerpos** (platos de la garita): se añaden o se quitan sin tocar los demás. Un plato con operaciones propias no se quita: el cambio se rechaza con un aviso.
- **Operación propia apoyada en una cara o arista que hay que rehacer, o que falla con las cotas nuevas:** el cambio se deshace entero y el aviso la nombra.
- **Operación de Cotas3D modificada o cambiada de sitio:** se rechaza, con la indicación de deshacer y usar una operación nueva.

## Limitaciones

- Las piezas de estas plantillas creadas como bloque con el banco 1.4.0 no se convierten solas: hay que enviar el diseño como pieza nueva.
- Una tapa no se puede arrastrar a otro sitio: su posición la fija la hoja.
- Las operaciones propias intercaladas entre las de Cotas3D no se admiten: tienen que ir al final del árbol.
- Los documentos con cambios propios no se pueden seguir usando con el banco 1.4.0 publicado, que los rechaza. Hay que actualizar todos los equipos a la vez.
- El dentado y el texto se editan desde la hoja, no punto a punto en un croquis.
- El engranaje es la plantilla más lenta: hasta unos 16 s por cambio en el mayor admitido con chavetero, en FreeCAD 26.3. El límite de espera de Taller y Claude es de 180 s.
- Probado en Linux con FreeCAD 26.3 y 1.1.3, y en Windows Server 2025 con FreeCAD 26.3 en ordenadores de GitHub (`.github/workflows/prueba-windows.yml`): instalación desde cero, 19 plantillas sin Node.js y batería completa. Falta probar en un PC del aula los avisos de Windows, Claude Desktop y el envío desde el navegador.
