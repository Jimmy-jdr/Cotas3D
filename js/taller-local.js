export function iniciarConexion(disenoActual, actualizarBotones, taller) {
  const boton = document.getElementById("enviarFreeCAD");
  const codigo = document.getElementById("codigoFreeCAD");
  const salida = document.getElementById("resultadoFreeCAD");
  const panel = document.getElementById("conexionCad");
  const indicador = document.getElementById("estadoFreeCAD");
  const cabecera = document.getElementById("conexionCabecera");
  function conectado(activo){cabecera.textContent=activo?"FreeCAD · Conectado":"FreeCAD · Sin conexión";cabecera.dataset.estado=activo?"activa":"inactiva";}
  const llave = "cotas3d-freecad-sesion";
  let pendiente, reloj, versionBanco, admiteSolidos=false, parametricas=[];
  function capacidades(datos){versionBanco=datos.version;parametricas=Array.isArray(datos.parametricas)?datos.parametricas:[];admiteSolidos=datos.envio_solidos===true;}
  const recuperar=document.getElementById("recuperarCAD");
  async function contrato(accion,id,extra,signal){
    const r=await fetch("http://127.0.0.1:49321/contrato",{
      method:"POST",cache:"no-store",credentials:"omit",redirect:"error",signal,
      headers:{"Content-Type":"application/json",Authorization:"Bearer "+codigo.value.trim()},
      body:JSON.stringify({protocolo:"1.0",cad:"freecad",pieza_id:id,accion,...extra})
    });
    const data=await r.json();
    if(data.protocolo!=="1.0"||!r.ok||data.error||data.pieza_id!==id)
      throw Error(data.mensaje||"Revisa el banco FreeCAD 1.2.4 y la pieza abierta.");
    return data;
  }
  async function leer(forzar,signal){
    const s=taller.actual();
    if(!s.pieza_id||(s.id!=="placa"&&!parametricas.includes(s.id))||boton.dataset.enviando)return;
    const id=s.pieza_id,antes={...s.values};
    const datos=await contrato("leer",id,{},signal);
    if(!forzar&&datos.revision===s.revision_cad)return;
    if(taller.aceptar(id,datos,antes,forzar))
      salida.textContent="Cotas sincronizadas · Revisión "+datos.revision;
    else if(taller.actual().pieza_id===id)
      salida.textContent="Hay una revisión en FreeCAD. Conserva tu edición o pulsa Recuperar cotas de FreeCAD.";
  }
  if(recuperar)recuperar.onclick=async()=>{
    if(!window.confirm("¿Cargar las cotas de esta pieza desde FreeCAD y sustituir las que ves en Taller?"))return;
    try{await leer(true);}catch(e){salida.textContent=e.message;}
  };
  function recordar(valor) {
    try {
      if (valor) sessionStorage.setItem(llave, valor);
      else sessionStorage.removeItem(llave);
    } catch { /* El navegador puede impedir el almacenamiento. */ }
  }
  try { codigo.value = sessionStorage.getItem(llave) || ""; } catch {}
  async function comprobar() {
    clearTimeout(reloj);
    pendiente?.abort();
    if (document.hidden) return;
    const clave = codigo.value.trim();
    if (!clave || location.origin !== "https://jimmy-jdr.github.io") conectado(false);
    indicador.dataset.estado = "pendiente";
    if (location.origin !== "https://jimmy-jdr.github.io") {
      indicador.textContent = "Abre Cotas3D desde su publicación oficial para conectar.";
      return;
    }
    if (!clave) {
      indicador.textContent = "Pega el código de FreeCAD para comprobar la conexión.";
      return;
    }
    const solicitud = new AbortController();
    pendiente = solicitud;
    const plazo = setTimeout(() => solicitud.abort(), 4000);
    try {
      const r = await fetch("http://127.0.0.1:49321/estado", {
        headers:{Authorization:"Bearer "+clave}, cache:"no-store", credentials:"omit",
        redirect:"error", signal:solicitud.signal
      });
      if (pendiente !== solicitud) return;
      conectado(r.ok);
      if (r.ok) {
        indicador.dataset.estado = "activa";
        indicador.textContent = "FreeCAD conectado";
        recordar(clave);
        if(taller){
          capacidades(await r.json());
          if((versionBanco==="1.2.4"||(versionBanco==="1.2.5"||["1.3.1","1.3.2","1.3.3","1.3.4","1.3.5","1.3.6"].includes(versionBanco)))){
            try{await leer(false,solicitud.signal);}catch(e){if(!solicitud.signal.aborted)salida.textContent=e.message;}
          }
        }
      } else {
        indicador.dataset.estado = "error";
        indicador.textContent = r.status === 401 ? "Código caducado o incorrecto. Pega el de la sesión actual." : "Revisa la versión del complemento FreeCAD.";
        if (r.status === 401) recordar("");
      }
    } catch {
      if (pendiente !== solicitud) return;
      indicador.dataset.estado = "error";
      conectado(false);
      let denegado = false;
      for (const name of ["loopback-network", "local-network-access"]) {
        try {
          if ((await navigator.permissions.query({name})).state === "denied") denegado = true;
        } catch { /* Algunos navegadores no exponen este permiso. */ }
      }
      if (pendiente !== solicitud) return;
      indicador.textContent = denegado
        ? "Permiso de acceso local denegado. Permítelo para Cotas3D en los ajustes de este navegador."
        : "Sin respuesta. Comprueba que Taller está conectado en FreeCAD y que la aplicación tiene permiso de acceso local. Reintentando…";
    } finally {
      clearTimeout(plazo);
      if (pendiente === solicitud && !document.hidden) reloj = setTimeout(comprobar, 10000);
    }
  }
  function programar() {
    clearTimeout(reloj);
    pendiente?.abort();
    pendiente = null;
    reloj = setTimeout(comprobar, 350);
  }
  panel.addEventListener("toggle", programar);
  codigo.addEventListener("input", () => { versionBanco=null; conectado(false); recordar(""); programar(); });
  document.addEventListener("visibilitychange", programar);
  programar();
  boton.onclick = async () => {
    boton.dataset.enviando="si";
    boton.disabled = true;
    try {
      const texto = disenoActual();

      if (!codigo.value.trim()) throw Error("Copia el código del menú Cotas3D de FreeCAD.");
      salida.textContent = "Esperando a FreeCAD…";
      const controller = new AbortController();
      const plazo = setTimeout(() => controller.abort(), 180000);
      let respuesta;
      try {
        if(taller&&!versionBanco){
          const estado=await fetch("http://127.0.0.1:49321/estado",{cache:"no-store",credentials:"omit",redirect:"error",signal:controller.signal,headers:{Authorization:"Bearer "+codigo.value.trim()}});
          if(!estado.ok)throw Error("Comprueba el código de conexión.");
          capacidades(await estado.json());
        }
        const actual=JSON.parse(texto);
        const grabado=actual.id==="termica"&&actual.values.mark?.trim();
        if(grabado&&actual.pieza_id&&parametricas.includes(actual.id))
          throw Error("El banco paramétrico admite el grabado vacío. Conserva el texto en tu JSON o exporta el STEP desde Diseño.");
        if(actual.id!=="placa"&&(!parametricas.includes(actual.id)||grabado)){
          if(!admiteSolidos) throw Error("Instala el banco FreeCAD 1.3.1 para recibir todas las plantillas.");
          const cuerpo=await taller.step();
          if(disenoActual()!==texto) throw Error("Las cotas han cambiado. Repite el envío.");
          const r=await fetch("http://127.0.0.1:49321/solido",{
            method:"POST",cache:"no-store",credentials:"omit",redirect:"error",signal:controller.signal,
            headers:{"Content-Type":"application/step",Authorization:"Bearer "+codigo.value.trim()},body:cuerpo
          });
          const datos=await r.json();
          if(!r.ok) throw Error(datos.error||"FreeCAD rechazó el sólido.");
          salida.textContent="Documento "+datos.documento+" · Sólidos recibidos: "+datos.solidos+(datos.pieza_id?" · UUID: "+datos.pieza_id:" · Para compartir con IA, actualiza el banco a 1.3.2.");
          return;
        }
        if(taller&&versionBanco!=="1.2.1"&&versionBanco!=="1.2.0"){
          const diseno=JSON.parse(texto),ident=taller.identificar();
          const datos=await contrato("enviar",ident,{revision:taller.actual().revision_cad??null,diseno},controller.signal);
          if(taller.aceptar(ident,datos,diseno.values,false))
            salida.textContent="Pieza compartida · "+datos.medidas.envolvente_mm.join(" × ")+" mm · Revisión "+datos.revision;
          else salida.textContent="Pieza enviada. Se han conservado las ediciones posteriores del Taller.";
          return;
        }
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
    } finally { delete boton.dataset.enviando; actualizarBotones(); }
  };
}

export function iniciarActualizacion(version, prepararRecarga) {
  const sw = navigator.serviceWorker;
  if (!sw) return;
  const aviso = document.getElementById("estadoUpdate");
  const offline = document.getElementById("offline");
  const clave = "Cotas3D-version-vista";
  try {
    if (localStorage.getItem(clave) !== version) {
      aviso.textContent = "Cotas3D · Novedades de la versión " + version + ".";
      localStorage.setItem(clave, version);
    }
  } catch {}
  let registro, buscando = false, pendiente = false, recargando = false, reintento;
  let yaControlada = Boolean(sw.controller);
  function actualizarPantalla() {
    clearTimeout(reintento);
    if (!pendiente || recargando || document.hidden) return;
    if (!prepararRecarga()) {
      aviso.textContent = "Actualización preparada. Se aplicará al terminar la tarea en curso.";
      reintento = setTimeout(actualizarPantalla, 2000);
      return;
    }
    recargando = true;
    location.reload();
  }
  sw.addEventListener("controllerchange", () => {
    if (yaControlada) { pendiente = true; actualizarPantalla(); }
    yaControlada = true;
  });
  async function buscar() {
    if (!registro || buscando || document.hidden || !navigator.onLine || recargando) return;
    buscando = true;
    try {
      await registro.update();
      registro.waiting?.postMessage("activate");
    } catch { /* La caché activa mantiene disponible el taller. */ }
    finally { buscando = false; }
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) { actualizarPantalla(); buscar(); }
  });
  window.addEventListener("online", buscar);
  window.addEventListener("pageshow", buscar);
  sw.register("./service-worker.js", {updateViaCache:"none"}).then(reg => {
    registro = reg;
    reg.waiting?.postMessage("activate");
    buscar();
    sw.ready.then(() => { offline.textContent = "Aplicación disponible sin conexión."; });
  }).catch(() => { offline.textContent = "El navegador no ha podido preparar el uso sin conexión."; });
}
