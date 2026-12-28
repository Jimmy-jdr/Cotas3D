"""La cola se atiende en el hilo de la interfaz de FreeCAD."""
from .medicion import envolvente, valida
import json
import queue
import tempfile
import threading
from pathlib import Path
import FreeCAD as App
import FreeCADGui as Gui
from PySide import QtCore, QtWidgets
from . import preferencias
from . import modelo
from .contrato import leer
from .servidor import Local

class Sesion:
    def __init__(self):
        from .adaptador import Adaptador
        self.adaptador=Adaptador()
        self.doc = None
        self.servidor = Local()
        self.timer = QtCore.QTimer()
        self.timer.timeout.connect(self.atender)
        self.timer.start(100)
        threading.Thread(target=self.servidor.serve_forever, daemon=True).start()

    def cerrar(self):
        if self.servidor.lectura:
            self.desactivar_lectura()
        self.revocar_edicion()
        self.timer.stop()
        self.servidor.activo.clear()
        self.servidor.shutdown()
        self.servidor.server_close()

    archivo = Path.home() / ".cotas3d" / "consulta.key"

    archivo_edicion = Path.home()/".cotas3d"/"edicion.key"

    def revocar_edicion(self):
        self.servidor.edicion=None
        self.archivo_edicion.unlink(missing_ok=True)
        self.adaptador.simulaciones.clear()
        self.adaptador.reservas.clear()

    def autorizar_edicion(self,modo):
        self.revocar_edicion()
        self.adaptador.modo=modo
        self.servidor.edicion=self.crear_clave(self.archivo_edicion)

    @staticmethod
    def crear_clave(archivo):
        from .claves import crear
        return crear(archivo)

    def activar_lectura(self):
        self.servidor.lectura=self.crear_clave(self.archivo)

    def desactivar_lectura(self):
        self.servidor.lectura = None
        self.archivo.unlink(missing_ok=True)

    def consultar(self):
        if not self.servidor.lectura:
            raise ValueError("La autorización de lectura ha terminado.")
        doc = App.ActiveDocument if getattr(self,"seguir_activa",False) else self.doc
        if doc is None or doc not in App.listDocuments().values():
            raise ValueError("Envía una placa desde Taller y mantén abierto ese documento.")
        hoja = getattr(doc,"Parametros",None)
        if not hasattr(hoja,"Columnas") or not hasattr(hoja,"DiametroTaladro"):
            raise ValueError("Activa la placa que quieres consultar o utiliza medir para otra plantilla.")
        forma = doc.Cuerpo.Shape
        if forma.isNull():
            raise ValueError("La placa carece de sólido.")
        caja = envolvente(forma)
        return {"programa":"FreeCAD", "documento":doc.Label,
                "parametros":{"columnas":int(hoja.Columnas), "filas":int(hoja.Filas),
                              **{k:getattr(hoja,k).getValueAs("mm").Value for k in
                                 ("Paso","DiametroTaladro","DiametroAvellanado","Altura")}},
                "envolvente_mm":[caja.XLength,caja.YLength,caja.ZLength],
                "volumen_mm3":forma.Volume, "solidos":len(forma.Solids), "valido":valida(forma)}

    def atender(self):
        try:
            tarea = self.servidor.cola.get_nowait()
        except queue.Empty:
            return
        try:
            if tarea.ruta=="/orden":
                if not tarea.permiso or tarea.permiso!=self.servidor.edicion:
                    tarea.resultado=(403,{"error":"sin_conexion","mensaje":"Se ha revocado la edición IA."})
                else:tarea.resultado=(200,self.adaptador.ejecutar(tarea.datos))
            elif tarea.ruta!="/consulta" and not (tarea.permiso==self.servidor.clave or preferencias.recordado(tarea.permiso or "")):
                tarea.resultado=(401,{"error":"Se ha revocado el acceso del Taller."})
            elif tarea.ruta=="/emparejar":
                nombre=tarea.datos.get("nombre")
                if not isinstance(nombre,str) or not 1<=len(nombre)<=60 or any(not(c.isalnum() or c in " ._-") for c in nombre):
                    raise ValueError("Nombre de perfil no válido.")
                aceptar=QtWidgets.QMessageBox.question(Gui.getMainWindow(),"Recordar Taller",
                    "¿Autorizar a este perfil para reconectar en próximas sesiones? "+nombre,
                    QtWidgets.QMessageBox.Yes|QtWidgets.QMessageBox.No,QtWidgets.QMessageBox.No)
                if aceptar==QtWidgets.QMessageBox.Yes and self.servidor.activo.is_set() and tarea.permiso==self.servidor.clave:
                    tarea.resultado=(200,{"credencial":preferencias.emparejar(nombre)})
                else:tarea.resultado=(403,{"error":"Emparejamiento cancelado."})
            elif tarea.ruta=="/solido":
                tarea.resultado=(200,self.importar_solido(tarea.datos))
            elif tarea.ruta=="/contrato":
                tarea.resultado=(200,self.contrato(tarea.datos))
            else:
                tarea.resultado=(200,self.consultar() if tarea.datos is None else self.placa(tarea.datos))
        except Exception as exc:
            tarea.resultado = (422, {"error":getattr(exc,"codigo","datos_incoherentes"),"mensaje":str(exc)}) if tarea.ruta=="/contrato" else (422, {"error":str(exc)})
        finally:
            tarea.fin.set()

    def importar_solido(self, datos):
        import Part
        with tempfile.TemporaryDirectory() as carpeta:
            archivo = Path(carpeta) / "pieza.step"
            archivo.write_bytes(datos)
            forma = Part.read(str(archivo))
        if forma.isNull() or not forma.Solids or not valida(forma):
            raise ValueError("FreeCAD no ha podido validar el sólido recibido.")
        doc = App.newDocument("Cotas3D")
        try:
            for i, solido in enumerate(forma.Solids, 1):
                obj = doc.addObject("Part::Feature", "Solido")
                obj.Label = "Sólido " + str(i)
                obj.Shape = solido
            doc.recompute()
            from .adaptador import compartir_solidos
            ident = compartir_solidos(doc)
            if App.GuiUp:
                Gui.activeDocument().activeView().fitAll()
            return {"documento":doc.Name,"solidos":len(forma.Solids),"pieza_id":ident,"cad":"freecad"}
        except Exception:
            App.closeDocument(doc.Name)
            raise

    def contrato(self,datos):
        from cotas3d_catalogo import EDITABLES, PLANTILLAS_EDITABLES, validar, ErrorOrden
        from .adaptador import compartir
        if datos.get("protocolo")!="1.0":raise ErrorOrden("version_incompatible","El Taller requiere el protocolo 1.0.")
        args={k:datos.get(k) for k in ("cad","pieza_id")}
        validar("estado_pieza",args)
        ident=args["pieza_id"]
        def orden(n,**extra):
            res=self.adaptador.ejecutar({"protocolo":"1.0","herramienta":n,"argumentos":{**args,**extra}})
            if "error" in res:raise ErrorOrden(res["error"],res["mensaje"])
            return res
        if datos.get("accion")=="leer":return orden("estado_pieza")
        if datos.get("accion")!="enviar":raise ErrorOrden("datos_incoherentes","Operación de Taller desconocida.")
        with tempfile.TemporaryDirectory() as carpeta:
            archivo=Path(carpeta)/"placa.json"
            archivo.write_text(json.dumps(datos.get("diseno")),encoding="utf-8")
            tipo,v=leer(archivo)
            if tipo not in EDITABLES:raise ErrorOrden("datos_incoherentes","Plantilla sin edición paramétrica.")
            try:doc=self.adaptador.documento(ident)
            except ErrorOrden as exc:
                if exc.codigo!="pieza_desconocida" or datos.get("revision") is not None:raise
                doc=modelo.importar(archivo,compartida=True)
                try:
                    compartir(doc,ident,v,tipo)
                    if tipo!="placa":
                        from .parametricas import medir
                        medir(doc,tipo,v)
                except Exception:
                    App.closeDocument(doc.Name)
                    raise
                if App.GuiUp:
                    Gui.activeDocument().activeView().viewAxonometric()
                    Gui.activeDocument().activeView().fitAll()
            if getattr(doc.Parametros,"PlantillaContrato","placa")!=tipo or getattr(doc.Parametros,"TipoCotas","")=="solido_step":
                raise ErrorOrden("datos_incoherentes","El UUID pertenece a una plantilla distinta.")
            actual=orden("estado_pieza")
            if tipo=="carcasa" and json.loads(doc.Parametros.OpcionDistribucion)!=json.loads(v["Distribucion"]):raise ErrorOrden("datos_incoherentes","La distribución de componentes ha cambiado. Envía el nuevo montaje como otra pieza.")
            if tipo=="libre":cambios={"pieza":v} if v!=actual["valores_taller"] else {}
            else:cambios={k:v[key] for k,key in PLANTILLAS_EDITABLES[tipo].items() if v[key]!=actual["parametros"][k]}
            if cambios:
                if datos.get("revision")!=actual["revision"]:raise ErrorOrden("datos_incoherentes","Hay cotas más recientes. Recupera la pieza de FreeCAD o comparte una copia.")
                sim=orden("simular_cambio",cambios=cambios)
                orden("aplicar_cambio",simulacion_id=sim["simulacion_id"])
            from .impresion import anotar
            anotar(doc,datos["diseno"])
            if tipo=="placa":self.doc=doc
            return orden("estado_pieza")

    def placa(self, datos):
        with tempfile.TemporaryDirectory() as carpeta:
            archivo = Path(carpeta)/"placa.json"
            archivo.write_text(json.dumps(datos), encoding="utf-8")
            tipo, v = leer(archivo)
            if tipo != "placa":
                raise ValueError("Esta conexión admite la plantilla Placa perforada.")
            if self.doc is None:
                self.doc = modelo.importar(archivo)
                Gui.activeDocument().activeView().viewAxonometric()
                Gui.activeDocument().activeView().fitAll()
            else:
                if self.doc not in App.listDocuments().values():
                    raise ValueError("El documento se ha cerrado. Reinicia la conexión en FreeCAD.")
                if getattr(self.doc.Parametros,"PiezaId",None):
                    raise ValueError("Esta placa usa el contrato compartido. Actualiza Taller o inicia otra sesión.")
                actuales = modelo.valores_actuales(self.doc,tipo)
                if any(actuales[k]!=v[k] for k in v if k!="pitch"):
                    raise ValueError("Durante esta sesión puedes editar Paso. Para crear otra placa, desconecta y vuelve a conectar.")
                self.doc.openTransaction("Actualizar paso desde Cotas3D")
                try:
                    hoja = self.doc.Parametros
                    hoja.set(hoja.getCellFromAlias("Paso"),str(v["pitch"])+" mm")
                    self.doc.recompute()
                    if modelo.valores_actuales(self.doc,tipo)!=v:
                        raise ValueError("Las cotas del documento difieren de las enviadas.")
                    modelo.verificar(self.doc,tipo,v)
                    self.doc.commitTransaction()
                except Exception:
                    self.doc.abortTransaction()
                    self.doc.recompute()
                    raise
        forma = self.doc.Cuerpo.Shape
        b = envolvente(forma)
        return {"documento":self.doc.Label,"dimensiones":[b.XLength,b.YLength,b.ZLength],
                "volumen":forma.Volume,"paso":modelo.valores_actuales(self.doc,tipo)["pitch"]}

class Conectar:
    sesion = None
    ajustes = None

    def GetResources(self):
        return {"MenuText":"Conectar o desconectar Taller","ToolTip":"Compartir una placa con Cotas3D en este ordenador"}

    def Activated(self):
        ventana = Gui.getMainWindow()
        if self.sesion is not None:
            self.sesion.cerrar()
            self.sesion = None
            if self.ajustes:self.ajustes.actualizar()
            QtWidgets.QMessageBox.information(ventana,"Cotas3D","Conexión finalizada. El documento sigue abierto.")
            return
        self.abrir(mostrar_codigo=True)

    def abrir(self,mostrar_codigo=True):
        ventana=Gui.getMainWindow()
        try:
            self.sesion = Sesion()
        except OSError as exc:
            QtWidgets.QMessageBox.warning(ventana,"Cotas3D","No se pudo abrir la conexión local. "+str(exc))
            return
        try:
            modo=preferencias.leer().get("modo_ia")
            if modo in ("preguntar","proponer"):
                self.sesion.autorizar_edicion(modo)
        except (ValueError,OSError) as exc:
            QtWidgets.QMessageBox.warning(ventana,"Permisos de inicio",str(exc))
        if self.ajustes:self.ajustes.actualizar()
        if mostrar_codigo:self.mostrar_codigo()

    def mostrar_codigo(self):
        ventana=Gui.getMainWindow()
        texto = QtWidgets.QMessageBox(ventana)
        texto.setWindowTitle("Conectar Taller")
        texto.setText("Introduce este código en Taller → Diseño. Para desconectar, vuelve a pulsar el mismo comando.")
        texto.setInformativeText(self.sesion.servidor.clave)
        texto.setTextInteractionFlags(QtCore.Qt.TextSelectableByMouse)
        copiar = texto.addButton("Copiar código", QtWidgets.QMessageBox.ActionRole)
        texto.addButton(QtWidgets.QMessageBox.Ok)
        texto.exec_()
        if texto.clickedButton() == copiar:
            QtWidgets.QApplication.clipboard().setText(self.sesion.servidor.clave)


class CompartirSolidos:
    def GetResources(self):
        return {"MenuText":"Compartir documento de sólidos con IA","ToolTip":"Asignar un UUID al documento activo para consultarlo desde Claude"}

    def Activated(self):
        from .adaptador import compartir_solidos
        doc = App.ActiveDocument
        try:
            if doc is None:
                raise ValueError("Abre el FCStd de sólidos que enviaste desde Taller.")
            hoja=doc.getObject("Parametros")
            tipo=getattr(doc.getObject("Cuerpo"),"PlantillaCotas3D",None)
            from cotas3d_catalogo import EDITABLES
            if tipo in EDITABLES and hoja and not getattr(hoja,"PiezaId",None):
                from . import adaptador, parametricas
                v=modelo.valores_actuales(doc,tipo)
                if tipo=="placa":adaptador.medir(doc,v)
                else:parametricas.medir(doc,tipo,v)
                ident=adaptador.uuid_nuevo()
                doc.openTransaction("Compartir modelo paramétrico")
                try:
                    adaptador.compartir(doc,ident,v,tipo)
                    doc.commitTransaction()
                except Exception:
                    doc.abortTransaction()
                    raise
            else:
                ident=compartir_solidos(doc)
            mensaje = doc.Label + " · UUID: " + ident + "\nGuarda el FCStd para conservar este identificador."
        except Exception as exc:
            mensaje = str(exc)
        QtWidgets.QMessageBox.information(Gui.getMainWindow(),"Cotas3D",mensaje)

class ConsultasIA:
    def __init__(self, conectar):
        self.conectar = conectar

    def GetResources(self):
        return {"MenuText":"Activar o desactivar consultas IA", "ToolTip":"Autorizar al cliente MCP local a leer la placa de Taller"}

    def Activated(self):
        sesion = self.conectar.sesion
        if sesion is None:
            mensaje = "Primero conecta Taller desde el menú Cotas3D."
        else:
            try:
                if sesion.servidor.lectura:
                    sesion.desactivar_lectura()
                    mensaje = "Consultas IA desactivadas."
                else:
                    sesion.activar_lectura()
                    mensaje = "Consultas IA activadas para la placa de esta sesión."
            except OSError as exc:
                mensaje = "No se pudo actualizar el permiso de consulta: " + str(exc)
        QtWidgets.QMessageBox.information(Gui.getMainWindow(), "Cotas3D", mensaje)


class EdicionIA:
    def __init__(self,conectar):
        self.conectar=conectar

    def GetResources(self):
        return {"MenuText":"Configurar edición IA","ToolTip":"Elegir el modo aula o retirar el permiso de edición local"}

    def Activated(self):
        ventana=Gui.getMainWindow()
        sesion=self.conectar.sesion
        if sesion is None:
            QtWidgets.QMessageBox.information(ventana,"Cotas3D","Primero conecta Taller.")
            return
        modo,ok=QtWidgets.QInputDialog.getItem(ventana,"Edición IA","Permiso del docente para las piezas compartidas",
            ["Desactivada","preguntar","proponer"],0,False)
        if ok:
            if modo=="Desactivada":
                sesion.revocar_edicion()
                try:preferencias.modificar(lambda c:c.pop("modo_ia",None))
                except (ValueError,OSError) as exc:QtWidgets.QMessageBox.warning(ventana,"No se pudo olvidar el modo",str(exc))
            else:
                try:
                    sesion.autorizar_edicion(modo)
                except OSError as exc:
                    QtWidgets.QMessageBox.warning(ventana,"Edición IA desactivada",str(exc))

        if self.conectar.ajustes:self.conectar.ajustes.actualizar()
