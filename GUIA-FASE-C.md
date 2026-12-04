# Fase C de Cotas3D · prueba en los equipos del aula

## Preparar el equipo

1. Trabaja con una copia de prueba de Taller 1.3.7 y con FreeCAD 1.1.4. Para esta fase el ZIP del banco está en `descargas/Cotas3D-FreeCAD-1.3.7.zip` dentro de PUBLICAR en el acumulativo 1.3.7. Las dos máquinas deben usar el mismo banco.
2. En FreeCAD, abre **Ver → Paneles → Consola de Python** y ejecuta `print(App.getUserAppDataDir())`. Cierra FreeCAD. Abre esa ruta con Finder en macOS o el Explorador en Windows y entra en `Mod`. Si ya tienes un banco `Cotas3D`, guarda su copia **fuera de Mod**. Descomprime el banco 1.3.7 y coloca allí la carpeta `Cotas3D`. Comprueba que queda `Mod/Cotas3D/InitGui.py`.
3. Abre FreeCAD y elige el banco **Cotas3D**. En sus ajustes comprueba la detección de Node.js 22 o superior. Si falla, selecciona el ejecutable de Node instalado en ese equipo y repite la comprobación.
4. En **Cotas3D → Probar las 19 plantillas**, elige **Generar y probar las 19 plantillas**. Selecciona una carpeta para los resultados. El programa crea una subcarpeta nueva en cada ejecución. El ensayo puede tardar varios minutos y la interfaz puede tardar en responder mientras se regenera una pieza.
5. Abre `resumen.txt`. Cada plantilla tiene ocho pasos. `ERROR` incluye el motivo, y `OMITIDO` indica que un paso anterior impidió llegar a ese punto. En `resultados.json` figuran sistema, versión de FreeCAD, Node, medidas, cotas y revisiones. El documento guardado conserva la modificación para poder repetir el ensayo de reapertura. El deshacer se verifica en memoria.
6. Repite en el otro ordenador. Como alternativa para abrir el mismo diálogo, usa **Macro → Macros → Ejecutar** con `Mod/Cotas3D/macros/Probar-19-plantillas.FCMacro`.

## Intercambiar documentos entre Mac y Windows

1. Comprime la carpeta de resultados **completa** del Mac. Pásala al PC y descomprímela. La carpeta debe contener `resultados.json` y la subcarpeta `piezas` con los FCStd. Usa los archivos generados por tu propia prueba.
2. En el PC, cierra las copias abiertas de esas piezas, ejecuta la misma macro y elige **Comprobar archivos de otro equipo**. Selecciona la carpeta descomprimida que contiene el JSON y después un destino para el nuevo informe. La macro verifica la huella de cada FCStd, abre una copia, comprueba el UUID, las cotas y la geometría, y ejecuta una edición mediante **deshacer**.
3. Repite en sentido inverso con los resultados locales originales del PC en el Mac. Cada informe de cruce debe indicar `cruce_mac_windows: true`.
4. Para devolver los resultados, reúne los `resultados.json` y `resumen.txt` de las cuatro ejecuciones en un único ZIP, en carpetas llamadas `Mac-local`, `Windows-local`, `Mac-a-Windows` y `Windows-a-Mac`. Si hay un error de reapertura, añade el FCStd afectado y el mensaje completo. Conserva los archivos originales hasta terminar ambas transferencias.

## Prueba manual con Claude Desktop y Taller

Haz la secuencia completa una vez en cada sistema. Usa primero la placa nominal de 3 columnas × 2 filas, paso de 15 mm y altura de 4 mm. Es fácil distinguir el diseño inicial (45 × 30 × 4 mm) del modificado.

1. Desde el banco instalado configura Claude Desktop. En macOS usa `Configurar-Claude-macOS.command` dentro de `Mod/Cotas3D`. Si Finder no lo ejecuta, abre Terminal, escribe `python3 ` y arrastra `configurar_claude.py` a la ventana antes de pulsar Intro. En Windows abre `Configurar-Claude-Windows.cmd`. Cierra por completo Claude Desktop y vuelve a abrirlo.
2. En FreeCAD activa **Cotas3D → Conectar o desconectar Taller**. En Taller, en ese mismo ordenador, abre el panel FreeCAD e introduce el código que muestra el banco. Para comprobar la persistencia, activa en los ajustes del banco las opciones de recordar este Taller, conectar al cargar el banco y recordar el modo de edición IA. En **Configurar edición IA**, selecciona **preguntar**.
3. En Taller selecciona la placa nominal y pulsa **Enviar a FreeCAD**. Comprueba que el documento contiene la hoja **Parámetros** y que Taller muestra la pieza compartida. En Claude escribe «Lee la pieza activa, dime su UUID, el paso, la envolvente y el número de taladros». Esperado: 15 mm, 45 × 30 × 4 mm y seis taladros.
4. Escribe «Quiero cambiar el paso. Pregúntame el valor y espera antes de aplicar». Cuando Claude pregunte, contesta «Simula 20 mm y dime las medidas antes de aplicarlo». Comprueba que FreeCAD sigue a 15 mm. Después escribe «Aplica esa simulación a la misma pieza y mídela». Esperado: 60 × 40 × 4 mm, seis taladros y el mismo UUID.
5. Vuelve a Taller sin editar el diseño ni pulsar recuperar. Comprueba que aparece el paso de 20 mm. Guarda el FCStd. Reinicia FreeCAD, abre ese archivo, vuelve al mismo Taller en el mismo navegador y comprueba la reconexión y los permisos recordados. Si pide otro código o volver a autorizar la edición, anota exactamente cuándo.
6. En FreeCAD abre la hoja **Parámetros** y cambia la celda con alias **Paso** de 20 a **18 mm**. Confirma la celda, cierra la hoja y recalcula. Selecciona **Cotas3D → Adoptar cambios de la hoja**. Pide a Claude que lea de nuevo el contrato. Comprueba en Claude y Taller 18 mm, y al medir la pieza 54 × 36 × 4 mm. Registra el UUID y la revisión antes y después.
7. Si trabajas con una edición local pendiente en Taller, comprueba también que puedas decidir cómo resolverla antes de perder tus cotas. Anota cualquier aviso literal y el valor que conservaste. Al terminar, puedes revocar el emparejamiento y la edición IA desde el banco.

## Prueba móvil con la PWA instalada

Usa el mismo despliegue 1.3.7 en los dispositivos y el escritorio. Para probar una PWA desde el móvil hace falta servirla por HTTPS accesible desde ese teléfono. Un enlace cuyo servidor es localhost en el ordenador apunta al propio teléfono si lo abres allí. Registra el número de versión visible en Taller para detectar una caché anterior.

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
