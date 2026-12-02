"""Contrato común del puente local. Los adaptadores reciben las mismas órdenes."""
import uuid

PROTOCOLO = "1.0"
CAMPOS = {"columnas":"cols", "filas":"rows", "paso_mm":"pitch", "taladro_mm":"bore",
          "avellanado_mm":"sink", "altura_mm":"height"}
DESCRIPCIONES = {
    "listar_plantillas":"Lista las plantillas que este adaptador puede crear y proporciona un UUID nuevo para crear_pieza.",
    "crear_pieza":"Crea una placa nativa. Usa el UUID obtenido en listar_plantillas. Incluye todas las dimensiones indicadas por el alumno, también largo_mm y ancho_mm. En preguntar pide los datos ausentes; en proponer declara cada valor supuesto y explica por qué.",
    "estado_conexion":"Consulta la disponibilidad del adaptador y el modo aula.",
    "listar_piezas":"Enumera las piezas compartidas abiertas y sus UUID.",
    "estado_pieza":"Lee el contrato de la pieza por su UUID y su revisión.",
    "describir_parametros":"Lee unidades, límites y reglas de la plantilla.",
    "simular_cambio":"Simula las cotas sin editar el CAD. En preguntar pide al usuario las cotas que falten. En proponer declara en supuestos cada valor supuesto y explica por qué.",
    "aplicar_cambio":"Aplica exclusivamente la simulación identificada a la misma pieza.",
    "medir":"Mide la envolvente del sólido B-rep y cuenta los taladros.",
    "deshacer":"Revierte el último cambio de la pieza en la revisión indicada.",
    "guardar":"Guarda el documento nativo en su archivo o en la carpeta Cotas3D del usuario."
}
DESCUBRIR = {"estado_conexion","listar_piezas","listar_plantillas"}

def esquema(nombre):
    props = {"cad":{"type":"string","enum":["freecad"]}}
    obligatorios = ["cad"]
    if nombre not in DESCUBRIR:
        props["pieza_id"] = {"type":"string","format":"uuid"}
        obligatorios.append("pieza_id")
    if nombre == "crear_pieza":
        props["plantilla"]={"type":"string","enum":["placa"]}
        props["parametros"]={"type":"object","additionalProperties":False,"properties":{
            k:{"type":"number"} for k in (*CAMPOS,"largo_mm","ancho_mm")}}
        props["supuestos"]={"type":"object","additionalProperties":False,"properties":{
            k:{"type":"string","minLength":1} for k in (*CAMPOS,"largo_mm","ancho_mm")}}
        obligatorios.extend(["plantilla","parametros"])
    if nombre == "simular_cambio":
        props["cambios"] = {"type":"object","minProperties":1,"additionalProperties":False,
                            "properties":{k:{"type":"number"} for k in CAMPOS}}
        props["supuestos"] = {"type":"object","additionalProperties":False,"properties":{
            k:{"type":"string","minLength":1} for k in CAMPOS}}
        obligatorios.append("cambios")
    if nombre == "aplicar_cambio":
        props["simulacion_id"] = {"type":"string","format":"uuid"}
        obligatorios.append("simulacion_id")
    if nombre == "deshacer":
        props["revision"] = {"type":"integer","minimum":0}
        obligatorios.append("revision")
    return {"type":"object","properties":props,"required":obligatorios,"additionalProperties":False}

def herramientas():
    return [{"name":n,"description":d,"inputSchema":esquema(n),"annotations":{
        "readOnlyHint":n not in ("crear_pieza","aplicar_cambio","deshacer","guardar"),"openWorldHint":False}}
        for n,d in DESCRIPCIONES.items()]

class ErrorOrden(ValueError):
    def __init__(self,codigo,mensaje):
        super().__init__(mensaje)
        self.codigo = codigo

def respuesta(**datos):
    return {"protocolo":PROTOCOLO,"cad":"freecad",**datos}

def validar(nombre,args):
    if nombre not in DESCRIPCIONES or not isinstance(args,dict):
        raise ErrorOrden("datos_incoherentes","Herramienta o argumentos desconocidos.")
    s = esquema(nombre)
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
