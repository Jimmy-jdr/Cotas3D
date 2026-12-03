"""Contrato editable de arandela y caja térmica. El simulador es independiente del CAD."""
import json
import math
import uuid
from cotas3d_catalogo import ErrorOrden, PLANTILLAS_EDITABLES
from cotas3d_catalogo import REGENERABLES
from . import regenerador
from .contrato import SCHEMA, PARAM, validar_cotas, volumen, intervalos

def reglas(tipo):
    esquema=next(r for r in SCHEMA["oneOf"] if r["properties"]["id"]["const"]==tipo)
    return esquema["properties"]["values"]["properties"]

def describir(tipo):
    campos=PLANTILLAS_EDITABLES[tipo]
    limites=reglas(tipo)
    datos={k:{**limites[clave],**({"unidad":"mm"} if k.endswith("_mm") else ({"unidad":"grados"} if k=="angulo_grados" else {}))} for k,clave in campos.items()}
    if tipo=="termica":datos["grabado"]={"type":"string","enum":[""],"descripcion":"Grabado pendiente en el banco nativo."}
    return datos

def comprobar(tipo,v):
    for k,r in reglas(tipo).items():
        x=v[k]
        if r.get("type") in ("number","integer"):
            if type(x) not in (int,float) or not math.isfinite(x):
                raise ErrorOrden("datos_incoherentes","La cota "+k+" debe ser un número finito.")
            if not r["minimum"]<=x<=r["maximum"]:
                raise ErrorOrden("fuera_de_rango",f"{r.get('title',k)}: {x} fuera del intervalo {r['minimum']}–{r['maximum']}.")
        if "enum" in r and x not in r["enum"]:raise ErrorOrden("fuera_de_rango","Opción no admitida para "+k)
    try:
        cotas=validar_cotas(tipo,v)
        if tipo=="carcasa":cotas["Distribucion"]=v["Distribucion"]
        return cotas
    except ValueError as exc:raise ErrorOrden("regla_incumplida",str(exc))

def previsto(tipo,v):
    if tipo in REGENERABLES:return regenerador.prevision(tipo,v)
    if tipo!="termica":
        if tipo in ("arandela","casquillo"):
            dims=[v["outer"],v["outer"],v["height"]]
        elif tipo=="hex":
            dims=[v["flat"],2*v["flat"]/math.sqrt(3),v["height"]]
        elif tipo in ("viga","organizador"):
            dims=[v["length"],v["width"],v["height"]]
        elif tipo=="puente":
            dims=[v["span"]+8+v["height"]*math.tan(math.radians(v["angle"])),10,v["height"]+4]
        elif tipo=="abrazadera":
            radio=v["tube"]/2+v["gap"];exterior=radio+v["wall"]
            dims=[2*exterior,exterior+math.sqrt(exterior**2-(.55*radio)**2),v["width"]]
        else:
            raise ValueError("Plantilla sin previsión.")
        datos={"envolvente_mm":dims,"solidos":1,"cuerpos_mm":[dims],"volumen_mm3":volumen(tipo,v)}
        if tipo=="organizador":
            datos["compartimentos"]=len(list(intervalos(v,"length","cols")))*len(list(intervalos(v,"width","rows")))
        return datos
    t,g=v["wall"],v["gap"]
    w=4*t+v["boardL"]+8+v["air"]+v["sensorW"]+15
    d=max(v["boardW"],v["sensorL"])+18+2*t
    h=max(3*t+v["stand"]+v["boardH"]+6,t+v["sensorH"]+8,24)
    oreja=8.5 if v["mount"]=="Orejetas" else 0
    return {"envolvente_mm":[w,3*d+19-t-g+oreja,h],"solidos":3,"cuerpos_mm":[
        [w,d+2*oreja,h],[w,d,t+(6.6 if v["fasten"]=="A presión" else 0)],
        [v["boardL"]+8-2*g,d-2*(t+g),t+2-g]]}

def medir(doc,tipo,v):
    from . import modelo
    if tipo in REGENERABLES:
        if not hasattr(doc.Cuerpo,"Hoja"):raise ErrorOrden("datos_incoherentes","Envía el diseño desde Taller o ábrelo con Importar diseño para edición IA.")
        if "Invalid" in doc.Cuerpo.State or doc.Cuerpo.HuellaContrato!=regenerador.huella(modelo.valores_actuales(doc,tipo)):
            raise ErrorOrden("regeneracion_fallida","La última regeneración no corresponde a las cotas actuales.")
        return regenerador.verificar(doc.Cuerpo.Shape,tipo,v)
    modelo.verificar(doc,tipo,v)
    partes=[];cajas=[]
    for body in doc.findObjects("PartDesign::Body"):
        forma=body.Shape
        b=forma.BoundBox
        cajas.append(([b.XMin,b.YMin,b.ZMin],[b.XMax,b.YMax,b.ZMax]))
        partes.append({"nombre":body.Label,"envolvente_mm":[b.XLength,b.YLength,b.ZLength],"volumen_mm3":forma.Volume})
    esperado=previsto(tipo,v)
    if len(partes)!=esperado["solidos"]:raise ErrorOrden("regeneracion_fallida","Número inesperado de cuerpos.")
    total=[max(hi[i] for _,hi in cajas)-min(lo[i] for lo,_ in cajas) for i in range(3)]
    for real,pred in zip([total]+[p["envolvente_mm"] for p in partes],[esperado["envolvente_mm"]]+esperado["cuerpos_mm"]):
        if any(abs(a-b)>.01 for a,b in zip(real,pred)):
            raise ErrorOrden("regeneracion_fallida",f"El B-rep mide {real} y se esperaba {pred} mm.")
    resultado={"envolvente_mm":total,"cuerpos":partes,"solidos":len(partes),"volumen_mm3":sum(p["volumen_mm3"] for p in partes)}
    if tipo=="organizador":
        bolsillos=[o for o in doc.Cuerpo.Group if o.TypeId=="PartDesign::Pocket"]
        if len(bolsillos)!=esperado["compartimentos"]:
            raise ErrorOrden("regeneracion_fallida","Los vaciados nativos difieren de los compartimentos previstos.")
        resultado["compartimentos"]=len(bolsillos)
    return resultado

def aplicar(doc,tipo,v,historial,pila,orden):
    from . import modelo
    from .secciones import construir
    h=doc.Parametros
    doc.UndoMode=1
    doc.openTransaction("Cotas3D · Regenerar "+tipo)
    try:
        if tipo in ("termica","organizador"):
            cuerpos=doc.findObjects("PartDesign::Body")
            if len(cuerpos)!=(3 if tipo=="termica" else 1):raise ValueError("El número de cuerpos nativos ha cambiado.")
            # Se conserva la identidad de cada cuerpo. El patrón de rejilla puede cambiar de topología.
            if [[o.Name for o in body.Group] for body in cuerpos]!=json.loads(h.OperacionesCotas):
                raise ValueError("El árbol nativo ha cambiado fuera del contrato.")
            for body in cuerpos:
                grupo=list(body.Group)
                nombres={o.Name for o in grupo}|{body.Name}
                if any(dep.Name not in nombres for o in grupo for dep in o.InList):
                    raise ValueError("Hay operaciones externas que dependen de la geometría.")
                if tipo=="organizador":
                    permitidos={doc.Base.Name,doc.Perfil.Name}
                    for obj in grupo:
                        if obj.TypeId=="PartDesign::Pocket" and obj.Name.startswith("Vaciado"):
                            referencia=obj.Profile
                            perfil=referencia[0] if isinstance(referencia,(tuple,list)) else referencia
                            if perfil and perfil.Name.startswith("Compartimento"):
                                permitidos.update((obj.Name,perfil.Name))
                    if permitidos!={o.Name for o in grupo}:
                        raise ValueError("Hay operaciones ajenas al organizador que deben conservarse.")
                borrar=[o.Name for o in grupo if tipo=="termica" or o.Name not in (doc.Base.Name,doc.Perfil.Name)]
                if tipo=="organizador":body.Tip=doc.Base
                for nombre in reversed(borrar):doc.removeObject(nombre)
        antes=json.loads(h.ContratoCotas)
        for k,x in v.items():
            if x==antes[k]:continue
            alias=PARAM[k] if not isinstance(x,str) else "Opcion"+k
            unidad="" if k in ("cols","rows","count","teeth","mate") else (" deg" if k=="angle" else " mm")
            h.set(h.getCellFromAlias(alias),("'"+x) if isinstance(x,str) else str(x)+unidad)
        doc.recompute()
        if tipo=="termica":
            construir(doc,tipo,v,cuerpos)
        if tipo=="organizador":
            body=cuerpos[0]
            body.Tip=modelo.vaciar_organizador(doc,body,v,doc.Base)
            doc.recompute()
            if modelo.App.GuiUp:
                for obj in body.Group:obj.ViewObject.Visibility=(obj==body.Tip)
        if tipo in ("termica","organizador"):
            h.OperacionesCotas=json.dumps([[o.Name for o in body.Group] for body in cuerpos])
        if modelo.valores_actuales(doc,tipo)!=v:raise ValueError("La hoja nativa difiere del contrato.")
        medidas=medir(doc,tipo,v)
        h.ContratoCotas=json.dumps(v)
        h.RevisionCotas=str(int(h.RevisionCotas)+1)
        h.DeshacerCotas=json.dumps(pila)
        historial.append({"peticion":orden,"antes":antes,"aplicado":v,"medidas":medidas,"revision":int(h.RevisionCotas)})
        h.HistorialCotas=json.dumps(historial,ensure_ascii=False)
        doc.recompute()
        doc.commitTransaction()
        return medidas
    except Exception as exc:
        doc.abortTransaction()
        doc.recompute()
        raise ErrorOrden("regeneracion_fallida","No se aplicó el cambio. "+str(exc))

def ejecutar(motor,n,a,doc,tipo):
    from . import modelo
    h=doc.Parametros;ident=a["pieza_id"];revision=int(h.RevisionCotas)
    v=json.loads(h.ContratoCotas)
    campos=PLANTILLAS_EDITABLES[tipo]
    base={"pieza_id":ident,"revision":revision,"plantilla":tipo,"modo_aula":motor.modo}
    if n=="describir_parametros":
        reglas_tipo={"caja":["Los postes deben caber dentro de la caja y dejar espacio sobre el fondo. La ventana debe conservar las paredes."],
                     "engranaje":["El mínimo de dientes depende del ángulo de presión. El eje y su alojamiento deben caber dentro del círculo de pie."],
                     "garita":["El paso vertical debe superar el espesor de plato más el desnivel más 0,8 mm."],
                     "llavero":["Inscripción de 1 a 12 letras, cifras, espacios o guiones con algún carácter visible. El grabado debe ser menos profundo que el espesor."],
                     "carcasa":["Se conserva la disposición original de los componentes al editar las cotas."],
                     "arandela":["Taladro menor que diámetro exterior."],"casquillo":["Taladro menor que diámetro exterior."],
                     "hex":["Taladro menor que la distancia entre caras."],"organizador":["Filas y columnas enteras."],
                     "puente":["Ángulo entero en grados desde la vertical."],
                     "termica":["La ventana USB debe dejar al menos 0,8 mm sobre el fondo.","Usa grabado vacío para la reconstrucción nativa."]}
        return {**base,"parametros":describir(tipo),"reglas":reglas_tipo.get(tipo,[])}
    if n!="simular_cambio" and modelo.valores_actuales(doc,tipo)!=v:raise ErrorOrden("datos_incoherentes","La hoja ha cambiado fuera del contrato.")
    if n=="simular_cambio":
        cambios=a["cambios"];sup=a.get("supuestos",{})
        if not isinstance(cambios,dict) or not cambios:raise ErrorOrden("faltan_datos","Indica qué cota quieres cambiar.")
        if set(cambios)-campos.keys() or not isinstance(sup,dict) or set(sup)-cambios.keys() or any(not isinstance(x,str) or not x.strip() for x in sup.values()):
            raise ErrorOrden("datos_incoherentes","Consulta describir_parametros y revisa los supuestos.")
        if sup and motor.modo=="preguntar":raise ErrorOrden("faltan_datos","El docente exige preguntar las cotas.")
        nuevo=comprobar(tipo,{**v,**{campos[k]:x for k,x in cambios.items()}})
        sid=str(uuid.uuid4())
        if len(motor.simulaciones)>=256:del motor.simulaciones[next(iter(motor.simulaciones))]
        motor.simulaciones[sid]=(ident,revision,v,nuevo,motor.modo)
        return {**base,"simulacion_id":sid,"previsto":previsto(tipo,nuevo),"supuestos":sup,
                "parametros":{k:nuevo[key] for k,key in campos.items()}}
    if n in ("aplicar_cambio","deshacer"):
        pila=json.loads(h.DeshacerCotas)
        if n=="aplicar_cambio":
            sim=motor.simulaciones.get(a["simulacion_id"])
            if not sim or sim[:3]!=(ident,revision,v) or sim[4]!=motor.modo:raise ErrorOrden("datos_incoherentes","Vuelve a simular en esta pieza y revisión.")
            pila.append(v);nuevo=sim[3]
        else:
            if a["revision"]!=revision:raise ErrorOrden("datos_incoherentes","Revisión desactualizada.")
            if not pila:raise ErrorOrden("faltan_datos","No hay cambios para deshacer.")
            nuevo=pila.pop()
        medidas=aplicar(doc,tipo,nuevo,json.loads(h.HistorialCotas),pila,{"herramienta":n,**a})
        if n=="aplicar_cambio":del motor.simulaciones[a["simulacion_id"]]
        base["revision"]=int(h.RevisionCotas);v=nuevo
    else:
        medidas=medir(doc,tipo,v)
        if n=="guardar":
            motor.guardar(doc,ident)
            base["archivo"]=doc.FileName
    return {**base,"valores_taller":{k:x for k,x in v.items() if k!="Distribucion"},"parametros":{k:v[key] for k,key in campos.items()},"medidas":medidas}
