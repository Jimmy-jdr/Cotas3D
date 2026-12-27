# Fase C de Cotas3D · prueba en los equipos del aula

## Preparar el equipo

1. En un ordenador nuevo instala FreeCAD y Claude Desktop, inicia sesión en Claude Desktop y ciérralo del todo. Anota la versión de FreeCAD: en Windows se ha probado a mano con la 26.3; usa la misma en todos los equipos. En Taller pulsa **Descargas → Actualizar mi ordenador (FreeCAD y Claude)**, descomprime el ZIP en una carpeta permanente fuera de cualquier repositorio, por ejemplo `Documentos\Cotas3D-Actualizador`, y ejecuta `Cotas3D-Windows.cmd` o `Cotas3D-macOS.command`. Para conservar los mensajes en Windows, escribe `cmd` en la barra de direcciones de esa carpeta y ejecuta el lanzador desde ahí. Debe indicar en qué perfil de FreeCAD instala el banco y qué configuración de Claude Desktop conecta, y abrir FreeCAD sin pedir ninguna carpeta. Si pregunta algo, anótalo: es un fallo.
2. Solo si no hay red: en FreeCAD abre **Ver → Paneles → Consola de Python** y ejecuta `print(App.getUserAppDataDir())`. Cada versión de FreeCAD usa su propia carpeta (`v1-1`, `v26-3`…). Cierra FreeCAD, entra en `Mod` dentro de esa ruta, guarda **fuera de Mod** el banco `Cotas3D` que hubiera y descomprime allí `descargas/Cotas3D-FreeCAD-1.4.0.zip`. Comprueba que queda `Mod/Cotas3D/InitGui.py`.
3. Abre FreeCAD y elige el banco **Cotas3D**. En **Cotas3D → Herramientas de prueba → Comprobar Node.js** comprueba la detección de Node.js 22 o superior. Si el equipo no lo tenía, el actualizador habrá descargado la versión portátil oficial en la carpeta `.cotas3d` del usuario. Si aun así falla, selecciona el ejecutable de Node instalado en ese equipo y repite la comprobación.
4. En **Cotas3D → Herramientas de prueba → Probar las 19 plantillas**, elige **Generar y probar las 19 plantillas**. Selecciona una carpeta para los resultados. El programa crea una subcarpeta nueva en cada ejecución. El ensayo puede tardar varios minutos y la interfaz puede tardar en responder mientras se regenera una pieza.
5. Abre `resumen.txt`. Cada plantilla tiene ocho pasos. `ERROR` incluye el motivo, y `OMITIDO` indica que un paso anterior impidió llegar a ese punto. En `resultados.json` figuran sistema, versión de FreeCAD, Node, medidas, cotas y revisiones. El documento guardado conserva la modificación para poder repetir el ensayo de reapertura. El deshacer se verifica en memoria.
6. Repite en el otro ordenador. Como alternativa para abrir el mismo diálogo, usa **Macro → Macros → Ejecutar** con `Mod/Cotas3D/macros/Probar-19-plantillas.FCMacro`.

### Llavero con acentos

La 1.4.0 corrige los textos con u, ú, ü e í en el llavero y en el grabado de la caja térmica. Compruébalo en cada equipo:

1. En Taller abre la plantilla **llavero** con el texto «Lucía». Debe construirse sin error y medir 33,54 × 12,51 × 3,6 mm. Repite con «Ñandú»: 38,59 × 13,48 × 3,6 mm.
2. Con Taller conectado (ver más abajo), pulsa **Enviar a FreeCAD**. El documento recibido debe contener un sólido con esas mismas medidas.
3. Añade a la nota de resultados el texto, las medidas y cualquier aviso.

## Intercambiar documentos entre Mac y Windows

1. Comprime la carpeta de resultados **completa** del Mac. Pásala al PC y descomprímela. La carpeta debe contener `resultados.json` y la subcarpeta `piezas` con los FCStd. Usa los archivos generados por tu propia prueba.
2. En el PC, cierra las copias abiertas de esas piezas, ejecuta la misma macro y elige **Comprobar archivos de otro equipo**. Selecciona la carpeta descomprimida que contiene el JSON y después un destino para el nuevo informe. La macro verifica la huella de cada FCStd, abre una copia, comprueba el UUID, las cotas y la geometría, y ejecuta una edición mediante **deshacer**.
3. Repite en sentido inverso con los resultados locales originales del PC en el Mac. Cada informe de cruce debe indicar `cruce_mac_windows: true`.
4. Para devolver los resultados, reúne los `resultados.json` y `resumen.txt` de las cuatro ejecuciones en un único ZIP, en carpetas llamadas `Mac-local`, `Windows-local`, `Mac-a-Windows` y `Windows-a-Mac`. Si hay un error de reapertura, añade el FCStd afectado y el mensaje completo. Conserva los archivos originales hasta terminar ambas transferencias.

## Prueba manual con Claude Desktop y Taller

Haz la secuencia completa una vez en cada sistema. Usa primero la placa nominal de 3 columnas × 2 filas, paso de 15 mm y altura de 4 mm. Es fácil distinguir el diseño inicial (45 × 30 × 4 mm) del modificado.

1. El actualizador ya ha conectado Claude Desktop. Ábrelo y comprueba que **cotas3d-mcp** aparece en **Configuración → Aplicación de escritorio → Extensiones → Servidores MCP locales**, sin error. Si no aparece, cierra Claude Desktop del todo, también desde el icono junto al reloj, y repite el acceso del actualizador. Si Claude pide controlar el ratón o la pantalla, recházalo y escribe «Usa cotas3d-mcp».
2. En FreeCAD pulsa **Cotas3D → Conectar con Taller**. En Taller, en ese mismo ordenador, abre **Diseño → Enviar a FreeCAD**, pega el código que muestra el banco y pulsa **Recordar Taller**. Para comprobar la persistencia, abre **Cotas3D → Preferencias…**, marca **Conectar Taller al cargar el banco**, elige **preguntar** en **Modo de edición IA al iniciar la conexión** y guarda. En el submenú **Cotas3D → IA**, elige **Preguntar**.
3. En Taller selecciona la placa nominal y pulsa **Enviar a FreeCAD**. Comprueba que el documento contiene la hoja **Parametros** y que Taller muestra la pieza compartida. En Claude escribe «Lee la pieza activa, dime su UUID, el paso, la envolvente y el número de taladros». Esperado: 15 mm, 45 × 30 × 4 mm y seis taladros.
4. Escribe «Quiero cambiar el paso. Pregúntame el valor y espera antes de aplicar». Cuando Claude pregunte, contesta «Simula 20 mm y dime las medidas antes de aplicarlo». Comprueba que FreeCAD sigue a 15 mm. Después escribe «Aplica esa simulación a la misma pieza y mídela». Esperado: 60 × 40 × 4 mm, seis taladros y el mismo UUID.
5. Vuelve a Taller sin editar el diseño ni pulsar recuperar. Comprueba que aparece el paso de 20 mm. Guarda el FCStd. Reinicia FreeCAD, abre ese archivo, vuelve al mismo Taller en el mismo navegador y comprueba la reconexión y los permisos recordados. Si pide otro código o volver a autorizar la edición, anota exactamente cuándo.
6. En FreeCAD abre la hoja **Parametros** y cambia la celda con alias **Paso** de 20 a **18 mm**. Confirma la celda, cierra la hoja y recalcula. Sin pulsar nada más en FreeCAD, pide a Claude que lea de nuevo la pieza: el banco adopta solo el cambio manual como una revisión nueva. Si prefieres hacerlo a mano, usa **Cotas3D → Adoptar cambios de la hoja**. Comprueba en Claude y Taller 18 mm, y al medir la pieza 54 × 36 × 4 mm. Registra el UUID y la revisión antes y después.
7. Si trabajas con una edición local pendiente en Taller, comprueba también que puedas decidir cómo resolverla antes de perder tus cotas. Anota cualquier aviso literal y el valor que conservaste. Al terminar, puedes revocar el emparejamiento y la edición IA en **Cotas3D → Preferencias…**, con **Revocar el perfil seleccionado** y **Desactivar y olvidar la edición IA**.

## Prueba móvil con la PWA instalada

`node pruebas/movil-web.mjs` ya recorre esta secuencia con un iPhone 13 y un Pixel 7 emulados en Chromium. En los teléfonos reales importa sobre todo lo que la emulación no cubre: Safari, la instalación en la pantalla de inicio, guardar archivos y la cámara.

Usa el mismo despliegue 1.4.0 en los dispositivos y el escritorio. Para probar una PWA desde el móvil hace falta servirla por HTTPS accesible desde ese teléfono. Un enlace cuyo servidor es localhost en el ordenador apunta al propio teléfono si lo abres allí. Registra el número de versión visible en Taller para detectar una caché anterior.

| Comprobación | iPhone 13 · Safari | Android · Chrome | Resultado esperado |
|---|---|---|---|
| Instalar y abrir desde el icono | Compartir → Añadir a pantalla de inicio | Menú → Instalar aplicación o Añadir a pantalla de inicio | Se abre la PWA y se accede a las pestañas. |
| Diseñar la placa | ☐ | ☐ | En Taller, 3 × 2, paso 20 mm, altura 4 mm. La vista y la envolvente muestran 60 × 40 × 4 mm. |
| Exportar 3MF y JSON | ☐ | ☐ | Se guardan ambos. Abre el 3MF en el laminador del escritorio, importa el JSON en Taller y verifica medidas y seis taladros. |
| Compartir el enlace | ☐ | ☐ | Genera el enlace y ábrelo en el ordenador. Se recuperan la plantilla, el paso y la altura. |
| Leer el QR | ☐ | ☐ | Escanéalo desde otra pantalla o dispositivo. El diseño abierto coincide con el enlace. |
| Continuar en FreeCAD | ☐ | ☐ | El móvil explica cómo seguir en el ordenador. Desde Taller en el ordenador abre el enlace, empareja y envía la placa a FreeCAD. |
| Trabajar sin conexión | ☐ | ☐ | Con conexión, abre Taller y espera a que termine la instalación de recursos. Cierra, activa modo avión y vuelve a abrir desde el icono. Cambia el paso a 18 mm, comprueba 54 × 36 × 4 mm y exporta el JSON. Reconecta y vuelve a abrir el diseño exportado. |

Añade al ZIP de resultados una nota con modelo, sistema, navegador y versión de Taller. Marca cada fila como **OK**, **ERROR** o **pendiente**. Para un fallo incluye el paso, el resultado esperado y el observado. Una captura que muestre las cotas o el aviso permite reproducirlo.
