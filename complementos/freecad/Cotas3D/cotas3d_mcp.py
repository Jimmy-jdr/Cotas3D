"""Servidor común MCP de Cotas3D. Python 3.8+ sin dependencias externas."""
import json
import sys
from http.client import HTTPConnection, HTTPException
from pathlib import Path
from cotas3d_catalogo import SOBRE_PIEZA, PROTOCOLO, DESCRIPCIONES, ErrorOrden, herramientas, respuesta, validar

PUERTO = 49321
VERSION = "2025-11-25"

def orden_freecad(orden):
    try:
        clave=(Path.home()/".cotas3d"/"edicion.key").read_text().strip()
    except OSError:
        return respuesta(error="sin_conexion",mensaje="En FreeCAD conecta el Taller y elige IA → Preguntar o Proponer.")
    c=HTTPConnection("127.0.0.1",PUERTO,timeout=180)
    try:
        c.request("POST","/orden",body=json.dumps(orden).encode(),headers={"Content-Type":"application/json","Authorization":"Bearer "+clave})
        r=c.getresponse();datos=json.load(r)
        if datos.get("protocolo")!=PROTOCOLO:
            return respuesta(error="version_incompatible",mensaje="Instala el banco FreeCAD 1.4.0.")
        if r.status!=200 and "mensaje" not in datos:
            return respuesta(error="sin_conexion",mensaje=datos.get("error","FreeCAD no está disponible."))
        return datos
    except (HTTPException,OSError,ValueError):
        return respuesta(error="sin_conexion",mensaje="FreeCAD no ha respondido. Consulta el estado antes de repetir una orden.")
    finally:c.close()

ADAPTADORES={"freecad":orden_freecad}

class Fallo(Exception):
    pass


class Servidor:
    def __init__(self):
        self.estado = "nuevo"

    def despachar(self, metodo, parametros):
        if metodo == "ping":
            return {}
        if metodo == "initialize":
            if self.estado != "nuevo":
                raise Fallo(-32600, "Sesión ya iniciada.")
            if not isinstance(parametros.get("protocolVersion"), str):
                raise Fallo(-32602, "Falta la versión del protocolo.")
            self.estado = "negociado"
            revision = parametros["protocolVersion"]
            return {"protocolVersion": revision if revision in (VERSION, "2025-06-18", "2025-03-26") else VERSION, "capabilities": {"tools": {}},
                    "serverInfo": {"name": "cotas3d-mcp", "version": "1.4.0"}}
        if self.estado != "listo":
            raise Fallo(-32600, "Inicializa primero la sesión MCP.")
        if metodo == "tools/list":
            return {"tools": herramientas()}
        if metodo == "tools/call":
            nombre=parametros.get("name")
            args=parametros.get("arguments",{})
            if isinstance(nombre,str) and nombre in DESCRIPCIONES:
                try:
                    validar(nombre,args,admitir_activa=True)
                    orden={"protocolo":PROTOCOLO,"herramienta":nombre,"argumentos":args}
                    if nombre in SOBRE_PIEZA and "pieza_id" not in args:
                        orden["destino"]="activo"
                    datos=ADAPTADORES[args["cad"]](orden)
                except ErrorOrden as exc:datos=respuesta(error=exc.codigo,mensaje=str(exc))
            else:raise Fallo(-32602,"Herramienta o argumentos incorrectos.")
            return {"content":[{"type":"text","text":json.dumps(datos,ensure_ascii=False)}],"isError":"error" in datos}
        raise Fallo(-32601, "Método desconocido.")

    def procesar(self, linea):
        ident = None
        try:
            peticion = json.loads(linea)
            if not isinstance(peticion, dict) or peticion.get("jsonrpc") != "2.0" or not isinstance(peticion.get("method"), str):
                raise Fallo(-32600, "Petición JSON-RPC incorrecta.")
            metodo = peticion["method"]
            if "id" not in peticion:
                if metodo == "notifications/initialized" and self.estado == "negociado":
                    self.estado = "listo"
                return None
            if type(peticion["id"]) not in (int, str):
                raise Fallo(-32600, "Identificador incorrecto.")
            ident = peticion["id"]
            parametros = peticion.get("params", {})
            if not isinstance(parametros, dict):
                raise Fallo(-32602, "Parámetros incorrectos.")
            contenido = {"result": self.despachar(metodo, parametros)}
        except (json.JSONDecodeError, UnicodeError):
            contenido = {"error": {"code": -32700, "message": "JSON incorrecto."}}
        except Fallo as exc:
            contenido = {"error": {"code": exc.args[0], "message": exc.args[1]}}
        return {"jsonrpc": "2.0", "id": ident, **contenido}


if __name__ == "__main__":
    servidor = Servidor()
    for linea in sys.stdin.buffer:
        respuesta = servidor.procesar(linea)
        if respuesta is not None:
            print(json.dumps(respuesta, ensure_ascii=True), flush=True)
