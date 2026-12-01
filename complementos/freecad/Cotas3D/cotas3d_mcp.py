"""Servidor MCP local de consulta. Python 3.8+ sin dependencias externas."""
import json
import sys
from http.client import HTTPConnection, HTTPException
from pathlib import Path

PUERTO = 49321
VERSION = "2025-11-25"
HERRAMIENTA = {
    "name": "consultar_placa_freecad",
    "description": "Lee la placa compartida desde Taller en FreeCAD, sus cotas en mm, medidas y validez.",
    "inputSchema": {"type": "object", "properties": {}, "additionalProperties": False},
    "annotations": {"readOnlyHint": True, "openWorldHint": False},
}


def consultar():
    archivo = Path.home() / ".cotas3d" / "consulta.key"
    try:
        clave = archivo.read_text().strip()
    except OSError:
        raise ValueError("En FreeCAD conecta Taller y activa las consultas IA en el menú Cotas3D.")
    conexion = HTTPConnection("127.0.0.1", PUERTO, timeout=8)
    try:
        conexion.request("GET", "/consulta", headers={"Authorization": "Bearer " + clave})
        respuesta = conexion.getresponse()
        datos = json.load(respuesta)
        if respuesta.status != 200:
            raise ValueError(datos.get("error", "Comprueba la versión del complemento."))
        return datos
    except (HTTPException, OSError, json.JSONDecodeError):
        raise ValueError("FreeCAD no responde. Comprueba que Taller está conectado con el complemento 1.2.1.")
    finally:
        conexion.close()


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
                    "serverInfo": {"name": "Cotas3D", "version": "1.2.1"}}
        if self.estado != "listo":
            raise Fallo(-32600, "Inicializa primero la sesión MCP.")
        if metodo == "tools/list":
            return {"tools": [HERRAMIENTA]}
        if metodo == "tools/call":
            if parametros.get("name") != HERRAMIENTA["name"] or parametros.get("arguments", {}) != {}:
                raise Fallo(-32602, "Herramienta o argumentos incorrectos.")
            try:
                texto = json.dumps(consultar(), ensure_ascii=False)
                error = False
            except ValueError as exc:
                texto, error = str(exc), True
            return {"content": [{"type": "text", "text": texto}], "isError": error}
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
