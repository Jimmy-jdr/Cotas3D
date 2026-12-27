"""Contrato común del puente local. Los adaptadores reciben las mismas órdenes."""
import uuid
import json
from collections import OrderedDict
from functools import lru_cache
from pathlib import Path

PROTOCOLO = "1.0"
CAMPOS = {"columnas":"cols", "filas":"rows", "paso_mm":"pitch", "taladro_mm":"bore",
          "avellanado_mm":"sink", "altura_mm":"height"}
ARANDELA = {"diametro_exterior_mm":"outer","taladro_mm":"bore","altura_mm":"height"}
TERMICA = {"largo_placa_mm":"boardL","ancho_placa_mm":"boardW","alto_placa_mm":"boardH",
    "altura_apoyo_mm":"stand","largo_sensor_mm":"sensorL","ancho_sensor_mm":"sensorW",
    "alto_sensor_mm":"sensorH","pared_mm":"wall","holgura_mm":"gap","camara_aire_mm":"air",
    "paso_hilos_mm":"pass","ancho_usb_mm":"usbW","alto_usb_mm":"usbH","centro_usb_mm":"usbZ",
    "descentrado_usb_mm":"usbY","paso_exterior":"gland","diametro_pasacables_mm":"glandD",
    "rejilla":"grille","abertura_mm":"opening","cierre":"fasten","taladro_inserto_mm":"pilotD",
    "profundidad_inserto_mm":"pilotL","fijacion":"mount","grabado":"mark",
    "altura_caja_mm":"boxH","sujecion_placa":"hold","grosor_placa_mm":"boardT","ancho_pestana_mm":"tabW",
    "grosor_pestana_mm":"tabT","gancho_mm":"tabHook","angulo_paredes_grados":"wallA","angulo_ranuras_grados":"ventA",
    "texto_calado":"vent_text","tamano_texto_mm":"ventSize"}
PLANTILLAS_EDITABLES = {"placa":CAMPOS,"arandela":ARANDELA,"termica":TERMICA}
DIMENSIONES = {"largo_mm":"length","ancho_mm":"width","altura_mm":"height"}
PLANTILLAS_EDITABLES.update({
    "casquillo":ARANDELA,
    "hex":{"entre_caras_mm":"flat","taladro_mm":"bore","altura_mm":"height"},
    "viga":DIMENSIONES,
    "puente":{"luz_mm":"span","altura_mm":"height","angulo_grados":"angle"},
    "abrazadera":{"diametro_tubo_mm":"tube","ancho_axial_mm":"width","pared_mm":"wall","holgura_mm":"gap"},
    "organizador":{**DIMENSIONES,"pared_mm":"wall","columnas":"cols","filas":"rows"}})
REGENERABLES = {
  "escuadra": {
    "largo_mm": "length",
    "ancho_mm": "width",
    "altura_mm": "height",
    "pared_mm": "wall",
    "ancho_coliso_mm": "slot"
  },
  "carril": {
    "ancho_carril_mm": "rail",
    "espesor_ala_mm": "lip",
    "holgura_mm": "gap",
    "brazo_mm": "arm",
    "patilla_mm": "spring",
    "solape_mm": "catch",
    "ancho_mm": "width"
  },
  "bisagra": {
    "altura_mm": "height",
    "ancho_hoja_mm": "leaf",
    "diametro_eje_mm": "pin",
    "pared_mm": "wall",
    "holgura_mm": "gap"
  },
  "corredera": {
    "largo_mm": "length",
    "ancho_mm": "width",
    "altura_mm": "height",
    "pared_mm": "wall",
    "holgura_mm": "gap"
  },
  "caja": {
    "largo_mm": "length",
    "ancho_mm": "width",
    "altura_mm": "height",
    "pared_mm": "wall",
    "holgura_mm": "gap",
    "cierre": "closure",
    "tornillo": "screw",
    "inserto": "insert",
    "diametro_inserto_mm": "insertD",
    "largo_inserto_mm": "insertL",
    "ventilacion": "vent",
    "angulo_ranuras_grados": "ventA",
    "texto_calado": "vent_text",
    "tamano_texto_mm": "ventSize",
    "fijacion": "mount",
    "soportes_placa": "pcb",
    "paso_x_mm": "pitchX",
    "paso_y_mm": "pitchY",
    "altura_apoyo_mm": "stand",
    "piloto_mm": "pilot",
    "ancho_ventana_mm": "window",
    "alto_ventana_mm": "windowH"
  },
  "engranaje": {
    "modulo_mm": "module",
    "dientes_pinon": "teeth",
    "dientes_rueda": "mate",
    "angulo_presion": "pressure",
    "juego_mm": "lash",
    "altura_mm": "height",
    "diametro_eje_mm": "shaft",
    "alojamiento": "key",
    "ancho_chaveta_mm": "keyW",
    "profundidad_chaveta_mm": "keyD"
  },
  "garita": {
    "diametro_plato_mm": "dia",
    "numero_platos": "count",
    "paso_vertical_mm": "spacing",
    "desnivel_mm": "skirt",
    "espesor_plato_mm": "thick",
    "diametro_varilla_mm": "rod"
  },
  "carcasa": {
    "pared_mm": "wall",
    "holgura_mm": "gap",
    "margen_mm": "margin",
    "altura_apoyo_mm": "stand",
    "piloto_mm": "pilot",
    "reserva_superior_mm": "headroom",
    "cierre": "closure",
    "tornillo": "screw",
    "inserto": "insert",
    "diametro_inserto_mm": "insertD",
    "largo_inserto_mm": "insertL",
    "ventilacion": "vent",
    "angulo_ranuras_grados": "ventA",
    "texto_calado": "vent_text",
    "tamano_texto_mm": "ventSize",
    "fijacion": "mount"
  },
  "llavero": {
    "inscripcion": "text",
    "acabado": "mode",
    "tamano_letra_mm": "font",
    "altura_mm": "height",
    "profundidad_mm": "depth"
  },
  "calibre": {
    "altura_mm": "height"
  }
}
PLANTILLAS_EDITABLES.update(REGENERABLES)
# Plantillas del Taller que el banco construye con su receta nativa, sin Node.js.
NATIVAS = {"escuadra", "carril", "corredera", "bisagra", "caja", "carcasa", "garita", "calibre", "llavero", "engranaje"}
# La «Pieza nueva» no tiene cotas fijas: dependen de su lista de operaciones (cotas3d_fc/libre.py).
EDITABLES = [*PLANTILLAS_EDITABLES, "libre"]
# Nombres con los que Claude lee y envía una «Pieza nueva»: los de la base y los de cada operación.
LIBRE_BASE = {**DIMENSIONES, "diametro_exterior_mm":"outer", "entre_caras_mm":"flat", "pared_mm":"wall", "suelo_mm":"floor",
    "esquinas":"corner", "esquinas_mm":"cornerR", "borde_superior":"top", "borde_superior_mm":"topR",
    "borde_inferior":"bottom", "borde_inferior_mm":"bottomR", "angulo_interior":"inner", "angulo_interior_mm":"innerR"}
LIBRE_OPERACION = {"tipo":"type", "cara":"face", "forma":"form", "diametro_mm":"d", "medida_x_mm":"w", "medida_y_mm":"l",
    "extremos":"shape", "altura_saliente_mm":"rise", "interior":"bore", "diametro_interior_mm":"bd", "fondo":"end",
    "profundidad_mm":"depth", "boca":"seat", "avellanado_mm":"sink", "dibujo":"mesh", "sentido":"dir", "abertura_mm":"opening",
    "separacion_mm":"bar", "angulo_ranuras_grados":"ang", "texto":"text", "tamano_letra_mm":"size", "acabado":"mode", "relieve_mm":"carve",
    "colocacion":"place", "x_mm":"x", "y_mm":"y", "margen_mm":"margin", "circulo_centros_mm":"pcd", "cantidad":"count",
    "gancho_hacia":"look", "altura_apoyos_mm":"under", "grosor_placa_mm":"board", "ancho_pestana_mm":"tw", "grosor_pestana_mm":"tt", "gancho_mm":"hook", "holgura_mm":"gap",
    "columnas":"cols", "paso_x_mm":"px", "filas":"rows", "paso_y_mm":"py"}
REQUIEREN_NODE = [p for p in REGENERABLES if p not in NATIVAS]
TODOS = {k:v for campos in PLANTILLAS_EDITABLES.values() for k,v in campos.items()}
DESCRIPCIONES = {
    "listar_plantillas":"Lista las plantillas que este adaptador puede crear y proporciona un UUID nuevo para crear_pieza.",
    "crear_pieza":"Crea una de las 19 plantillas paramétricas o, si ninguna sirve, una «Pieza nueva» (plantilla libre): una base y una lista de operaciones (taladros, huecos, rejillas, salientes, texto y pestañas que sujetan una placa electrónica). Consulta sus límites, campos y recomendaciones con listar_plantillas. Usa el UUID obtenido en listar_plantillas. Incluye todas las dimensiones indicadas por el alumno, incluidos largo_mm y ancho_mm cuando se indiquen para la placa. En preguntar pide los datos ausentes; en proponer declara cada valor supuesto y explica por qué.",
    "estado_conexion":"Consulta la disponibilidad del adaptador y el modo aula.",
    "listar_piezas":"Enumera las piezas compartidas abiertas y sus UUID.",
    "estado_pieza":"Lee el contrato de la pieza por su UUID y su revisión.",
    "describir_parametros":"Lee unidades, límites y reglas de la plantilla.",
    "simular_cambio":"Simula las cotas sin editar el CAD. En preguntar pide al usuario las cotas que falten. En proponer declara en supuestos cada valor supuesto y explica por qué. En una «Pieza nueva», operaciones lleva solo lo que cambia: con operacion y sus cotas se edita, con operacion y quitar se borra, y con tipo y sin operacion se añade.",
    "aplicar_cambio":"Aplica exclusivamente la simulación identificada a la misma pieza.",
    "medir":"Mide la envolvente del sólido B-rep y cuenta los taladros.",
    "deshacer":"Revierte el último cambio de la pieza en la revisión indicada.",
    "guardar":"Guarda el documento nativo en su archivo o en la carpeta Cotas3D del usuario."
}
DESCUBRIR = {"estado_conexion","listar_piezas","listar_plantillas"}

SOBRE_PIEZA = set(DESCRIPCIONES) - DESCUBRIR - {"crear_pieza"}

@lru_cache(maxsize=1)
def disenos():
    archivo=Path(__file__).parent/"cotas3d_fc"/"design-1.schema.json"
    return json.loads(archivo.read_text(encoding="utf-8"))

def campos_creacion(tipo):
    rama=next(r["properties"] for r in disenos()["oneOf"] if r["properties"]["id"]["const"]==tipo)
    props=rama["values"]["properties"]
    campos={k:dict(props[alias]) for k,alias in PLANTILLAS_EDITABLES[tipo].items()}
    for k,campo in campos.items():
        unidad=campo.get("description","").partition("Unidad: ")[2]
        if unidad in ("mm","deg","1"):campo["unidad"]={"1":"unidad","deg":"grados"}.get(unidad,unidad)
    if tipo=="placa":
        campos.update({k:{"type":"number","exclusiveMinimum":0} for k in ("largo_mm","ancho_mm")})
    if tipo=="termica":
        campos["grabado"]["enum"]=[""]
    if tipo=="carcasa":
        campos["componentes"]={**rama["placements"],"items":disenos()["$defs"]["placement"]}
    return campos

@lru_cache(maxsize=1)
def libre():
    return json.loads((Path(__file__).parent/"cotas3d_fc"/"libre.json").read_text(encoding="utf-8"))

def _tipo_libre(alias,listas):
    reglas=[p for lista in listas for p in lista if p["id"]==alias]
    if any("choices" in p for p in reglas):
        return {"type":"string","enum":list(OrderedDict.fromkeys(x for p in reglas for x in p["choices"]))}
    return {"type":"string"} if "min" not in reglas[0] else {"type":"integer" if reglas[0]["step"]==1 else "number"}

@lru_cache(maxsize=2)
def argumentos_libre(cambio):
    """Base, cotas y operaciones de una «Pieza nueva». Los límites de cada una van en listar_plantillas."""
    c=libre()
    campos={"base":{"type":"string","enum":list(c["bases"])}}
    campos.update({k:_tipo_libre(alias,c["bases"].values()) for k,alias in LIBRE_BASE.items()})
    caras=list(OrderedDict.fromkeys(x for lista in c["caras"].values() for x in lista))
    item={}
    for k,alias in LIBRE_OPERACION.items():
        if alias=="type":item[k]={"type":"string","enum":list(c["operaciones"])}
        elif alias=="face":item[k]={"type":"string","enum":caras}
        elif alias=="place":item[k]={"type":"string","enum":["Centrado","Desde los bordes","En las esquinas","Desde el centro","En círculo"]}
        else:item[k]=_tipo_libre(alias,c["operaciones"].values())
    item["supuestos"]={"type":"object","additionalProperties":{"type":"string","minLength":1},"description":"Explicación de cada valor de esta operación que no haya indicado el alumno."}
    if cambio:
        item["operacion"]={"type":"integer","minimum":1,"description":"Número de la operación que se cambia o se quita. Omítelo para añadir una."}
        item["quitar"]={"type":"boolean","description":"true para quitar la operación indicada."}
    campos["operaciones"]={"type":"array","maxItems":c["maxOperaciones"],"description":"Solo en una «Pieza nueva» (plantilla libre).",
        "items":{"type":"object","properties":item,"required":[] if cambio else ["tipo"],"additionalProperties":False}}
    return campos

@lru_cache(maxsize=1)
def argumentos_creacion():
    # El cliente recibe un objeto convencional. El detalle de cada plantilla
    # se devuelve en listar_plantillas y se valida al resolver la orden.
    resultado={}
    for tipo in PLANTILLAS_EDITABLES:
        for nombre,regla in campos_creacion(tipo).items():
            clase=regla.get("type","string")
            prop=regla if nombre=="componentes" else {"type":clase}
            if nombre in resultado and resultado[nombre]!=prop:
                if {resultado[nombre].get("type"),clase}=={"integer","number"}:prop={"type":"number"}
            resultado[nombre]=prop
    for nombre,prop in argumentos_libre(False).items():
        resultado[nombre]=prop if nombre not in resultado or resultado[nombre]==prop else {"type":prop["type"]}
    return resultado

def esquema(nombre, admitir_activa=False):
    props = {"cad":{"type":"string","enum":["freecad"]}}
    obligatorios = ["cad"]
    if nombre not in DESCUBRIR:
        props["pieza_id"] = {"type":"string","format":"uuid"}
        if admitir_activa and nombre in SOBRE_PIEZA:
            props["pieza_id"]["description"]="Opcional. Omite para usar el documento compartido activo de FreeCAD en esta orden. Indícalo solo para una pieza explícitamente identificada."
        else:
            obligatorios.append("pieza_id")
    if nombre == "crear_pieza":
        props["plantilla"]={"type":"string","enum":list(EDITABLES)}
        props["parametros"]={"type":"object","additionalProperties":False,"properties":argumentos_creacion()}
        props["supuestos"]={"type":"object","additionalProperties":{"type":"string","minLength":1}}
        obligatorios.extend(["plantilla","parametros"])
    if nombre == "simular_cambio":
        props["cambios"] = {"type":"object","minProperties":1,"additionalProperties":False,
                            "properties":{k:{"type":"integer" if k in ("columnas","filas","angulo_grados","numero_platos","dientes_pinon","dientes_rueda") else ("number" if k.endswith("_mm") else "string")} for k in TODOS}}
        for k,prop in argumentos_libre(True).items():
            props["cambios"]["properties"].setdefault(k,prop)
        props["supuestos"] = {"type":"object","additionalProperties":False,"properties":{
            k:{"type":"string","minLength":1} for k in props["cambios"]["properties"] if k!="operaciones"}}
        obligatorios.append("cambios")
    if nombre == "aplicar_cambio":
        props["simulacion_id"] = {"type":"string","format":"uuid"}
        obligatorios.append("simulacion_id")
    if nombre == "deshacer":
        props["revision"] = {"type":"integer","minimum":0}
        obligatorios.append("revision")
    s={"type":"object","properties":props,"required":obligatorios,"additionalProperties":False}
    return s

def herramientas():
    return [{"name":n,"description":d+(" Para «esta pieza» omite pieza_id en cada llamada, incluso al cambiar de pestaña. Evita reutilizar el UUID anterior o pedírselo al usuario." if n in SOBRE_PIEZA else ""),"inputSchema":esquema(n,admitir_activa=True),"annotations":{
        "readOnlyHint":n not in ("crear_pieza","aplicar_cambio","deshacer","guardar"),"openWorldHint":False}}
        for n,d in DESCRIPCIONES.items()]

class ErrorOrden(ValueError):
    def __init__(self,codigo,mensaje):
        super().__init__(mensaje)
        self.codigo = codigo

def respuesta(**datos):
    return {"protocolo":PROTOCOLO,"cad":"freecad",**datos}

def validar(nombre,args,admitir_activa=False):
    if nombre not in DESCRIPCIONES or not isinstance(args,dict):
        raise ErrorOrden("datos_incoherentes","Herramienta o argumentos desconocidos.")
    s = esquema(nombre,admitir_activa)
    for k in s["required"]:
        if k not in args:
            raise ErrorOrden("faltan_datos","Falta "+k+".")
    if set(args)-set(s["properties"]) or args["cad"]!="freecad":
        raise ErrorOrden("datos_incoherentes","Adaptador o campos desconocidos.")
    for k in ("pieza_id","simulacion_id"):
        if k in args:
            try:
                if str(uuid.UUID(args[k]))!=args[k]: raise ValueError()
            except (TypeError,AttributeError,ValueError):
                raise ErrorOrden("datos_incoherentes",k+" debe ser un UUID canónico.")
    if "revision" in args and (type(args["revision"])!=int or args["revision"]<0):
        raise ErrorOrden("datos_incoherentes","La revisión debe ser un entero no negativo.")
