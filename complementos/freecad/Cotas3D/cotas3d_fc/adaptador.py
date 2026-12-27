"""Adaptador FreeCAD. Se ejecuta exclusivamente en el hilo del documento."""
from .medicion import envolvente, valida
import json
import math
import uuid
from pathlib import Path
from datetime import datetime, timezone
import FreeCAD as App
import Part
from cotas3d_catalogo import CAMPOS, EDITABLES, PLANTILLAS_EDITABLES, PROTOCOLO, ErrorOrden, respuesta, validar
from . import modelo, receta
from .orientaciones import ficha
from cotas3d_catalogo import campos_creacion
from .contrato import NOMBRES
from .contrato import SCHEMA, PARAM, validar_cotas

from .camas import impresion
from .reglas_placa import LIMITES, validar_placa

def uuid_nuevo():
    return str(uuid.uuid4())

def externos(v):
    return {k:v[id_] for k,id_ in CAMPOS.items()}

def prevision(v):
    return {"envolvente_mm":[v["cols"]*v["pitch"],v["rows"]*v["pitch"],v["height"]],
            "taladros":int(v["cols"]*v["rows"])}

def compartir(doc,ident,v,tipo="placa"):
    hoja=doc.Parametros
    for attr,val in {"PlantillaContrato":tipo,"PiezaId":ident,"Cad":"freecad","ContratoCotas":json.dumps(v),"RevisionCotas":"0","DeshacerCotas":"[]","HistorialCotas":"[]"}.items():
        hoja.addProperty("App::PropertyString",attr,"Cotas3D")
        setattr(hoja,attr,val)
        hoja.setEditorMode(attr,1)
    if receta.cuerpos(doc):receta.registrar(doc)
    doc.recompute()

def compartir_solidos(doc):
    meta = doc.getObject("Parametros")
    if meta is not None:
        if getattr(meta, "Cad", None) == "freecad" and getattr(meta, "PiezaId", None):
            return meta.PiezaId
        raise ValueError("Este documento ya contiene parámetros. Abre el documento de sólidos enviado desde Taller.")
    objetos = list(doc.Objects)
    if not objetos or any(obj.TypeId != "Part::Feature" or obj.Shape.isNull() or
                          not obj.Shape.Solids for obj in objetos):
        raise ValueError("Selecciona el documento de sólidos STEP recibido desde Taller.")
    doc.openTransaction("Compartir sólidos con la IA")
    try:
        meta = doc.addObject("App::DocumentObjectGroup", "Parametros")
        meta.Label = "Pieza compartida con Cotas3D"
        meta.Group = objetos
        for campo, valor in (("Cad","freecad"), ("PiezaId",uuid_nuevo()), ("TipoCotas","solido_step")):
            meta.addProperty("App::PropertyString", campo, "Cotas3D")
            setattr(meta, campo, valor)
            meta.setEditorMode(campo,1)
        doc.recompute()
        doc.commitTransaction()
        return meta.PiezaId
    except Exception:
        doc.abortTransaction()
        raise

def medidas_step(meta):
    formas = [obj.Shape for obj in meta.Group]
    if not formas or any(f.isNull() or not f.Solids or not valida(f) for f in formas):
        raise ErrorOrden("datos_incoherentes","La pieza compartida carece de sólidos válidos.")
    cajas=[envolvente(forma) for forma in formas]
    dimensiones=[max(getattr(c,eje+"Max") for c in cajas)-min(getattr(c,eje+"Min") for c in cajas) for eje in ("X","Y","Z")]
    return {"envolvente_mm":dimensiones,"volumen_mm3":sum(f.Volume for f in formas),
            "solidos":sum(len(f.Solids) for f in formas)}

def receta_intacta(doc,tipo,v):
    try:return modelo.verificar(doc,tipo,v)
    except ValueError as exc:
        raise ErrorOrden("regeneracion_fallida",str(exc)+" Si has cambiado una operación de Cotas3D en FreeCAD, deshazlo con Ctrl+Z y haz el cambio con una operación nueva al final del árbol.") from exc

def medir(doc,v):
    receta_intacta(doc,"placa",v)
    forma=receta.forma(doc,doc.Cuerpo)
    b=envolvente(forma)
    aros=[e.Curve for e in forma.Edges if isinstance(e.Curve,Part.Circle)]
    centros={(round(c.Center.x,5),round(c.Center.y,5)) for c in aros
             if abs(c.Center.z)<.001 and abs(2*c.Radius-v["bore"])<.001}
    resultado={"envolvente_mm":[b.XLength,b.YLength,b.ZLength],"taladros":len(centros),"volumen_mm3":forma.Volume}
    esperado=prevision(v)
    if max(abs(a-b) for a,b in zip(resultado["envolvente_mm"],esperado["envolvente_mm"]))>.01 or len(centros)!=esperado["taladros"]:
        raise ValueError("El B-rep no coincide con la simulación a 0,01 mm.")
    return receta.completar(doc,resultado)

def actualizar(doc,antes,v,pila,orden):
    hoja=doc.Parametros
    doc.UndoMode=1
    doc.openTransaction(ADOPTAR if orden.get("herramienta")=="adoptar_hoja" else "Cotas3D · Aplicar contrato")
    try:
        # Si cambia la topología, reconstruir solo las operaciones de mecanizado.
        topologia=lambda p:(p["cols"]>1,p["rows"]>1,p["sink"]>p["bore"])
        reconstruir=topologia(antes)!=topologia(v)
        rotas={o.Name for o in receta.rotas(doc)}
        for k,n in v.items():
            if orden.get("herramienta")=="adoptar_hoja":continue
            hoja.set(hoja.getCellFromAlias(PARAM[k]),str(int(n)) if k in ("cols","rows") else str(n)+" mm")
        doc.recompute()
        if reconstruir:
            ajenas=receta.propias(doc,doc.Cuerpo)
            borrar=[o for o in receta.operaciones(doc,doc.Cuerpo) if o not in (doc.Perfil,doc.Base)]
            receta.rehacer(doc,doc.Cuerpo,borrar,lambda:modelo.mecanizar_placa(doc,doc.Cuerpo,v))
            receta.registrar(doc,ajenas)
            doc.recompute()
            if App.GuiUp:receta.mostrar_final(doc.Cuerpo)
        receta.comprobar_propias(doc,rotas)
        if modelo.valores_actuales(doc,"placa")!=v:raise ValueError("Las cotas nativas difieren del contrato.")
        medidas=medir(doc,v)
        hoja.ContratoCotas=json.dumps(v)
        hoja.RevisionCotas=str(int(hoja.RevisionCotas)+1)
        hoja.DeshacerCotas=json.dumps(pila)
        historial=json.loads(hoja.HistorialCotas)
        historial.append({"fecha":datetime.now(timezone.utc).isoformat(),"peticion":orden,
                          "antes":externos(antes),"aplicado":externos(v),"previsto":prevision(v),
                          "medidas":medidas,"revision":int(hoja.RevisionCotas)})
        if "origen" in orden:historial[-1]["origen"]=orden["origen"]
        hoja.HistorialCotas=json.dumps(historial,ensure_ascii=False)
        doc.recompute()
        doc.commitTransaction()
        return medidas
    except Exception as exc:
        doc.abortTransaction()
        doc.recompute()
        raise ErrorOrden("regeneracion_fallida","FreeCAD ha revertido el cambio. "+str(exc))

def adoptar_hoja(doc):
    from . import parametricas
    h=getattr(doc,"Parametros",None)
    tipo=getattr(h,"PlantillaContrato","placa")
    if not getattr(h,"PiezaId",None) or getattr(h,"Cad",None)!="freecad" or not hasattr(h,"ContratoCotas"):
        raise ValueError("Selecciona un documento paramétrico compartido.")
    antes=json.loads(h.ContratoCotas)
    actual=modelo.valores_actuales(doc,tipo)
    if actual==antes:return False
    if actual.get("Distribucion")!=antes.get("Distribucion"):
        raise ValueError("La distribución de componentes requiere una pieza nueva en Taller.")
    pila=json.loads(h.DeshacerCotas)+[antes]
    orden={"herramienta":"adoptar_hoja","origen":"FreeCAD (manual)"}
    if tipo=="placa":
        actual=validar_placa(actual)
        actualizar(doc,antes,actual,pila,orden)
    else:
        actual=parametricas.comprobar(tipo,actual)
        parametricas.previsto(tipo,actual)
        parametricas.aplicar(doc,tipo,actual,json.loads(h.HistorialCotas),pila,orden)
    return True

ADOPTAR="Cotas3D · Adoptar cambios"
_vistas={} # Última revisión que ha visto Taller de cada pieza abierta.

def _tras_deshacer(doc):
    """Ctrl+Z sobre un cambio ya adoptado solo deshace que se adoptara. Aquí se deshace también el cambio, para que no
    vuelva a adoptarse, y la pieza toma una revisión nueva: Taller no hace caso de las anteriores."""
    h=doc.Parametros
    if not getattr(doc,"RedoCount",0):return
    def difiere():
        try:return modelo.valores_actuales(doc,getattr(h,"PlantillaContrato","placa"))!=json.loads(h.ContratoCotas)
        except Exception:return True
    revision=h.RevisionCotas
    if doc.RedoNames[0]==ADOPTAR:
        while doc.UndoCount and difiere():
            doc.undo();doc.recompute()
            if h.RevisionCotas!=revision:
                doc.redo();doc.recompute()
                break
    vista=_vistas.get(h.PiezaId,0)
    if int(h.RevisionCotas)<vista:h.RevisionCotas=str(vista+1)

def adoptar_automaticamente(doc):
    try:
        if hasattr(getattr(doc,"Parametros",None),"ContratoCotas"):_tras_deshacer(doc)
        return _adoptar(doc)
    finally:
        h=getattr(doc,"Parametros",None)
        if hasattr(h,"RevisionCotas"):_vistas[h.PiezaId]=max(_vistas.get(h.PiezaId,0),int(h.RevisionCotas))

def _adoptar(doc):
    """Registra como revisión los cambios hechos a mano en la hoja antes de atender a Taller o a Claude.
    Así ninguna orden se rechaza solo porque el alumno haya retocado una cota en FreeCAD."""
    try:return adoptar_hoja(doc)
    except Exception as exc:
        raise ErrorOrden(getattr(exc,"codigo","regla_incumplida"),
                         "Las cotas cambiadas a mano en la hoja Parametros no son válidas: "+str(exc)+" Corrígelas en FreeCAD o deshaz el cambio con Ctrl+Z.") from exc

class Adaptador:
    def __init__(self,carpeta=None):
        self.carpeta=Path(carpeta) if carpeta else Path.home()/".cotas3d"
        self.reservas={}
        self.modo="preguntar"
        self.simulaciones={}

    def docs(self):
        return [d for d in App.listDocuments().values() if getattr(getattr(d,"Parametros",None),"Cad",None)=="freecad"
                and getattr(d.Parametros,"PiezaId",None)]

    def activa(self):
        doc=getattr(App,"ActiveDocument",None)
        meta=getattr(doc,"Parametros",None)
        if getattr(meta,"Cad",None)!="freecad" or not getattr(meta,"PiezaId",None):
            return None
        return doc

    def documento(self,ident):
        docs=[d for d in self.docs() if d.Parametros.PiezaId==ident]
        if not docs:raise ErrorOrden("pieza_desconocida","La pieza indicada no está abierta o compartida.")
        if len(docs)!=1:raise ErrorOrden("datos_incoherentes","Hay dos copias abiertas con el mismo UUID. Cierra una.")
        return docs[0]

    def ejecutar(self,orden):
        nombre=orden.get("herramienta")
        args=orden.get("argumentos")
        try:
            self.carpeta.mkdir(mode=0o700,parents=True,exist_ok=True)
            registro=(self.carpeta/"historial.jsonl").open("a",encoding="utf-8")
        except OSError:
            return respuesta(error="regeneracion_fallida",mensaje="No se ha podido abrir el historial. Revisa la carpeta .cotas3d.")
        try:
            if orden.get("protocolo")!=PROTOCOLO:raise ErrorOrden("version_incompatible","El adaptador admite el protocolo 1.0.")
            from cotas3d_catalogo import SOBRE_PIEZA
            activa=None
            if orden.get("destino")=="activo":
                validar(nombre,args,admitir_activa=True)
                if nombre not in SOBRE_PIEZA or "pieza_id" in args:
                    raise ErrorOrden("datos_incoherentes","La orden contiene destinos incompatibles.")
                activa=self.activa()
                if activa is None:
                    raise ErrorOrden("pieza_desconocida","Selecciona en FreeCAD la pestaña del documento compartido que quieres usar.")
                args={**args,"pieza_id":activa.Parametros.PiezaId}
                orden={**orden,"argumentos":args}
            validar(nombre,args)
            datos=self.accion(nombre,args)
            dimensiones=datos.get("medidas") or datos.get("previsto")
            if isinstance(dimensiones,dict) and "envolvente_mm" in dimensiones:datos.update(impresion(dimensiones,datos.get("plantilla") or args.get("plantilla")))
            if activa is not None:
                datos["documento"]=activa.Label
                datos["pieza_id"]=args["pieza_id"]
            res=respuesta(**datos)
        except ErrorOrden as exc:res=respuesta(error=exc.codigo,mensaje=str(exc))
        except Exception as exc:res=respuesta(error="regeneracion_fallida",mensaje=str(exc))
        try:
            with registro as f:
                f.write(json.dumps({"fecha":datetime.now(timezone.utc).isoformat(),"peticion":orden,"respuesta":res},ensure_ascii=False)+"\n")
        except OSError:
            res["aviso"]="No se pudo completar el historial en disco. Los cambios aplicados constan en HistorialCotas del documento."
        return res

    def guardar(self,doc,ident):
        if doc.FileName:doc.save()
        else:
            destino=self.carpeta/"piezas";destino.mkdir(parents=True,exist_ok=True)
            archivo=destino/(ident+".FCStd")
            if archivo.exists():raise ErrorOrden("datos_incoherentes","Ya existe un archivo con ese UUID. Ábrelo en FreeCAD.")
            doc.saveAs(str(archivo))

    def accion(self,n,a):
        if n=="listar_plantillas":
            ident=uuid_nuevo()
            if len(self.reservas)>=256:del self.reservas[next(iter(self.reservas))]
            self.reservas[ident]=True
            from .libre_ordenes import catalogo
            return {"plantillas":[{"id":tipo,"nombre":NOMBRES[tipo],"parametros":catalogo() if tipo=="libre" else campos_creacion(tipo),
                                   **ficha(tipo)} for tipo in EDITABLES],
                    "pieza_id":ident,"modo_aula":self.modo}
        if n=="crear_pieza":
            from .creacion import resolver, crear_documento
            ident=a["pieza_id"]
            if ident not in self.reservas or any(d.Parametros.PiezaId==ident for d in self.docs()):
                raise ErrorOrden("datos_incoherentes","UUID ocupado o sin reserva. Consulta listar_piezas o pide un UUID nuevo a listar_plantillas.")
            valores,supuestos=resolver(a,self.modo)
            datos=crear_documento(ident,valores,supuestos,a)
            del self.reservas[ident]
            return datos
        if n=="estado_conexion":
            activa=self.activa()
            return {"conectado":True,"modo_aula":self.modo,"pieza_activa":activa.Parametros.PiezaId if activa else None}
        if n=="listar_piezas":
            activa=self.activa()
            return {"piezas":[{"pieza_id":d.Parametros.PiezaId,"cad":"freecad","nombre":d.Label,
                               "activa":d==activa} for d in self.docs()]}
        ident=a["pieza_id"];doc=self.documento(ident);h=doc.Parametros
        tipo=getattr(h,"PlantillaContrato","placa")
        # Simular y describir no leen el CAD: el cambio manual se adopta en la siguiente orden que sí lo usa.
        if getattr(h,"TipoCotas","")!="solido_step" and n not in ("simular_cambio","describir_parametros"):adoptar_automaticamente(doc)
        if tipo in EDITABLES and tipo!="placa" and getattr(h,"TipoCotas","")!="solido_step":
            from .parametricas import ejecutar
            return ejecutar(self,n,a,doc,tipo)
        if getattr(h,"TipoCotas",None)=="solido_step":
            base={"pieza_id":ident,"cad":"freecad","nombre":doc.Label,"tipo":"solido_step",
                  "edicion_parametrica":False,"modo_aula":self.modo}
            if n=="describir_parametros":
                return {**base,"parametros":{},"mensaje":"Las cotas de este STEP se editan en Taller."}
            if n not in ("estado_pieza","medir","guardar"):
                raise ErrorOrden("regla_incumplida","Edita las cotas del sólido en Taller y vuelve a enviarlo.")
            base["medidas"]=medidas_step(h)
            if n=="guardar":
                self.guardar(doc,ident)
                base["archivo"]=doc.FileName
            return base
        v=json.loads(h.ContratoCotas);revision=int(h.RevisionCotas)
        if n not in ("simular_cambio","describir_parametros") and modelo.valores_actuales(doc,"placa")!=v:
            raise ErrorOrden("datos_incoherentes","Las cotas nativas han cambiado fuera del contrato. Usa Adoptar cambios de la hoja en FreeCAD.")
        base={"pieza_id":ident,"revision":revision}
        pila=json.loads(h.DeshacerCotas)
        if n=="describir_parametros":
            return {**base,"parametros":{k:{**LIMITES[key],"unidad":"unidad" if k in ("filas","columnas") else "mm"} for k,key in CAMPOS.items()},
                    **ficha("placa")}
        if n=="simular_cambio":
            cambios=a["cambios"];sup=a.get("supuestos",{})
            if not isinstance(cambios,dict) or not cambios:raise ErrorOrden("faltan_datos","Indica al menos una cota y su valor.")
            if set(cambios)-CAMPOS.keys() or not isinstance(sup,dict) or set(sup)-cambios.keys() or any(not isinstance(x,str) or not x.strip() for x in sup.values()):
                raise ErrorOrden("datos_incoherentes","Revisa los nombres de las cotas y las explicaciones de los supuestos.")
            if sup and self.modo=="preguntar":raise ErrorOrden("faltan_datos","Pide al alumno las cotas supuestas: "+", ".join(sup))
            nuevo=validar_placa({**v,**{CAMPOS[k]:val for k,val in cambios.items()}})
            sid=uuid_nuevo()
            if len(self.simulaciones)>=256:del self.simulaciones[next(iter(self.simulaciones))]
            self.simulaciones[sid]=(ident,revision,dict(v),nuevo,self.modo)
            return {**base,"simulacion_id":sid,"parametros":externos(nuevo),"supuestos":sup,"previsto":prevision(nuevo)}
        if n=="aplicar_cambio":
            sid=a["simulacion_id"];sim=self.simulaciones.get(sid)
            if not sim or sim[:3]!=(ident,revision,v) or sim[4]!=self.modo:
                raise ErrorOrden("datos_incoherentes","La simulación no corresponde a esta pieza y revisión. Vuelve a simular.")
            medidas=actualizar(doc,v,sim[3],pila+[v],{"herramienta":n,**a});del self.simulaciones[sid]
            return {**base,"revision":revision+1,"parametros":externos(sim[3]),"medidas":medidas,"simulacion_id":sid}
        if n=="deshacer":
            if revision!=a["revision"]:raise ErrorOrden("datos_incoherentes","Revisión desactualizada.")
            if not pila:raise ErrorOrden("faltan_datos","No hay cambios para deshacer en esta pieza.")
            nuevo=pila.pop();medidas=actualizar(doc,v,nuevo,pila,{"herramienta":n,**a})
            return {**base,"revision":revision+1,"parametros":externos(nuevo),"medidas":medidas}
        medidas=medir(doc,v)
        if n=="guardar":
            self.guardar(doc,ident)
            return {**base,"archivo":doc.FileName,"medidas":medidas}
        return {**base,"plantilla":"placa","parametros":externos(v),"medidas":medidas,"modo_aula":self.modo}
