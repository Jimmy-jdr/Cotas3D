// Las dos direcciones de Cotas3D, la actual primero. El complemento de FreeCAD acepta las mismas (servidor.py).
export const ORIGENES=["https://cotas3d.jaimakes.com","https://jimmy-jdr.github.io"];
export function esMovilCAD(equipo) {
  return /Android|iPhone|iPad|iPod/i.test(equipo.userAgent || "") ||
    (equipo.platform === "MacIntel" && equipo.maxTouchPoints > 1);
}
function permisoNavegador(agente){
  if(/Firefox/i.test(agente))return "En Firefox, permite el acceso a las aplicaciones y servicios del dispositivo junto a la barra de direcciones.";
  if(/Edg\//.test(agente))return "En Edge, abre los permisos del sitio y permite el acceso local si se solicita.";
  if(/Chrome\//.test(agente))return "En Chrome, permite el acceso a la red local en los permisos del sitio.";
  if(/Safari\//.test(agente))return "En Safari, comprueba el banco en el mismo Mac y acepta la solicitud de acceso local si aparece.";
  return "Revisa los permisos del sitio en el navegador.";
}
// Lo que el alumno ha añadido en FreeCAD. Los bancos anteriores no lo declaran.
export function textoPropias(medidas){
  const propias=[...(medidas?.operaciones_propias||[]),...(medidas?.cuerpos_propios||[])],cambiadas=medidas?.operaciones_modificadas||[];
  return (propias.length?" · Se conserva lo añadido en FreeCAD: "+propias.join(", "):"")+
    (cambiadas.length?" · Se conserva lo cambiado en FreeCAD: "+cambiadas.join(", "):"")+(medidas?.aviso?" · "+medidas.aviso:"");
}
// Taller exporta su diseño. Lo que solo existe en FreeCAD hay que imprimirlo desde allí.
export function avisoImpresion(medidas){
  const lista=[...(medidas?.operaciones_modificadas||[]),...(medidas?.operaciones_propias||[]),...(medidas?.cuerpos_propios||[])];
  if(!lista.length)return "";
  const nombres=lista.slice(0,3).map(x=>"«"+x+"»").join(", ")+(lista.length>3?" y "+(lista.length-3)+" más":"");
  return "Estos archivos no llevan lo que has cambiado en FreeCAD: "+nombres+". Para imprimirlo, usa en FreeCAD Cotas3D → Exportar para imprimir.";
}
function compararVersion(a,b) {
  const partes=v=>String(v||"0").split(".").map(x=>parseInt(x,10)||0);
  const x=partes(a), y=partes(b);
  for(let i=0;i<3;i++) if((x[i]||0)!==(y[i]||0)) return (x[i]||0)-(y[i]||0);
  return 0;
}
export function iniciarConexion(disenoActual, actualizarBotones, taller) {
  const boton = document.getElementById("enviarFreeCAD");
  const codigo = document.getElementById("codigoFreeCAD");
  const salida = document.getElementById("resultadoFreeCAD");
  const panel = document.getElementById("conexionCad");
  const indicador = document.getElementById("estadoFreeCAD");
  const cabecera = document.getElementById("conexionCabecera");
  const porId=id=>document.getElementById(id);
  const movil=esMovilCAD(globalThis.navigator||{});
  function vistaMovil(activa){
    if(!movil || !porId("accionesMovilCAD"))return;
    porId("accionesMovilCAD").hidden=!activa;
    porId("accionesLocalCAD").hidden=activa;
    porId("guiaIAEquipo").hidden=activa;
    porId("movilIAEquipo").hidden=!activa;
    porId("irFreeCAD").textContent=activa?"Continuar en el ordenador":"Enviar a FreeCAD";
    panel.querySelector("summary").textContent=activa?"Continuar en el ordenador":"Enviar a FreeCAD";
    if(activa)cabecera.textContent="Abrir en el ordenador";
  }
  if(movil && porId("accionesMovilCAD")){
    const compartir=copiar=>{
      const generar=porId("makeShare");
      if(generar.disabled)return;
      generar.closest("details").open=true;
      generar.click();
      if(!porId("shareBox").hidden){
        if(copiar)porId("copyShare").click();
        porId("shareBox").scrollIntoView({block:"center"});
      }
    };
    porId("copiarMovilCAD").onclick=()=>compartir(true);
    porId("qrMovilCAD").onclick=()=>compartir(false);
    porId("jsonMovilCAD").onclick=()=>document.querySelector('[data-format="JSON"]').click();
    porId("movilIAEquipo").onclick=()=>cabecera.click();
    vistaMovil(true);
  }
  function conectado(activo){cabecera.textContent=activo?"FreeCAD · Conectado":"FreeCAD · Sin conexión";cabecera.dataset.estado=activo?"activa":"inactiva";vistaMovil(!activo);}
  const llave = "cotas3d-freecad-sesion";
  let pendiente, reloj, versionBanco, admiteSolidos=false, parametricas=[], cotasTermica=false, ventilacion=false, medidasGrandes=false, pestanas=false, avellanadoDoble=false;
  let requierenNode=[], nodeOK;
  const esperas=[2000,5000,10000,20000,30000];
  let fallos=0;
  function capacidades(datos){
    requierenNode=datos.requieren_node||[];nodeOK=datos.node_ok;
    const aviso=porId("actualizarBancoCAD");
    if(aviso)aviso.hidden=compararVersion(datos.version,"1.4.0")>=0&&datos.emparejamiento===true;
    versionBanco=datos.version;parametricas=Array.isArray(datos.parametricas)?datos.parametricas:[];admiteSolidos=datos.envio_solidos===true;cotasTermica=datos.cotas_termica===true;ventilacion=datos.ventilacion===true;medidasGrandes=datos.medidas_grandes===true;pestanas=datos.pestanas===true;avellanadoDoble=datos.avellanado_doble===true;}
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
  const conflicto=porId("conflictoCAD");
  // Se recuerda con su pieza, para que siga al recargar la página o cerrar FreeCAD.
  const claveAviso="cotas3d-cambios-freecad",aviso=porId("avisoFreeCAD");
  function avisar(id,medidas){
    try{
      if(medidas){const texto=avisoImpresion(medidas);if(texto)localStorage.setItem(claveAviso,JSON.stringify({id,texto}));else localStorage.removeItem(claveAviso);}
      const g=JSON.parse(localStorage.getItem(claveAviso)||"null"),suyo=Boolean(g&&id&&g.id===id);
      if(aviso){const texto=suyo?g.texto:"";if(aviso.textContent!==texto)aviso.textContent=texto;aviso.hidden=!suyo;}
    }catch{ /* Sin almacenamiento no se recuerda el aviso. */ }
  }
  let comparacion=null;
  function cerrarComparacion(){
    comparacion=null;
    if(conflicto)conflicto.hidden=true;
  }
  function mostrarComparacion(id,datos,antes){
    if(!conflicto)return;
    const p=datos.parametros||{};
    const cad=datos.valores_taller??{cols:p.columnas,rows:p.filas,pitch:p.paso_mm,bore:p.taladro_mm,sink:p.avellanado_mm,height:p.altura_mm};
    const filas=[];
    for(const [k,v] of Object.entries(antes)){
      // Un banco anterior no envía las cotas que se han añadido después.
      if(v===cad[k]||(!Object.hasOwn(cad,k)&&taller.actual().id!=="libre"))continue;
      const fila=document.createElement("tr");
      const etiqueta=porId("f-"+k)?.closest?.("label")?.firstChild?.textContent?.trim()||k;
      for(const x of [etiqueta,v,cad[k]]){
        const td=document.createElement("td");td.textContent=String(x??"");fila.append(td);
      }
      filas.push(fila);
    }
    if(!filas.length){cerrarComparacion();return;}
    porId("diferenciasCAD").replaceChildren(...filas);
    comparacion={id,datos,antes,plantilla:taller.actual().id};
    conflicto.hidden=false;
  }
  async function resolverComparacion(enviar){
    const c=comparacion;
    if(!c||boton.dataset.enviando)return;
    boton.dataset.enviando="si";
    try{
      const diseno=JSON.parse(disenoActual());
      if(diseno.pieza_id!==c.id||diseno.id!==c.plantilla||Object.keys(c.antes).some(k=>diseno.values[k]!==c.antes[k]))
        throw Error("El diseño ha cambiado. Revisa la comparación actualizada.");
      const datos=await contrato(enviar?"enviar":"leer",c.id,enviar?{revision:c.datos.revision,diseno}:{});
      if(!enviar&&datos.revision!==c.datos.revision)throw Error("FreeCAD tiene otra revisión. Revisa las nuevas cotas.");
      if(!taller.aceptar(c.id,datos,c.antes,true))throw Error("Taller ha cambiado. Se conservan tus cotas locales.");
      salida.textContent="Cotas sincronizadas · Revisión "+datos.revision;
    }catch(e){salida.textContent=e.message;}
    finally{cerrarComparacion();delete boton.dataset.enviando;programar();}
  }
  if(conflicto){
    conflicto.hidden=true;
    const local=porId("conservarTaller"),cad=porId("usarFreeCAD");
    if(local)local.onclick=()=>resolverComparacion(true);
    if(cad)cad.onclick=()=>resolverComparacion(false);
  }
  async function leer(forzar,signal){
    const s=taller.actual();
    if(boton.dataset.enviando)return;
    if(!s.pieza_id||(s.id!=="placa"&&!parametricas.includes(s.id))){cerrarComparacion();return;}
    const id=s.pieza_id,antes={...s.values};
    const datos=await contrato("leer",id,{},signal);
    const ahora=taller.actual();
    if(ahora.pieza_id!==id||boton.dataset.enviando||datos.revision<(ahora.revision_cad??-1))return;
    avisar(id,datos.medidas);
    if(!forzar&&datos.revision===ahora.revision_cad){cerrarComparacion();return;}
    if(taller.aceptar(id,datos,antes,forzar)){
      cerrarComparacion();
      salida.textContent="Cotas sincronizadas · Revisión "+datos.revision;
    }else if(taller.actual().pieza_id===id){
      mostrarComparacion(id,datos,antes);
      salida.textContent="Hay una revisión en FreeCAD. Compara las cotas antes de elegir.";
    }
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
  const perfil="cotas3d-taller-recordado-v1";
  const alta=porId("recordarTaller"),baja=porId("olvidarTaller");
  let credencial="";
  try{credencial=localStorage.getItem(perfil)||"";}catch{}
  try{codigo.value=sessionStorage.getItem(llave)||credencial;}catch{codigo.value=credencial;}
  function botonesPerfil(disponible){
    if(alta)alta.hidden=!disponible||!codigo.value.trim()||codigo.value.startsWith("p1_");
    if(baja)baja.hidden=!credencial;
  }
  botonesPerfil(false);
  if(alta)alta.onclick=async()=>{
    const nombre=window.prompt("Nombre para identificar este navegador en FreeCAD","Mi Taller");
    if(!nombre)return;
    alta.disabled=true;
    const antes=codigo.value.trim();
    try{
      salida.textContent="Confirma el emparejamiento en FreeCAD.";
      const r=await fetch("http://127.0.0.1:49321/emparejar",{method:"POST",cache:"no-store",credentials:"omit",redirect:"error",headers:{Authorization:"Bearer "+antes,"Content-Type":"application/json"},body:JSON.stringify({nombre})});
      const datos=await r.json();
      if(!r.ok||!/^p1_[A-Za-z0-9_-]{43}$/.test(datos.credencial||""))throw Error(datos.error||"No se pudo emparejar.");
      if(codigo.value.trim()!==antes)throw Error("El código cambió. Revoca el perfil recién autorizado desde FreeCAD.");
      try{localStorage.setItem(perfil,datos.credencial);}catch{throw Error("El navegador impide recordar la credencial. Puedes revocar este perfil en FreeCAD.");}
      credencial=datos.credencial;codigo.value=credencial;recordar("");botonesPerfil(true);
      salida.textContent="Este Taller está emparejado.";programar();
    }catch(e){salida.textContent=e.message;}finally{alta.disabled=false;}
  };
  if(baja)baja.onclick=()=>{
    try{localStorage.removeItem(perfil);}catch{salida.textContent="No se pudo borrar el perfil en el navegador.";return;}
    credencial="";codigo.value="";recordar("");versionBanco=null;cerrarComparacion();botonesPerfil(false);
    salida.textContent="Perfil olvidado. En FreeCAD puedes revocar su autorización.";programar();
  };
  async function comprobar() {
    clearTimeout(reloj);
    pendiente?.abort();
    if (document.hidden) return;
    const clave = codigo.value.trim();
    if (!clave || !ORIGENES.includes(location.origin)) conectado(false);
    indicador.dataset.estado = "pendiente";
    if (!ORIGENES.includes(location.origin)) {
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
        fallos=0;
        indicador.dataset.estado = "activa";
        indicador.textContent = "FreeCAD conectado";
        if(clave!==credencial)recordar(clave);
        if(taller){
          const estado=await r.json();capacidades(estado);botonesPerfil(estado.emparejamiento===true);
          if(compararVersion(versionBanco,"1.2.4")>=0){
            try{await leer(false,solicitud.signal);}catch(e){if(!solicitud.signal.aborted)salida.textContent=e.message;}
          }
        }
      } else {
        fallos++;
        indicador.dataset.estado = "error";
        indicador.textContent = r.status === 401 ? "Código caducado o incorrecto. Pega el de la sesión actual." : "Revisa la versión del complemento FreeCAD.";
        if (r.status === 401){
          recordar("");botonesPerfil(false);
          if(credencial && clave!==credencial && codigo.value.trim()===clave)codigo.value=credencial;
          if(clave===credencial&&credencial)
            indicador.textContent="FreeCAD no reconoce este perfil. Comprueba el perfil de FreeCAD o vuelve a emparejar el Taller.";
        }
      }
    } catch {
      if (pendiente !== solicitud) return;
      fallos++;
      indicador.dataset.estado = "error";
      conectado(false);
      let denegado = false;
      for (const name of ["loopback-network", "local-network-access"]) {
        try {
          if ((await navigator.permissions.query({name})).state === "denied") denegado = true;
        } catch { /* Algunos navegadores no exponen este permiso. */ }
      }
      if (pendiente !== solicitud) return;
      const ayuda=permisoNavegador(globalThis.navigator?.userAgent||"");
      indicador.textContent = denegado
        ? "Permiso de acceso local denegado. "+ayuda
        : "Sin respuesta. Comprueba que Taller está conectado en FreeCAD en este ordenador. "+ayuda+(location.origin===ORIGENES[0]?" Si acabas de pasar a esta dirección, abre FreeCAD desde el acceso de Cotas3D para actualizar el complemento.":"")+" Reintentando…";
    } finally {
      clearTimeout(plazo);
      if (pendiente === solicitud && !document.hidden)
        reloj = setTimeout(comprobar, fallos ? esperas[Math.min(fallos-1,esperas.length-1)] : 10000);
    }
  }
  function programar() {
    clearTimeout(reloj);
    pendiente?.abort();
    pendiente = null;
    reloj = setTimeout(comprobar, 350);
  }
  panel.addEventListener("toggle", programar);
  codigo.addEventListener("input", () => { versionBanco=null; cerrarComparacion(); botonesPerfil(false); conectado(false); recordar(""); programar(); });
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
        if(actual.id==="termica"&&parametricas.includes("termica")&&!cotasTermica&&(actual.values.hold==="Pestañas"||actual.values.boxH>24))
          throw Error("El banco de FreeCAD es anterior a las pestañas y a la altura de la caja. Actualízalo para enviar esta pieza.");
        const giradas=Object.entries(actual.values).some(([k,x])=>/^(ventA|wallA|op\d+_ang)$/.test(k)&&x!==0||/^(vent|grille|op\d+_mesh)$/.test(k)&&x==="Texto");
        if(giradas&&parametricas.includes(actual.id)&&!ventilacion)
          throw Error("El banco de FreeCAD es anterior a las ranuras giradas y al texto calado. Actualízalo para enviar esta pieza.");
        if(!pestanas&&parametricas.includes("libre")&&Object.entries(actual.values).some(([k,x])=>/^op\d+_type$/.test(k)&&x==="Pestaña"))
          throw Error("El banco de FreeCAD es anterior a las pestañas de «Pieza nueva». Actualízalo para enviar esta pieza.");
        if(!avellanadoDoble&&parametricas.includes("libre")&&Object.entries(actual.values).some(([k,x])=>/^op\d+_seat$/.test(k)&&x==="Avellanado por las dos caras"))
          throw Error("El banco de FreeCAD es anterior al avellanado por las dos caras de «Pieza nueva». Actualízalo para enviar esta pieza.");
        if(!medidasGrandes&&parametricas.includes(actual.id)&&taller?.pasaDeAntes?.(actual))
          throw Error("El banco de FreeCAD es anterior a las medidas ampliadas. Actualízalo para enviar una pieza de este tamaño.");
        const faltaNode=nodeOK===false && requierenNode.includes(actual.id);
        if(actual.id!=="placa"&&(!parametricas.includes(actual.id)||grabado||faltaNode)){
          const motivo=grabado?"El grabado impide editar esta caja en FreeCAD. Vacía el campo Grabado para enviar sus cotas.":
            faltaNode?"Esta plantilla requiere Node.js 22 o superior. Configúralo y pulsa Comprobar Node.js en FreeCAD.":
            "El banco conectado no anuncia esta plantilla. Actualiza el banco de FreeCAD para enviar sus cotas.";
          if(actual.pieza_id)throw Error(motivo+" Se conserva el vínculo con tu pieza.");

          if(!admiteSolidos) throw Error("Instala el banco actualizado desde Aula y descargas para recibir esta plantilla.");
          const pregunta=motivo+" Si continúas, se enviará solo la geometría STEP. Las cotas seguirán disponibles en Taller. ¿Enviar STEP?";
          if(!window.confirm(pregunta)){
            salida.textContent="Envío cancelado. "+motivo;
            return;
          }
          const cuerpo=await taller.step();
          if(disenoActual()!==texto) throw Error("Las cotas han cambiado. Repite el envío.");
          const r=await fetch("http://127.0.0.1:49321/solido",{
            method:"POST",cache:"no-store",credentials:"omit",redirect:"error",signal:controller.signal,
            headers:{"Content-Type":"application/step",Authorization:"Bearer "+codigo.value.trim()},body:cuerpo
          });
          const datos=await r.json();
          if(!r.ok) throw Error(datos.error||"FreeCAD rechazó el sólido.");
          salida.textContent="Documento "+datos.documento+" · STEP sin parámetros · Sólidos recibidos: "+datos.solidos+(datos.pieza_id?" · UUID: "+datos.pieza_id:" · Para compartir con IA, actualiza el banco a 1.3.2.");
          return;
        }
        if(taller&&versionBanco!=="1.2.1"&&versionBanco!=="1.2.0"){
          const diseno=JSON.parse(texto),ident=taller.identificar();
          const datos=await contrato("enviar",ident,{revision:taller.actual().revision_cad??null,diseno},controller.signal);
          avisar(ident,datos.medidas);
          if(taller.aceptar(ident,datos,diseno.values,false))
            salida.textContent="Pieza compartida · "+datos.medidas.envolvente_mm.map(x=>String(Math.round(x*100)/100).replace(".",",")).join(" × ")+" mm · Revisión "+datos.revision+textoPropias(datos.medidas);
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
  return {avisar};
}

// Se enseña una vez a quien ya usaba la app. Al publicar novedades sin cambiar de versión, basta con cambiar la marca y el texto.
export const NOVEDADES = {marca: "1.4.0 · arreglos", texto: "Novedades: las tareas fijan con qué se calcula la masa, y «Corregir» ya no pierde nada con dos pestañas abiertas. En Pieza nueva, un taladro se puede avellanar por las dos caras. Las guías tienen un botón para volver a la app. Si usas FreeCAD, pasa el actualizador, que está en Descargas."};
// «nuevo»: es la primera vez que entra, y no hay novedades que contarle.
export function iniciarActualizacion(prepararRecarga, nuevo = false) {
  const sw = navigator.serviceWorker;
  if (!sw) return;
  const aviso = document.getElementById("estadoUpdate");
  const offline = document.getElementById("offline");
  const clave = "Cotas3D-version-vista";
  try {
    const vista = localStorage.getItem(clave);
    if (vista !== NOVEDADES.marca) {
      if (vista !== null || !nuevo) aviso.textContent = NOVEDADES.texto;
      localStorage.setItem(clave, NOVEDADES.marca);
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
