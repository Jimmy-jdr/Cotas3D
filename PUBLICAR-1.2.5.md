# Publicar Cotas3D 1.2.5 con GitHub Desktop

El ZIP contiene la aplicación preparada para GitHub Pages, el manual y los complementos. Puedes publicarla desde Windows o macOS sin instalar herramientas de programación.

1. **Localiza la carpeta publicada.** En GitHub Desktop selecciona el repositorio **Cotas3D**, pulsa **Fetch origin** y, si aparece, **Pull origin**. En GitHub, consulta **Settings → Pages → Build and deployment**. Si indica **Deploy from a branch**, anota la rama y carpeta que ya sirven tu web. En GitHub Desktop elige esa rama en **Current branch**. Si usas GitHub Actions, conserva tu flujo actual y localiza el directorio de origen de la web. [Configuración oficial de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. **Abre la carpeta.** En GitHub Desktop entra en **Repository → Show in Explorer** (Windows) o **Show in Finder** (Mac). Busca el directorio de publicación donde ya conviven `index.html`, `service-worker.js`, `descargas` y `docs`.
3. **Copia la entrega.** Descomprime **Cotas3D-1.2.5.zip** en una carpeta aparte. Abre la carpeta descomprimida hasta ver `index.html`. Copia todo lo que hay a ese nivel sobre el directorio del paso anterior. Combina las carpetas y sustituye los archivos coincidentes. En Finder puedes mantener pulsada Opción al arrastrar para ver **Fusionar**. Conserva los archivos propios del repositorio y deja comprimidos los complementos de `descargas`.
4. **Envía un único cambio.** En **Changes** comprueba que aparecen `index.html`, `app.js`, `service-worker.js`, `docs/manual.pdf` y `CHANGELOG.md` en su ubicación habitual. En **Summary** escribe **Cotas3D 1.2.5 · Edición de placas con IA**. Pulsa **Commit to [tu rama]** y luego **Push origin**. [Guía oficial de GitHub Desktop](https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop)
5. **Verifica la entrega.** Espera a que termine el despliegue en **Actions**. Abre el [Taller publicado](https://jimmy-jdr.github.io/Cotas3D/) con conexión y comprueba **1.2.5** en el pie. Si tenías abierta la 1.2.1, vuelve a abrir la app para que descargue la edición nueva. Si aún ves 1.2.1, cierra sus ventanas y vuelve a entrar tras la descarga. El botón de búsqueda desaparece al cargar la 1.2.5.
6. **Comprueba la instalación del alumnado.** En una ventana privada, abre **Taller → Inicio → Abrir ejemplo**. Sigue la tabla del [informe de la edición](intercambio/informe-1.2.5.md) o abre la [prueba del Taller](https://jimmy-jdr.github.io/Cotas3D/pruebas/taller.html) y pulsa **Ejecutar comprobaciones**. El resultado esperado termina en **Prueba completada**. Una ventana privada separa el diseño de ensayo de la sesión de clase.

El ZIP es acumulativo. Puedes pasar directamente de la 1.2.1 a la 1.2.5. Para usar la edición IA instala el banco y el servidor 1.2.5.

## Actualización automática durante una clase

Al entrar, volver a la aplicación o recuperar la conexión, la 1.2.5 busca una versión nueva. Se aplica al terminar la tarea en curso. Si aparece «Actualización preparada…» mientras corriges una cota, termina la edición y sal del campo. Si trabajas en modo ejercicio, termina la actividad. El cambio de versión se anuncia en el Taller. La caché anterior sigue disponible si la descarga se interrumpe. [Funcionamiento de la comprobación del navegador](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/update)

Para comprobar el uso sin red, espera al texto **Aplicación disponible sin conexión**, desconecta la red, vuelve a abrir Cotas3D y genera la placa. Puedes exportar el JSON antes de cambiar de equipo.


## Actualización del puesto con FreeCAD

Sigue la [guía ilustrada](intercambio/ia-1.2.5.html). FreeCAD se actualiza copiando la carpeta Cotas3D de su ZIP interno a Mod. El servidor MCP actualizado está dentro de esa misma carpeta. Si el cliente apuntaba a una copia independiente, actualiza ambos archivos Python de esa copia o usa el configurador incluido. Fusion y SOLIDWORKS conservan sus complementos.

Si ya publicaste la 1.2.4, utiliza la misma rama y carpeta. Después de Push origin comprueba el despliegue en Actions y el pie v1.2.5 al reabrir el Taller. Cierra y vuelve a abrir Claude tras actualizar el banco; debe anunciar once herramientas. Verifica los casos 9 y 10 en la página 22 del manual.
