# Inventario de pruebas de Cotas3D

Generado con `node pruebas/bateria.mjs --inventario`. Para ejecutarlas: `pruebas/bateria.sh` (Linux y macOS) o `pruebas\bateria.cmd` (Windows).

Las pruebas de Fusion y SOLIDWORKS están archivadas en `archivo/fusion-solidworks/` desde la fase 1.

## Cualquier equipo con Node.js 22+ y Python 3.9+ (70)

| Archivo | Qué comprueba | Nota |
|---|---|---|
| `pruebas/intercambio.mjs` | Lectura y escritura de los 19 JSON, límites de cada cota, retos y archivos inválidos. |  |
| `pruebas/geometria.mjs` | Sólidos de las 19 plantillas con el motor del Taller frente a las referencias, 38 extremos y STEP. |  |
| `pruebas/conjunto.mjs` | 54 casos por cuerpo (nominal, edición, mínimo, máximo) frente a intercambio/ensayos-1.1.4.json. |  |
| `pruebas/cotas-1.2.2.mjs` | Rechazo de cotas fuera de intervalo y de relaciones geométricas incoherentes. |  |
| `pruebas/solidos-envio.mjs` | Exportación STEP de las 19 plantillas (cabecera, cierre y tamaño). |  |
| `pruebas/parametricas-133.mjs` | Previsiones del banco (arandela, térmica) frente al B-rep del Taller. |  |
| `pruebas/seis-plantillas-135.mjs` | Previsiones del banco (6 plantillas) frente al B-rep del Taller. |  |
| `pruebas/creacion-taller.mjs` | Pieza creada por el banco → enlace → sólido del Taller de 60 × 40 × 4 mm. |  |
| `pruebas/fase-b-enlaces.mjs` | 20 altas simuladas en el banco, con «Pieza nueva», abren en el Taller con UUID y revisión. |  |
| `pruebas/llavero-web.mjs` | Llavero con todos los caracteres admitidos en el Taller, en Chromium. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/cabecera-movil.mjs` | Cabecera y menú del Taller en móvil: dos filas, sin desbordar, en siete anchos. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/libre-reglas.mjs` | «Pieza nueva»: reglas, avisos, operaciones, avellanado por las dos caras y volumen exacto. |  |
| `pruebas/pieza-nueva-web.mjs` | «Pieza nueva» en el Taller, en ordenador y iPhone 13 emulado: crear, añadir, editar, quitar, compartir y exportar. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/caja-pestanas.mjs` | Caja ESP32: altura proporcional, pestañas, avisos, diseños y enlaces anteriores, y seis cajas construidas. |  |
| `pruebas/ventilacion.mjs` | Ventilación en el Taller: ranuras giradas, texto calado, límites de impresión, diseños anteriores y 22 piezas construidas. |  |
| `pruebas/ventilacion-web.mjs` | Ventilación en el Taller, en ordenador y iPhone 13 emulado: ángulo, texto, paso de aire, avisos y enlace. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/medidas.mjs` | Medidas hasta la cama: máximo de cada cota según la impresora, con la pieza girada si hace falta, avisos y 60 piezas construidas al límite. |  |
| `pruebas/medidas-web.mjs` | Medidas en ordenador y iPhone 13 emulado: topes, cambio de impresora, avisos y exportación. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/postura.mjs` | Postura de impresión: medida de soportes y puentes, orden de decisión, reparto en placas, textos y dato guardado, con piezas de respuesta conocida. |  |
| `pruebas/postura-web.mjs` | Panel «Para imprimir» en ordenador y iPhone 13 emulado: explicación, cambio a mano, teclado, enlace, placas, archivos y respaldo. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/pestanas-web.mjs` | Pestañas de «Pieza nueva» en ordenador y iPhone 13 emulado: colocación, límites, avisos y deshacer. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/caja-pestanas-web.mjs` | Caja ESP32 en el Taller, en ordenador y iPhone 13 emulado: pestañas, altura, avisos, enlace y diseño anterior. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/movil-web.mjs` | Taller en iPhone 13 y Pixel 7 emulados: diseñar, exportar, compartir y trabajar sin conexión. | Necesita Playwright con Chromium; sin él se omite. No sustituye a Safari real. |
| `pruebas/sin-conexion.mjs` | Service worker simulado: instalación, caché, funcionamiento sin red y nada archivado en caché. |  |
| `pruebas/taller-actualizacion.mjs` | Aviso y recarga única de la PWA al publicar una versión. |  |
| `pruebas/descargas.py` | Enlaces del panel de descargas e identidad de la PWA. |  |
| `test-phase2.mjs` | Cálculo de viga: momento, tensión, flecha y masa. |  |
| `test-phase4.mjs` | Metrología: desviación, tolerancias y zona indeterminada. |  |
| `test-phase6.mjs` | Térmica, garita y carril: sólidos válidos e interferencias. | Fija la huella del motor publicado (pruebas/motor-publicado.mjs): hay que actualizarla si cambia el motor. |
| `test-phase7.mjs` | Lecciones, cuestionarios y retos. |  |
| `pruebas/conectividad.mjs` | Diagnóstico de conexión, caducidad del código y recuperación. |  |
| `pruebas/reconexion-140.mjs` | Credencial recordada tras caducar el código y reintentos crecientes. |  |
| `pruebas/fase-b-taller.mjs` | Conflicto de revisión, emparejar, reiniciar y olvidar el perfil. |  |
| `pruebas/taller-contrato.mjs` | Envío identificado, recepción de revisiones y envío STEP. |  |
| `pruebas/fase-a-envio.mjs` | Consentimiento antes de enviar STEP cuando falta Node o el banco es antiguo, y aviso si es anterior al avellanado por las dos caras. |  |
| `pruebas/fase-a-movil.mjs` | Detección de móvil y panel alternativo (enlace, QR, JSON). |  |
| `pruebas/freecad.mjs` | Ejemplos y extremos del banco frente al motor del Taller y medidas-pwa.json. |  |
| `pruebas/fase-a-motor.mjs` | El motor copiado en el banco coincide (SHA-256) con el del Taller. |  |
| `pruebas/conexion-http.py` | Servidor local: origen, Host, clave, rutas, tamaño y estado de Node. |  |
| `pruebas/conexion-local.py` | Loopback real con documento simulado: edición, reversión y segundo envío. |  |
| `pruebas/configurar-cliente.py` | Configurador de Claude Desktop: conserva otros servidores y hace copia. |  |
| `pruebas/documento-activo.py` | MCP sobre la pieza activa en las 19 plantillas y aislamiento. |  |
| `pruebas/estabilizacion.py` | Referencias de ensayos y rechazo de medidas corruptas en el adaptador de FreeCAD. |  |
| `pruebas/fase-a-claves.py` | Clave privada con permisos 600/700 y rechazo si falla la protección. |  |
| `pruebas/fase-a-node.py` | Detección de Node: ruta configurada, versión mínima y gestores. |  |
| `pruebas/node-arranque-140.py` | Detección de Node con tiempo de espera transitorio y reintento. |  |
| `pruebas/fase-a-verificar.py` | Verificador del banco con medidas OCCT tras triangular. | Usa pruebas/motor-publicado.mjs, que fija la huella del motor. |
| `pruebas/fase-b-adopcion-deshacer.py` | Adopción de una hoja editada a mano y deshacer. |  |
| `pruebas/fase-b-arranque.py` | Arranque del banco: conexión automática, modo IA y rotación de clave. |  |
| `pruebas/fase-b-catalogo.py` | 19 contratos MCP, supuestos y valores nominales. |  |
| `pruebas/pieza-nueva-ordenes.py` | «Pieza nueva» en las órdenes de Claude: nombres, preguntas, supuestos, cambios y avisos, sin FreeCAD. |  |
| `pruebas/fase-b-cola.py` | Aprobación del emparejamiento en FreeCAD y revocación. |  |
| `pruebas/fase-b-hoja.py` | Adopción explícita de cotas manuales con validación. |  |
| `pruebas/fase-b-mcp-zip.py` | Servidor MCP extraído de su ZIP: 11 herramientas, 19 plantillas y «Pieza nueva». |  |
| `pruebas/fase-b-preferencias.py` | Preferencias en ~/.cotas3d, huellas de credenciales y revocación. |  |
| `pruebas/flujo-103b.py` | Creación de una placa por MCP con adaptador simulado. |  |
| `pruebas/mcp.py` | Cliente MCP 1.2.1 por stdio y permisos de solo lectura. |  |
| `pruebas/step-compartido.py` | Registro de un documento STEP y bloqueo de su edición. |  |
| `pruebas/adopcion-automatica-140.py` | Los cambios a mano en la hoja se adoptan solos al recibir una orden del Taller o de Claude. |  |
| `pruebas/actualizador-140.py` | Actualizador: instalación, repetición, migración y copias de seguridad. | Se niega a actuar con FreeCAD o Claude Desktop abiertos. |
| `pruebas/actualizador-procesos-140.py` | Distingue Claude Desktop de Claude Code en Windows, macOS y Linux (listas simuladas). |  |
| `pruebas/actualizador-autoactualizacion-140.py` | El actualizador se renueva solo y rechaza una huella manipulada. | Se niega a actuar con FreeCAD o Claude Desktop abiertos. |
| `pruebas/actualizador-sedes.py` | El actualizador con las dos direcciones de Cotas3D: puente, versión siguiente, dirección caída o filtrada, equipos atrasados y descargas sin mezclar. | Usa el historial de Git. Se niega a actuar con FreeCAD o Claude Desktop abiertos. |
| `pruebas/actualizador-claude-140.py` | Conecta el MCP con todas las configuraciones de Claude Desktop, incluida Claude-Data. | Simula las carpetas de macOS: se omite en Windows. |
| `pruebas/actualizador-perfiles-140.py` | Instala el banco en el perfil de cada versión de FreeCAD. | Simula las carpetas de macOS: se omite en Windows. |
| `pruebas/actualizador-desde-cero-140.py` | Ordenador nuevo: FreeCAD.exe, perfil y Node.js portátil sin preguntas. | Usa programas simulados con sh: se omite en Windows. |
| `pruebas/manifiesto-escritorio.mjs` | El manifiesto y los ZIP publicados coinciden con el repositorio. |  |
| `complementos/freecad/Cotas3D/pruebas/comprobar.py` | Diseños del banco, formatos antiguos, volúmenes y rechazos. |  |
| `complementos/freecad/Cotas3D/pruebas/inicializacion.py` | Orden del menú y de la barra de herramientas del banco. |  |
| `pruebas/arreglos.mjs` | Errores con botón: más de 700 entradas mal puestas, todas con un arreglo que vale y cabe; avisos y piezas que no caben. |  |

## Necesita las bibliotecas de desarrollo (npm ci) (28)

| Archivo | Qué comprueba | Nota |
|---|---|---|
| `pruebas/ejecutar-recetas.mjs` | Recetas Part Design de las plantillas ampliadas frente al Taller. | Usa node_modules/replicad y el plan de pruebas/plan-cad.py. |
| `pruebas/tareas.mjs` | Formato de tarea: errores rechazados, datos por alumno, enlace, alias, criterios medidos en piezas reales y retos anteriores. |  |
| `pruebas/masa-tarea.mjs` | La masa de una tarea sale de los valores que fija ella: densidad, relleno, paredes, material y boquilla del alumno no la cambian; una tarea anterior se corrige como antes, con aviso, y conserva su huella. Lo corregido con la medida de la malla se vuelve a medir. |  |
| `pruebas/entregas.mjs` | Entrega del alumno en un PDF con los datos dentro: ida y vuelta, privacidad y archivos cortados, cambiados o vueltos a guardar. |  |
| `pruebas/tareas-web.mjs` | Página «Tareas» en ordenador y iPhone 13 emulado: crear, repartir, alias, lista de lo que falta, guardado, entrega, solución, copia y archivos dañados. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/masa-web.mjs` | Con qué se calcula la masa, en el editor, en la tarea del alumno y al corregir, en ordenador y iPhone 13 emulado. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/aula.mjs` | Corrección sin pantalla: ZIP del aula virtual, archivos dañados, puntos desde el diseño, 15 avisos, CSV, PDF de comentarios, seguimiento y copia de seguridad. |  |
| `pruebas/aula-cambios.mjs` | Dos pestañas, sin pantalla: cambios por entrega, choques, borrados, versiones, fusión de lo guardado y trabajo del alumno. |  |
| `pruebas/cuerpos.mjs` | Medida exacta de cada cuerpo con su nombre, girado como en la vista, y la misma, con dos decimales, en los criterios «Medida total» de las tareas. |  |
| `pruebas/tabla-danada.mjs` | Datos guardados que no se entienden, sin pantalla: se recuperan las demás entregas, se dice qué son y viajan en la copia de seguridad. |  |
| `pruebas/corregir-web.mjs` | Pantalla «Corregir» en ordenador y iPhone 13 emulado: cargar, rehacer piezas, parar, puntos, versiones, clases, exportar, seguimiento, copia, borrado y una entrega hecha con la app. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/traer-web.mjs` | Traer los datos de la dirección antigua, por mensaje o con un archivo: nada se pierde ni se pisa, y lo ajeno se rechaza. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/volver-web.mjs` | Volver a la app desde todas las páginas que abre, y descargas que no ocupan la ventana en el iPhone instalado, en ordenador y iPhone 13 emulado. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/trabajo-danado-web.mjs` | Trabajo del alumno, borrador del editor y diseño propio que no se entienden: se recupera lo que vale y lo demás se aparta y se descarga, en ordenador y iPhone 13 emulado. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/primera-vista-web.mjs` | Medida de cada cuerpo, lista de la tarea plegada con la pieza a la vista y «Acerca de», en ordenador y iPhone 13 emulado. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/clase-fija-web.mjs` | «Corregir»: lo que se carga y lo que se borra es de la clase que estaba abierta, aunque se cambie entretanto, en ordenador y iPhone 13 emulado. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/tabla-danada-web.mjs` | Tabla, tarea o clase dañada: aviso, copia aparte antes de escribir, descarga, copia de seguridad, restaurar y borrar. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/dos-pestanas-web.mjs` | «Corregir» en dos pestañas, en los dos sentidos: cargar, puntuar, comentar, elegir versión, borrar, clases, copia y lo escrito justo antes de cerrar. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/dos-pestanas-alumno-web.mjs` | La tarea del alumno y el borrador del editor en dos pestañas: respuestas, pieza, entrega, borrado y tarea nueva. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/senalar.mjs` | Cota señalada: en 51 piezas construidas, cada línea mide lo que dice su cota y sus extremos tocan la pieza. |  |
| `pruebas/lista-imprimir.mjs` | Tarjeta «Lista para imprimir» en las 19 plantillas y «Pieza nueva», tiempo y gramos, «¿Cómo ha salido?», «Mi primera pieza» y modo de entrada. |  |
| `pruebas/practica.mjs` | Práctica de ejemplo para una UT: la tarea, el enlace, la nota y los avisos de las tres entregas ficticias y la solución de los 30 números son los que dice la guía. Quien repartió la anterior corrige con su copia. |  |
| `pruebas/practica-web.mjs` | Práctica de ejemplo en ordenador y iPhone 13 emulado, sin conexión: guía, archivos, tarea del alumno y tabla corregida. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/guia-web.mjs` | Modo guiado en ordenador y iPhone 13 emulado: primera vez, cota señalada, errores, tarjeta, descarga, práctica, cambio de modo, enlaces y tareas. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/accesible-web.mjs` | WCAG 2.2 AA medida en ordenador y iPhone 13 emulado, claro y oscuro: contraste, tamaño, nombres, foco y ancho; y el recorrido completo solo con teclado. | Necesita Playwright con Chromium; sin él se omite. |
| `pruebas/postura-archivos.mjs` | 3MF y STL exportados de las 19 plantillas (nominal, mínimo y máximo) y 80 piezas nuevas: tocan la cama, caben, no se solapan y son cerrados. |  |
| `pruebas/esquema.cjs` | Validación independiente con el esquema JSON (Draft 2020-12). | Necesita ajv 8, que no figura en package.json. |
| `pruebas/build-reproducible.mjs` | npm run build regenera exactamente los archivos del repositorio. |  |

## Necesita el historial de Git (ediciones anteriores) (4)

| Archivo | Qué comprueba | Nota |
|---|---|---|
| `pruebas/legado.mjs` | El lector original de la 1.0.8 acepta los 19 JSON actuales. |  |
| `pruebas/disenos-anteriores.mjs` | JSON, enlaces y QR de 7 ediciones anteriores (1.1.0 a 1.3.7) se abren igual. |  |
| `pruebas/geometria-anterior.mjs` | Los diseños de ejemplo de la 1.4.0 original conservan su geometría con el motor actual. |  |
| `pruebas/llavero-caracteres.mjs` | Llavero y grabado con todos los caracteres admitidos, comparados con la 1.4.0 original. |  |

## Necesita FreeCAD (se indica con --freecad) (24)

| Archivo | Qué comprueba | Nota |
|---|---|---|
| `pruebas/fase-a-freecad.py` | Las 19 plantillas se importan, verifican y miden en FreeCAD. |  |
| `pruebas/freecad-103a.py` | Placa nativa: simular, aplicar, deshacer, guardar y reabrir. |  |
| `pruebas/freecad-103b.py` | Creación de una placa por MCP con FreeCAD real. |  |
| `pruebas/freecad-136.py` | 10 plantillas regenerables: edición, reversión, guardar, reabrir y deshacer. |  |
| `pruebas/freecad-parametricas-133.py` | Arandela y térmica nativas: edición y persistencia. |  |
| `pruebas/freecad-parametricas-135.py` | 8 plantillas nativas: edición y persistencia. |  |
| `pruebas/freecad-step-compartido.py` | Documento STEP registrado: UUID tras guardar y reabrir. |  |
| `pruebas/mcp-nativo-103a.py` | Cliente MCP real → servidor local → documento FreeCAD. |  |
| `pruebas/envio-activo-136.py` | Envío desde el Taller y destino por pieza activa. |  |
| `pruebas/aula-140.py` | Controlador del aula con Qt: estados, menú y asistente. |  |
| `pruebas/reconocimiento-140.py` | «Probar las 19 plantillas»: enviar, medir, editar, guardar, cerrar y reabrir. |  |
| `pruebas/letras-taller.py` | El texto del banco coincide con el del Taller: contornos, separación, volumen y envolvente. | Necesita Node.js 22 para la referencia. |
| `pruebas/fase2-piloto.py` | Diez plantillas con árbol nativo frente al Taller, sin Node; 19 plantillas sin Node; FCStd del banco 1.4.0. | Necesita git y Node.js 22 para comparar con el Taller. Admite partes tras la carpeta de salida. |
| `pruebas/cambios-propios.py` | Operaciones que el alumno añade en FreeCAD: se conservan al medir, cambiar cotas, deshacer, guardar y reabrir. | Admite nombres de plantilla para ejecutarla por partes. |
| `pruebas/pieza-nueva.py` | «Pieza nueva»: 1.320 diseños con las mismas reglas y avisos que el Taller, y 87 construidos y cambiados con el mismo volumen. | Necesita Node.js 22 para la referencia. |
| `pruebas/ventilacion.py` | Ranuras giradas y texto calado en cajas y «Pieza nueva»: igual que en el Taller, desde la hoja, Claude y documentos anteriores. | Necesita Node.js 22 y git. Admite partes. |
| `pruebas/postura.py` | «Exportar para imprimir»: la misma postura y las mismas placas que el Taller en 60 diseños, postura a mano, añadidos del alumno y errores. | Necesita Node.js 22. Admite partes. |
| `pruebas/medidas.py` | Las 19 plantillas y «Pieza nueva» del tamaño de la cama: igual que en el Taller, desde la hoja, Claude y un documento anterior. | Necesita Node.js 22 y git. Admite partes. |
| `pruebas/pestanas.py` | Pestañas de «Pieza nueva»: igual que en el Taller, la placa entra sin tocar y el gancho la sujeta. | Necesita Node.js 22. |
| `pruebas/caja-pestanas.py` | Caja ESP32 con pestañas y altura proporcional: igual que en el Taller, desde la hoja, Claude y un documento anterior. | Necesita Node.js 22 y git. Admite partes. |
| `pruebas/pieza-nueva-uso.py` | «Pieza nueva» a diario: hoja a mano, operaciones propias, deshacer, guardar, reabrir y abrir el JSON. |  |
| `pruebas/pieza-nueva-cotas.py` | «Pieza nueva»: cada cota y cada opción cambiadas a mano en la hoja, en las cinco bases, con el resultado del Taller. | Admite nombres de base para ejecutarla por partes. |
| `pruebas/pieza-nueva-claude.py` | «Pieza nueva» creada y cambiada por Claude con el servidor MCP: preguntar, proponer, editar, añadir, quitar, deshacer y seguir con Taller y con lo que añade el alumno. |  |
| `pruebas/pieza-nueva-arbol.py` | «Pieza nueva» cambiada en el árbol: borrar, suprimir, editar croquis, intercalar operaciones y exportar para imprimir. |  |

## Solo en Windows (2)

| Archivo | Qué comprueba | Nota |
|---|---|---|
| `pruebas/fase-a-configurar-windows.py` | Lanzador Configurar-Claude-Windows.cmd con py y con python. | Necesita py y python en carpetas distintas. |
| `pruebas/permisos-windows-140.py` | Permisos (DACL) privados de las carpetas y claves en disco. |  |

## Manual, en navegador o en un equipo concreto (no automatizada) (6)

| Archivo | Qué comprueba | Nota |
|---|---|---|
| `pruebas/taller.html` | Taller en el navegador: formulario, visor, cinco archivos y enlace. | Abrir en una ventana privada del navegador. |
| `pruebas/actualizacion-real.py` | Relevo real de caché entre una edición anterior y la actual. | python3 pruebas/actualizacion-real.py CARPETA_EDICION_ANTERIOR y abrir la dirección que muestra. |
| `pruebas/actualizacion-real.html` | Página que usa actualizacion-real.py. | No se abre sola. |
| `Claude Desktop real` | Con FreeCAD abierto, Claude lista la pieza activa y modifica una cota. | Lo ejecuta Jaime en Windows y en macOS. |
| `pruebas/instalacion-windows.py` | Instalación desde cero en un Windows limpio, con el actualizador publicado y el FreeCAD oficial. | La ejecuta GitHub Actions en cada cambio de la rama freecad-solo (.github/workflows/prueba-windows.yml). |
| `pruebas/instalacion-mac.py` | Instalación desde cero en un Mac limpio, con el lanzador de macOS y el FreeCAD oficial. | La ejecuta GitHub Actions en cada cambio de la rama pieza-nueva (.github/workflows/prueba-mac.yml). |

## No es una prueba: la usa otra prueba de la lista (14)

| Archivo | Qué comprueba | Nota |
|---|---|---|
| `pruebas/motor-publicado.mjs` | Carga el motor publicado para test-phase6.mjs y fase-a-extremos.mjs. | Fija la huella SHA-256 de js/engine.js. |
| `pruebas/web-comun.mjs` | Servidor local, equipos y comprobaciones comunes de las pruebas de pantalla. |  |
| `pruebas/pieza-nueva-casos.mjs` | Diseños al azar de «Pieza nueva» que consume pieza-nueva.py. |  |
| `pruebas/ventilacion-casos.mjs` | Cajas al azar que consume ventilacion.py. |  |
| `pruebas/postura-casos.mjs` | Postura que elige el Taller, para postura.py. |  |
| `pruebas/medidas-casos.mjs` | Piezas al máximo de cada impresora que consumen medidas.mjs y medidas.py. |  |
| `pruebas/pestanas-casos.mjs` | Piezas nuevas con pestañas que consume pestanas.py. |  |
| `pruebas/motor-aislado.mjs` | Construye diseños con un motor concreto para las comparaciones entre ediciones. |  |
| `pruebas/fase-a-extremos.mjs` | Medidas OCCT que consume fase-a-verificar.py. |  |
| `pruebas/plan-cad.py` | Plan geométrico que consume ejecutar-recetas.mjs. |  |
| `pruebas/creacion-103b.py` | Datos para creacion-taller.mjs. |  |
| `pruebas/fase-b-creacion.py` | Enlaces para fase-b-enlaces.mjs. |  |
| `pruebas/parametricas-133.py` | Datos para parametricas-133.mjs. |  |
| `pruebas/seis-plantillas-135.py` | Datos para seis-plantillas-135.mjs. |  |
