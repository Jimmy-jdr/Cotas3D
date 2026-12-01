export function iniciarConexion(disenoActual) {
  const boton = document.getElementById("enviarFreeCAD");
  const codigo = document.getElementById("codigoFreeCAD");
  const salida = document.getElementById("resultadoFreeCAD");
  boton.onclick = async () => {
    boton.disabled = true;
    try {
      const texto = disenoActual();
      if (JSON.parse(texto).id !== "placa") throw Error("Elige la plantilla Placa perforada para esta conexión.");
      if (!codigo.value.trim()) throw Error("Copia el código del menú Cotas3D de FreeCAD.");
      salida.textContent = "Esperando a FreeCAD…";
      const controller = new AbortController();
      const plazo = setTimeout(() => controller.abort(), 45000);
      let respuesta;
      try {
        respuesta = await fetch("http://127.0.0.1:49321/placa", {
          method: "POST", cache: "no-store", credentials: "omit", redirect: "error",
          headers: {"Content-Type":"application/json", Authorization:"Bearer "+codigo.value.trim()},
          body: texto, signal: controller.signal
        });
        const datos = await respuesta.json();
        if (!respuesta.ok) throw Error(datos.error || "FreeCAD rechazó la petición.");
        const formato = new Intl.NumberFormat("es-ES",{maximumFractionDigits:3});
        salida.textContent = datos.documento+" · "+datos.dimensiones.map(n=>formato.format(n)).join(" × ")+" mm · Volumen "+formato.format(datos.volumen)+" mm³ · Paso "+formato.format(datos.paso)+" mm";
      } finally { clearTimeout(plazo); }
    } catch (e) {
      salida.textContent = e.name==="AbortError" ? "FreeCAD tarda en responder. Revisa el documento antes de repetir." :
        e instanceof TypeError ? "No se pudo conectar. Abre FreeCAD en este ordenador, activa Conectar Taller y revisa el permiso de conexión local del navegador." : e.message;
    } finally { boton.disabled = false; }
  };
}

export function iniciarActualizacion() {
  const boton = document.getElementById("update");
  const aviso = document.getElementById("estadoUpdate");
  const offline = document.getElementById("offline");
  if (!("serviceWorker" in navigator)) {
    boton.disabled = true;
    aviso.textContent = "Este navegador no permite actualizar la PWA.";
    return;
  }
  let registro, pendiente, buscando = false;
  function lista(w) {
    pendiente = w;
    boton.disabled = false;
    boton.textContent = "Actualizar la aplicación";
    aviso.textContent = "Nueva versión disponible.";
  }
  function observar(w) {
    if (!w) return;
    function estado() {
      if (w.state==="installed" && navigator.serviceWorker.controller) lista(w);
      if (w.state==="installing" && navigator.serviceWorker.controller) aviso.textContent = "Descargando la actualización…";
      if (w.state==="redundant") {
        if (pendiente===w) pendiente=null;
        if (!pendiente) { boton.textContent="Buscar actualización"; aviso.textContent="Descarga incompleta. Vuelve a buscar con conexión."; }
      }
    }
    w.addEventListener("statechange", estado);
    estado();
  }
  async function buscar() {
    if (!registro || buscando || pendiente) return;
    if (!navigator.onLine) { aviso.textContent="Sin conexión para buscar actualizaciones."; return; }
    buscando = true;
    aviso.textContent = "Buscando actualización…";
    try {
      await registro.update();
      if (registro.waiting) lista(registro.waiting);
      else if (!pendiente && !registro.installing) aviso.textContent="Tienes la versión más reciente.";
    } catch { if (!pendiente) aviso.textContent="No se pudo comprobar. Inténtalo con conexión."; }
    finally { buscando=false; }
  }
  boton.onclick = () => {
    if (pendiente) {
      boton.disabled = true;
      navigator.serviceWorker.addEventListener("controllerchange",()=>location.reload(),{once:true});
      pendiente.postMessage("activate");
    } else buscar();
  };
  navigator.serviceWorker.register("./service-worker.js").then(reg => {
    registro = reg;
    boton.disabled = false;
    reg.addEventListener("updatefound",()=>observar(reg.installing));
    observar(reg.installing);
    if (reg.waiting) lista(reg.waiting);
    else if (reg.active && !reg.installing) buscar();
    navigator.serviceWorker.ready.then(()=>{offline.textContent="Aplicación disponible sin conexión.";});
  }).catch(()=>{aviso.textContent="No se pudo iniciar la actualización.";});
}
