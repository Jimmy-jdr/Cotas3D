// Batería única de pruebas de Cotas3D.
//
// Uso, desde la carpeta del repositorio (la que contiene index.html):
//   node pruebas/bateria.mjs                      todo lo que se pueda ejecutar en este equipo
//   node pruebas/bateria.mjs --freecad RUTA       además, las pruebas con FreeCAD real
//                                                 (RUTA = el python que trae FreeCAD)
//   node pruebas/bateria.mjs --salida CARPETA     guarda informes y registros en CARPETA
//   node pruebas/bateria.mjs --categorias A,B   solo esas categorías (base, dependencias, freecad…)
//   node pruebas/bateria.mjs --solo PATRON      solo los archivos cuyo nombre cumple el patrón
//   node pruebas/bateria.mjs --excluir PATRON   todos menos esos
//   node pruebas/bateria.mjs --inventario         escribe el inventario en Markdown y termina
//
// Los lanzadores pruebas/bateria.sh (Linux y macOS) y pruebas/bateria.cmd (Windows)
// llaman a este mismo archivo. La batería no modifica archivos del repositorio y lo
// comprueba al final con git.
import {spawnSync, execFileSync} from "node:child_process";
import {mkdirSync, mkdtempSync, writeFileSync, existsSync, rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join, basename, dirname, delimiter, resolve} from "node:path";
import {fileURLToPath} from "node:url";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const windows = process.platform === "win32";

// Categorías. «base» se ejecuta en cualquier equipo con Node.js 22+ y Python 3.9+.
const CATEGORIAS = {
  base: "Cualquier equipo con Node.js 22+ y Python 3.9+",
  dependencias: "Necesita las bibliotecas de desarrollo (npm ci)",
  historial: "Necesita el historial de Git (ediciones anteriores)",
  freecad: "Necesita FreeCAD (se indica con --freecad)",
  windows: "Solo en Windows",
  manual: "Manual, en navegador o en un equipo concreto (no automatizada)",
  auxiliar: "No es una prueba: la usa otra prueba de la lista",
};

// Inventario. Cada entrada: archivo, categoría, qué comprueba y, si procede, nota.
const PRUEBAS = [
  // --- Taller (web): datos, enlaces, geometría ---
  ["pruebas/intercambio.mjs", "base", "Lectura y escritura de los 19 JSON, límites de cada cota, retos y archivos inválidos."],
  ["pruebas/geometria.mjs", "base", "Sólidos de las 19 plantillas con el motor del Taller frente a las referencias, 38 extremos y STEP."],
  ["pruebas/conjunto.mjs", "base", "54 casos por cuerpo (nominal, edición, mínimo, máximo) frente a intercambio/ensayos-1.1.4.json."],
  ["pruebas/cotas-1.2.2.mjs", "base", "Rechazo de cotas fuera de intervalo y de relaciones geométricas incoherentes."],
  ["pruebas/solidos-envio.mjs", "base", "Exportación STEP de las 19 plantillas (cabecera, cierre y tamaño)."],
  ["pruebas/parametricas-133.mjs", "base", "Previsiones del banco (arandela, térmica) frente al B-rep del Taller."],
  ["pruebas/seis-plantillas-135.mjs", "base", "Previsiones del banco (6 plantillas) frente al B-rep del Taller."],
  ["pruebas/creacion-taller.mjs", "base", "Pieza creada por el banco → enlace → sólido del Taller de 60 × 40 × 4 mm."],
  ["pruebas/fase-b-enlaces.mjs", "base", "20 altas simuladas en el banco, con «Pieza nueva», abren en el Taller con UUID y revisión."],
  ["pruebas/llavero-web.mjs", "base", "Llavero con todos los caracteres admitidos en el Taller, en Chromium.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/cabecera-movil.mjs", "base", "Cabecera y menú del Taller en móvil: dos filas, sin desbordar, en siete anchos.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/libre-reglas.mjs", "base", "«Pieza nueva»: reglas, avisos, operaciones, avellanado por las dos caras y volumen exacto."],
  ["pruebas/pieza-nueva-web.mjs", "base", "«Pieza nueva» en el Taller, en ordenador y iPhone 13 emulado: crear, añadir, editar, quitar, compartir y exportar.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/caja-pestanas.mjs", "base", "Caja ESP32: altura proporcional, pestañas, avisos, diseños y enlaces anteriores, y seis cajas construidas."],
  ["pruebas/ventilacion.mjs", "base", "Ventilación en el Taller: ranuras giradas, texto calado, límites de impresión, diseños anteriores y 22 piezas construidas."],
  ["pruebas/ventilacion-web.mjs", "base", "Ventilación en el Taller, en ordenador y iPhone 13 emulado: ángulo, texto, paso de aire, avisos y enlace.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/medidas.mjs", "base", "Medidas hasta la cama: máximo de cada cota según la impresora, con la pieza girada si hace falta, avisos y 60 piezas construidas al límite."],
  ["pruebas/medidas-web.mjs", "base", "Medidas en ordenador y iPhone 13 emulado: topes, cambio de impresora, avisos y exportación.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/postura.mjs", "base", "Postura de impresión: medida de soportes y puentes, orden de decisión, reparto en placas, textos y dato guardado, con piezas de respuesta conocida."],
  ["pruebas/postura-web.mjs", "base", "Panel «Para imprimir» en ordenador y iPhone 13 emulado: explicación, cambio a mano, teclado, enlace, placas, archivos y respaldo.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/pestanas-web.mjs", "base", "Pestañas de «Pieza nueva» en ordenador y iPhone 13 emulado: colocación, límites, avisos y deshacer.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/caja-pestanas-web.mjs", "base", "Caja ESP32 en el Taller, en ordenador y iPhone 13 emulado: pestañas, altura, avisos, enlace y diseño anterior.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/movil-web.mjs", "base", "Taller en iPhone 13 y Pixel 7 emulados: diseñar, exportar, compartir y trabajar sin conexión.", "Necesita Playwright con Chromium; sin él se omite. No sustituye a Safari real."],
  ["pruebas/sin-conexion.mjs", "base", "Service worker simulado: instalación, caché, funcionamiento sin red y nada archivado en caché."],
  ["pruebas/taller-actualizacion.mjs", "base", "Aviso y recarga única de la PWA al publicar una versión."],
  ["pruebas/descargas.py", "base", "Enlaces del panel de descargas e identidad de la PWA."],
  ["test-phase2.mjs", "base", "Cálculo de viga: momento, tensión, flecha y masa."],
  ["test-phase4.mjs", "base", "Metrología: desviación, tolerancias y zona indeterminada."],
  ["test-phase6.mjs", "base", "Térmica, garita y carril: sólidos válidos e interferencias.", "Fija la huella del motor publicado (pruebas/motor-publicado.mjs): hay que actualizarla si cambia el motor."],
  ["test-phase7.mjs", "base", "Lecciones, cuestionarios y retos."],
  // --- Conexión Taller ↔ FreeCAD (lado web, simulado) ---
  ["pruebas/conectividad.mjs", "base", "Diagnóstico de conexión, caducidad del código y recuperación."],
  ["pruebas/reconexion-140.mjs", "base", "Credencial recordada tras caducar el código y reintentos crecientes."],
  ["pruebas/fase-b-taller.mjs", "base", "Conflicto de revisión, emparejar, reiniciar y olvidar el perfil."],
  ["pruebas/taller-contrato.mjs", "base", "Envío identificado, recepción de revisiones y envío STEP."],
  ["pruebas/fase-a-envio.mjs", "base", "Consentimiento antes de enviar STEP cuando falta Node o el banco es antiguo, y aviso si es anterior al avellanado por las dos caras."],
  ["pruebas/fase-a-movil.mjs", "base", "Detección de móvil y panel alternativo (enlace, QR, JSON)."],
  // --- Banco de FreeCAD con dobles (sin FreeCAD) ---
  ["pruebas/freecad.mjs", "base", "Ejemplos y extremos del banco frente al motor del Taller y medidas-pwa.json."],
  ["pruebas/fase-a-motor.mjs", "base", "El motor copiado en el banco coincide (SHA-256) con el del Taller."],
  ["pruebas/conexion-http.py", "base", "Servidor local: origen, Host, clave, rutas, tamaño y estado de Node."],
  ["pruebas/conexion-local.py", "base", "Loopback real con documento simulado: edición, reversión y segundo envío."],
  ["pruebas/configurar-cliente.py", "base", "Configurador de Claude Desktop: conserva otros servidores y hace copia."],
  ["pruebas/documento-activo.py", "base", "MCP sobre la pieza activa en las 19 plantillas y aislamiento."],
  ["pruebas/estabilizacion.py", "base", "Referencias de ensayos y rechazo de medidas corruptas en el adaptador de FreeCAD."],
  ["pruebas/fase-a-claves.py", "base", "Clave privada con permisos 600/700 y rechazo si falla la protección."],
  ["pruebas/fase-a-node.py", "base", "Detección de Node: ruta configurada, versión mínima y gestores."],
  ["pruebas/node-arranque-140.py", "base", "Detección de Node con tiempo de espera transitorio y reintento."],
  ["pruebas/fase-a-verificar.py", "base", "Verificador del banco con medidas OCCT tras triangular.", "Usa pruebas/motor-publicado.mjs, que fija la huella del motor."],
  ["pruebas/fase-b-adopcion-deshacer.py", "base", "Adopción de una hoja editada a mano y deshacer."],
  ["pruebas/fase-b-arranque.py", "base", "Arranque del banco: conexión automática, modo IA y rotación de clave."],
  ["pruebas/fase-b-catalogo.py", "base", "19 contratos MCP, supuestos y valores nominales."],
  ["pruebas/pieza-nueva-ordenes.py", "base", "«Pieza nueva» en las órdenes de Claude: nombres, preguntas, supuestos, cambios y avisos, sin FreeCAD."],
  ["pruebas/fase-b-cola.py", "base", "Aprobación del emparejamiento en FreeCAD y revocación."],
  ["pruebas/fase-b-hoja.py", "base", "Adopción explícita de cotas manuales con validación."],
  ["pruebas/fase-b-mcp-zip.py", "base", "Servidor MCP extraído de su ZIP: 11 herramientas, 19 plantillas y «Pieza nueva»."],
  ["pruebas/fase-b-preferencias.py", "base", "Preferencias en ~/.cotas3d, huellas de credenciales y revocación."],
  ["pruebas/flujo-103b.py", "base", "Creación de una placa por MCP con adaptador simulado."],
  ["pruebas/mcp.py", "base", "Cliente MCP 1.2.1 por stdio y permisos de solo lectura."],
  ["pruebas/step-compartido.py", "base", "Registro de un documento STEP y bloqueo de su edición."],
  ["pruebas/adopcion-automatica-140.py", "base", "Los cambios a mano en la hoja se adoptan solos al recibir una orden del Taller o de Claude."],
  // --- Actualizador de escritorio y publicación ---
  ["pruebas/actualizador-140.py", "base", "Actualizador: instalación, repetición, migración y copias de seguridad.", "Se niega a actuar con FreeCAD o Claude Desktop abiertos."],
  ["pruebas/actualizador-procesos-140.py", "base", "Distingue Claude Desktop de Claude Code en Windows, macOS y Linux (listas simuladas)."],
  ["pruebas/actualizador-autoactualizacion-140.py", "base", "El actualizador se renueva solo y rechaza una huella manipulada.", "Se niega a actuar con FreeCAD o Claude Desktop abiertos."],
  ["pruebas/actualizador-sedes.py", "base", "El actualizador con las dos direcciones de Cotas3D: puente, versión siguiente, dirección caída o filtrada, equipos atrasados y descargas sin mezclar.", "Usa el historial de Git. Se niega a actuar con FreeCAD o Claude Desktop abiertos."],
  ["pruebas/actualizador-claude-140.py", "base", "Conecta el MCP con todas las configuraciones de Claude Desktop, incluida Claude-Data.", "Simula las carpetas de macOS: se omite en Windows."],
  ["pruebas/actualizador-perfiles-140.py", "base", "Instala el banco en el perfil de cada versión de FreeCAD.", "Simula las carpetas de macOS: se omite en Windows."],
  ["pruebas/actualizador-desde-cero-140.py", "base", "Ordenador nuevo: FreeCAD.exe, perfil y Node.js portátil sin preguntas.", "Usa programas simulados con sh: se omite en Windows."],
  ["pruebas/manifiesto-escritorio.mjs", "base", "El manifiesto y los ZIP publicados coinciden con el repositorio."],
  ["complementos/freecad/Cotas3D/pruebas/comprobar.py", "base", "Diseños del banco, formatos antiguos, volúmenes y rechazos."],
  ["complementos/freecad/Cotas3D/pruebas/inicializacion.py", "base", "Orden del menú y de la barra de herramientas del banco."],
  // --- Necesitan bibliotecas de desarrollo ---
  ["pruebas/ejecutar-recetas.mjs", "dependencias", "Recetas Part Design de las plantillas ampliadas frente al Taller.", "Usa node_modules/replicad y el plan de pruebas/plan-cad.py."],
  ["pruebas/tareas.mjs", "dependencias", "Formato de tarea: errores rechazados, datos por alumno, enlace, alias, criterios medidos en piezas reales y retos anteriores."],
  ["pruebas/masa-tarea.mjs", "dependencias", "La masa de una tarea sale de los valores que fija ella: densidad, relleno, paredes, material y boquilla del alumno no la cambian; una tarea anterior se corrige como antes, con aviso, y conserva su huella. Lo corregido con la medida de la malla se vuelve a medir."],
  ["pruebas/entregas.mjs", "dependencias", "Entrega del alumno en un PDF con los datos dentro: ida y vuelta, privacidad y archivos cortados, cambiados o vueltos a guardar."],
  ["pruebas/tareas-web.mjs", "dependencias", "Página «Tareas» en ordenador y iPhone 13 emulado: crear, repartir, alias, lista de lo que falta, guardado, entrega, solución, copia y archivos dañados.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/masa-web.mjs", "dependencias", "Con qué se calcula la masa, en el editor, en la tarea del alumno y al corregir, en ordenador y iPhone 13 emulado.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/aula.mjs", "dependencias", "Corrección sin pantalla: ZIP del aula virtual, archivos dañados, puntos desde el diseño, 15 avisos, CSV, PDF de comentarios, seguimiento y copia de seguridad."],
  ["pruebas/aula-cambios.mjs", "dependencias", "Dos pestañas, sin pantalla: cambios por entrega, choques, borrados, versiones, fusión de lo guardado y trabajo del alumno."],
  ["pruebas/cuerpos.mjs", "dependencias", "Medida exacta de cada cuerpo con su nombre, girado como en la vista, y la misma, con dos decimales, en los criterios «Medida total» de las tareas."],
  ["pruebas/tabla-danada.mjs", "dependencias", "Datos guardados que no se entienden, sin pantalla: se recuperan las demás entregas, se dice qué son y viajan en la copia de seguridad."],
  ["pruebas/corregir-web.mjs", "dependencias", "Pantalla «Corregir» en ordenador y iPhone 13 emulado: cargar, rehacer piezas, parar, puntos, versiones, clases, exportar, seguimiento, copia, borrado y una entrega hecha con la app.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/traer-web.mjs", "dependencias", "Traer los datos de la dirección antigua, por mensaje o con un archivo: nada se pierde ni se pisa, y lo ajeno se rechaza.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/volver-web.mjs", "dependencias", "Volver a la app desde todas las páginas que abre, y descargas que no ocupan la ventana en el iPhone instalado, en ordenador y iPhone 13 emulado.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/trabajo-danado-web.mjs", "dependencias", "Trabajo del alumno, borrador del editor y diseño propio que no se entienden: se recupera lo que vale y lo demás se aparta y se descarga, en ordenador y iPhone 13 emulado.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/primera-vista-web.mjs", "dependencias", "Medida de cada cuerpo, lista de la tarea plegada con la pieza a la vista y «Acerca de», en ordenador y iPhone 13 emulado.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/clase-fija-web.mjs", "dependencias", "«Corregir»: lo que se carga y lo que se borra es de la clase que estaba abierta, aunque se cambie entretanto, en ordenador y iPhone 13 emulado.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/tabla-danada-web.mjs", "dependencias", "Tabla, tarea o clase dañada: aviso, copia aparte antes de escribir, descarga, copia de seguridad, restaurar y borrar.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/dos-pestanas-web.mjs", "dependencias", "«Corregir» en dos pestañas, en los dos sentidos: cargar, puntuar, comentar, elegir versión, borrar, clases, copia y lo escrito justo antes de cerrar.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/dos-pestanas-alumno-web.mjs", "dependencias", "La tarea del alumno y el borrador del editor en dos pestañas: respuestas, pieza, entrega, borrado y tarea nueva.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/senalar.mjs", "dependencias", "Cota señalada: en 51 piezas construidas, cada línea mide lo que dice su cota y sus extremos tocan la pieza."],
  ["pruebas/arreglos.mjs", "base", "Errores con botón: más de 700 entradas mal puestas, todas con un arreglo que vale y cabe; avisos y piezas que no caben."],
  ["pruebas/lista-imprimir.mjs", "dependencias", "Tarjeta «Lista para imprimir» en las 19 plantillas y «Pieza nueva», tiempo y gramos, «¿Cómo ha salido?», «Mi primera pieza» y modo de entrada."],
  ["pruebas/practica.mjs", "dependencias", "Práctica de ejemplo para una UT: la tarea, el enlace, la nota y los avisos de las tres entregas ficticias y la solución de los 30 números son los que dice la guía. Quien repartió la anterior corrige con su copia."],
  ["pruebas/practica-web.mjs", "dependencias", "Práctica de ejemplo en ordenador y iPhone 13 emulado, sin conexión: guía, archivos, tarea del alumno y tabla corregida.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/guia-web.mjs", "dependencias", "Modo guiado en ordenador y iPhone 13 emulado: primera vez, cota señalada, errores, tarjeta, descarga, práctica, cambio de modo, enlaces y tareas.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/accesible-web.mjs", "dependencias", "WCAG 2.2 AA medida en ordenador y iPhone 13 emulado, claro y oscuro: contraste, tamaño, nombres, foco y ancho; y el recorrido completo solo con teclado.", "Necesita Playwright con Chromium; sin él se omite."],
  ["pruebas/postura-archivos.mjs", "dependencias", "3MF y STL exportados de las 19 plantillas (nominal, mínimo y máximo) y 80 piezas nuevas: tocan la cama, caben, no se solapan y son cerrados."],
  ["pruebas/esquema.cjs", "dependencias", "Validación independiente con el esquema JSON (Draft 2020-12).", "Necesita ajv 8, que no figura en package.json."],
  ["pruebas/build-reproducible.mjs", "dependencias", "npm run build regenera exactamente los archivos del repositorio."],
  // --- Necesitan ediciones anteriores ---
  ["pruebas/legado.mjs", "historial", "El lector original de la 1.0.8 acepta los 19 JSON actuales."],
  ["pruebas/disenos-anteriores.mjs", "historial", "JSON, enlaces y QR de 7 ediciones anteriores (1.1.0 a 1.3.7) se abren igual."],
  ["pruebas/geometria-anterior.mjs", "historial", "Los diseños de ejemplo de la 1.4.0 original conservan su geometría con el motor actual."],
  ["pruebas/llavero-caracteres.mjs", "historial", "Llavero y grabado con todos los caracteres admitidos, comparados con la 1.4.0 original."],
  // --- Necesitan FreeCAD ---
  ["pruebas/fase-a-freecad.py", "freecad", "Las 19 plantillas se importan, verifican y miden en FreeCAD."],
  ["pruebas/freecad-103a.py", "freecad", "Placa nativa: simular, aplicar, deshacer, guardar y reabrir."],
  ["pruebas/freecad-103b.py", "freecad", "Creación de una placa por MCP con FreeCAD real."],
  ["pruebas/freecad-136.py", "freecad", "10 plantillas regenerables: edición, reversión, guardar, reabrir y deshacer."],
  ["pruebas/freecad-parametricas-133.py", "freecad", "Arandela y térmica nativas: edición y persistencia."],
  ["pruebas/freecad-parametricas-135.py", "freecad", "8 plantillas nativas: edición y persistencia."],
  ["pruebas/freecad-step-compartido.py", "freecad", "Documento STEP registrado: UUID tras guardar y reabrir."],
  ["pruebas/mcp-nativo-103a.py", "freecad", "Cliente MCP real → servidor local → documento FreeCAD."],
  ["pruebas/envio-activo-136.py", "freecad", "Envío desde el Taller y destino por pieza activa."],
  ["pruebas/aula-140.py", "freecad", "Controlador del aula con Qt: estados, menú y asistente."],
  ["pruebas/reconocimiento-140.py", "freecad", "«Probar las 19 plantillas»: enviar, medir, editar, guardar, cerrar y reabrir."],
  ["pruebas/letras-taller.py", "freecad", "El texto del banco coincide con el del Taller: contornos, separación, volumen y envolvente.", "Necesita Node.js 22 para la referencia."],
  ["pruebas/fase2-piloto.py", "freecad", "Diez plantillas con árbol nativo frente al Taller, sin Node; 19 plantillas sin Node; FCStd del banco 1.4.0.", "Necesita git y Node.js 22 para comparar con el Taller. Admite partes tras la carpeta de salida."],
  ["pruebas/cambios-propios.py", "freecad", "Operaciones que el alumno añade en FreeCAD: se conservan al medir, cambiar cotas, deshacer, guardar y reabrir.", "Admite nombres de plantilla para ejecutarla por partes."],
  ["pruebas/pieza-nueva.py", "freecad", "«Pieza nueva»: 1.320 diseños con las mismas reglas y avisos que el Taller, y 87 construidos y cambiados con el mismo volumen.", "Necesita Node.js 22 para la referencia."],
  ["pruebas/ventilacion.py", "freecad", "Ranuras giradas y texto calado en cajas y «Pieza nueva»: igual que en el Taller, desde la hoja, Claude y documentos anteriores.", "Necesita Node.js 22 y git. Admite partes."],
  ["pruebas/postura.py", "freecad", "«Exportar para imprimir»: la misma postura y las mismas placas que el Taller en 60 diseños, postura a mano, añadidos del alumno y errores.", "Necesita Node.js 22. Admite partes."],
  ["pruebas/medidas.py", "freecad", "Las 19 plantillas y «Pieza nueva» del tamaño de la cama: igual que en el Taller, desde la hoja, Claude y un documento anterior.", "Necesita Node.js 22 y git. Admite partes."],
  ["pruebas/pestanas.py", "freecad", "Pestañas de «Pieza nueva»: igual que en el Taller, la placa entra sin tocar y el gancho la sujeta.", "Necesita Node.js 22."],
  ["pruebas/caja-pestanas.py", "freecad", "Caja ESP32 con pestañas y altura proporcional: igual que en el Taller, desde la hoja, Claude y un documento anterior.", "Necesita Node.js 22 y git. Admite partes."],
  ["pruebas/pieza-nueva-uso.py", "freecad", "«Pieza nueva» a diario: hoja a mano, operaciones propias, deshacer, guardar, reabrir y abrir el JSON."],
  ["pruebas/pieza-nueva-cotas.py", "freecad", "«Pieza nueva»: cada cota y cada opción cambiadas a mano en la hoja, en las cinco bases, con el resultado del Taller.", "Admite nombres de base para ejecutarla por partes."],
  ["pruebas/pieza-nueva-claude.py", "freecad", "«Pieza nueva» creada y cambiada por Claude con el servidor MCP: preguntar, proponer, editar, añadir, quitar, deshacer y seguir con Taller y con lo que añade el alumno."],
  ["pruebas/pieza-nueva-arbol.py", "freecad", "«Pieza nueva» cambiada en el árbol: borrar, suprimir, editar croquis, intercalar operaciones y exportar para imprimir."],
  // --- Solo Windows ---
  ["pruebas/fase-a-configurar-windows.py", "windows", "Lanzador Configurar-Claude-Windows.cmd con py y con python.", "Necesita py y python en carpetas distintas."],
  ["pruebas/permisos-windows-140.py", "windows", "Permisos (DACL) privados de las carpetas y claves en disco."],
  // --- Manuales ---
  ["pruebas/taller.html", "manual", "Taller en el navegador: formulario, visor, cinco archivos y enlace.", "Abrir en una ventana privada del navegador."],
  ["pruebas/actualizacion-real.py", "manual", "Relevo real de caché entre una edición anterior y la actual.", "python3 pruebas/actualizacion-real.py CARPETA_EDICION_ANTERIOR y abrir la dirección que muestra."],
  ["pruebas/actualizacion-real.html", "manual", "Página que usa actualizacion-real.py.", "No se abre sola."],
  ["Claude Desktop real", "manual", "Con FreeCAD abierto, Claude lista la pieza activa y modifica una cota.", "Lo ejecuta Jaime en Windows y en macOS."],
  ["pruebas/instalacion-windows.py", "manual", "Instalación desde cero en un Windows limpio, con el actualizador publicado y el FreeCAD oficial.", "La ejecuta GitHub Actions en cada cambio de la rama freecad-solo (.github/workflows/prueba-windows.yml)."],
  ["pruebas/instalacion-mac.py", "manual", "Instalación desde cero en un Mac limpio, con el lanzador de macOS y el FreeCAD oficial.", "La ejecuta GitHub Actions en cada cambio de la rama pieza-nueva (.github/workflows/prueba-mac.yml)."],
  // --- Auxiliares ---
  ["pruebas/motor-publicado.mjs", "auxiliar", "Carga el motor publicado para test-phase6.mjs y fase-a-extremos.mjs.", "Fija la huella SHA-256 de js/engine.js."],
  ["pruebas/web-comun.mjs", "auxiliar", "Servidor local, equipos y comprobaciones comunes de las pruebas de pantalla."],
  ["pruebas/pieza-nueva-casos.mjs", "auxiliar", "Diseños al azar de «Pieza nueva» que consume pieza-nueva.py."],
  ["pruebas/ventilacion-casos.mjs", "auxiliar", "Cajas al azar que consume ventilacion.py."],
  ["pruebas/postura-casos.mjs", "auxiliar", "Postura que elige el Taller, para postura.py."],
  ["pruebas/medidas-casos.mjs", "auxiliar", "Piezas al máximo de cada impresora que consumen medidas.mjs y medidas.py."],
  ["pruebas/pestanas-casos.mjs", "auxiliar", "Piezas nuevas con pestañas que consume pestanas.py."],
  ["pruebas/motor-aislado.mjs", "auxiliar", "Construye diseños con un motor concreto para las comparaciones entre ediciones."],
  ["pruebas/fase-a-extremos.mjs", "auxiliar", "Medidas OCCT que consume fase-a-verificar.py."],
  ["pruebas/plan-cad.py", "auxiliar", "Plan geométrico que consume ejecutar-recetas.mjs."],
  ["pruebas/creacion-103b.py", "auxiliar", "Datos para creacion-taller.mjs."],
  ["pruebas/fase-b-creacion.py", "auxiliar", "Enlaces para fase-b-enlaces.mjs."],
  ["pruebas/parametricas-133.py", "auxiliar", "Datos para parametricas-133.mjs."],
  ["pruebas/seis-plantillas-135.py", "auxiliar", "Datos para seis-plantillas-135.mjs."],
].map(([archivo, categoria, descripcion, nota]) => ({archivo, categoria, descripcion, nota}));

// Ediciones anteriores, tomadas del historial de Git (commit más reciente de cada versión).
const EDICIONES = {
  "1.0.8": "6b4be90f4b0e7ede57d4ca2e6f175dd6fea16ba3",
  "1.1.0": "7eb7765f5e4e3836ee0e16aa8085ec7a4e31a347",
  "1.1.4": "63ef86fd5b04b82c9dadeff42ffe4d0628034e76",
  "1.2.1": "0596aa603d26acaaee6cbacc136ef1aff7403b3c",
  "1.2.4": "ae6471234e6627fd49494dcfaba1120a311e0cee",
  "1.3.1": "fc0f4ede0c622a395638094adc5e44bf6758734e",
  "1.3.6": "de58a2c1b1cf768223f138d3f189b0efa39029c7",
  "1.3.7": "893d0d42bb82ce1a9d49083466f86929ad2082b7",
  // Motor de la 1.4.0 anterior a la corrección del llavero.
  "1.4.0": "37c59ac",
};

function opcion(nombre) {
  const i = process.argv.indexOf(nombre);
  return i > 0 ? process.argv[i + 1] : undefined;
}

if (process.argv.includes("--inventario")) {
  const filas = ["# Inventario de pruebas de Cotas3D", "",
    "Generado con `node pruebas/bateria.mjs --inventario`. Para ejecutarlas: `pruebas/bateria.sh` (Linux y macOS) o `pruebas\\bateria.cmd` (Windows).", "",
    "Las pruebas de Fusion y SOLIDWORKS están archivadas en `archivo/fusion-solidworks/` desde la fase 1.", ""];
  for (const [clave, titulo] of Object.entries(CATEGORIAS)) {
    const grupo = PRUEBAS.filter(p => p.categoria === clave);
    filas.push(`## ${titulo} (${grupo.length})`, "", "| Archivo | Qué comprueba | Nota |", "|---|---|---|");
    for (const p of grupo) {
      const nota = p.nota ?? "";
      filas.push(`| \`${p.archivo}\` | ${p.descripcion} | ${nota} |`);
    }
    filas.push("");
  }
  process.stdout.write(filas.join("\n"));
  process.exit(0);
}

// --- Preparación ---
const sello = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const salida = resolve(opcion("--salida") ?? join(tmpdir(), "cotas3d-bateria-" + sello));
const registros = join(salida, "registros");
mkdirSync(registros, {recursive: true});
const temporal = mkdtempSync(join(tmpdir(), "cotas3d-bateria-"));

function ejecutable(cmd, args) {
  try { return execFileSync(cmd, args, {encoding: "utf8", stdio: ["ignore", "pipe", "ignore"]}).trim(); }
  catch { return null; }
}

// Python: en Windows se prefiere el lanzador «py -3». Se pasa la ruta real a las pruebas
// de Node que llaman a Python, porque en Windows «python3» puede ser el acceso de la Tienda.
const python = (windows && ejecutable("py", ["-3", "-c", "import sys;print(sys.executable)"]))
  || ejecutable(windows ? "python" : "python3", ["-c", "import sys;print(sys.executable)"]);
if (!python) {
  console.error("No encuentro Python 3. Instálalo (3.9 o posterior) y vuelve a ejecutar la batería.");
  process.exit(2);
}
const versionPython = ejecutable(python, ["-c", "import sys;print('%d.%d.%d'%sys.version_info[:3])"]);
const entornoBase = {...process.env, PYTHON: python, PYTHONDONTWRITEBYTECODE: "1", PYTHONUTF8: "1", PYTHONIOENCODING: "utf-8"};

const git = ejecutable("git", ["-C", raiz, "rev-parse", "HEAD"]);
const estadoGit = () => git ? ejecutable("git", ["-C", raiz, "status", "--porcelain", "--untracked-files=all"]) : null;
const estadoInicial = estadoGit();

const freecadPython = opcion("--freecad") ?? process.env.COTAS3D_FREECAD_PYTHON;
let entornoFreeCAD = null, versionFreeCAD = null, motivoFreeCAD = "Indica el python de FreeCAD con --freecad RUTA.";
if (freecadPython) {
  const bin = dirname(resolve(freecadPython));
  const rutas = [bin, join(bin, "..", "lib"), process.env.PYTHONPATH].filter(Boolean).join(delimiter);
  entornoFreeCAD = {...entornoBase, PYTHONPATH: rutas, QT_QPA_PLATFORM: process.env.QT_QPA_PLATFORM ?? "offscreen", QT_FORCE_STDERR_LOGGING: "1"};
  // El python.exe suelto de FreeCAD para Windows busca los complementos de Qt en otra carpeta y se queda parado.
  const complementosQt = join(bin, "..", "lib", "qt6", "plugins");
  if (windows && existsSync(complementosQt)) entornoFreeCAD.QT_PLUGIN_PATH ??= complementosQt;
  const r = spawnSync(freecadPython, ["-c", "import FreeCAD;print('.'.join(FreeCAD.Version()[:3]))"], {env: entornoFreeCAD, encoding: "utf8"});
  if (r.status === 0) versionFreeCAD = r.stdout.trim();
  else { entornoFreeCAD = null; motivoFreeCAD = "No se pudo importar FreeCAD con " + freecadPython + "."; }
}

// El actualizador se niega a actuar con FreeCAD o Claude Desktop abiertos. Se le pregunta a él mismo:
// ya distingue Claude Code, desde donde suele ejecutarse esta batería.
function programasAbiertos() {
  const guion = "import json,runpy,sys;print(json.dumps(runpy.run_path(sys.argv[1],run_name='bateria')['programas_abiertos']()))";
  const texto = ejecutable(python, ["-B", "-X", "utf8", "-c", guion, join(raiz, "complementos/actualizador/actualizar.py")]);
  return texto ? JSON.parse(texto) : [];
}

// --- Ejecución ---
const resultados = [];
function correr(p, programa, args, {env = entornoBase, timeout = 15 * 60 * 1000, nombre = p.archivo} = {}) {
  const inicio = Date.now();
  const r = spawnSync(programa, args, {cwd: raiz, env, encoding: "utf8", timeout, maxBuffer: 256 * 1024 * 1024});
  const segundos = Math.round((Date.now() - inicio) / 1000);
  const texto = (r.stdout ?? "") + (r.stderr ?? "") + (r.error ? "\n" + r.error.message : "");
  const log = join(registros, nombre.replace(/[\\/: ]/g, "_") + ".log");
  writeFileSync(log, texto);
  const ok = r.status === 0;
  const ultima = texto.trim().split(/\r?\n/).filter(Boolean).pop() ?? "";
  // Código 77: la propia prueba indica que le falta algo opcional.
  if (r.status === 77) { omitir({...p, archivo: nombre}, ultima); return; }
  const resultado = {archivo: nombre, categoria: p.categoria, estado: ok ? "CORRECTA" : "FALLO", segundos,
    detalle: ok ? ultima.slice(0, 160) : (r.error?.code === "ETIMEDOUT" ? "Tiempo agotado. " : "") + ultima.slice(0, 300)};
  resultados.push(resultado);
  console.log(`${resultado.estado.padEnd(8)} ${String(segundos).padStart(4)} s  ${nombre}`);
  if (!ok) console.log("         " + resultado.detalle);
}
function omitir(p, motivo, estado = "OMITIDA") {
  resultados.push({archivo: p.archivo, categoria: p.categoria, estado, segundos: 0, detalle: motivo});
  console.log(`${estado.padEnd(8)}         ${p.archivo} · ${motivo}`);
}

console.log(`Cotas3D · batería de pruebas · ${new Date().toLocaleString("es-ES")}`);
console.log(`Node ${process.version} · Python ${versionPython} · FreeCAD ${versionFreeCAD ?? "no indicado"} · ${process.platform}`);
console.log(`Informes en ${salida}\n`);

const categorias = opcion("--categorias")?.split(","), solo = opcion("--solo"), excluir = opcion("--excluir");
const desconocida = categorias?.find(c => !CATEGORIAS[c]);
if (desconocida) { console.error("Categoría desconocida: " + desconocida); process.exit(2); }
const elegidas = PRUEBAS.filter(p => (!categorias || categorias.includes(p.categoria))
  && (!solo || new RegExp(solo).test(p.archivo)) && !(excluir && new RegExp(excluir).test(p.archivo)));

for (const p of elegidas) {
  const ruta = join(raiz, p.archivo);
  if (p.categoria === "auxiliar") continue;
  if (p.categoria === "manual") { omitir(p, p.nota ?? "Manual.", "MANUAL"); continue; }
  if (!existsSync(ruta)) { omitir(p, "No existe el archivo.", "FALLO"); continue; }

  if (p.categoria === "windows") {
    if (!windows) omitir(p, "Solo en Windows.");
    else correr(p, python, ["-B", ruta]);
    continue;
  }
  if (p.categoria === "freecad") {
    if (!entornoFreeCAD) { omitir(p, motivoFreeCAD); continue; }
    // FreeCAD 26.3, al importarse por primera vez, borra nombres (tempfile, Path…) del script principal:
    // se importa antes de ejecutar la prueba.
    // Cada 5 minutos se anota por dónde va, para localizar una prueba que se quede parada.
    const args = ["-B", "-c", "import faulthandler;faulthandler.dump_traceback_later(300,repeat=True);import FreeCAD,os,runpy,sys;sys.argv=sys.argv[1:];sys.path[0]=os.path.dirname(sys.argv[0]);runpy.run_path(sys.argv[0],run_name='__main__')", ruta];
    if (p.archivo.endsWith("reconocimiento-140.py")) args.push(join(salida, "probar-19"));
    if (p.archivo.endsWith("fase2-piloto.py")) args.push(join(salida, "fase2-piloto"));
    if (/(caja-pestanas|ventilacion|medidas|postura)\.py$/.test(p.archivo)) args.push(join(salida, basename(p.archivo, ".py")));
    correr(p, freecadPython, args, {env: entornoFreeCAD, timeout: (/fase2-piloto|caja-pestanas|ventilacion|medidas|postura/.test(p.archivo) ? 45 : 15) * 60 * 1000});
    continue;
  }
  if (p.categoria === "historial") {
    if (!git) { omitir(p, "No hay repositorio Git."); continue; }
    const ediciones = p.archivo.endsWith("legado.mjs") ? ["1.0.8"]
      : /geometria-anterior|llavero-caracteres/.test(p.archivo) ? ["1.4.0"]
      : Object.keys(EDICIONES).filter(v => v !== "1.0.8" && v !== "1.4.0");
    for (const v of ediciones) {
      const carpeta = join(temporal, v);
      const nombre = p.archivo + " (" + v + ")";
      try {
        mkdirSync(carpeta, {recursive: true});
        const tar = join(temporal, v + ".tar");
        writeFileSync(tar, execFileSync("git", ["-C", raiz, "archive", "--format=tar", EDICIONES[v], "js", "vendor", "package.json", "ejemplos"], {maxBuffer: 256 * 1024 * 1024}));
        // Rutas relativas: el tar de Git para Windows toma «D:…» por un equipo remoto.
        execFileSync("tar", ["-xf", v + ".tar", "-C", v], {cwd: temporal});
      } catch {
        omitir({...p, archivo: nombre}, "No se encuentra la edición " + v + " en el historial (¿clon parcial?).");
        continue;
      }
      correr(p, process.execPath, [ruta, carpeta], {nombre});
    }
    continue;
  }
  if (p.categoria === "dependencias") {
    if (p.archivo.endsWith("esquema.cjs")) {
      const ajv = join(raiz, "node_modules", "ajv", "dist", "2020.js");
      if (!existsSync(ajv)) { omitir(p, "Falta ajv 8 en node_modules (no figura en package.json)."); continue; }
      correr(p, process.execPath, [ruta, ajv]);
    } else if (p.archivo.endsWith("build-reproducible.mjs")) {
      if (!existsSync(join(raiz, "node_modules", "esbuild"))) { omitir(p, "Falta node_modules (ejecuta npm ci)."); continue; }
      correr(p, process.execPath, [ruta]);
    } else {
      if (!existsSync(join(raiz, "node_modules", "replicad"))) { omitir(p, "Falta node_modules (ejecuta npm ci)."); continue; }
      const plan = join(temporal, "plan.json");
      const r = spawnSync(python, ["-B", join(raiz, "pruebas/plan-cad.py")], {cwd: raiz, env: entornoBase, encoding: "utf8", maxBuffer: 256 * 1024 * 1024});
      if (r.status !== 0) { omitir(p, "plan-cad.py: " + (r.stderr || "").trim().split("\n").pop(), "FALLO"); continue; }
      writeFileSync(plan, r.stdout);
      correr(p, process.execPath, [ruta, plan]);
    }
    continue;
  }
  // Categoría base.
  if (/actualizador-(claude|perfiles|desde-cero)-140\.py$/.test(p.archivo) && windows) { omitir(p, p.nota); continue; }
  if (/actualizador-/.test(p.archivo) && !p.archivo.includes("procesos")) {
    const abiertos = programasAbiertos();
    if (abiertos.length) { omitir(p, "Cierra " + abiertos.join(" y ") + " y repite: el actualizador no actúa con ellos abiertos."); continue; }
  }
  correr(p, p.archivo.endsWith(".py") ? python : process.execPath, p.archivo.endsWith(".py") ? ["-B", ruta] : [ruta]);
}

rmSync(temporal, {recursive: true, force: true});

// --- Comprobación de que el repositorio no ha cambiado ---
const estadoFinal = estadoGit();
const cambios = estadoInicial !== null && estadoFinal !== estadoInicial;

// --- Informe ---
const cuenta = e => resultados.filter(r => r.estado === e).length;
const resumen = {CORRECTA: cuenta("CORRECTA"), FALLO: cuenta("FALLO"), OMITIDA: cuenta("OMITIDA"), MANUAL: cuenta("MANUAL")};
const entorno = {fecha: new Date().toISOString(), sistema: process.platform, arquitectura: process.arch, node: process.version,
  python: versionPython, freecad: versionFreeCAD, commit: git, repositorio_sin_cambios: !cambios};
writeFileSync(join(salida, "resultados.json"), JSON.stringify({entorno, resumen, resultados}, null, 2) + "\n");
const md = ["# Batería de pruebas de Cotas3D", "",
  `- Fecha: ${entorno.fecha}`, `- Sistema: ${entorno.sistema} (${entorno.arquitectura})`,
  `- Node ${entorno.node} · Python ${entorno.python} · FreeCAD ${entorno.freecad ?? "no indicado"}`,
  `- Commit: ${entorno.commit ?? "sin Git"}`,
  `- Resultado: ${resumen.CORRECTA} correctas, ${resumen.FALLO} con fallo, ${resumen.OMITIDA} omitidas, ${resumen.MANUAL} manuales`,
  `- Repositorio sin cambios tras la batería: ${cambios ? "NO, revisa git status" : estadoInicial === null ? "no comprobado (sin Git)" : "sí"}`, "",
  "| Estado | Prueba | s | Detalle |", "|---|---|---|---|",
  ...resultados.map(r => `| ${r.estado} | \`${r.archivo}\` | ${r.segundos} | ${r.detalle.replace(/\|/g, "\\|")} |`), ""];
writeFileSync(join(salida, "resumen.md"), md.join("\n"));

console.log(`\nResultado: ${resumen.CORRECTA} correctas, ${resumen.FALLO} con fallo, ${resumen.OMITIDA} omitidas, ${resumen.MANUAL} manuales.`);
if (cambios) console.log("ATENCIÓN: el repositorio ha cambiado durante la batería. Revisa los cambios en GitHub Desktop.");
console.log("Informe: " + join(salida, "resumen.md"));
process.exit(resumen.FALLO || cambios ? 1 : 0);
