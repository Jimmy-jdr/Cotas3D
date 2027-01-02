# 1.5.0 · 2 de enero de 2027 · Cotas3D se muda a cotas3d.jaimakes.com

Actualiza FreeCAD en los ordenadores del aula antes de usar la dirección nueva: el banco anterior solo se conecta con la de siempre. Los diseños, enlaces, tareas, entregas y copias guardados se abren igual.

- **Dirección nueva:** cotas3d.jaimakes.com. La de siempre funciona igual por ahora.
- **Traer tus datos:** una página los recoge de la dirección antigua, con un botón o con un archivo. No sustituye lo que ya tengas: suma lo que falta y te avisa de lo que no coincide, para que elijas. Pasan de una página a otra dentro del navegador, sin servidor. La conexión con FreeCAD no se lleva: hay que volver a emparejarlo.
- **FreeCAD** se conecta desde las dos direcciones, y solo desde ellas.
- **El actualizador** busca primero en la dirección nueva y, si no responde, en la de siempre. El que ya está instalado se renueva solo.
- Las piezas creadas en FreeCAD enlazan con la dirección nueva.

# 1.4.0 · 28 de diciembre de 2026 · Arreglos del aula y avellanado por las dos caras

Actualiza FreeCAD en los ordenadores del aula: el banco anterior no conoce el avellanado por las dos caras. Los diseños, enlaces, tareas, entregas y copias guardados se abren igual.

- **La masa la fija la tarea.** El profesor elige material, densidad, relleno, perímetros y boquilla, y el alumno los ve. Antes, cambiándolos en su pieza podía cumplir un límite de masa que no cumplía. Una tarea antigua se corrige como antes, y el profesor recibe un aviso si el alumno los ha cambiado.
- Una tarea que usa la masa se guarda como `cotas3d-tarea-2`. Con la app sin actualizar no se abre: dice que hay que actualizar la página.
- **«Medida total en X, Y y Z» es la exacta,** con dos decimales, en todas las tareas: un casquillo de 22 mm mide 22, no 21,98. En las entregas ya corregidas con esa medida, «Corregir» pide rehacer las piezas con un botón. Tu nota y tu comentario no cambian; la nota propuesta puede cambiar.
- **Corregir en dos pestañas** ya no pierde entregas, notas ni comentarios. Si cambias lo mismo en las dos, la app pregunta. Las entregas van a la clase que tenías abierta al cargarlas.
- **Lo guardado que se daña** no se sustituye: se recupera lo demás y se aparta una copia que se puede descargar. Vale para «Corregir», el trabajo del alumno, el borrador de la tarea y tu diseño.
- **TPU:** el límite de masa ya no falla siempre. Las tareas usan la misma densidad que la tarjeta de impresión, 1,21 g/cm³, que es criterio de la app.
- **Pieza nueva:** un taladro pasante se puede avellanar por las dos caras. Es opcional.
- **Medidas de cada pieza:** con varios cuerpos, la de cada uno con su nombre, además de la de todo junto.
- Con una tarea abierta, la lista de lo que falta empieza plegada y la pieza queda a la vista.
- **Modo guiado:** accesos a Tareas y al manual en el inicio.
- **Volver a Cotas3D:** un botón en todas las guías. En la app instalada en el iPhone no había forma de volver, y las descargas usan ahora la hoja de compartir.
- «Acerca de» cuenta qué hace la app.
- **Práctica de ejemplo:** su tarea fija la masa, así que es otra tarea. La copia del profesor anterior sigue en la guía.

# 1.4.0 · 28 de diciembre de 2026 · Práctica de ejemplo y cierre

- **Práctica de ejemplo para una Unidad de Trabajo (UT):** «Caja para un sensor», con su tarea, tres entregas ficticias (una bien, una sin terminar y una con los datos de otro alumno), propuesta de sesiones y solución. Está en Aula y descargas → Tareas y funciona sin conexión.
- Quien ya usaba la app ve una vez un aviso con lo nuevo y dónde están ahora STL, STEP, JSON y ZIP.
- **Corregido:** «Corregir entregas» avisaba de «datos de otro alumno» a quien había puesto bien una de sus cotas y dejaba la otra con su valor de partida.

# 1.4.0 · 28 de diciembre de 2026 · Fácil para quien empieza

- **Modo guiado** para quien entra por primera vez: 1 Elige, 2 Pon tus medidas, 3 Comprueba, 4 Imprime. El modo completo está a un clic y se recuerda. Quien ya tenía un diseño guardado sigue en el completo.
- **Al tocar una cota**, la vista 3D marca en la pieza qué mide. En el móvil, la pieza queda a la vista mientras se cambian las cotas.
- **Cada error trae un botón que lo corrige**, comprobado antes de ofrecerlo. También los avisos y las piezas que no caben. Se puede deshacer.
- **Tarjeta «Lista para imprimir»:** cabe, apoyo, soportes, borde de adherencia, material, tiempo y gramos aproximados, con ✓, ▲ o ✗ y texto además del color.
- **Un solo botón principal, «Descargar para imprimir».** STL, STEP, JSON, ZIP y FreeCAD están en «Más opciones».
- **Mi primera pieza:** práctica guiada con un llavero con tus iniciales.
- **¿Cómo ha salido?:** se despega, no encaja, hilos y esquinas levantadas, con la causa probable, qué cambiar y un botón que lleva a la cota o a la galga.
- **Accesibilidad:** contraste, tamaño de los botones, foco y recorrido con teclado medidos con WCAG 2.2 AA, en claro y en oscuro.
- Quien entra por primera vez ya no ve el aviso de novedades.

# 1.4.0 · 28 de diciembre de 2026 · Corregir entregas

- **Aula y descargas → Tareas → Corregir entregas.** El profesor carga muchos archivos, una carpeta o el ZIP del aula virtual. Un archivo dañado se señala y no detiene a los demás.
- La app rehace cada pieza y comprueba los criterios con la tarea del profesor. Lo que dice el archivo solo se compara.
- Tabla de la clase con criterios, nota propuesta y avisos: datos de otro alumno, diseño idéntico, pieza sin cambios, entrega repetida, fuera de fecha y otros. Un aviso no es una acusación: decide el profesor.
- Al abrir una entrega se ve la pieza en 3D, lo esperado y lo entregado. Se cambian los puntos y la nota, y se escribe un comentario.
- Notas en CSV para Excel en español y un PDF de comentarios por alumno, sin los avisos.
- Varias clases, para que el alumno 7 de un grupo no se mezcle con el 7 de otro. Seguimiento por alias y lo que más falla.
- Todo se guarda en el navegador del profesor, con copia de seguridad (`cotas3d-aula-1`), restauración y borrado con confirmación.

# 1.4.0 · 28 de diciembre de 2026 · Tareas y entregas

- **Aula y descargas → Tareas.** El profesor crea la tarea con plantilla o pieza nueva, criterios con puntos y preguntas de cálculo, de cuestionario o abiertas. La reparte con enlace, QR o archivo (`cotas3d-tarea-1`).
- Cada criterio puede tener un valor distinto por alumno, con mínimo, máximo y paso. Por número de lista no se repite ninguna combinación hasta agotarlas. La app dice cuántas hay y avisa si alguna pieza no se puede construir.
- El alumno escribe su número de lista o un alias, ve qué le falta y va a cada cota desde la lista. Su trabajo se guarda solo, aparte de su propio diseño.
- **Entregar** descarga un único PDF con el resumen y, dentro, la tarea, el alias, las respuestas, la justificación y el diseño (`cotas3d-entrega-1`). No lleva autor, grupo ni identificadores. También sirve de copia para seguir en otro dispositivo.
- El editor de tareas sustituye al de retos. Los `cotas3d-reto-1` se abren igual en Ejercicios, con los mismos datos, y se pueden copiar a una tarea.
- La ficha técnica ya no cambia por «?» el euro, las comillas inglesas ni los signos ≤ y ≥, que escribe como «<=» y «>=».
- **Corregido:** volver a escribir el mismo valor en una cota la dejaba pendiente y bloqueaba la exportación. El aviso de un enlace de diseño dañado desaparecía al terminar el sólido.

# 1.4.0 · 28 de diciembre de 2026 · Postura de impresión

Actualiza FreeCAD en los ordenadores del aula: «Exportar para imprimir» cambia. Los diseños guardados dan la misma pieza.

- **Para imprimir**, debajo de la vista 3D: la app elige sobre qué cara va cada cuerpo, lo explica y dice cuánto soporte pide. Si ninguna postura lo evita, señala la zona y la cota que lo reduce.
- El 3MF, el STL, el ZIP y la realidad aumentada salen ya colocados: cada cuerpo sobre la cama, separado y centrado. Si no caben juntos, un archivo por placa.
- La postura se puede cambiar a mano. Solo entonces se guarda, en el campo opcional `postura` del diseño y del enlace. La versión anterior lo abre y lo ignora.
- El máximo de cada cota cuenta con girar la pieza en la cama: una barra larga puede ir en diagonal.
- Desaparece el selector «Eje vertical» de Fabricación, que no llegaba a los archivos. Las capas y la masa usan la postura elegida.
- **FreeCAD:** «Exportar para imprimir» pregunta la impresora, coloca la pieza con las mismas reglas y mide también lo que ha añadido el alumno. Se puede exportar tal como está.

# 1.4.0 · 27 de diciembre de 2026 · Pestañas, ventilación y medidas grandes

Actualiza todos los ordenadores a la vez: el banco anterior no conoce estas cotas. Los diseños guardados dan la misma pieza.

- **Caja ESP32 + DHT22:** sujeción con dos pestañas flexibles, además de las bridas, y cota **Altura de la caja**. Los apoyos, las pestañas y la ventana USB suben en proporción.
- **Pieza nueva:** operación **Pestaña** para sujetar cualquier placa en una cara horizontal. No se admite una pestaña que se partiría, y se avisa según el material si es rígida.
- **Ventilación:** ranuras giradas en la Caja ESP32, la caja con tapa, la carcasa y Pieza nueva, con 45° como máximo en paredes. También texto calado de hasta 12 caracteres, con tiras que sujetan las islas de las letras. Se muestra la superficie abierta en mm².
- **Medidas hasta la cama:** el máximo de cada cota depende de la impresora elegida y del giro. Holguras, ganchos y dientes conservan sus límites. Avisos de piezas que solo caben sueltas y de piezas altas y estrechas.
- Las cotas nuevas están en la hoja de FreeCAD y Claude puede cambiarlas. Claude dice en qué impresoras cabe la pieza.
- Si el banco es anterior, Taller pide actualizarlo antes de enviar una pieza con estas novedades.

# 1.4.0 · 27 de diciembre de 2026 · Pieza nueva

Actualiza todos los ordenadores a la vez: el banco anterior no conoce las piezas nuevas. Las 19 plantillas y las piezas guardadas siguen igual.

- **Pieza nueva** en el Taller: una base (placa, cilindro, hexágono, perfil en L o caja abierta) y hasta 20 operaciones (taladro, hueco o ranura, rejilla, saliente y texto), cada una en la cara que se elija. Se exporta para imprimir como las demás.
- En FreeCAD llega con su árbol y todas sus cotas en la hoja. Se pueden borrar operaciones, editar croquis y añadir otras. Lo cambiado a mano se conserva, y **Cotas3D → Exportar para imprimir** lo incluye.
- Claude puede crearla y cambiarla: `crear_pieza` admite la plantilla `libre`, con su base y su lista de operaciones, y `simular_cambio` edita, añade y quita operaciones. En Preguntar pide lo que falte; en Proponer declara cada valor supuesto.
- En macOS, `Cotas3D-macOS.command` y `Configurar-Claude-macOS.command` usan el Python que trae FreeCAD. Antes necesitaban `python3`, que un Mac nuevo no tiene hasta instalar las herramientas de Apple. El lanzador no se renueva solo: en los Mac con el actualizador anterior hay que descargarlo otra vez.
- Prueba automática en macOS (`.github/workflows/prueba-mac.yml`), con FreeCAD 26.3 en Mac con chip de Apple y con Intel.
- `scripts/publicar-escritorio.py` pone al día también el ZIP suelto del servidor de Claude.

# 1.4.0 · 27 de diciembre de 2026 · Fase 2 · Modificar la pieza por dentro en FreeCAD

Actualiza todos los ordenadores a la vez: el banco anterior rechaza las piezas con operaciones propias y no puede cambiar las cotas de las creadas con este.

El objetivo de la fase 2 pasa a ser que todas las plantillas se puedan modificar por dentro en FreeCAD (`VERIFICACION/fase2-objetivo.md`).

- Bisagra, caja, carcasa, garita, galga, llavero y engranaje llegan a FreeCAD con sus operaciones, no como un bloque. Las 19 plantillas llegan ya con su árbol y ninguna pieza nueva necesita Node.js.
- El texto y el dentado son perfiles que el banco calcula a partir de la hoja, no croquis: tienen demasiados puntos para acotarlos. La placa del llavero sigue al texto al cambiarlo en la hoja. El banco dibuja las letras con los mismos contornos que el Taller (`letras.json`, que genera `npm run build` desde la fuente).
- El banco ya no comprueba varias veces la validez de una misma forma, que en el engranaje costaba la mitad del tiempo.
- Al cambiar una opción o el número de platos solo se rehacen los cuerpos afectados.
- En las piezas con tapa o platos aparte, lo que el alumno añade a un cuerpo se mueve con él cuando cambian las cotas.
- La plantilla «Placa identificativa» pasa a llamarse «Llavero». Los diseños, enlaces y QR existentes se abren igual.
- Las piezas de esas siete plantillas creadas con el banco 1.4.0 siguen siendo un bloque y necesitan Node.js para cambiar sus cotas. Para tener el árbol de operaciones, envía el diseño de nuevo como pieza nueva.

- Las operaciones que el alumno añade a la pieza en FreeCAD se conservan. Taller y Claude comprueban solo la parte de Cotas3D. Antes, un taladro propio bastaba para que rechazaran la pieza con «Volumen fuera de tolerancia».
- Funciona en las 19 plantillas, al medir, cambiar cotas, deshacer, guardar y reabrir. En las piezas guardadas como bloque se conservan los cuerpos propios apoyados en él.
- Las medidas son las de la pieza final. Taller indica qué se ha añadido, y Claude recibe además las medidas de la parte de Cotas3D.
- Si una operación propia impide un cambio de cotas, el cambio se deshace entero y el aviso dice qué operación es.
- Los documentos creados con el banco 1.4.0 también admiten operaciones propias.

# 1.4.0 · 27 de diciembre de 2026 · Fase 2 (piloto) · Escuadra, carril y corredera sin Node.js

Solo cambia el banco de FreeCAD. El actualizador lo reinstala una vez en cada ordenador, porque cambia su huella.

- Las piezas de escuadra, carril y corredera enviadas desde el Taller se construyen con la receta nativa de Part Design del banco, sin Node.js. Su geometría coincide con la del Taller: el mismo volumen y la misma envolvente, en 36 combinaciones de medidas (mínimas, máximas y al azar) y al cambiar cotas sobre la pieza ya creada.
- La previsión de «simular cambio» y la comprobación tras «aplicar cambio» de estas tres plantillas ya no usan Node. La pieza se compara con la misma receta ejecutada con sólidos de OpenCascade.
- El banco avisa al Taller de que solo 7 plantillas requieren Node.js: bisagra, caja, calibre, carcasa, engranaje, garita y llavero. Sin Node, el Taller permite editar 12 de las 19 plantillas en lugar de 9.
- Los documentos FCStd de escuadra, carril y corredera creados con el banco 1.4.0 se abren y conservan su forma. Para editar sus cotas siguen necesitando Node.js, como hasta ahora.
- Guía del banco: indica qué siete plantillas requieren Node.js.

# 1.4.0 · 27 de diciembre de 2026 · Fase 1 · Solo FreeCAD: Fusion y SOLIDWORKS archivados

Los complementos de Fusion y SOLIDWORKS dejan de mostrarse y de descargarse desde la app. No se borra nada: sus carpetas, guías, ZIP, prueba y script pasan a `archivo/fusion-solidworks/`, con un `LEEME.md` que explica cómo retomarlos. El estado anterior completo es el commit `ea1cc6a` (etiqueta `archivo-fusion-solidworks-1.4.0`).

- Retirados de Aula y descargas, del manual (HTML y PDF, que pasa de 27 a 25 páginas), de la guía de intercambio, de la matriz de compatibilidad, de la prueba de instalación y del contrato de intercambio.
- La caché sin conexión deja de guardar sus páginas y ZIP. Al actualizarse, la PWA borra la caché anterior y conserva los borradores.
- Los diseños JSON, enlaces y QR existentes se abren igual: ninguno guarda datos de Fusion ni de SOLIDWORKS.
- Las entradas anteriores de este historial se conservan tal cual. Sus enlaces a `complementos/fusion`, `complementos/solidworks`, `docs/fusion.html`, `docs/solidworks.html` y los ZIP de Fusion y SOLIDWORKS apuntan ahora a `archivo/fusion-solidworks/`.
- Sin cambios en el banco de FreeCAD ni en el MCP (siguen en 1.4.0).

# 1.4.0 · 27 de diciembre de 2026 · Fase 0 del plan «solo FreeCAD» (herramientas internas)

No cambia la app, el banco ni el MCP. Añade la batería única de pruebas (`pruebas/bateria.mjs`, con los lanzadores `bateria.sh` y `bateria.cmd`), el inventario de las pruebas (`pruebas/INVENTARIO.md`), la línea base de la 1.4.0 (`VERIFICACION/`) y la descripción del procedimiento vigente de publicación (`PUBLICAR.md`).

Al poner la rama al día con `main` (diciembre de 2026), la batería incorpora las pruebas nuevas de la 1.4.0: actualizador, adopción automática de la hoja, llavero, compilación reproducible y manifiesto de escritorio.

# 1.4.0 · FreeCAD en el aula

Nuevo menú, indicador de conexión, modos de IA, reconexión automática y asistente de inicio.

### Corrección del llavero

- El llavero y el grabado de la caja térmica construyen textos con u, ú, ü e í, como «Lucía» o «Ñandú», en Taller y en el banco de FreeCAD. Antes fallaban al generar la pieza. La geometría de los textos que ya se construían no cambia y no hace falta migrar diseños.
- El banco `Cotas3D-FreeCAD-1.4.0.zip` se ha reempaquetado con el motor corregido y conserva la versión 1.4.0. El actualizador de escritorio detecta la huella nueva en `cotas3d-estable.json` y reinstala el banco una vez, con copia del anterior. Taller se actualiza solo al recibir la publicación.
- Los cambios hechos a mano en la hoja Parametros de FreeCAD se adoptan solos en cuanto Taller o Claude usan la pieza, sin el aviso «datos incoherentes». Si una cota manual no es válida, el aviso explica cuál y cómo corregirla. **Cotas3D → Adoptar cambios de la hoja** vuelve al menú.
- El actualizador de escritorio ya no se detiene si Claude Code está abierto: solo pide cerrar FreeCAD y Claude Desktop, y dice cuál sigue abierto. Además, el actualizador se renueva solo: al abrir FreeCAD desde su acceso comprueba la huella publicada en `cotas3d-estable.json` y, si hay una versión nueva, la descarga, la verifica y continúa con ella. Si no puede, sigue con la que tiene. Para tener estas mejoras, descarga el actualizador desde Taller una última vez y sustituye la carpeta anterior.
- El actualizador conecta Cotas3D con todas las configuraciones de Claude Desktop que encuentra, sin preguntar, incluida la carpeta `AppData\Local\Claude-Data\claude_…` de las versiones recientes de Claude Desktop en Windows. Antes solo miraba `AppData\Roaming\Claude` y, en esos equipos, Claude no veía el servidor `cotas3d-mcp`. Conserva el resto de la configuración y deja copia del archivo anterior. Si un archivo está dañado, avisa y sigue con los demás. Llega solo con la autoactualización: basta con volver a abrir FreeCAD desde el acceso del actualizador con Claude Desktop cerrado.
- El actualizador instala y actualiza el banco en todos los perfiles de FreeCAD del equipo. Cada versión de FreeCAD (1.1, 26.3…) usa su propia carpeta de perfil (`v1-1`, `v26-3`…) y antes solo se actualizaba la recordada, así que al cambiar de versión FreeCAD se quedaba sin Cotas3D. Ahora no pregunta por el perfil cuando hay varios, solo reinstala los que lo necesitan y Claude Desktop usa el banco del perfil más reciente. Si FreeCAD se acaba de instalar y aún no se ha abierto nunca, el banco llega a su perfil en la siguiente apertura desde el acceso del actualizador.
- Instalación en un ordenador nuevo sin preguntas. Si FreeCAD no se ha abierto nunca, el actualizador pregunta a FreeCADCmd cuál será su perfil y lo prepara. En Windows localiza solo `FreeCAD.exe` (la versión instalada más reciente) en lugar de pedirlo. Si falta Node.js 22 o posterior, descarga la versión portátil oficial de la línea 24 desde nodejs.org, comprueba su huella con `SHASUMS256.txt` y la deja en `.cotas3d/node` del usuario, sin instalador ni permisos de administrador; si no puede, avisa y el resto queda instalado. Solo hay que instalar FreeCAD y Claude Desktop, abrir Claude Desktop una vez y conectar con Taller.
- En el móvil, la cabecera y el menú de Taller ocupan dos filas en lugar de cuatro: queda más pantalla para la pieza. **Cambiar tema** es ahora un botón con un círculo mitad claro, mitad oscuro. En el ordenador no cambia nada.
- Mantenimiento: `npm ci` y `npm run build` reproducen exactamente los archivos publicados. `python3 scripts/publicar-escritorio.py` reempaqueta el banco y el actualizador y escribe sus huellas en `cotas3d-estable.json`. La batería de regresión se ejecuta con `sh pruebas/bateria.sh`.

## 1.3.8 · Descargas del Taller

El manual PDF, el actualizador del ordenador y el ejemplo JSON están a la vista. Los complementos y las pruebas se despliegan en Para usuarios avanzados. El banco y el servidor de escritorio corresponden a la edición 1.3.7.

# Cotas3D 1.3.7 · FreeCAD y actualización de escritorio

Integra los cambios A y B, el ensayo de las 19 plantillas, el actualizador de FreeCAD y Claude, el manual y la guía de publicación única. Los ensayos presenciales pendientes figuran en GUIA-FASE-C.md.

# 1.3.7-B · Copia acumulativa de pruebas

Emparejamiento opcional por navegador con aprobación y revocación en FreeCAD, conexión al cargar el banco y restauración opcional del modo IA. Compara cotas en caso de conflicto. Adopta cambios manuales de una hoja como revisión. El catálogo del MCP ofrece 19 plantillas con enlace al Taller, límites y recomendaciones FDM.

# 1.3.7-A · Pruebas de FreeCAD

Medidas independientes de la triangulación, comprobación de Node, consentimiento antes del envío STEP, verificación de recursos compartidos y continuación desde móvil. Protección de las claves y alternativa de instalación en Windows. Validación nativa pendiente.

# Historial de Cotas3D

## 1.3.6 · Edición de las 19 plantillas en FreeCAD

Se incorporan soporte en L, clip TH 35, bisagra, caja deslizante, caja configurable, pareja de engranajes, garita, carcasa de componentes, placa identificativa y galga de holguras. El modelo con IA guarda la hoja nativa y regenera el B-rep usando el motor del Taller en el equipo con FreeCAD. Se miden los sólidos al aplicar la transacción. [Práctica de edición](intercambio/edicion-1.3.6.html) · [Informe de pruebas](intercambio/informe-1.3.6.md)

## 1.3.5 · Seis plantillas editables adicionales

- El banco, el servidor y el Taller comparten nueve tipos de modelos paramétricos por UUID. Se mantienen los STEP compartidos y la selección del documento activo.
- La simulación de las seis plantillas nuevas informa de volumen y envolvente. En el organizador se reconstruyen los vaciados nativos al cambiar las cotas, se comprueba su número y se preserva el cuerpo.
- Manual ilustrado, pruebas comparadas con OpenCascade y batería nativa para el puesto FreeCAD. [Guía y valores esperados](intercambio/edicion-1.3.5.html)

## 1.3.4 · Documento activo de FreeCAD

- Las once herramientas conservan su compatibilidad. Las consultas y las órdenes sobre piezas pueden tomar como destino el documento compartido activo. El banco resuelve y registra su UUID en el hilo del documento al ejecutar la orden.
- La lista identifica el documento activo. Las simulaciones siguen vinculadas a la pieza y la revisión originales. Los documentos sin compartir y los UUID duplicados producen un aviso.
- Reconocimiento disponible para los modelos paramétricos y para los sólidos STEP compartidos de las 19 plantillas.

## 1.3.3 · Primeras plantillas paramétricas adicionales

- Arandela y caja ESP32 + DHT22 sin grabado. El Taller envía el diseño original, enlaza el UUID y recupera las cotas del documento compartido.
- El servidor y el banco 1.3.3 ofrecen descripción, simulación, cambio transaccional, medidas de cada cuerpo, deshacer y guardado. La prueba local admite abrir y compartir un JSON en FreeCAD antes de publicar.
- El manual incluye un ensayo de cambio de pared de 2 a 3 mm. [Instalación y comprobaciones](PUBLICAR-1.3.3.md)

## 1.3.2 · Identificación de sólidos en FreeCAD

El banco FreeCAD 1.3.2 asigna un UUID a los sólidos recibidos. Claude puede listar, medir y guardar cada documento STEP compartido. Las cotas del STEP se editan en Taller. Para recuperar un envío de la 1.3.1, abre su FCStd y selecciona Cotas3D → Compartir documento de sólidos con IA. Guarda el documento para conservar el UUID.

## 1.3.1 · Envío de sólidos a FreeCAD

El banco FreeCAD 1.3.1 recibe las 19 plantillas desde Diseño. La placa perforada conserva sus parámetros y sincronización con IA. Las demás se envían como sólidos STEP en un documento nuevo, con un objeto por sólido. Edita sus cotas en Taller y vuelve a enviarlas.

## 1.3.0 · 2 de diciembre de 2026

- Cierre del Taller con exportación en Diseño, validación junto a cada cota, vista móvil y actualización automática. La ayuda reúne los pasos para elegir, editar, medir y fabricar.
- Manual ilustrado con una nueva página de puesta en marcha por equipo. La guía de Claude incluye el recorrido actual hasta los servidores MCP locales.
- Se distribuyen las once herramientas del banco FreeCAD y el servidor 1.2.5. La documentación incorpora la comprobación en un puesto real de la medida y la identidad de la placa al reabrir el FCStd.
- Ensayo de migración ampliado a las ediciones 1.2.1 a 1.2.5 y guía de publicación acumulativa desde GitHub Desktop.

## 1.2.5 · 2 de diciembre de 2026

- Fase 10.3B. El docente puede empezar con FreeCAD vacío. listar_plantillas describe la placa disponible y asigna un UUID. crear_pieza comprueba el contrato antes de abrir un documento.
- Un único paso para ambos ejes. El modo preguntar pide las cotas ausentes y el modo proponer declara los diámetros que toma del ejemplo.
- Enlace desde la creación al Taller con la pieza, sus cotas y revisión. Manual ilustrado y pruebas reproducibles de los casos 9 y 10.

## 1.2.4 · 2 de diciembre de 2026

- Servidor común cotas3d-mcp y adaptador FreeCAD 10.3A. Nueve herramientas, protocolo 1.0 e identidad persistente por pieza.
- Simulación y aplicación por revisión, medida del B-rep, transacción con reversión, deshacer por pieza y guardado FCStd. Historial de órdenes y modos preguntar/proponer.
- Sincronización de las cotas en Taller, control de cambios simultáneos y conservación de la conexión de consulta publicada en 1.2.1.
- Banco FreeCAD y paquete MCP 1.2.4, configurador para Claude Desktop, guía ilustrada y batería nativa 1–8.

## 1.2.3 · 2 de diciembre de 2026

- Diseño móvil con Cotas / Vista 3D, acceso directo al último campo editado y envolvente visible en ambos paneles.
- Inicio permite elegir entre los niveles 1 a 4. Instalar aplicación aparece cuando el navegador ofrece la instalación.
- Cuatro pasos enlazan el catálogo, las cotas, Ingeniería, Fabricación, la exportación y FreeCAD.
- Estado de FreeCAD en la cabecera de todas las áreas. El envío directo admite la placa perforada con el banco 1.2.1.
- Manual ilustrado, ayuda y comprobación reproducible del salto directo desde la 1.2.1.

## 1.2.2 · Diciembre de 2026

- Actualización automática al abrir, volver a la app o recuperar la conexión. Aviso de versión y recuperación del diseño de cada pestaña.
- Barra Exportar en Diseño. 3MF y STL a la vista. STEP, JSON y ZIP en Más. Compartir diseño también se encuentra en Diseño.
- Errores junto al campo con las cotas introducidas. La exportación espera al último diseño válido.
- Tarjeta de envolvente con dimensiones y cambios. Interruptor de modo ejercicio en cabecera.
- Manual, ayuda, guía docente y prueba de registro de los seis comandos del banco FreeCAD.

## Archivo de versiones anteriores

Las instrucciones que siguen documentan el funcionamiento de cada edición histórica. Para publicar la actual, utiliza [PUBLICAR-1.3.0.md](PUBLICAR-1.3.0.md).

# Cotas3D 1.2.1 · Fase 10.2

Consulta MCP de la placa compartida, indicador de conexión y recuperación de sesión. Guía: intercambio/mcp.html. Informe: intercambio/informe-1.2.1.md.

## Historial · Cotas3D 1.2.0 · Fase 10.1
Publica el contenido del ZIP completo en la raíz de la rama de GitHub Pages. Conserva los ZIP de descargas comprimidos y, si subes por tandas, publica service-worker.js al final.

Taller incluye el control de actualización visible y el envío local de placas. FreeCAD requiere la versión 1.2.0 del banco. Fusion y SOLIDWORKS conservan sus complementos descargables 1.1.1. Guía, límites y pruebas en intercambio/conexion.html. Para reproducir las comprobaciones ejecuta python3 pruebas/conexion-http.py, python3 pruebas/conexion-local.py, node pruebas/taller-actualizacion.mjs y node pruebas/sin-conexion.mjs.

# Cotas3D 1.1.6

El aviso de nueva versión aparece al principio de Taller, en Inicio y Diseño. Las guías de instalación web incluyen un botón para volver a Aula y descargas. Los complementos descargables siguen en la versión 1.1.1.

# Cotas3D 1.1.5 · Estabilización
Publica el contenido del ZIP completo en la raíz de la rama de GitHub Pages. Los archivos index.html y service-worker.js deben quedar junto a descargas/. Los ZIP de los tres complementos 1.1.1 se conservan comprimidos dentro de descargas. Si publicas por tandas, sube service-worker.js al final. Comprueba el botón Probar los complementos en Aula y descargas. La guía de esta entrega es intercambio/estabilizacion.html.

## Cambios de la fase 9.6

FreeCAD incorpora una prueba breve de edición, guardado y reapertura de la placa y revisa los límites al editar ejemplos. Fusion registra incidencias por diseño. Los dos adaptadores rechazan envolventes incompletas o no finitas. SOLIDWORKS corrige un conflicto de nombres en el cálculo de volumen y contrasta las referencias disponibles para las piezas por secciones antes y después de reabrirlas. Los paquetes usan nombres nuevos y el servicio offline actualiza su caché. Los ensayos dentro de los tres CAD siguen pendientes.

Desde la raíz, ejecuta python3 pruebas/estabilizacion.py para verificar el contraste de referencias y los rechazos; node pruebas/conjunto.mjs para los sólidos web; node pruebas/sin-conexion.mjs para la caché. Abre las guías ilustradas en docs/ para ejecutar las pruebas nativas en cada equipo.

# Cotas3D · 1.1.4

Extrae el ZIP completo y copia su contenido en la raíz de la rama de GitHub Pages que ya publica Cotas3D. Mantén index.html en la raíz. Los tres ZIP de complementos están en descargas. Abre la PWA con conexión, acepta la actualización y prueba después sin red.

## Cambios

Complementos 1.1.0, nuevas operaciones paramétricas, piezas independientes, matriz de las 19 plantillas e informe de ensayos. Véanse intercambio/compatibilidad.html e intercambio/informe-1.1.4.md. La validación nativa está pendiente.

# Cotas3D · 1.1.3

© 2026 Jaime Díaz Rodríguez (Jimmy-jdr). Proyecto personal de uso educativo. Contacto: jimmy.jdr112@gmail.com.

## Publicar la versión 1.1.3

1. Extrae Cotas3D-1.1.3.zip y copia su contenido en la raíz de tu repositorio Jimmy-jdr/Cotas3D.
2. En GitHub Desktop confirma los cambios en la rama que publica Pages y pulsa Push origin.
3. Tras el despliegue, abre la aplicación con conexión y acepta la actualización. Comprueba v1.1.3 en el pie.
4. En Aula y descargas → Descargas abre la guía FreeCAD y descarga el complemento. Repite sin conexión después del aviso de disponibilidad.

### Cambios en 1.1.3

Banco de trabajo FreeCAD 1.0.0 para cinco plantillas, parámetros en Spreadsheet, guía ilustrada y ensayo de persistencia. Manual actualizado. El informe y el código están en complementos/freecad/Cotas3D. La validación en FreeCAD real sigue pendiente.

## Historial · Publicar la versión 1.1.2

Extrae Cotas3D-1.1.2.zip y sube el contenido a la raíz de la rama de GitHub Pages. Abre la web con conexión, actualiza y comprueba v1.1.2 en el pie. En Aula y descargas → Descargas abre la guía SOLIDWORKS y descarga el ZIP. Las instrucciones detalladas de GitHub Desktop figuran más abajo.

### Cambios en 1.1.2

- Complemento SOLIDWORKS 1.0.0 para cinco plantillas, instalación local en Windows, ocho diseños de ejemplo y diez casos límite. Compilación y pruebas en SOLIDWORKS pendientes.
- [Guía de instalación](docs/solidworks.html), [manual actualizado](docs/manual.pdf) e [informe técnico](complementos/solidworks/INFORME.md).
- Descarga y guía incluidas en la caché sin conexión de la PWA.

## Historial · Publicar la versión 1.1.1

Extrae Cotas3D-1.1.1.zip y sube **todo su contenido** a la raíz de la rama que publica Jimmy-jdr/Cotas3D. Mantén las carpetas y espera al despliegue de Pages. Abre la PWA con conexión, acepta la actualización y comprueba v1.1.1 en el pie. Cuando esté disponible sin conexión, vuelve a abrir Descargas y prueba la guía y el ZIP de Fusion.

### Registro de cambios

- Complemento Cotas3D para Fusion 1.0.0, código editable en complementos/fusion, instalación y uso ilustrados en docs/fusion.html.
- Cinco plantillas, lectura de diseños 1.0.8/1.1.x, parámetros nativos y ensayo de regeneración y persistencia en Fusion.
- Descarga independiente en descargas/Cotas3D-Fusion-1.0.0.zip, disponible en Aula y descargas. Manual PDF actualizado.
- En la 1.1.4, GoatCounter queda desactivado hasta recibir el identificador. La importación en Fusion es local. Safe Creative sigue pendiente.
- [Informe técnico y pruebas pendientes](complementos/fusion/INFORME.md).

## Historial · Publicar la versión 1.1.0

1. Extrae Cotas3D-1.1.0.zip. Al abrir la carpeta deben verse index.html, app.js, service-worker.js y las carpetas docs, intercambio, ejemplos, js y vendor en el mismo nivel.
2. Abre el repositorio Jimmy-jdr/Cotas3D en GitHub Desktop. Muestra la carpeta local desde el menú Repository y copia allí **el contenido extraído** conservando las subcarpetas. Cuando el sistema te lo pregunte, reemplaza los archivos de la versión anterior que tengan el mismo nombre.
3. En GitHub Desktop revisa la lista, escribe «Cotas3D 1.1.0» como resumen, confirma los cambios en la rama que ya usa Pages y pulsa Push origin. La publicación es estática y los archivos están preparados. También puedes usar tu procedimiento habitual de subida.
4. Espera al despliegue de Pages. Abre https://jimmy-jdr.github.io/Cotas3D/ con conexión, pulsa «Nueva versión disponible · Actualizar» si aparece y comprueba v1.1.0 en el pie. Espera el aviso de disponibilidad sin conexión.
5. En **Aula y descargas → Descargas → Guía y 19 diseños de ejemplo**, descarga la placa perforada. Regresa a **Taller → Inicio → Cargar diseño**. Abre el archivo, cambia el paso a 20 mm y comprueba la envolvente de 60 × 40 × 4 mm. Guarda un JSON y vuelve a cargarlo.
6. Prueba después sin conexión. Las descargas de esta entrega son ejemplos y documentación. La instalación de complementos en los programas CAD comenzará con la subfase 9.2.

## Registro de cambios · 1.1.0

- Contrato de intercambio común, revisión geométrica explícita y longitudes en mm. Lectura de archivos schema 1 de la versión 1.0.8. Misma representación JSON para archivo individual y ZIP del diseño.
- Validación local con mensajes en español. Fichas de componentes, cotas, opciones, límites y reglas entre dimensiones.
- Catálogo de parámetros, recetas y ejemplos de las 19 plantillas. Manual ilustrado actualizado. Referencias B-rep por pieza, pruebas reproducibles e informe de alcance.
- Cinco áreas de navegación. Intercambio CAD en Aula y descargas. GoatCounter desactivado y Safe Creative pendiente.
- Documentación técnica en [el contrato](intercambio/contrato.md), resultados y comprobaciones pendientes en [el informe](intercambio/comprobaciones.md).

### Reconstrucción para mantenimiento

La aplicación publicada incluye el motor WASM, el visor, las fuentes, las bibliotecas y los módulos necesarios. Para trabajar en el código con acceso a npm, usa la versión de dependencias del archivo de bloqueo: `npm ci --legacy-peer-deps` y `npm run build`. Para regenerar los ejemplos o verificar la distribución existente sin instalar dependencias, sigue las instrucciones del informe. El manual editable está en docs/manual.html. Desde la raíz, `python scripts/manual.py` regenera su PDF y la ilustración con Pillow, lxml y ReportLab; después actualiza la caché con `node scripts/cache.mjs`.

## Publicar la versión 1.0.8 (historial)

1. Descomprime **Cotas3D-1.0.8.zip**. En la rama publicada del repositorio **Jimmy-jdr/Cotas3D** sube todo el contenido extraído a la raíz, manteniendo las carpetas. Incluye `docs/manual.pdf`, `js/qr-lib/`, los módulos preparados y el nuevo service worker.
2. Espera al despliegue de Pages. Abre la app con conexión y pulsa **Nueva versión disponible · Actualizar** cuando aparezca. Comprueba el pie **v1.0.8** y espera al mensaje **Aplicación disponible sin conexión**.
3. En **Aula y descargas → Descargas** puedes descargar el manual y generar la ficha PDF del diseño actual. La ficha incluye los planos por sólido, ajustados automáticamente a la hoja escogida. El ZIP del diseño incluye también la ficha.
4. Para incorporar datos de calidad, guarda cada medición en **Ingeniería → Calidad** y selecciona el perfil de impresión correspondiente antes de generar la ficha. Se filtra por plantilla, parámetros, componentes y perfil. En carcasas, los registros antiguos que carecen de información sobre los componentes siguen en el historial del perfil.
5. Abre la placa de ejemplo, cambia a cuatro columnas y pulsa **Generar enlace y QR** en Descargas. Abre el enlace en otro navegador y comprueba el largo de 60 mm. El QR se genera en el propio dispositivo. El enlace incluye la geometría, las fichas de componente colocadas y los ajustes de fabricación y cálculo. El historial de medición queda en el dispositivo. Cuando el contenido supera la capacidad del QR puedes copiar el enlace; para diseños mayores utiliza JSON. La primera apertura en otro dispositivo requiere conexión.
6. **GoatCounter queda desactivado.** Cuando dispongas del código, se podrá preparar la siguiente revisión cambiando únicamente el valor de `goatCounterSite` en `js/config.js` y regenerando la versión/caché. Introduce solo el código del sitio, por ejemplo `mi-sitio` para `mi-sitio.goatcounter.com`. El registro Safe Creative también tiene su propio campo opcional en ese archivo.
7. Con GoatCounter configurado se contabilizan la visita, el evento `appinstalled` en los navegadores que lo exponen, las cargas en modo instalado y las descargas iniciadas por extensión. Una carga en modo instalado también cuenta como visita. Las aperturas en iOS se reconocen por modo independiente; el añadido manual a la pantalla de inicio puede carecer de evento de instalación. El envío usa rutas fijas sin valores de diseño, identificadores de alumno, enlaces compartidos ni datos de metrología. Se omiten eventos sin conexión o con Do Not Track activo. Revisa los eventos desde tu panel. Integración: https://www.goatcounter.com/help/pixel.

## Publicar la fase 7 (historial)

1. Descomprime **Cotas3D-1.0.7.zip**. En la rama publicada del repositorio **Jimmy-jdr/Cotas3D** sube el contenido extraído. Comprueba que `index.html` está en la raíz e incluye las carpetas `docs`, `ejemplos`, `js`, `icons`, `models`, `licenses` y `vendor`. La aplicación está compilada.
2. Cuando termine el despliegue de Pages, abre la aplicación con conexión. Pulsa **Nueva versión disponible · Actualizar** si aparece. Comprueba **v1.0.7** en el pie y espera al aviso de disponibilidad sin conexión.
3. En **Aula y descargas → Ejercicios** elige el cuestionario de la plantilla o una actividad técnica. Introduce un código de práctica. La variante del reto de diseño y la lectura simulada de calidad son reproducibles. Los ejercicios de flexión y las vistas utilizan los datos del diseño/caso de carga.
4. En el reto Nano, prepara el diseño inicial, edita sus cotas y pulsa **Volver al ejercicio**. Preparar un diseño carga los valores iniciales de la plantilla. El botón **Deshacer** permite recuperar el anterior. En el editor docente puedes aplicar, exportar e importar criterios. Los ejemplos JSON están disponibles desde Ejercicios. El navegador conserva el último reto aplicado. Las respuestas individuales sirven para la práctica de la sesión.
5. Abre `docs/fase7.html` para los ejemplos resueltos y la práctica guiada. Usa el glosario desde los avisos de Fabricación. Para volver a mostrar los resultados del taller pulsa **Salir del modo ejercicio**. En teléfonos compatibles el reto de estimación abre el visor a escala real. El modo 3D permite completar la actividad en el resto de equipos.

## Actualizar desde la fase 5 (historial de la versión 1.0.6)

1. Descomprime **Cotas3D-1.0.6.zip**. Sube el contenido de la carpeta que contiene `index.html` a la raíz de la rama que publica GitHub Pages. Incluye la nueva carpeta `docs/` y las actualizaciones de `js/`, `icons/` y `ejemplos/`.
2. Espera al despliegue de Pages. Abre Cotas3D con conexión y pulsa **Nueva versión disponible · Actualizar** si aparece. Si ya tenías la PWA abierta, ciérrala, ábrela de nuevo y comprueba el pie **v1.0.6**. Puedes conservar tus diseños. Exportar un JSON antes de actualizar te deja una copia.
3. En el móvil, abre **Taller**. Comprueba que puedes pulsar **Acerca de** desde el primer momento. En pantallas estrechas verás tres pestañas arriba y dos debajo. También puedes abrir **Ingeniería → Plano** para ver la hoja ajustada al ancho y descargar el PDF para ampliar detalles.
4. En **Taller → Inicio** elige una de las tres últimas tarjetas. **Aula y descargas → Descargas** incluye el ejemplo editable de caja y la guía de ensayos disponible sin conexión después de la primera carga.

### Taller de nivel 4

- **Caja ESP32 + DHT22.** La base, la tapa interna y la tapa exterior son tres sólidos independientes. Ajusta la envolvente de tu DevKit de 30 pines, el enchufe USB-C y la cuna del DHT22. El bloque ámbar y el azul representan los componentes en la vista y sirven para comprobar su posición. Elige el cierre, el pasacables y la forma de la rejilla. Mide el sesgo térmico de tu montaje siguiendo la guía.
- **Garita de platos.** El conjunto incluye base, entre dos y siete platos intermedios y techo. Los separadores están integrados. El montaje emplea tres varillas M3, arandelas y tuercas. Comprueba el asiento del sensor de cuerpo suelto y la orientación de los aleros. Si la disposición completa supera tu placa, exporta el STL y usa la separación en objetos del laminador para distribuirlos entre varias placas.
- **Clip TH 35.** Ajusta ancho y espesor del ala de tu muestra, holgura, longitud de las patillas, espesor y solape. Los dos agujeros posteriores de Ø 3,4 mm están a 16 mm entre centros. Repite el ensayo en un carril de banco antes de interpretar la retención.

La guía `docs/fase6.html` contiene los protocolos, el ejemplo de comparación térmica y las referencias. Los planos por pieza y las cotas críticas se consultan en **Ingeniería**. Los ensayos reproducibles de la geometría están en `test-phase6.mjs` y se ejecutan con `node test-phase6.mjs` después de instalar las dependencias. Comprueban continuidad, validez de la geometría OpenCascade, interferencias de las tapas, exportación STEP y límites de entrada.

## Publicar por primera vez

1. Descarga el ZIP y extráelo en tu ordenador. Abre la carpeta que contiene **index.html**.
2. Entra en GitHub con la cuenta **Jimmy-jdr**. Abre el repositorio público **Cotas3D** o créalo si aún no existe.
3. En la pestaña **Code**, elige **Add file → Upload files**. Arrastra el contenido extraído, incluidas las carpetas completas. Comprueba que **index.html**, **manifest.json** y **service-worker.js** quedan directamente en la raíz. Arrastrar el ZIP entero dejaría GitHub sin una página de inicio.
4. Pulsa **Commit changes** y guarda los archivos en la rama **main**.
5. En **Settings → Pages → Build and deployment**, elige **Deploy from a branch**, **main**, **/(root)** y **Save**.
6. Cuando GitHub indique que la publicación ha terminado, abre https://jimmy-jdr.github.io/Cotas3D/. Pulsa **Abrir ejemplo**. Deberías ver una placa de **45 × 30 × 4 mm**, con seis agujeros avellanados.
7. Espera al mensaje **Aplicación disponible sin conexión** antes de cerrar. La primera descarga incluye el motor geométrico, los modelos de ejemplo y las librerías. El archivo WASM incluido ocupa unos 22 MB antes de la compresión de transporte.
8. En Android o en un navegador de escritorio compatible pulsa **Instalar aplicación**. En iPhone abre el enlace en Safari, pulsa **Compartir → Añadir a pantalla de inicio** y confirma. Para comprobar el modo sin conexión, desactiva la red, cierra y vuelve a abrir la aplicación, cambia una cota y exporta un STL.

La aplicación está compilada. Estos pasos no requieren instalar Node ni ejecutar comandos. La apertura con doble clic sobre index.html no permite probar los módulos, el WASM y el service worker. GitHub Pages proporciona HTTPS.

## La primera práctica

Abre la placa de ejemplo. El **paso** es la distancia entre centros consecutivos. Los centros exteriores quedan a medio paso de los bordes. Por eso, con tres columnas y 15 mm de paso, el ancho es 45 mm. Cambia a cuatro columnas: la envolvente debe pasar a 60 × 30 × 4 mm. Deshaz el cambio. Para un agujero de 4 mm y avellanado de 8 mm a 90°, la profundidad del cono es (8 − 4)/2 = 2 mm. Desplaza la sección Z para ver el tramo cilíndrico y el asiento.

En **Descargas** guarda JSON para recuperar tus parámetros. Abre el STEP en Fusion o FreeCAD y mide entre los centros. STEP transfiere sólidos B-rep en milímetros; el árbol de operaciones del generador queda en el código. Abre el 3MF en Bambu Studio y elige el perfil real de impresora, boquilla y material antes de laminar. El archivo contiene geometría y colocación en placa. El STL binario se interpreta en mm. ZIP reúne JSON, STEP, STL y 3MF del mismo diseño.

## La galga de holguras

Abre **Calidad → Diseñar galga**. Se producen dos sólidos con base en Z=0, el pasador de Ø 5 mm y una placa con diez taladros. El grabado de referencia se materializa en **relieve**. Las cifras expresan holgura **diametral**, de 0,05 a 0,50 mm en pasos de 0,05. Por ejemplo, 0,20 significa taladro nominal de Ø 5,20 para pasador nominal de Ø 5,00. El juego radial teórico es 0,10 mm por lado. No confundas este juego intencionado con la tolerancia admisible de una medida.

Imprime ambos en el mismo trabajo, sin reescalar. Mide el pasador con el calibre y prueba los agujeros en orden. Registra material, orientación y altura de capa. En **Calidad** selecciona la holgura elegida y pulsa **Guardar en el diseño**. El ajuste queda en el JSON y en el navegador. Las cotas explícitas de las piezas de nivel 1 se mantienen como las introdujo el alumno.

## Realidad aumentada

El visor convierte mm a metros y usa escala fija. Abre Diseño, espera a que el sólido esté listo, pulsa **Ver en realidad aumentada** y luego el botón del visor. Autoriza la cámara si el dispositivo la solicita. La escala nominal es 1:1; contrasta, por ejemplo, el largo de la placa con una regla sobre la mesa.

- Android compatible: WebXR muestra diseños editados. Los seis ejemplos predeterminados tienen además GLB publicados para Scene Viewer. Scene Viewer necesita una URL recuperable por la aplicación nativa. Para cotas editadas, esta entrega utiliza WebXR en Android. Un dispositivo que solo admita Scene Viewer puede abrir los ejemplos predeterminados.
- iPhone compatible: model-viewer genera el USDZ para Quick Look al abrir la RA. Un PC y los dispositivos sin RA conservan el visor 3D. La disponibilidad externa de los servicios de RA depende del teléfono. El modo sin conexión verificado corresponde al diseño y la exportación local.
- La vista explosionada separa el pasador para inspección. Las exportaciones y la RA usan la disposición de fabricación. El plano de sección y la transparencia de inspección no eliminan material del sólido.

## Cambiar la identidad visual

Sustituye los archivos dentro de **icons/** manteniendo nombre y formato:

| Archivo | Preparación |
|---|---|
| logo.svg | Logotipo horizontal con marca y símbolo. El original tiene proporción 590:180 y letras trazadas. |
| icon-192.png | Icono cuadrado de 192 × 192 px. |
| icon-512.png | Icono cuadrado de 512 × 512 px. También se usa como imagen de portada. |
| icon-maskable-512.png | 512 × 512, opaco, con el fondo hasta el borde. Sitúa todos los elementos esenciales dentro del círculo central de radio 204,8 px (40 % del lado). Las esquinas pueden recortarse. |
| apple-touch-icon.png | 180 × 180, fondo opaco. iOS aplica la máscara del sistema. |
| favicon.ico | Icono multirresolución para las pestañas del navegador. Se incluyen 16, 32 y 48 px. |

**symbol.svg** es el original editable del pictograma. Las PNG con nombres de piezas son imágenes de las plantillas. Las variables de color están al principio de **styles.css**; cambia también los colores del manifiesto y el meta theme-color si cambias la barra del navegador.

Para renovar iconos sin recompilar, cambia también el identificador de caché al principio de **service-worker.js** (por ejemplo, añade "-logo2" al final de CACHE). Publica los archivos juntos. Abre la web con conexión y acepta **Nueva versión disponible**. Si el lanzador del teléfono retiene el icono anterior, guarda antes tu JSON, elimina el acceso instalado y vuelve a añadir la web. Borrar los datos del sitio elimina los diseños conservados en ese navegador.

## Organización y mantenimiento

- **js/config.js** reúne nombre, autoría, contacto, versión, último código Safe Creative y sitio GoatCounter. Los identificadores sin facilitar están vacíos. Las estadísticas se incorporarán en la fase 8. La interfaz consulta esta configuración en tiempo de ejecución. El manifiesto, la caché y el arte del logotipo son recursos estáticos.
- **js/templates.js** contiene esquemas, valores iniciales y validación. **js/cad.js** genera sólidos con replicad. **js/worker.js** los calcula en segundo plano. **js/view.js** controla cámara, malla, placa y sección. **js/exports.js** escribe STL, 3MF, GLB y ZIP. **js/ui.js** gestiona el estado, navegación y guardado.
- **app.js** y **js/engine.js** son los módulos ya empaquetados para publicación. En **vendor/** se distribuyen el runtime, WASM y fuente tipográfica. **models/** contiene los GLB de los ejemplos; **licenses/** incluye el texto legal y avisos de terceros.
- Para modificar el código, instala Node 22 o superior. Desde esta carpeta ejecuta `npm ci --legacy-peer-deps` y `npm run build`. Para comprobarlo localmente puedes usar `python -m http.server 8000` y abrir http://localhost:8000. El proceso genera los dos módulos empaquetados, el manifiesto y la caché con una huella del contenido. Para una nueva versión aumenta **PROJECT.version** antes de compilar.
- Para incorporar una plantilla sencilla, toma **casquillo** como ejemplo mínimo: declara su identificador, objetivo y parámetros, añade la operación B-rep en **generate**, valida las restricciones dimensionales y devuelve una lista de objetos con nombre y sólido. Añade su miniatura y GLB base, actualiza las pruebas y recompila. Ejemplo: una arandela de Ø 20/8 × 2 tiene un volumen teórico de π × (10² − 4²) × 2 = 527,79 mm³. Contrasta la medida en el CAD receptor.
- Para una publicación posterior, conserva los nombres de recursos, sube el contenido del ZIP nuevo a la raíz y repite la comprobación con el sitio actualizado. Exporta los JSON personales antes de borrar datos o cambiar de navegador.

## Alcance y registro de cambios

**1.0.1 · Primera entrega publicable.** Se adopta 1.0.1 para identificar el primer ZIP incremental. Incluye instalación y actualización, funcionamiento local tras precarga, nueve pestañas, seis plantillas/ejemplos con lecciones de iniciación, selección de placa, parámetros guardados, deshacer/rehacer, giro manual en Z y orientación de impresión predeterminada con base plana. No se aplica un optimizador de orientación arbitraria. El indicador de envolvente comprueba el volumen nominal rectangular; Bambu Studio comprueba las exclusiones del equipo. En H2D se usa el volumen de una boquilla (325 × 320 × 325 mm). Comprueba el perfil y el cabezal seleccionado.

**Entregas previstas.** Fase 2, análisis de laminado y resistencia. Fase 3, planos normalizados. Fase 4, metrología, historial de calibración y probeta de puentes/voladizos. Fase 5, componentes y niveles 2–3. Fase 6, nivel 4 con la caja térmica. Fase 7, ejercicios y retos. Fase 8, manual y fichas en PDF, estadísticas y herramientas de difusión. Las pestañas reservadas muestran su estado. Esta versión no emite dictámenes resistentes ni conformidad con normas de dibujo.

## Referencias técnicas

- [Publicar desde una rama en GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Iconos y zona segura de una PWA, MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/How_to/Define_app_icons)
- [Núcleo CAD replicad](https://replicad.xyz/) y [fuentes de OpenCascade.js](https://github.com/donalffons/opencascade.js)
- [model-viewer: ejemplos de RA y fijación de escala](https://modelviewer.dev/examples/augmentedreality/)
- [Bambu Lab H2D: ficha técnica](https://cdn1.bambulab.com/documentation/h2d/en/H2D_Laser_Full_Combo_20250305.pdf) y [A1 mini: especificaciones](https://bambulab.com/en/a1-mini/tech-specs)
- [Especificación del formato 3MF](https://github.com/3MFConsortium/spec_core)
- [Licencia del proyecto, texto oficial en español](https://creativecommons.org/licenses/by-nc-nd/4.0/legalcode.es). Se incluye copia local en licenses/licencia.html. Las licencias propias de las bibliotecas se detallan en licenses/index.txt.

## Versión 1.0.2 · Fabricación y cálculos

Publica todo este ZIP siguiendo los pasos anteriores. La versión incluida sustituye los módulos de la 1.0.1 y conserva el formato de sus diseños. Abre el sitio con conexión y acepta la actualización para renovar el contenido sin conexión. No necesitas volver a instalar la PWA.

**Fabricación.** Abre un diseño, cambia el eje vertical en el comparador y desplaza la capa o reproduce la secuencia. La sección corresponde a la geometría CAD. Los candidatos a puentes se buscan comparando la capa actual con la anterior, en líneas de muestreo en X e Y. Se marca la luz mayor de 20 mm con material apoyado en ambos extremos. El muestreo puede omitir puentes diagonales o estrechos. El resultado depende también de las trayectorias del laminador. Las orientaciones alternativas son de estudio. La resistencia comparada supone esfuerzo longitudinal en X; la probeta de referencia aparece seleccionada en Cálculos.

**Cálculos.** Ajusta densidad, relleno, perímetros y caudal para el consumo. Para flexión, selecciona el filamento de referencia, la dirección, los apoyos y la sección resistente. La sección se introduce manualmente; identifica qué tramo de la pieza se puede idealizar como viga. Abre el informe y usa «Imprimir informe / Guardar PDF». Las hipótesis, referencias y ejemplos numéricos están en metodo.html, accesible sin conexión. Los enlaces externos requieren red. El análisis de interferencias de componentes se integrará al incorporar su geometría en fase 5. Los avisos de debilidad de esta entrega se limitan a dimensiones y casos de flexión, sin un mapa general de tensiones.

La plantilla «Probeta de flexión» permite imprimir una barra rectangular. Sus cotas de ancho y canto alimentan el cálculo. Introduce la luz efectiva según el montaje; en un voladizo deja material para sujetar la probeta. Los ajustes de la fase 2 se guardan con el JSON del diseño. Para repetir las comprobaciones numéricas ejecuta `node test-phase2.mjs` desde la raíz.

## Versión 1.0.3 · Plano de fabricación

Sube todo el contenido del ZIP a la raíz de la rama publicada, incluidas las carpetas **ejemplos**, **js** y **vendor**. Espera a que GitHub Pages termine el despliegue y acepta la actualización. Comprueba el pie v1.0.3. Los JSON de las fases anteriores siguen siendo válidos.

1. En Inicio abre el ejemplo de placa y entra en Plano. Selecciona A4 horizontal y escala 2:1. Activa el perfil derecho o las ocultas si aportan información.
2. Completa autor, grupo, fecha, revisión y material. Indica una referencia de tolerancias generales y su clase solo si el ejercicio las establece. La holgura del diseño se conserva como parámetro aparte.
3. Descarga el PDF y el DXF. El PDF es vectorial y lleva el formato físico de la hoja. Al imprimir, selecciona tamaño real. El DXF contiene vistas, cotas, marco y texto en espacio modelo; la geometría de la pieza siempre está en mm a 1:1. Las líneas de cota y sus textos son entidades gráficas independientes. Para cambiar el valor de una cota, modifica el diseño y regenera el plano.
4. Para la galga, selecciona placa o pasador. Desde Descargas, el ZIP del diseño incluye los planos de cada sólido junto con STEP, STL, 3MF y JSON. Si el formato o la escala elegidos no caben, usa escala automática.
5. Comprueba la placa cambiando el número de columnas de tres a cuatro. Debe pasar de 45 a 60 mm de longitud. En ejemplos/ se adjuntan las dos salidas de la placa original.

**Método.** El worker proyecta las aristas del B-rep mediante eliminación de líneas ocultas de OpenCascade. Líneas y circunferencias completas conservan entidades nativas en DXF. Para el resto de curvas se usa subdivisión adaptativa. El corte de la placa y su rayado se construyen con las dimensiones de la matriz y del asiento cónico de la plantilla. No es un seccionador universal para sólidos arbitrarios. Las reglas de acotación son específicas de cada plantilla. El cálculo de cabida verifica el espacio reservado para las vistas; revisa visualmente cada salida, especialmente con escalas pequeñas. La metodología y las referencias están disponibles en **dibujo.html**.

## 1.0.4 · Calidad y organización en cinco áreas

Actualiza el sitio subiendo el contenido completo del ZIP a la raíz de Jimmy-jdr/Cotas3D. Espera al despliegue, acepta la actualización y comprueba el pie v1.0.4. Las indicaciones anteriores que nombran las nueve secciones se corresponden ahora con estos recorridos:

| Área | Apartados |
|---|---|
| Taller | Inicio, Diseño |
| Fabricación | Placa, capas y orientaciones |
| Ingeniería | Cálculos, Plano, Calidad |
| Aula y descargas | Descargas, Ejercicios |
| Acerca de | Autoría, licencia y cambios |

Práctica inicial: abre la placa de ejemplo y sigue Ingeniería → Calidad → Guía práctica. Se incluyen selección gráfica de cotas, desviación con signo y magnitud, límites de especificación opcionales, incertidumbre opcional, perfiles con historial y gráfica, y una probeta CAD para puentes y voladizos. Exporta el historial JSON desde Calidad antes de borrar los datos de tu navegador. El diseño JSON conserva la configuración del perfil; el historial de ensayos tiene su propia descarga. El manual integral del proyecto sigue previsto para la fase 8.

## 1.0.5 · Biblioteca y niveles 2 y 3

Publica el contenido completo del ZIP y abre Taller → Carcasa de componentes. La página montaje.html incluye el ejercicio con ESP32, el sistema de coordenadas, las limitaciones de las referencias, cierres y cálculo del dentado. Las piezas nuevas participan en las vistas CAD, exportaciones, planos y metrología. La biblioteca se puede editar desde una carcasa y se intercambia en JSON. Guarda el diseño para conservar el montaje completo.

El título inicial, Open Graph y los metadatos para Apple se generan a partir de PROJECT.name al compilar. Para compartir utiliza https://jimmy-jdr.github.io/Cotas3D/. La URL del repositorio github.com conduce a una página controlada por GitHub. Una aplicación de mensajería puede conservar una vista previa de la publicación anterior.
