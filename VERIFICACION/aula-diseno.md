# Postura de impresión, tareas, corrección y modo guiado: diseño

27 de diciembre de 2026. **Aprobado** por el docente. Rama `aula-entregas`, desde `main` en 3ecc54a.

| Fase | Estado |
|---|---|
| 1 · Postura de impresión | Terminada. Pendiente de que abras los tres 3MF en Bambu Studio |
| 2 · Tareas y entregas | Terminada |
| 3 · Corrección y seguimiento | Terminada |
| 4 · Para quien empieza | Terminada |
| 5 · Cierre | Terminada. Publicación autorizada por el docente el 28 de diciembre de 2026 |

Para seguir en otra conversación, lee «Cierre de la fase 5» y «Para publicar».

Marcas de este documento: **[F]** sale de una fuente, citada al final · **[C]** es criterio de la app y se puede cambiar ·
**[M]** lo he medido en un ensayo desechable, fuera del repositorio.

## Para qué

- Un docente de FP reparte una tarea, recibe las entregas y las corrige.
- Quien empieza en impresión 3D llega de la idea a la pieza sin ayuda.
- Cada pieza sale ya colocada en la mejor postura.

**No entra:** cuentas, servidor, seguimiento en directo, garantizar la autoría, ni laminar dentro de la app. La entrega lleva el diseño
de Taller: lo que el alumno añada a mano en FreeCAD no viaja en ella.

**Sería un fracaso** que un diseño guardado diera otra pieza, que la app dijera «sin soportes» y no fuera cierto, que un
archivo dañado borrara trabajo, o que el nombre de un alumno acabara en un archivo.

## Decisiones aprobadas

1. **El archivo de entrega:** opción A, un solo PDF que se lee en cualquier sitio y lleva los datos dentro (Fase 2, «Entregar»).
2. **Tres ajustes en el orden de decisión de la postura** (Fase 1, «Orden de decisión»). Seguido al pie de la letra, tu orden pone
   los platos de la garita de canto, sin apoyo, y un hexágono de 11 mm de grueso a 97 mm de alto para ahorrar 6 mm² de soporte.

---

# Fase 1 · Postura de impresión

## Lo que había antes (confirmado en el código)

- `js/view.js` solo gira el conjunto sobre Z, y `exports.js` exporta ese grupo al STL y al 3MF.
- El selector `up` de `js/phase2.js` alimenta la vista de capas, los avisos y la masa. No llega ni al STL ni al 3MF.
- El 3MF salía ya centrado en la cama y en la zona positiva, como pide la norma, con el origen en la esquina delantera izquierda **[F1]**.
  (La primera versión de este documento decía lo contrario. Era un error mío.)
- Si dos cuerpos de un 3MF ajeno no comparten la misma Z mínima, Bambu Studio los funde en un solo objeto sin preguntar **[F2]**.
  Antes todos la compartían; con la postura automática se garantiza cuerpo a cuerpo.
- Bambu Studio conserva el giro y las separaciones de un 3MF ajeno, y recentra el conjunto en la cama **[F2]**.

## Lo que dice el ensayo

He medido las seis posturas de cada cuerpo de las 19 plantillas en valores nominales, mínimos y máximos (los máximos, en X1), y de
80 «Piezas nuevas» sacadas del generador que ya usa la batería.

- **En las plantillas la postura de diseño ya es la mejor**, en nominales y en mínimos (al engranaje no le medí los mínimos: mi combinación no
  se podía construir). Solo cambian dos casos extremos: el llavero
  de 256 mm de alto y el clip de carril de 256 mm de ancho. En las plantillas lo que se gana es la colocación, los avisos y la explicación.
- **Donde la postura automática cambia algo es en «Pieza nueva»**: 7 de 80. Ejemplo: una placa pasa de 196 mm² de soporte a cero al darle la vuelta.
- **Necesitan soportes en su mejor postura:** los platos y el techo de la garita (1534 mm² cada uno), la base de la Caja ESP32 (204 mm²) y
  la caja con una ventana de más de 20 mm.

## Cómo se ve

Sustituye al selector «Eje vertical», debajo de la vista 3D:

```
 Para imprimir                         Placa 1 de 2  [<] [>]
 ┌───────────────────────────────────────────────────────┐
 │  Base de dos cámaras                                   │
 │  ▲ Necesita soportes: 204 mm², a 22,5 mm de altura.    │
 │    Es la zona naranja de la vista.                     │
 │    Ninguna postura lo evita; esta es la que menos pide.│
 │    [Ver la zona]  [Comparar y cambiar la postura]      │
 │                                                        │
 │  Tapa interior ESP32                                   │
 │  ✓ Apoyada en esta cara porque no necesita soportes.   │
 │    [Comparar y cambiar la postura]                     │
 └───────────────────────────────────────────────────────┘
```

«Comparar y cambiar la postura» abre la lista con lo que cuesta cada una. Reúne en un solo botón los dos del primer diseño, que abrían la misma lista:

```
 Cara que va sobre la cama
 (•) Inferior    sin soportes          12 mm de alto   recomendada
 ( ) Superior    soportes 215 mm²      12 mm
 ( ) Lado 2      puentes de 4 mm       12 mm
 ( ) Lado 1      no se sostiene
 La has cambiado a mano.   [Volver a la recomendada]
```

- Con 1 a 10 mm² en el aire no dice «no necesita soportes», sino «casi no necesita soportes», y manda mirarlo en Bambu Studio.
- En modo ejercicio la explicación se oculta, igual que hoy se ocultan las comparaciones que dan la respuesta.
- Las lecciones siguen usando el cálculo por ejes de siempre: sus resultados no cambian. La ficha dirá la postura real de cada cuerpo.

## Orden de decisión

| | Criterio | Cómo se mide |
|---|---|---|
| 1 | Cabe en la impresora **y no vuelca** | El centro de masas cae dentro del apoyo, con un margen de 1/40 de la altura **[C]** |
| 2 | Menos soporte | Superficie que mira hacia abajo a más de 45° **[F3]**, sin contar puentes ni repisas pequeñas |
| 3 | Apoyo y estabilidad | Aviso de pieza esbelta que ya existe: 60 mm o más y más de cuatro veces su lado menor |
| 4 | Resistencia | Solo si se conoce la carga: las capas siguen la línea de la pinza en la abrazadera y el clip de carril **[C]** |
| 5 | Menos puentes | Desempata antes que la altura; si no, el distanciador hexagonal se imprimiría tumbado y su taladro saldría ovalado. Para dejar la del diseño hace falta menos de la mitad **[C]** |
| 6 | Menos altura | También menos tiempo: la pieza es la misma y lo que cambia es el número de capas. Diferencias de menos del 10 % no cuentan **[C]** |
| = | Empate | La postura del diseño |

**Los tres ajustes sobre tu orden**
- «No vuelca» pasa al principio. Una postura que se cae no es una candidata.
- Si ninguna postura evita los soportes, solo se deja la del diseño cuando otra pide menos de la mitad y conserva la mitad del apoyo.
- Los puentes que se salvan no cuentan como soporte, pero desempatan.

### Umbrales

| | Valor | De dónde sale |
|---|---|---|
| Voladizo | más de 45° desde la vertical | **[F3]**. Es más prudente que Bambu Studio, que por defecto pone soporte a partir de 60° **[F4]** |
| Puente sin aviso | hasta 10 mm | **[F4]**: Bambu Studio no lo soporta. Tampoco justifica dejar la postura del diseño **[C]** |
| Puente con aviso | de 10 a 20 mm | **[C]**; 20 mm es el límite que ya usa la app |
| Puente que pide soporte | más de 20 mm | **[C]** |
| Isla: superficie que empieza en el aire | desde 0,5 mm² pide soporte siempre | **[C]** |
| Repisa tolerada | hasta 1,5 mm de ancho | **[C]**. Bambu Studio deja sin soporte franjas de hasta unos 2,1 mm **[F4]**. Es más estricto a propósito y está sin ensayar |
| «Necesita soportes» | desde 10 mm² | **[C]** |
| Separación entre cuerpos | 5 mm | **[C]** |

## Cómo funciona

- **`js/postura.js`**, sin DOM: recibe las mallas ya calculadas y devuelve la postura de cada cuerpo, las medidas y la zona con soporte.
  Mira la pieza por columnas en una rejilla fija, así que el mismo diseño da siempre el mismo resultado. **El motor no cambia**, ni su huella.
- **Candidatas:** los seis sentidos de los ejes y, en «Pieza nueva», las caras planas de la base que pueden apoyar (los seis lados del hexágono).
- **Se calcula en un proceso aparte** del navegador. Mientras tanto se ve la postura del diseño y las descargas esperan. Una «Pieza nueva» tarda de media entre 40 y
  80 ms y la peor, un organizador de 256 mm, unos 5 s **[M]**, en este servidor. No está medido en un iPhone real.
- **Solo las caras planas sirven de apoyo.** Un cilindro tumbado no cuenta como apoyado.
- **Colocación:** cuerpos en filas, centrados. Giro en planta de 0°, 90° o, si no cabe, el menor que quepa. Lo que no cabe pasa a otra placa. La garita
  nominal cabe en una placa de la X1 y necesita dos en la A1 mini **[M]**.
- **La esquina de 18 × 28 mm** delantera izquierda de X1/P1 no se puede usar **[F5]**. Si la pieza la ocupa, se avisa.
- **Excepciones:** la bisagra es un solo bloque y no se gira. Una cara a 1 mm o menos de otra pieza del mismo bloque cuenta como apoyada: es la holgura que la hace
  funcionar, y un soporte ahí la soldaría **[C]**. La probeta de puentes no se gira y sus voladizos se llaman «el ensayo». La de flexión
  conserva la postura; se puede cambiar a mano, con el aviso «cambia lo que mide el ensayo».

### Qué usa la postura

| Usa la postura | Conserva las coordenadas del modelo |
|---|---|
| Vista 3D, sección, avisos, límites de medidas, STL, 3MF, ZIP, GLB, capas y masa | STEP, planos, DXF, FreeCAD, ejercicios |

**Límites de medidas.** El máximo de cada cota pasa a ser el mayor con el que la pieza cabe en alguna postura admitida, también en diagonal. La probeta de flexión de
20 mm de ancho pasa de 256 a unos 340 mm en X1. Hay que cambiar las pruebas que hoy fijan 256 y la copia de esas reglas en el banco (`camas.py`).

**3MF.** Un archivo por placa (`caja-placa-1-de-2.3mf`), cada cuerpo con su malla en Z = 0 y su sitio en la cama. El ZIP los lleva todos.

### Qué se guarda

- La postura recomendada **no se guarda**. La cambiada a mano va en un dato opcional: `"postura":[{"cuerpo":"Techo","arriba":"-Z"}]`, también en el enlace.
- La versión publicada de Taller y la del banco abren un diseño con `postura` y lo ignoran. Comprobado con las dos.
- El «Giro en placa» guardado se respeta tal cual. El antiguo `analysis.up` se sigue leyendo y no se convierte en postura: nunca llegó al STL.

## Las reglas que suponen la pieza apoyada en su base

Ranuras de pared hasta 45°, texto recto en pared y pestañas solo en caras horizontales.

**Propongo mantenerlas.** Garantizan que siempre haya una postura buena, la de diseño, y esa postura siempre compite. La automática solo la
sustituye si la pieza real, medida ya con sus ranuras y su texto, sale mejor en otra. Así las reglas no tienen que ser ciertas en la postura nueva: lo comprueba la medida.
La app añade al motivo de los 45°: «Vale para la pieza apoyada en su base». El motor y el banco conservan su texto, porque cambiarlo obligaría a cambiar la huella del motor.

Descarto que las reglas dependan de la postura. La postura depende de la geometría y la geometría de las reglas: una ranura válida podría dejar de serlo al añadir un taladro,
los diseños guardados podrían rechazarse y FreeCAD tendría que conocer la postura.

## «Exportar para imprimir» de FreeCAD

| | A favor | En contra |
|---|---|---|
| **A. Copia del módulo en Python (propuesta)** | Mide la pieza real, con lo que ha añadido el alumno. Sin Node ni conexión | Dos versiones que comparar en las pruebas |
| B. Usar la postura que envía Taller | Poco trabajo | Falla en cuanto el alumno añade algo, que es para lo que está FreeCAD |
| C. Ejecutar el JavaScript con Node | Un solo código | Vuelve a exigir Node, que ya se quitó |

Con A, la orden pregunta la impresora (la recuerda), escribe un 3MF por placa y dice lo mismo que Taller. Una casilla permite exportar «tal como está». Respeta la postura cambiada a mano
que venga en el diseño. Los sólidos del documento no se mueven. Si faltara numpy, guarda la pieza tal como está y lo dice; FreeCAD 26.3 y 1.1.3 lo traen. En «Pieza nueva», FreeCAD no dice qué operación pide el soporte: eso solo lo sabe Taller.

## Garita y Caja ESP32: cambios de diseño, sin aplicar

**Garita.** El alero baja 5 mm en 8: 58° desde la vertical. Con **desnivel 8 y paso vertical 11** queda a 45° y el soporte pasa de 1534 mm² por plato a **cero [M]**. El canal de aire entre
platos queda parecido (de 7,0 a 6,5 mm, calculado) y cada plato mide 1 mm más de paso.
No basta con cambiar los valores de partida: los enlaces `#d1` solo guardan lo que difiere de ellos, y una garita ya compartida cambiaría de forma. Propongo un botón
«Evitar soportes» que ponga esas dos cotas, o un valor inicial distinto del valor de partida, solo para diseños nuevos.

**Base de la Caja ESP32.** Son dos repisas interiores de 2 mm a lo largo de las paredes largas, a 22,5 mm de altura, donde se apoya la tapa interior. Ninguna cota las reduce. Propongo un chaflán de
45° por debajo. Cambia la geometría, así que sería una opción nueva («Repisa: recta o con chaflán») y los diseños guardados seguirían con la recta. Toca el motor y el banco. La ventana USB es un puente de 12 mm: se avisa y se
imprime sin soporte.

**Caja con ventana.** Hasta 20 mm es un puente; con 22 mm ya pide soporte **[M]**. El aviso dirá «ventana de 20 mm o menos».

## Pruebas de la fase

- Las 19 plantillas en nominales, mínimos y máximos, en las cuatro impresoras, y al menos 80 piezas nuevas con operaciones en todas las caras.
- Se lee el **archivo exportado**: cada cuerpo toca Z = 0, cabe, no se solapa, está en la zona positiva y conserva su volumen.
- El mismo diseño, dos veces y con los cuerpos en otro orden, da lo mismo.
- Taller y FreeCAD eligen la misma postura. Diseños, enlaces y retos antiguos, igual que ahora.
- Recorrido en iPhone y ordenador: cambiar, volver a la recomendada, recargar, enlace, placas.
- **Tres 3MF para ti:** una «Pieza nueva» que se da la vuelta, la Caja ESP32 (tres cuerpos) y la garita (seis).

---

## Cierre de la fase 1

**Hecho.** Todo lo de esta fase, salvo los cambios de diseño de la garita y la Caja ESP32, que esperan tu decisión.

**Comprobado**

- Batería sin FreeCAD, en Linux: **81 correctas y 0 con fallo** (las 78 de antes y 3 nuevas). Se omite `esquema.cjs`, porque falta ajv.
- Archivos exportados: 246 archivos 3MF y STL con 303 cuerpos. Todos tocan la cama, caben, no se solapan y son cerrados. Medido en X1/P1, A1 mini y H2D; la cama de la A1 mide lo mismo que la de la X1.
- Los tres 3MF para Bambu Studio, abiertos sin avisos con lib3mf 2.5.0, la biblioteca de referencia del consorcio 3MF, en modo estricto.
- Batería completa de FreeCAD, en Linux: 24 pruebas correctas y 0 con fallo, tanto en la 26.3 como en la 1.1.3.
- FreeCAD y Taller eligen lo mismo en 60 diseños, en las dos versiones.
- Windows, con FreeCAD 26.3: las 12 partes correctas.
- Mac, con FreeCAD 26.3: las 13 partes correctas. Algunas necesitaron dos o tres intentos porque GitHub no tenía máquinas. Eso sale como «cancelled» y se repite con `gh run rerun NÚMERO --failed`.
- La ventana «Exportar para imprimir», abierta en las dos versiones con la garita.
- La huella de `js/engine.js` no ha cambiado.

**Lo que conviene saber**

- Al seguir tu orden, soporte antes que altura, un hexágono de 112 mm se pone de canto para evitar 85 mm² de soporte. La app avisa de que queda alto y estrecho. Si prefieres lo contrario, se cambia en `elegir` (`js/postura.js`) y en su copia de `postura.py`.
- La máquina en la que falle el proceso aparte calcula la postura en la propia página: tarda lo mismo, pero la pantalla se para ese rato.

- La base de la Caja ESP32 tiene dos huecos cerrados de 1,6 mm, entre dos columnas, las paredes y la repisa. Ya estaban en la versión publicada y no afectan a la impresión. Se pueden quitar a la vez que se haga la opción del chaflán.
- FreeCAD, al abrir un 3MF con varios cuerpos, los junta en una sola malla. Es cosa de su lector: hace lo mismo con los suyos.

**Queda por tu parte**

1. Abrir los tres 3MF en Bambu Studio y decir si hay que girar algo.
2. Decidir los cambios de la garita y de la Caja ESP32 («cambios de diseño, sin aplicar»).

### Dónde está cada cosa

| Archivo | Qué hace |
|---|---|
| `js/postura.js` | Medir, elegir y colocar. Sin DOM. `REGLAS` tiene los umbrales |
| `js/postura-textos.js` | Frases, consejo de qué cota cambiar y `preparada(medidas, diseño)`, que lo reúne todo |
| `js/postura-worker.js` → `js/posturas.js` | Proceso aparte; el segundo lo genera `npm run build` |
| `js/postura-ui.js`, `js/ui.js` | Panel «Para imprimir», placas y descargas |
| `js/view.js`, `js/exports.js` | `piezas(r, placa)` da los cuerpos colocados y los exportadores los reciben así |
| `cotas3d_fc/postura.py`, `impresion.py` | Copia de las reglas y exportación por placas en FreeCAD. **Si cambias un umbral, cámbialo en los dos** |
| `pruebas/postura*.{mjs,py}` | Pruebas de la fase, ya en `INVENTARIO.md` |

## Para empezar la fase 2

- **Ya decidido:** entrega en un PDF con los datos dentro. No hace falta volver a preguntarlo.
- **Orden propuesto:** formato `cotas3d-tarea-1` y su lectura sin DOM; reparto de datos por número; editor del profesor; pantalla del alumno con guardado propio; PDF de entrega.
- **Se apoya en la fase 1:** el criterio «sin soportes» sale de `preparada(…).cuerpos[i].medidas`, con `pide` a cero en la postura elegida. Los criterios se recalculan en la fase 3 desde el diseño, así que la comprobación va en un módulo sin DOM.
- **Antes de tocar nada:** `pruebas/bateria.sh` en verde. FreeCAD se instala desde conda-forge (26.3 y 1.1.3) y se indica con `--freecad`. Con cuatro procesadores, repártela con `--solo` y `--excluir` en copias del repositorio.
- **Después de tocar:** `npm run build`; si cambia el banco, antes `python3 scripts/publicar-escritorio.py`. La huella de `js/engine.js` no debe cambiar.
- **Mac:** una subida nueva cancela la prueba en marcha.

---

# Fase 2 · Tareas y entregas

## El profesor crea la tarea

```
 Nueva tarea
 Título       [ Caja para sensor              ]
 Pieza        (•) Plantilla [Caja con tapa v]  ( ) Pieza nueva
 Enunciado    [ …                             ]
 Fecha        [ 15/02/2027 ]  orientativa: la app no cierra la entrega
 Solución     [ ] El alumno puede verla al entregar

 Criterios                                      Puntos
 1 Largo       de 50 a 90, de 5 en 5     dato     2
 2 Pared       de 1,6 a 2,8, de 0,4      dato     1
 3 Masa        como mucho 25 g                    2
 4 Sin soportes                                   1
 Preguntas
 5 Volumen de la pieza, en cm³   cálculo ±2 %     2
 6 ¿Por qué se apoya en esta cara?   abierta      2
 [+ Criterio] [+ Pregunta]                Total  10

 Datos: 36 combinaciones distintas. Hasta 36 alumnos no se repite ninguna. ✓
 [Probar como alumno 7]   [Compartir]   [Guardar copia del profesor]
```

- **Criterios:** cota con valor propio o igual para todos, medida (tamaño, volumen, masa), sin soportes, cabe en la impresora y, en «Pieza nueva»,
  número de operaciones de un tipo («al menos 4 taladros de 5 mm»).
- **Preguntas:** de cálculo (la respuesta sale de la pieza del alumno, con tolerancia), de cuestionario (también del banco actual) y abiertas, que puntúa el profesor.
- **Formato nuevo `cotas3d-tarea-1`.** Los `cotas3d-reto-1` se abren igual y dan los mismos datos que hoy.
- **Compartir:** enlace `#t1=…` y QR con los mismos límites que los diseños. Si no cabe, se ofrece el archivo y se dice por qué.
- **Sin servidor no hay secretos.** Si el alumno no puede ver la solución, el enlace no lleva las respuestas del cuestionario: quedan en la copia del profesor. Las de cálculo se deducen de la pieza,
  y quien sepa programar podría obtenerlas.
- **Si se pierde la copia del profesor**, los criterios se corrigen igual con el enlace. Solo faltarían las respuestas del cuestionario.

### Datos distintos para cada alumno

Hoy cada criterio tiene tres valores. Con dos criterios, 40 alumnos se reparten **6 combinaciones [M]**.

Propongo mínimo, máximo y paso por criterio, y repartir las combinaciones por número de lista sin repetir hasta agotarlas. Con 9 × 7 valores, **40 alumnos reciben 40 combinaciones distintas [M]**.

- Los datos salen de la tarea y del número, sin azar del dispositivo: son iguales en cualquier móvil. «07» y «7» son el mismo alumno.
- Un alias de texto recibe una combinación al azar fija, que sí puede coincidir con otra.
- Al crear la tarea se comprueba que todas las combinaciones se pueden construir y se avisa si hay menos que alumnos.

## El alumno la hace

```
 Caja para sensor · hasta el 15/02/2027
 Tu número de lista o un alias. No escribas tu nombre.
 [ 7 ]  [Empezar]
```
```
 Tarea · alumno 7                          Guardado hace 5 s
 Te falta: 3 de 6
 ✓ Largo: 65 mm
 ✗ Pared: 2,0 mm       ahora 1,6           [Ir a la cota]
 ✓ Masa: como mucho 25 g    ahora 21 g
 ✓ Sin soportes
 ○ Volumen de la pieza      sin responder  [Responder]
 ○ Por qué se apoya aquí    sin responder  [Responder]
 [Entregar]
```

- Si el alias parece un nombre y apellidos, se avisa y se pide otro.
- Cada tarea se guarda aparte: abrirla **no toca el diseño** que el alumno tuviera. «Salir de la tarea» vuelve a él. En un ordenador compartido hay «Borrar mi trabajo de este equipo».
- Safari puede borrar lo guardado tras siete días de uso sin entrar en la página **[F6]**. Se dice en la tarea y se ofrece descargar una copia.
- En las preguntas solo se dice si están respondidas, no si son correctas.

## Entregar

| | A favor | En contra |
|---|---|---|
| **A. Un PDF con los datos dentro (propuesta)** | Un solo archivo. El aula virtual lo muestra y el profesor lo lee sin la app. Los datos son un adjunto normal de PDF **[F7]** | Si el alumno lo «imprime a PDF» o lo rehace, se pierden los datos. La app lo detecta y lo dice |
| B. Un ZIP con el PDF y los datos | Fácil de entender | Safari en Mac lo descomprime al descargar por defecto **[F8]** y el alumno sube solo una parte. No se ve en el aula virtual |
| C. Dos archivos | Sencillo de programar | No es un único archivo: faltará uno |

He metido un diseño dentro de un PDF hecho con el generador de la app, lo he abierto y vuelto a guardar con otro programa, y los datos salen idénticos **[M]**. No lo he probado en Moodle ni en un iPhone real.

```
 Entrega lista: entrega-caja-sensor-07.pdf
 Súbelo a la tarea del aula virtual. No lo cambies ni lo vuelvas a guardar.
 [Descargar]     Aún te falta 1 cosa: «Por qué se apoya aquí»
```

Lleva la tarea, el alias, las respuestas, la justificación y el diseño completo (`cotas3d-entrega-1`). **No lleva** autor, grupo ni identificadores del dispositivo, aunque estuvieran en el plano. Se puede entregar incompleta.

## Cierre de la fase 2

**Hecho.** Todo lo de esta fase, en la página nueva **Aula y descargas → Tareas**.

**Comprobado**

- Batería sin FreeCAD, en Linux: **84 correctas y 0 con fallo**. Se omite `esquema.cjs`, porque falta ajv.
- FreeCAD 26.3 y 1.1.3: correctas. Se pasaron con el código de la fase 3, que incluye el de esta.
- Windows: las 12 partes correctas. «Instalación desde cero» se repitió porque falló una descarga por la red.
- Mac: 3 partes correctas y ninguna con fallo cuando la subida de la fase 3 sustituyó la prueba. La de la fase 3 incluye todo este código.

**Corregido de paso.** Ya pasaba en la versión publicada:

- Volver a escribir el mismo valor en una cota la dejaba pendiente y bloqueaba la exportación.
- El aviso de un enlace de diseño dañado desaparecía al terminar el sólido.

**Lo que conviene saber**

- El editor de tareas **sustituye** al de retos. Los `cotas3d-reto-1` se siguen abriendo en Ejercicios con los mismos datos, y desde el editor se copian a una tarea. En la copia los datos de cada alumno cambian, y el criterio de
  seguridad de la viga no pasa: la app lo dice.
- Los datos de cada alumno salen del título, la pieza y los intervalos. Si el profesor cambia uno de los tres después de repartir, cambian los datos de todos. El editor lo avisa.
- Las medidas totales incluyen todos los cuerpos como se ven en la app: en la caja con tapa, la X suma la caja y la tapa.
- Lo que la tarea pregunta no se enseña resuelto: se ocultan el volumen y la masa de Cálculos, o el tamaño, y tampoco salen en la ficha PDF. No es un secreto: el STL o el laminador lo dicen.
- La justificación es un campo aparte y no tiene puntos. Si quieres puntuarla, añade una pregunta abierta.
- Si el alumno puede ver la solución, aparece después de descargar la entrega. Las entregas que haga desde entonces llevan `vista: true`.
- La entrega lleva una suma de control que detecta un archivo estropeado o tocado a mano. **No garantiza la autoría**: quien sepa programar puede rehacerla.
- El aviso de que el alias parece un nombre usa una lista corta de nombres frecuentes **[C]**. No los reconoce todos.
- Límites **[C]**: 20 criterios, 20 preguntas, 200 valores por criterio, tarea de 100 kB y enlace de 9000 caracteres, el mismo que el de los diseños.

**No probado:** subir el PDF a un aula virtual real, un iPhone real ni leer el QR con la cámara de un móvil (lo ha leído un programa, OpenCV).

### Dónde está cada cosa

| Archivo | Qué hace |
|---|---|
| `js/tarea.js` | Formato `cotas3d-tarea-1`, enlace `#t1`, alias, datos por alumno, `medir`, `comprobar`, `corregir` y copia de retos. Sin DOM |
| `js/entrega.js` | Formato `cotas3d-entrega-1`: `montar`, `leerEntrega`, `leerArchivo` (PDF o JSON) y `pdfEntrega`. Sin DOM |
| `js/paginas.js`, `js/drawing-export.js` | Escritura del PDF por páginas, imágenes y archivo adjunto |
| `js/tarea-editor.js` | Editor del profesor |
| `js/tareas-ui.js` | Página «Tareas», barra con lo que falta, guardado y entrega |
| `js/ui.js` | `guardar()` escribe en la tarea abierta o en el diseño propio; `abrirArchivo()` reconoce cualquier archivo de la app |
| `js/view.js` | `foto(ancho, alto)`: imagen de la pieza para el PDF |
| `pruebas/tareas.mjs`, `entregas.mjs`, `tareas-web.mjs` | Pruebas de la fase, ya en `INVENTARIO.md` |

Se guarda en `Cotas3D-tarea/t/<huella>/<alias>`, `Cotas3D-tarea/activa`, `Cotas3D-tarea/borrador` y `Cotas3D-tarea/prueba`.

## Para empezar la fase 3

- **La lectura ya está hecha.** `leerArchivo(bytes)` devuelve la entrega validada o lanza un mensaje para mostrar. Lee también PDF que otro programa haya vuelto a guardar.
- **Cómo corregir una entrega:** usa la tarea del profesor y comprueba con `huella(tarea)` que es la misma. Con `e.diseno`, construye la pieza en el proceso del motor y calcula `medir(diseno, {meshes, volumen, medida})` y
  `medirImpresion(preparada(…))`. Después, `comprobar(tarea, e.alias, e.diseno, medidas)` y `corregir(tarea, e.respuestas, medidas)`. `e.resultado` es lo que decía la app del alumno: solo sirve para avisar si no coincide.
- **`corregir` devuelve `ok: null`** en las abiertas y en las de cuestionario si la tarea no lleva la correcta. Esas necesitan la copia del profesor.
- **Datos de otro alumno:** compara `datos(tarea, alias)` con los valores del diseño para los demás números de la clase (`tarea.alumnos`).
- **Diseños idénticos:** compara `soloPieza(diseno)` como texto. Avisa solo si la tarea da datos distintos por alumno.
- **Dónde va:** la pantalla «Corregir», en la misma página «Tareas», debajo del editor. La base del profesor, en `Cotas3D-aula`.
- **`fflate` ya está en la app** para leer el ZIP del aula virtual. Hay que poner límite al tamaño descomprimido, como hace `leerArchivo`.
- **Sin tocar:** `js/engine.js` conserva su huella y el banco de FreeCAD no cambia en esta fase.

---

# Fase 3 · Corrección

```
 Corregir · Caja para sensor
 Tarea   [copia del profesor]      Clase  del 1 al [24]
 Arrastra aquí las entregas o el ZIP del aula virtual   [Elegir archivos]
 Rehaciendo piezas… 14 de 22   [Parar]

 Alias  Entrega   Criterios  Nota   Avisos
 1      sí        6 de 6     10,0
 2      sí        4 de 6      6,5
 3      no                          Sin entrega
 7      sí        5 de 6      8,5   Ha entregado 2 veces
 8      sí        4 de 6      6,0   Falta valorar 1 pregunta abierta
 9      sí        1 de 6      1,5   Usa los datos del alumno 6
 ?      dañada                      «PDF sin datos»: pide que la repita
 Un aviso no es una acusación. Decides tú.
 [Notas en CSV]  [Comentarios en PDF]  [Copia de seguridad]
```
```
 Alumno 7                                        [<] [>]
 [ pieza en 3D ]    Esperado     Entregado   Puntos
 Largo              65 mm        65 mm       2 / 2
 Pared              2,0 mm       1,6 mm      0 / 1
 Masa               ≤ 25 g       21 g        2 / 2
 Sin soportes       sí           sí          1 / 1
 Volumen            18,4 cm³     18,2        2 / 2
 Por qué…           «No necesita soportes»   [1,5] / 2
 Comentario  [ …                                ]
 Propuesta 7,0 + 1,5 de la abierta = 8,5   Tu nota [ 8,5 ]
```

- **La pieza se rehace** con el motor desde el diseño, y los criterios se calculan con **la tarea del profesor**, no con la que trae el archivo. Si el archivo traía otro resultado, se avisa.
- **Avisos:** entrega repetida (cuenta la última cargada y se puede elegir otra), datos de otro alumno, diseños idénticos, tarea distinta, alias fuera de la lista y archivo dañado. Si la tarea pide lo mismo a
  todos, «diseños idénticos» solo informa.
- **ZIP del aula virtual:** en Moodle las carpetas suelen llevar nombre y apellidos **[F9]**. La app las usa solo para localizar un archivo dañado, en pantalla. No las guarda ni las exporta.
- **Límites [C]:** 300 archivos, 10 MB por archivo, 200 MB descomprimidos y un ZIP dentro de otro. Un archivo malo no detiene a los demás.
- **CSV:** separado por punto y coma, con coma decimal y marca UTF-8, que es lo que abre Excel con Windows en español **[F10]**. Una celda que empiece por `=`, `+`, `-` o `@` se escribe como texto, para que Excel no la
  ejecute. Lo confirmarás tú en tu Excel: aquí no lo tengo.
- **PDF de comentarios:** un ZIP con un PDF por alumno, con el alias en el nombre.

```
 Seguimiento
 Alias  Soporte  Caja  Engranaje     Lo que más falla
 1      7,5      10,0   9,0          Holgura de la tapa   14 de 22
 2      5,0       6,5   7,0          Masa                  9 de 22
```

Se guarda en el dispositivo del profesor, con copia de seguridad en un archivo (`cotas3d-aula-1`), restaurar y borrar, los dos con confirmación. El manual dirá que sin servidor no hay seguimiento en directo y que un archivo
local no garantiza la autoría.

## Cierre de la fase 3

**Hecho.** Todo lo de esta fase, en **Aula y descargas → Tareas → Para el profesorado: corregir entregas**, debajo del editor.

**Añadido al diseño aprobado**

- **Selector de clase.** Dos grupos tienen cada uno su alumno 7. Sin separar las clases, sus notas se mezclarían.
- **Aviso «La pieza es la de partida, sin cambios».** Sin él, quien no toca nada podía salir como «datos de otro alumno» solo porque el valor de partida coincide con el de un compañero. La prueba de punta a punta lo encontró.
- **La fecha del CSV va como año-mes-día.** Escrita como 10/02/2027, un programa en inglés la lee como 2 de octubre. Lo vi al abrirla en LibreOffice.

**Comprobado**

- Batería sin FreeCAD, en Linux: **86 correctas y 0 con fallo**, con dos pruebas nuevas. Se omite `esquema.cjs`, porque falta ajv.
- FreeCAD 26.3 y 1.1.3: todas correctas. `pieza-nueva-cotas.py` agotó sus 15 minutos en la 1.1.3 con el equipo cargado; repetida a solas, correcta en 7.
- Windows: las 12 partes correctas. Mac: las 13 correctas.
- **De punta a punta:** la app del alumno hace la entrega, el profesor la carga y las dos cuentas de criterios coinciden, con la caja y con la carcasa, en ordenador y en iPhone 13 emulado.
- **Archivos dañados:** cortados, cambiados, de otro tipo, ZIP con contraseña, ZIP dentro de otro y copias de seguridad tocadas. Cada uno da su mensaje y no cambia nada de lo guardado.
- **Lo que trae el archivo no cuenta:** entregas que dicen «cumple todo» con una pieza que no cumple sacan los puntos de la pieza.
- **CSV:** abierto en LibreOffice con ajustes de España: números, fechas y saltos de línea correctos.

**Corregido de paso**

- Con una tarea empezada, abrir el enlace de otra podía dejar abierta la primera. Era un fallo de la fase 2.

**Lo que conviene saber**

- **La tarea que repartes desde este navegador queda lista en «Corregir»** al pulsar Compartir o Guardar copia del profesor. En otro dispositivo, abre tu copia.
- Sin tu copia puedes usar la tarea que traen las entregas. La pantalla lo dice, porque esa tarea la podría haber cambiado un alumno y no lleva la respuesta correcta del cuestionario.
- Cuenta la última entrega **cargada**, no la de fecha más reciente: la fecha sale del reloj del alumno.
- Una pieza que el motor no puede construir no cumple los criterios que dependen de medirla. Si lo que falla es el motor, la app no pone nada y ofrece «Rehacer las que faltan».
- Una pregunta abierta sin valorar suma 0 en la nota propuesta. La tabla avisa, y el CSV deja su celda vacía.
- El PDF de comentarios no lleva los avisos. Las respuestas correctas solo salen si la tarea deja ver la solución.
- Los nombres de carpeta del aula virtual solo se ven en la lista de archivos que no se han podido usar. No se guardan ni se exportan.
- Safari puede borrar lo guardado tras siete días sin abrir la página **[F6]**. La pantalla y el manual piden descargar una copia al terminar.
- Límites **[C]**: los del diseño, 2000 letras por comentario, 60 clases, 500 tareas y 60 MB por copia de seguridad.

**No probado:** el ZIP de un aula virtual real, el CSV en Excel, un iPhone real ni una clase entera de entregas en un equipo lento.

### Dónde está cada cosa

| Archivo | Qué hace |
|---|---|
| `js/aula.js` | Carga de archivos y ZIP, puntos, avisos, CSV, PDF de comentarios, seguimiento y copia `cotas3d-aula-1`. Sin DOM |
| `js/aula-base.js` | Lo que se guarda, en la base IndexedDB `Cotas3D-aula`: un registro por clase (`c/`), por tarea (`t/`) y por tabla (`n/`) |
| `js/reconstruir.js` | Rehace cada pieza con sus propios procesos de motor y postura, sin tocar la que está abierta en el Taller |
| `js/aula-ui.js` | Pantalla «Corregir» |
| `pruebas/aula.mjs`, `corregir-web.mjs` | Pruebas de la fase, ya en `INVENTARIO.md` |

## Para empezar la fase 4

- **Los errores ya dicen de qué cota son:** `errorCota` pone en `campos` las cotas que fallan y `validarEntrada` (`js/ui.js`) los muestra. Falta el arreglo: calcúlalo con `maximo` y `recorrido` (`js/medidas.js`), compruébalo con
  `validateDesign` y ofrece el botón solo si pasa.
- **Al tocar una cota** hoy solo señalan cuatro, `height`, `outer`, `bore` y `flat`, con `view.highlight`. En «Pieza nueva», `contornos` (`js/libre.js`) y `view.outline` ya dibujan el contorno de una operación: se puede usar lo mismo en las plantillas.
- **La tarjeta «Lista para imprimir»** puede salir de `explicar` (`js/postura-textos.js`), que ya da `estado` (bien, aviso o mal) y las frases de cabe, apoyo y soportes. Faltan el borde de adherencia como línea propia, el tiempo y los gramos juntos.
- **Quién es nuevo:** quien no tenga `Cotas3D-design` en `localStorage`. Míralo antes de que la app guarde el primer diseño. Un enlace `#d1` o `#t1` no convierte a nadie en usuario del modo completo.
- **Las páginas** están en `groups` y `tab()` (`js/ui.js`). El modo guiado debería mostrar u ocultar lo que ya existe, no duplicarlo: las pruebas web buscan los campos por su `id`.
- **«Tareas» tiene que funcionar igual en los dos modos:** el alumno que abre un enlace de tarea será casi siempre un usuario nuevo.
- **Contraste y tamaños:** `corregir-web.mjs` mide que los botones tengan 44 px de alto, el ancho y los identificadores repetidos, y `tareas-web.mjs`, lo segundo y lo tercero. Falta medir el contraste.
- **Sin tocar:** `js/engine.js` y los archivos que copia el banco de FreeCAD.

---

# Fase 4 · Para quien empieza

```
 1 Elige ─── 2 Pon tus medidas ─── 3 Comprueba ─── 4 Imprime
 ┌───────────────────────────────────────┐
 │ ✓ Lista para imprimir                 │
 │ ✓ Cabe        en tu A1 mini           │
 │ ✓ Apoyo       firme                   │
 │ ✓ Soportes    no necesita             │
 │ ▲ Borde       ponlo: base estrecha    │
 │ ✓ Material    PLA                     │
 │   Unos 40 min y 12 g, aproximados     │
 └───────────────────────────────────────┘
 [ Descargar para imprimir ]
 Más opciones: STL, STEP, JSON, ZIP, FreeCAD       [Modo completo]
```

- **Modo guiado** para quien no tenga ningún diseño guardado. Quien lo tenga sigue en el completo. Se cambia con un toque y se recuerda. Los enlaces de tareas y diseños se abren igual en los dos.
- **Al tocar una cota** se marca en la pieza lo que mide. Hoy solo algunas señalan algo; hay que completar la lista por plantilla y decir cuáles no tienen una medida que señalar.
- **Cada error** dice qué pasa y trae un botón: «La pared de 0,6 mm es más fina que dos pasadas. [Poner 0,8 mm]». El botón solo aparece si el arreglo se ha comprobado.
- **La tarjeta** usa ✓, ▲ y ✗ con texto, además del color. Verde: todo bien. Ámbar: se imprime, con aviso. Rojo: no cabe o no se sostiene.
- **Descargar para imprimir** da el 3MF, o uno por placa.
- **«Mi primera pieza»:** el llavero con tus iniciales. Es pequeño, sale sin soportes y enseña las cuatro pantallas.
- **«¿Cómo ha salido?»:** se despega, no encaja, hilos, esquinas levantadas. Cada una con su causa probable y qué cambiar; «No encaja» lleva a la galga y a la cota de holgura.
- **Accesibilidad:** WCAG 2.2 AA **[F11]**: contraste 4,5:1 en texto y 3:1 en controles, botones de 24 × 24 px como mínimo, foco siempre visible, nada que dependa solo del color y avisos que lee el lector de pantalla. Se mide en
  móvil y ordenador, y el recorrido completo con teclado.

## Cierre de la fase 4

**Hecho.** Todo lo de esta fase.

**Cómo funciona**

- **Modo guiado y completo.** Se decide una sola vez, la primera vez que se abre: con un diseño guardado, completo; sin él, guiado. Se guarda en `Cotas3D-modo`. Un enlace de diseño o de tarea no lo cambia. El guiado oculta lo que
  ya existe, no lo duplica, y las tareas se hacen enteras en él.
- **Cota señalada.** Una flecha con el largo real de la medida, o el contorno de lo que cambia. En el móvil la pieza queda fija encima de los campos, en los dos modos. Las cotas que no son una medida (textos, cantidades, inclinación)
  marcan su zona. Las que no se ven en la pieza, como el juego de los engranajes, lo dicen.
- **Errores con botón.** Primero se busca el valor más cercano que vale para esa cota. Si no hay, se cambia la otra cota que lo impide. Cada propuesta pasa `validateDesign` y cabe en la cama antes de enseñarla.
- **Tarjeta.** Usa la postura de la fase 1 y la misma cuenta que Cálculos. Si el usuario cambió allí el relleno o la densidad, aquí también cuentan.
- **«Mi primera pieza»** es el llavero con iniciales, en cuatro pasos, y no cambia el modo que tuvieras elegido.
- **«¿Cómo ha salido?»** lleva a la galga o a la cota que afloja ese encaje. Con una tarea abierta no ofrece la galga, para no cambiar de pieza.

**Añadido al diseño aprobado**

- La fila «Medidas» en la tarjeta, solo cuando hay un aviso como «pared más fina que dos pasadas».
- La pieza fija en el móvil también en el modo completo: sin eso, la marca no se veía al tocar la cota.
- Quien entra por primera vez ya no ve el aviso de novedades de la versión.

**Lo que no lleva botón:** los soportes. La tarjeta dice cuántos mm² son y que los actives. El arreglo de la garita y el de la Caja ESP32 esperan tu decisión.

**Fuentes y criterios**

- **De una norma, WCAG 2.2 AA [F11]:** contraste 4,5:1 en texto y 3:1 en controles, 24 × 24 px, foco visible y no tapado, nada solo con color, errores con texto y sugerencia, página sin desplazar de lado a 320 px.
- **De las fichas que ya usa la app:** densidad del PLA, PETG y ABS.
- **Criterio de la app [C]:** cuándo pedir borde de adherencia, la densidad del TPU (1,21 g/cm³), el tiempo y los gramos, todas las causas y remedios de «¿Cómo ha salido?» y los 44 px de los botones en el móvil.

**Comprobado**

- Cota señalada: 50 piezas construidas y 537 cotas. Cada una de las 328 líneas mide lo que dice su cota y sus extremos tocan la pieza.
- Arreglos: 863 entradas mal puestas, en todas las cotas de las 19 plantillas y de las operaciones de «Pieza nueva». Todas tienen botón y todos los botones funcionan.
- Tarjeta en las 20 piezas de partida: 17 en verde y 3 con avisos (carcasa, Caja ESP32 y garita).
- Recorrido completo en ordenador y en iPhone 13 emulado, y otro solo con el teclado hasta descargar.
- Accesibilidad medida en 56 pantallas, en claro y en oscuro: 2830 textos y 276 paradas del tabulador, sin fallos. La prueba pone antes seis fallos a propósito para ver que los detecta.
- Cambio de versión en el navegador, de la 1.3.7 a esta rama (`actualizacion-real`): conserva el diseño, sigue en el modo completo y funciona sin conexión.
- Batería sin FreeCAD, en Linux: **91 correctas y 0 con fallo**, con cinco pruebas nuevas. Se omite `esquema.cjs`, porque falta ajv.
- Windows: 12 de 12 partes correctas. FreeCAD 26.3 y 1.1.3 y Mac se dan en el cierre de la fase 5, con todo el código. Esta fase no toca nada de lo que usa FreeCAD: ni el motor, ni el banco, ni los archivos que copia.

**Corregido de paso**

- La barra de descargar tapaba «Material» al llegar con el tabulador en el móvil, y el enlace a la guía de montaje medía 20 px de alto.
- Los bordes de campos y botones no llegaban a 3:1 de contraste.
- `pruebas/taller.html`, que se abre a mano, fallaba ya en la versión publicada porque esperaba 19 tarjetas y un texto antiguo. Vuelve a pasar.

**No probado:** un lector de pantalla, un iPhone real, Bambu Studio, ninguna impresión, ni la app con una persona que empiece de verdad. Esto último es lo que más diría de esta fase.

### Dónde está cada cosa

| Archivo | Qué hace |
|---|---|
| `js/guia.js` | Los cuatro pasos, el modo y «Mi primera pieza» |
| `js/senalar.js`, `js/campos.js` | Qué dibujar para cada cota y qué cotas se ven. Sin DOM |
| `js/arreglos.js` | Arreglos de errores, avisos y piezas que no caben. Sin DOM |
| `js/lista-imprimir.js`, `js/resultado.js` | Tarjeta, pasos del laminador y «¿Cómo ha salido?». Sin DOM |
| `js/listo-ui.js` | Tarjeta y botones de arreglo en pantalla |
| `pruebas/senalar.mjs`, `arreglos.mjs`, `lista-imprimir.mjs`, `guia-web.mjs`, `accesible-web.mjs` | Pruebas de la fase, ya en `INVENTARIO.md` |

---

# Fase 5 · Cierre

Batería completa, `INVENTARIO.md`, manual, CHANGELOG y una práctica para una Unidad de Trabajo (UT): la tarea, tres entregas ficticias (una bien, una incompleta y una con los datos de otro número) y la solución.

## Cierre de la fase 5

**Práctica «Caja para un sensor»** (`docs/practica-ut.html`, en Tareas y en Descargas, «Para usuarios avanzados»)

- 10 puntos: seis criterios de 1 punto, el volumen calculado a mano (2), una de cuestionario (1) y una abierta (1). Largo y pared son distintos por alumno: 36 parejas para 30 números, sin repetir.
- Tres PDF hechos con la propia app, dentro de un ZIP como el del aula virtual. Con ellos, «Corregir» da: el 3, 6 de 6 criterios y un 9 a falta de valorar la abierta; el 7, 4 de 6 y un 4; el 8, 4 de 6, un 6 y el aviso de que su pieza cumple los datos del alumno 3.
- La solución trae la cuenta a mano y los valores de los 30 números. La página es pública: para usarla en clase hay que cambiar el título o los intervalos.
- No cita resultados de aprendizaje: dependen del ciclo, del módulo y de la comunidad autónoma. Las sesiones, los puntos y el margen del 5 % son criterio de la práctica **[C]**.

**Repaso de toda la rama**

- **Corregido:** «Corregir» avisaba de «datos de otro alumno» a quien había puesto bien su largo y dejaba la pared de partida. Salió al preparar el alumno 7 de la práctica. Ahora cuenta solo el dato que falla y que sí se ha cambiado.
- **Añadido:** quien ya usaba la app ve una vez qué hay de nuevo y dónde están ahora STL, STEP, JSON y ZIP. La marca y el texto son `NOVEDADES`, en `js/taller-local.js`.

**Comprobado**

- **Linux sin FreeCAD** (commit 1762684, el código que se publica): 93 correctas y 0 con fallo. Se omite `esquema.cjs`, porque falta ajv.
- **FreeCAD 26.3 y 1.1.3, en Linux:** 26 correctas en cada versión y 0 con fallo.
- **Windows, con FreeCAD 26.3** (commit d77eb7b): 12 de 12 partes correctas.
- **Mac, con FreeCAD 26.3, chip de Apple e Intel** (commit d77eb7b): 13 de 13 partes correctas. De d77eb7b a lo publicado solo cambian el registro de cambios, este documento y la lista del modo sin conexión.
- **Una prueba falló en la primera vuelta y se corrigió:** `descargas.py` vigila que Descargas tenga tres accesos principales, y la práctica era el cuarto. Se movió el enlace y la prueba se quedó como estaba.
- **Paso de la versión publicada (3ecc54a) a esta, en un iPhone 13 emulado:** conserva el diseño guardado, sigue en el modo completo y abre sin conexión. Un enlace hecho con la publicada abre la misma pieza en la nueva, y un diseño de la nueva con la postura a mano se abre igual en la publicada.
- La guía de la práctica, medida a 320, 390 y 1100 px, en claro y en oscuro: sin textos por debajo de 4,5:1 y sin desplazamiento lateral.

**No probado:** Excel, el ZIP de un aula virtual real, un iPhone real, un lector de pantalla, Bambu Studio, ninguna impresión, ni la app con una persona que empiece.

### Dónde está cada cosa

| Archivo | Qué hace |
|---|---|
| `docs/practica-ut.html` | Guía docente con la solución |
| `ejemplos/ut-caja-sensor/` | Tarea con respuestas, tarea del alumno y ZIP con las tres entregas |
| `scripts/practica.mjs` | Rehace la tarea del alumno y las entregas con la app en Chromium. Después, `npm run build` |
| `pruebas/practica.mjs`, `practica-web.mjs` | Que la guía diga lo mismo que la app, ya en `INVENTARIO.md` |

## Para publicar

El docente dio permiso el 28 de diciembre de 2026, con la condición de que Mac y FreeCAD terminen en verde. Lo que llega a `main` queda publicado en pocos minutos.

1. `CHANGELOG.md` ya lleva la versión y la fecha en sus cinco bloques. La versión sigue siendo la 1.4.0, como en las últimas publicaciones.
2. `npm run build` y comprobar que no cambia nada más.
3. Pull request de `aula-entregas` a `main` y fusión, como en la PR 7.
4. Comprobar el despliegue y abrir la web publicada: un enlace de diseño anterior, una tarea y una descarga.
5. **El banco de FreeCAD también cambia** («Exportar para imprimir»): hay que pasar el actualizador en los ordenadores del aula.

**Decisiones pendientes de ti:** los tres 3MF en Bambu Studio, «Evitar soportes» en la garita, la repisa con chaflán de la Caja ESP32, el hexágono de 112 mm de canto, el CSV en tu Excel y la probeta de la pestaña. Ninguna impide
publicar, pero los 3MF son la única comprobación de la fase 1 que no puedo hacer yo.

---

# Arreglos tras publicar

Encargo del 28/12/2026 sobre `main` 0e6b8c8, en la rama `aula-arreglos`: cinco fallos, dos mejoras para quien empieza, el avellanado por las dos caras y el texto de «Acerca de». Diseño aprobado el mismo día. Nada se publica sin permiso.

**No cambia:** los enlaces, archivos, entregas y copias que ya existen, la huella de las tareas repartidas y los datos de cada alumno.

## Bloque 1 · La masa la fija la tarea

Las cuentas usaban la densidad, el material, el relleno, los perímetros y la boquilla que ponía el alumno. En la práctica de la UT, el alumno 5 con 100 mm y pared de 2,8 pasa de 50,4 g, que no cumple, a 4,1 g con densidad 0,1; a 16,5 g con relleno 0 % y un perímetro; a 42,6 g con ABS/ASA, y a 30,5 g con boquilla de 0,2.

**Formato.** `cotas3d-tarea-2` es la 1 con un dato más, al final:

```
"impresion":{"material":"PLA","densidad":1.24,"relleno":20,"paredes":3,"boquilla":0.4}
```

- Solo lo llevan las tareas con un criterio o una pregunta de masa. Las demás se siguen escribiendo como `cotas3d-tarea-1`, y así las abre también una app sin actualizar.
- Entra en la huella: dos tareas con distinta densidad son dos tareas. No entra en los datos de cada alumno.
- El borrador del editor conserva `cotas3d-tarea-1` como marca, con `impresion` aparte. Así una pestaña sin actualizar no lo toma por dañado.

| Camino | Qué pasa con la app sin actualizar | |
|---|---|---|
| Número de formato nuevo | Dice «Esta tarea se hizo con una versión más nueva de Cotas3D. Actualiza la página.» y no empieza | **Elegido** |
| El mismo formato con un campo más | Lo descarta sin avisar: la entrega lleva otra huella y no encuentra su tarea | |
| El campo, fuera de la huella | La entrega encaja, pero el alumno ve otra masa sin saberlo | |

**App sin actualizar**, probado con la versión publicada en un iPhone 13 emulado: con conexión se actualiza sola en segundos, pero pierde el enlace y hay que abrirlo otra vez. El texto del aviso ya está publicado. La instrucción va en «Repartir la tarea» y en el manual.

**Tareas antiguas que usan la masa:** se corrigen como antes y el profesor recibe el aviso «La masa sale de sus ajustes: densidad 0,1 g/cm³ (de partida, 1,24)». En el editor no cambian solas: un botón fija los valores y dice que será otra tarea.

## Bloque 1 · Dos pestañas a la vez

Cada pestaña escribía la tabla entera con lo que tenía en memoria. Bastaba con que una terminara de rehacer una pieza para borrar lo escrito en la otra.

- **Se guardan cambios sueltos**, no tablas: cargar, medir, puntuar, poner nota, comentar, elegir versión y borrar, cada uno con el identificador de su entrega. En una sola transacción se lee lo guardado, se aplica el cambio y se escribe. El formato guardado y el de la copia no cambian.
- Un cambio sobre una entrega borrada no la recupera. Se dice y el texto se queda en pantalla.
- Cada cambio de nota, puntos o comentario lleva el valor del que partía. Si lo guardado ya es otro, se conserva lo guardado y se pregunta: dejar el de aquí, usar el de la otra o, en un comentario, juntar los dos.
- Borrar una tabla, una clase o todo, y restaurar, se niegan si hay algo que no estaba a la vista al hacer la pregunta. Entonces lee otra vez y vuelve a preguntar.
- Lo escrito en el último instante antes de cerrar la pestaña no da tiempo a guardarlo en la base: se apunta en `localStorage` y lo recoge la otra pestaña o la próxima vez que se abra «Corregir».
- La clase cambia por campos: nombre y número de alumnos.
- **Trabajo del alumno** (`localStorage`): antes de escribir se lee lo guardado y se junta por respuesta, justificación y pieza entera. El evento `storage` trae los cambios de la otra pestaña. Lo borrado no reaparece.
- **Borrador del editor:** igual, por campos de cabecera, criterios y preguntas.
- **Se borra lo que decía la pregunta.** La primera versión de este arreglo podía borrar la clase recién elegida; lo vio la batería del bloque 4. Ahora la clase y la tarea se fijan al preguntar, y la pregunta se quita si se elige otra.
- **Lo cargado va a la clase que estaba abierta al cargarlo**, aunque se elija otra mientras se lee el ZIP o mientras se espera la copia del profesor. El mensaje dice en qué clase está. Si esa clase se borra entretanto, no se guarda nada y se dice. Antes iban a la que se estuviera viendo, también en la versión publicada.

Otros caminos descartados: que gane el último y se avise, porque pierde uno de los dos si no se lee el aviso; y bloquear la segunda pestaña, porque impide mirar una clase mientras se corrige otra.

## Bloque 2 · Lo guardado que no se entiende

Bastaba una nota imposible dentro de una tabla para que la app escondiera la tabla entera. Decía «No se ha borrado», pero al volver a cargar las entregas escribía encima y se perdían notas y comentarios.

- **Se recupera lo demás:** cada entrega se comprueba por separado. Las buenas salen con su nota y la dañada se nombra: «la entrega del alumno 7 en «Caja para un sensor»».
- **Se aparta antes de escribir:** en la misma transacción, el registro original pasa a `x/<momento>/<llave>` y después se escribe la tabla. Abrir «Corregir» no cambia nada. Una versión anterior no mira esas llaves ni las borra, salvo con «Borrar todo» y «Restaurar».
- **Se descarga** en JSON (`cotas3d-aula-danado-1`), con las notas y los comentarios a la vista. El aviso insiste hasta que se descarga. Después sigue en «Copia de seguridad y borrado».
- **Copia de seguridad:** lleva lo dañado en `danados`, solo si lo hay; sin nada dañado es byte a byte la de antes. La versión publicada abre una copia con `danados`, pero no recupera esa parte.
- **Restaurar** cambia lo que se entiende y conserva aparte lo dañado, de aquí y de la copia, sin repetirlo. La pregunta lo dice.
- **Borrar** una tabla, una clase o todo se lleva también lo suyo dañado, y la pregunta avisa antes.
- **Tarea dañada:** al volver a cargarla, sus notas reaparecen. **Clase dañada:** sus notas se conservan y se sigue en otra clase.

## Bloque 2 · TPU y modo guiado

- **Una sola tabla de densidades** para la tarjeta de impresión y las tareas. La del TPU, 1,21 g/cm³, sigue marcada como criterio de la app. Una entrega ya corregida con TPU, que salía con «falta un dato», se ofrece para volver a medir.
- **«Tareas» y «Manual»** son dos enlaces debajo de «Mi primera pieza», solo en el inicio del modo guiado. Los cuatro pasos siguen igual. Del manual se vuelve al inicio y de la práctica de la UT a «Tareas»: antes se llegaba a «Descargas», que en modo guiado no tiene menú.

## Bloque 3 · Medidas de cada pieza

- **Con varios cuerpos**, la tarjeta dice «Medidas de cada pieza» y da la de cada uno con su nombre; los iguales van juntos («Plato 1, Plato 2, Plato 3, Plato 4 y Techo»). Al lado queda «Todo junto, como se ve», en pequeño, que es la que sirve para saber si cabe. Con uno solo, «Medidas de la pieza».
- La medida de cada cuerpo se da girada como en la vista. En el bloque 3 salía de la malla, que en lo redondo se queda unas centésimas corta; desde el bloque 4 sale del sólido.
- El cambio al mover una cota se dice por pieza: «Base y Tapa: Largo 60 → 70 mm». La ficha en PDF dice lo mismo que la tarjeta.
- Una tarea que pregunta una medida total sigue ocultando las medidas, ahora también las de cada cuerpo. Lo que miden esos criterios cambia en el cierre.
- En el móvil la tarjeta va fija arriba: con varios cuerpos se queda en dos o tres renglones, sin título a la vista.

## Bloque 3 · La tarea abierta, plegada

- La barra empieza plegada con su resumen («Te falta: 5 de 9»). Si el alumno la abre, se recuerda para esa tarea en `Cotas3D-tarea/lista`; al plegarla se olvida.
- En el ordenador, «Ver la tarea y entregar» queda en la propia barra, también plegada.
- Plegarla no bastaba a 1280 × 900 en el modo completo: con una tarea abierta, el título y los pasos van en una fila y las medidas en una línea. Sin tarea, la página no cambia.

## Bloque 3 · El trabajo del alumno y el borrador que no se entienden

Si lo guardado no se podía leer, la app empezaba de nuevo y escribía encima.

- **Se aparta antes de escribir**, tal cual, en `Cotas3D-tarea/x/<momento>/<llave>`. Si no cabe la copia, no se escribe y se dice que no se ha guardado.
- **Se recupera lo demás:** con una respuesta dañada valen las otras, la justificación y la pieza. Con la pieza dañada valen las respuestas.
- **Se avisa** en «Tareas» y en el editor, con «Descargar» (`cotas3d-sin-entender-1`) y «Borrar». «Borrar mi trabajo de este equipo» se lleva también lo apartado de esa tarea, y lo dice antes.
- Una versión anterior no mira esas llaves ni las borra.

## Bloque 3 · «Acerca de»

Texto aprobado el 28/12/2026, en `js/acerca.js`. El número de plantillas sale del catálogo. El registro Safe Creative que se cita es el de la versión 1.3.0.

## Bloque 4 · Avellanado por las dos caras

- **Opcional:** es la última opción de «Boca», en Pieza nueva → Taladro. De partida sigue «Sin avellanar», y los enlaces no llevan nada nuevo si no se usa.
- **Un solo diámetro** para las dos bocas, en cualquier cara. Solo con «Pasante»: con «Ciego» lo dice y ofrece volver.
- **Entre los dos conos queda un tramo recto:** el diámetro del avellanado menos el del taladro tiene que ser menor que el espesor. Si no, propone uno que quepa.
- La boca de detrás no puede salir debajo de un saliente o un texto en relieve de la cara de enfrente.
- **La plantilla «Placa perforada» no cambia:** una versión anterior la abriría con un solo avellanado y sin avisar. En «Pieza nueva» da error («Boca. Elige Sin avellanar / Avellanado»).
- **FreeCAD:** son dos taladros enteros, uno desde cada cara y con la misma cota, porque FreeCAD no admite uno que mida solo lo que su cono. Si se borra en el árbol la boca de detrás, Taller recibe «Avellanado». Claude puede pedirlo.
- **Con el banco sin actualizar**, Taller no envía la pieza y pide actualizarlo. El banco nuevo se anuncia con `avellanado_doble`.

## Bloque 4 · El motor y las medidas exactas

- `js/engine.js` cambia una vez, con permiso. Su huella nueva está en `pruebas/motor-publicado.mjs`.
- **Las piezas de siempre salen iguales:** se han comparado el motor de 0e6b8c8 y el nuevo en 188 casos (19 plantillas, 19 ejemplos y 150 piezas nuevas al azar). Mismos vértices, triángulos, normales, volumen y sólidos.
- El motor da también los extremos de cada cuerpo, medidos en el sólido y girados como en la vista. Un casquillo de 22 mm dice 22, no 21,98, también girado 30° o 45°. Vale para la tarjeta y la ficha.
- Los criterios «Medida total en X, Y y Z» se quedaron con la malla en este bloque. Cambian en el cierre.

## Bloque 4 · El diseño propio que no se entiende

Igual que el trabajo del alumno: se aparta una copia antes de empezar otro, con aviso, «Descargar» y «Borrar» en el inicio. Si no cabe la copia, no se escribe encima.

## Bloque 4 · Volver a la app

La app instalada en el iPhone no tiene barra ni botón de atrás: al abrir el manual no había forma de volver.

- **«← Volver a Cotas3D»** está siempre a la vista en todas las guías y páginas a las que se llega desde la app. Vuelve a la pantalla de la que se salió. No sale en papel ni en el PDF.
- **Los textos** (`.md` y `.txt`) se abren en `texto.html`, que lleva el mismo botón.
- **Las descargas** (3MF, STL, STEP, PDF, ZIP, JSON…) usan en la app instalada la hoja de compartir del iPhone: «Guardar en Archivos», AirDrop o Mail. En Safari y en el ordenador se descargan como antes.
- `volver-web.mjs` recorre todos los enlaces de la app y de sus páginas y falla si alguno deja sin salida.
- Lo que hace un iPhone con una descarga en la app instalada sale de avisos de otros programadores, no de Apple. **No se ha probado en un iPhone real.**

## Cierre · La medida exacta en todas las tareas

Decidido por el docente el 28/12/2026: «incluye la medida exacta en todas las tareas a 2 decimales». Sustituye al encargo inicial, que pedía no cambiar las ya repartidas.

- **«Medida total en X, Y y Z»**, como criterio y como pregunta de cálculo, mide el sólido, con todos los cuerpos juntos y sin girar, y se redondea a dos decimales: lo mismo que dice la tarjeta. Un casquillo de 22 mm mide 22; antes, 21,98.
- **La huella de una tarea no cambia:** la medida no va en ella. Tampoco los datos de cada alumno, ni lo que va en la entrega.
- **Se nota en lo redondo y en lo inclinado:** «al menos 22» en un casquillo de 22 mm antes fallaba y ahora se cumple. Con las medidas de partida solo cambian cuatro plantillas (casquillo, arandela, abrazadera y garita), 0,02 mm como mucho. En una pieza redonda más grande puede llegar a 0,09, por la tolerancia de la malla.
- «Exactamente» conserva su margen de 0,1 mm: así 46,2 vale para un hexágono de 46,19.
- **Lo ya corregido** con la malla hay que medirlo otra vez, solo si la tarea pide una medida total: «Corregir» dice «Falta rehacer la pieza» y ofrece «Rehacer las piezas que faltan». Hasta entonces esa entrega no tiene nota propuesta. Los puntos, la nota puesta a mano y el comentario se quedan; la nota propuesta puede cambiar. Las medidas nuevas llevan `exacta`; se ha comprobado que la versión publicada abre una copia de seguridad que lo lleva.
- Si el alumno entregó con la versión anterior y su resultado era otro, sale el aviso que ya había: «Al alumno le salía otro resultado en algún criterio».
- **Probado de una versión a otra en el mismo navegador:** un casquillo de 22 mm con «al menos 22 mm» en X y en Y, entregado y corregido con la publicada (1 de 2, nota 5), pasa con la nueva a 2 de 2 y nota 10, con su comentario. No se vuelve a pedir.
- El motor da la medida en `medida`, para todas las plantillas. Se ha vuelto a comparar con el de 0e6b8c8 en los 188 casos: mismas piezas.

## Cierre · La práctica de ejemplo

- Su tarea pasa a `cotas3d-tarea-2` y fija la masa: PLA de 1,24 g/cm³, 20 % de relleno, 3 perímetros y boquilla de 0,4 mm. Es la que reproducía el fallo del bloque 1. Los datos de cada alumno, las notas y los avisos de la guía son los mismos.
- **Es otra tarea:** su huella pasa de `ee67f68e5eec8051` a `e0f6fff9bdee4370`. El enlace anterior se abre igual. Quien la repartió corrige con la copia del profesor anterior, que sigue en la guía: sin ella se quedaría sin poder corregir, porque solo se bajaba de ahí.

## Cierre · Lo comprobado

- **Linux** (commit 511a733, con la pantalla en ordenador y iPhone 13 emulado): 105 correctas y 0 con fallo. `esquema.cjs` se omite por falta de ajv; lanzada aparte, pasa.
- **FreeCAD 26.3 y 1.1.3, en Linux** (commit 783ebe9; el banco y el motor no han cambiado desde entonces): 24 correctas en cada versión. En 1.1.3, `pieza-nueva-cotas.py` agotó sus 15 minutos al coincidir con la batería de Linux. Repetida sola, con el mismo límite, pasa en 574 s: gasta 25 minutos de procesador en cuatro núcleos.
- **Windows, con FreeCAD 26.3** (commit d1d0e99): 12 de 12 partes correctas.
- **Mac, con FreeCAD 26.3, chip de Apple e Intel** (commit d1d0e99): 13 de 13 partes correctas. Hicieron falta cuatro vueltas, porque GitHub cancelaba partes sin darles ordenador; ninguna falló. En Windows y Mac no se pasan las pruebas de pantalla, que necesitan Playwright.
- De d1d0e99 a lo publicado solo cambian el registro de cambios, este documento y la lista del modo sin conexión.
- **Lo ya guardado:** entregas, notas, trabajo del alumno, borrador y copia de seguridad hechos con la versión publicada se abren igual en el mismo navegador. Una copia hecha con esta la abre la publicada.
- **Paso de la versión publicada (0e6b8c8) a esta, en un iPhone 13 emulado:** se actualiza sola, conserva el diseño, abre sin conexión y abre los enlaces de diseño y de tarea anteriores.
- **Manual:** 31 páginas. La nueva dice qué se guarda en el navegador, cómo sacar una copia y qué pasa con dos pestañas o con datos dañados.

**No probado:** un iPhone real (el botón de volver y la hoja de compartir), Excel, el ZIP de un aula virtual real, un lector de pantalla, Bambu Studio y ninguna impresión.

**Publicación:** el docente la autorizó el 28/12/2026, con la condición de que todas las baterías terminaran en verde. Pull request de `aula-arreglos` a `main`, comprobar el despliegue y abrir en la web publicada un enlace anterior, una tarea y una descarga. Después hay que pasar el actualizador de FreeCAD en los ordenadores del aula: el banco cambia.

## Plan y pruebas

Cada fallo empieza por una prueba que lo reproduce y falla.

| Bloque | Prueba nueva o ampliada | Archivos |
|---|---|---|
| 1 · masa | `masa-tarea.mjs`, `masa-web.mjs`, `tareas.mjs` | `tarea.js`, `tarea-editor.js`, `tareas-ui.js`, `aula.js`, `reconstruir.js`, `ui.js`, `entrega.js` |
| 1 · pestañas | `aula-cambios.mjs`, `clase-fija-web.mjs`, `corregir-web.mjs`, `dos-pestanas-web.mjs`, `dos-pestanas-alumno-web.mjs` | `aula-cambios.js`, `juntar.js`, `aula-base.js`, `aula-ui.js`, `tareas-ui.js`, `tarea-editor.js` |
| 2 | `tabla-danada.mjs`, `tabla-danada-web.mjs`, `masa-tarea.mjs`, `masa-web.mjs`, `guia-web.mjs`, `accesible-web.mjs` | `aula.js`, `aula-base.js`, `aula-ui.js`, `aula-cambios.js`, `tarea.js`, `guia.js`, `ui.js`, `index.html`, `styles.css` |
| 3 | `cuerpos.mjs`, `primera-vista-web.mjs`, `trabajo-danado-web.mjs`, `accesible-web.mjs` | `cuerpos.js`, `acerca.js`, `aparte.js`, `ui.js`, `report.js`, `tareas-ui.js`, `tarea-editor.js`, `index.html`, `styles.css` |
| 4 · avellanado | `libre-reglas.mjs`, `senalar.mjs`, `fase-a-envio.mjs`, `pieza-nueva-web.mjs`, `pieza-nueva.py`, `pieza-nueva-cotas.py`, `pieza-nueva-arbol.py`, `pieza-nueva-ordenes.py` | `libre.js`, `libre-cad.js`, `senalar.js`, `taller-local.js`, `libre.py`, `libre_ordenes.py`, `receta.py`, `servidor.py` |
| 4 · medidas exactas | `cuerpos.mjs`, `primera-vista-web.mjs`, `motor-publicado.mjs` | `worker.js`, `js/engine.js`, `cuerpos.js`, `ui.js` |
| Cierre · medida exacta | `cuerpos.mjs`, `masa-tarea.mjs` | `worker.js`, `js/engine.js`, `tarea.js`, `aula.js` |
| Cierre · práctica | `practica.mjs`, `practica-web.mjs` | `docs/practica-ut.html`, `ejemplos/ut-caja-sensor/` |
| 4 · diseño propio | `trabajo-danado-web.mjs` | `ui.js`, `index.html` |
| 4 · volver | `volver-web.mjs`, `guia-web.mjs`, `practica-web.mjs` | `volver.js`, `guardar.js`, `volver.css`, `texto.html`, `exports.js`, `ui.js`, las guías de `docs/` e `intercambio/` |

# Común a todas las fases

**No se rompe:** JSON, enlaces `#d1`, QR, `cotas3d-reto-1` y documentos de FreeCAD. Cada fase pasa `disenos-anteriores`, `legado` y `geometria-anterior`.

**Todo lo que llega se valida:** tamaño, formato, versión y límites, y se muestra como texto, nunca como HTML. Primero se comprueba y después se guarda; un archivo malo no cambia nada.

**Sin conexión:** los archivos nuevos entran en la lista del modo sin conexión.

# Punto de partida comprobado

- `cajas-pestanas` está publicada en `main` (PR 7, 3ecc54a).
- Batería sin FreeCAD, en Linux con Node 22.24: **78 correctas y 0 con fallo**. Se omiten `esquema.cjs`, porque falta ajv, y las que piden FreeCAD o Windows.
- Batería con FreeCAD 26.3 y 1.1.3, antes de programar: 23 correctas en cada una y 0 con fallo.
- Windows, antes de programar: todo correcto. Una parte se repitió porque falló una descarga por la red.
- Mac, antes de programar: 12 de 13 partes correctas. La otra («instalación desde cero», con chip de Apple) no llegó a empezar porque GitHub no tenía máquinas.

# Para quien lo programe

- `pruebas/motor-publicado.mjs` fija la huella de `js/engine.js`. La fase 1 no toca el motor: si esa prueba falla, algo sobra.
- Un archivo nuevo que se sirva aparte (el proceso de la postura) va en `scripts/cache.mjs` y en `npm run build`.
- `shareURL` omite las cotas iguales a su valor de partida: **no se puede cambiar un valor de partida** sin cambiar enlaces ya repartidos.
- Las lecciones usan `analyse(…)` por ejes (`js/lessons.js`): esa función se queda como está.
- Fase 1 cambia a propósito las pruebas que fijan 256 mm como máximo y las que usan `#up`. Las demás no se tocan para que pasen.
- `js/challenges.js`: `seed` y `assigned` se quedan igual, porque de ellos salen los datos de los retos ya repartidos.
- `state.drawing` guarda autor y grupo: se quitan al entregar.
- Claves del navegador en uso: `Cotas3D-design`, `Cotas3D-reto`, `Cotas3D-theme`, `Cotas3D-metrologia/…`, `Cotas3D-componentes-v1`. De la fase 2: `Cotas3D-tarea/…`. De la fase 3: `Cotas3D-aula`, que también es el nombre de su base IndexedDB.

# Lo que no he hecho

- No he abierto ningún 3MF en Bambu Studio: he leído su código. Lo confirmarás tú con los tres archivos.
- No he impreso nada. Los umbrales marcados [C] son de partida.
- No he abierto el CSV en Excel ni he cargado el ZIP de un aula virtual real.
- No he probado la app en un iPhone real: las pruebas usan un iPhone 13 emulado.
- No he podido abrir las webs de Prusa ni de Bambu desde aquí. El dato de 45° es la cita que ya tenía la app. Los de Bambu salen de su código.
- Falta tu resultado de la probeta de la pestaña. Si llega, ajusto los valores de partida.

# Fuentes

- **[F1]** [3MF Core Specification](https://github.com/3MFConsortium/spec_core/blob/master/3MF%20Core%20Specification.md), «Coordinate Space»: sistema a derechas, origen en la esquina delantera izquierda; los objetos «SHOULD» quedar en el octante positivo.
- **[F2]** Código de [Bambu Studio 02.09.02](https://github.com/bambulab/BambuStudio): `Model::looks_like_multipart_object` y la carga de archivos de `Plater.cpp`.
- **[F3]** [Modelado con impresión 3D en mente](https://help.prusa3d.com/es/article/modelado-con-impresion-3d-en-mente_164135), Prusa. Ya citada por la app; no la he podido volver a abrir.
- **[F4]** Bambu Studio, `PrintConfig.cpp`: `support_threshold_angle` 30° sobre la horizontal, `max_bridge_length` 10 mm, `support_remove_small_overhang` activado; `TreeSupport.cpp`: radio de 2,5 anchos de extrusión.
- **[F5]** Bambu Studio, perfil `Bambu Lab X1 Carbon 0.4 nozzle`: `bed_exclude_area` de 18 × 28 mm.
- **[F6]** WebKit, [política de almacenamiento](https://webkit.org/?p=14403) y [fallo 237350](https://bugs.webkit.org/show_bug.cgi?id=237350). Leídos en un resumen de búsqueda. La app instalada en la pantalla de inicio lleva su propia cuenta de días.
- **[F7]** ISO 32000-1:2008, apartado 7.11.4, «Embedded file streams». Citada de memoria, sin abrir la norma.
- **[F8]** Ajuste «Abrir archivos seguros al descargarlos» de Safari: [explicación](https://td.wku.edu/TDClient/34/Portal/KB/ArticleDet?ID=1759), en un resumen de búsqueda.
- **[F9]** [Preguntas de la TU Darmstadt sobre Moodle](https://www.e-learning.tu-darmstadt.de/werkzeuge/moodle/moodle_faq_lehrende/artikel_details_52672.en.jsp), en un resumen de búsqueda. Cambia con la versión y los ajustes del centro.
- **[F10]** Excel usa el separador de listas de Windows: [explicación](https://learn.microsoft.com/en-us/answers/a/11242502), en un resumen de búsqueda.
- **[F11]** [WCAG 2.2](https://www.w3.org/TR/WCAG22/): 1.4.1, 1.4.3, 1.4.11, 2.4.7, 2.4.11, 2.5.8, 3.3.3 y 4.1.3.
