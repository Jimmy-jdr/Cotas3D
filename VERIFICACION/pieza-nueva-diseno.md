# «Pieza nueva»: diseño

27 de diciembre de 2026. **Aprobado.** Las tres etapas hechas en la rama `pieza-nueva`, sin publicar.

## Para qué

Que cualquiera pueda diseñar en el Taller una pieza propia, sin partir de una de las 19 plantillas y sin saber FreeCAD: elige una base, añade operaciones de una lista y la envía a FreeCAD, donde llega con su árbol y sus cotas. Claude puede crearla y cambiarla.

**Objetivos**
- Se usa bien en el móvil y en el ordenador.
- La misma lista de operaciones da la misma pieza en el Taller y en FreeCAD.
- Las cotas se cambian después desde la hoja, el Taller o Claude, y lo añadido a mano en FreeCAD se conserva, como en las 19 plantillas.

**No entra**
- Dibujo a mano alzada, curvas libres, roscas y ensamblajes. Para eso está FreeCAD.
- Traer al Taller operaciones hechas a mano en FreeCAD. Se conservan y se nombran, como ahora.
- Añadir operaciones a las 19 plantillas. Sería el trabajo siguiente, con la misma lista.

**Sería un fracaso** que una pieza se viera bien en el Taller y llegara distinta o rota a FreeCAD, o que cambiara algo en las 19 plantillas o en las piezas ya guardadas.

## Cómo se ve

En las plantillas aparece una tarjeta «Pieza nueva». Al abrirla, el panel de cotas muestra la base y la lista:

```
Pieza nueva
 Base   [Placa v]   Largo 80   Ancho 50   Altura 5
 Bordes
   Esquinas         Redondeo 4 mm          [Editar] [Quitar]
   Borde superior   Chaflán 1 mm           [Editar] [Quitar]
 Operaciones
 1 Taladro Ø 5      4 esquinas, a 8 mm     [Editar] [Quitar]
 2 Rejilla 40 × 20  centrada               [Editar] [Quitar]
 [ + Añadir ]
```

- **Añadir** ofrece los tipos con un dibujo pequeño. La operación entra centrada y con medidas válidas, así que se ve al momento y luego se ajusta.
- Al editar una operación se abren solo sus campos, y se resalta en la vista 3D.
- Deshacer, rehacer, enlaces, QR, JSON, STEP, STL, 3MF, ficha y planos funcionan como en las plantillas.
- Retos y ejercicios no ofrecen esta pieza: necesitan una lista fija de cotas.

## Qué se puede hacer

| | Etapa 1 | Etapa 2 |
|---|---|---|
| Bases | Placa, cilindro | Hexágono, perfil en L, caja abierta |
| Quitar material | Taladro (pasante, ciego, avellanado), hueco rectangular o ranura redondeada, rejilla de ranuras o de agujeros | Los mismos, también en las caras laterales |
| Añadir material | | Saliente rectangular o cilíndrico, texto en relieve o grabado |
| Bordes | Chaflán o redondeo en esquinas, borde superior y borde inferior | Los de las bases nuevas |

**Colocación.** Una operación va centrada, a una distancia de los bordes izquierdo y delantero, o en las cuatro esquinas a un margen. En el cilindro, centrada o repartida en un círculo. Las repeticiones son en fila o en cuadrícula. Si la base cambia de tamaño, lo centrado sigue centrado y lo de las esquinas sigue en las esquinas.

## Reglas

- **Los bordes se aplican a la base, antes que los agujeros**, y se muestran aparte de la lista. Así, añadir un taladro no afecta a los chaflanes. El borde de un agujero se achaflana con el avellanado.
- **Cada operación debe caber en su cara.** Una muesca que se salga por el borde no se admite en esta versión.
- **La pieza debe quedar en un solo sólido.** Dos huecos pueden cruzarse mientras no la partan.
- **Un cambio que no se puede construir no se aplica.** Se conserva la última pieza buena y el aviso nombra la operación y su límite: «Redondeo de las esquinas: 6 mm no cabe; el máximo es 5 mm».
- **Aviso sin bloqueo** cuando quede una pared más fina que dos boquillas.
- **Máximo de 20 operaciones** y de 200 agujeros en total. Con más, dibujar la vista tardaba varios segundos.

## Formas de hacerlo que he considerado

1. **Una lista de operaciones que entienden los dos programas (elegida).** El Taller la construye con su motor y el banco con las operaciones de FreeCAD. Es como funcionan hoy las 19 plantillas. Cuesta más, porque cada operación se programa dos veces y hay que comparar los resultados.
2. **Construir solo en el Taller y enviar la forma terminada.** Es lo más rápido, pero la pieza llegaría como un bloque cerrado y necesitaría Node.js. Es justo lo que se quitó en la fase 2.
3. **Una plantilla más con huecos fijos**, por ejemplo «placa con hasta cuatro taladros y una rejilla». Encaja sin cambiar el formato, pero no deja diseñar algo propio.

## Lo que ya he probado

Pruebas desechables, sin tocar la app, en FreeCAD 26.3 y 1.1.3:

- **Misma pieza en los dos motores.** Una placa con taladros, rejilla, redondeo y chaflán da el mismo volumen en el Taller y en FreeCAD, con tres decimales, en los seis casos probados.
- **Chaflanes y redondeos al cambiar cotas.** En 26.3 aguantan. En 1.1.3 se rompen en 12 de 18 casos si solo se recalcula la hoja. Volviendo a elegir las aristas en cada cambio, las dos versiones dan bien 16 de 18.
- **Los 2 que fallan** son el perfil en L con redondeo y chaflán de 1 mm: no se pueden construir ni desde cero. La causa se estudiará en la etapa 2, que es cuando entra el perfil en L.
- **Rejilla grande.** 60 ranuras en una sola operación tardan alrededor de medio segundo.
- **Radio excesivo.** El motor del Taller da un error que se puede recoger, sin bloquearse.

## Para quien lo programe

- **Formato.** `id: "libre"`, con todas las cotas en `values`, como las plantillas: `base`, `length`, `top`, `topR`… y, por operación, `op3_type`, `op3_d`… Así sirven sin cambios la hoja, los enlaces, el historial y la comparación con FreeCAD. Se mantienen `schema: 1` y el límite de 100 kB. El banco anterior lo rechaza con su aviso de plantilla no admitida, sin dañar nada. Las expresiones no viajan en el archivo: solo números, opciones y textos.
- **Número fijo por operación.** Cada operación lleva un `n` que no se reutiliza. De él salen los nombres de la hoja (`Op3Diametro`), para que quitar o mover otra no los cambie.
- **Taller.** Un módulo propio valida y construye la lista. Las 19 plantillas siguen en `templates.js` y `cad.js`; hay que revisar los sitios que suponen `t.params` (formulario, enlaces, `cadInput`, ficha, retos).
- **Banco.** `operaciones.py` y `secciones.py` ya convierten una lista en operaciones con expresiones de la hoja: la pieza nueva produce esa misma lista. Faltan los bordes y la rejilla, que será un perfil calculado de `perfiles.py`, una sola operación.
- **Bordes.** Las aristas se eligen por su posición en la base, nunca por su número guardado, y se vuelven a elegir en cada cambio desde el Taller, Claude o al adoptar la hoja.
- **Claude.** Sin herramientas nuevas: `crear_pieza` y `simular_cambio` admiten la base y la lista de operaciones, con las mismas confirmaciones de ahora.
- **Pruebas.** Cada operación, en cada base y colocación, se compara entre el Taller y FreeCAD en volumen, envolvente y número de sólidos, al crearla y al cambiarla. Además, listas al azar, piezas con operaciones propias, la prueba en Windows y las 19 plantillas sin cambios.

## Etapas

1. **Taller y FreeCAD con lo básico:** placa y cilindro, con las operaciones de la etapa 1, de principio a fin.
2. **Más bases y operaciones:** la segunda columna de la tabla.
3. **Claude:** crear y cambiar estas piezas hablando.

Cada etapa termina con sus pruebas pasadas. Todo se hace en la rama `pieza-nueva`. Se publica una sola vez, al acabar la tercera, para que en el aula haya que actualizar los ordenadores una única vez.

## Resultado de la etapa 1

- **Archivos.** Taller: `js/libre.js` (cotas y reglas), `js/libre-cad.js` (sólido) y `js/libre-ui.js` (panel). Banco: `cotas3d_fc/libre.py`, con los límites en `libre.json`, que genera el build a partir de `js/libre.js`.
- **Mismas reglas.** El banco acepta y rechaza lo mismo que el Taller, con los mismos avisos. `pruebas/pieza-nueva.py` lo compara con diseños al azar y exige que salgan todas las colocaciones y opciones.
- **Bordes.** Se añade un límite: con esquinas en chaflán, el borde superior o inferior no puede comerse el lado recto.
- **Ranuras.** `sketchRoundedRectangle` da un contorno erróneo si el radio es medio lado. El Taller las dibuja con rectas y arcos.
- **Hoja.** FreeCAD guarda «-5 mm» tecleado como texto. El banco lo entiende y lo devuelve a longitud al adoptar la hoja.
- **Cambios.** Si solo cambian cotas, el banco recalcula. Si cambia una opción o la lista, rehace desde el primer paso distinto y deja lo del alumno al final.
- **Tiempos en FreeCAD.** Una pieza normal, de 1 a 3 s. La más cargada, con 20 operaciones, unos 8 s en 26.3 y 12 s en 1.1.3.
- **Claude.** En esta etapa solo mide estas piezas.

## Objetivo ampliado (27 de diciembre)

La pieza se diseña deprisa en el Taller. Si está bien, se exporta y se imprime. Si hay que añadir o quitar algo, se cambia en el árbol de FreeCAD, sin limitarse a unas cotas.

- **El árbol también decide.** Borrar una operación, un borde o una repetición la quita en el Taller. Borrar solo el taladro de un saliente lo deja macizo. La base y el hueco de la caja no se pueden borrar: el aviso pide Ctrl+Z.
- **Lo cambiado a mano se conserva.** Un croquis editado, una operación suprimida o una propia intercalada siguen ahí al cambiar otras cotas. El Taller avisa de que esos cambios solo están en FreeCAD.
- **Imprimir.** Desde el Taller, en 3MF o STL, como siempre. Si la pieza tiene cambios que solo están en FreeCAD, se imprime desde allí con **Cotas3D → Exportar para imprimir**, que lo incluye todo.

## Resultado de la etapa 2

- **Bases:** hexágono, perfil en L y caja abierta. **Operaciones:** saliente, con taladro o macizo, y texto en relieve o grabado. Todas se colocan en la cara que se elija.
- **Una sola tabla de caras** en `js/libre.js`, que el banco lee de `libre.json`. Cada cara lleva su origen, sus ejes y su rectángulo como sumas de cotas; de ahí salen las expresiones de FreeCAD.
- **Cambiar de base o de cara** recoloca las operaciones donde quepan. El formulario se dibuja de nuevo con sus valores y ayudas.
- **Textos.** El ancho sale de `js/letras-caja.js`, que genera `scripts/letras.mjs` con la misma letra del llavero. Así las reglas saben si cabe sin construirlo.
- **Límites nuevos.** Dos operaciones de una cara no se pisan si una de ellas añade material. Con esquinas redondeadas, el chaflán superior o inferior queda 0,1 mm por debajo del radio: iguales, no se construye en ninguno de los dos motores.
- **Perfil en L con redondeo y chaflán,** la duda de las pruebas previas: el redondeo va en el ángulo interior y el chaflán en las puntas de las alas. No se tocan y se construyen los dos.
- **Cada cota, en la hoja.** `pruebas/pieza-nueva-cotas.py` cambia a mano todas las cotas y opciones en las cinco bases y compara el sólido con el esperado.
- **Sin control para ordenar.** Las operaciones se añaden, editan y quitan. El orden no cambia el resultado, porque no se permite que se pisen las que añaden material.

## Resultado de la etapa 3

- **Las mismas herramientas.** `crear_pieza` con `plantilla = libre` recibe la base, sus cotas y `operaciones`. `simular_cambio` recibe solo lo que cambia: `operacion` con sus cotas edita, `operacion` con `quitar` borra y `tipo` sin número añade. `listar_plantillas` y `describir_parametros` dan los límites, las caras y cuándo cuenta cada cota.
- **Nombres legibles.** `cotas3d_fc/libre_ordenes.py` traduce entre `diametro_mm` y las cotas sueltas (`op1_d`). El Taller sigue leyendo `valores_taller`, que no cambia.
- **Preguntar.** Pide solo las cotas que cuentan con las opciones elegidas. Lo que nadie menciona (bordes, avellanado, repeticiones) no se añade ni se pregunta. Si una opción nueva necesita una cota, la pide aunque la pieza guarde un valor oculto.
- **Proponer.** Pone el valor de partida y lo declara en `supuestos` con su nombre, por ejemplo `operaciones[2].margen_mm`.
- **Avisos.** Una cota que no se usa con las opciones elegidas se rechaza y dice qué la activa. Lo que no cabe da el aviso del Taller.
- **Pruebas.** `pieza-nueva-ordenes.py` (sin FreeCAD), `pieza-nueva-claude.py` (servidor MCP y FreeCAD) y `pieza-nueva.py`, que compara con el Taller qué cotas cuentan y qué lleva el enlace.
