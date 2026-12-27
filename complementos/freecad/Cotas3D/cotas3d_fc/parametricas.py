"""Contrato editable de arandela y caja térmica. El simulador es independiente del CAD."""
from .medicion import envolvente
import json
import math
import uuid
from cotas3d_catalogo import ErrorOrden, PLANTILLAS_EDITABLES
from cotas3d_catalogo import NATIVAS
from . import regenerador, receta
from . import ventilacion
from .contrato import GRADOS, MOTIVO_ANGULO, SCHEMA, PARAM, ajustar, alturas_termica, completar, validar_cotas, volumen, intervalos

def reglas(tipo):
    esquema=next(r for r in SCHEMA["oneOf"] if r["properties"]["id"]["const"]==tipo)
    return esquema["properties"]["values"]["properties"]

def describir(tipo):
    campos=PLANTILLAS_EDITABLES[tipo]
    limites=reglas(tipo)
    datos={k:{**limites[clave],**({"unidad":"mm"} if k.endswith("_mm") else ({"unidad":"grados"} if k.endswith("_grados") else {}))} for k,clave in campos.items()}
    if tipo=="termica":datos["grabado"]={"type":"string","enum":[""],"descripcion":"Grabado pendiente en el banco nativo."}
    return datos

def comprobar(tipo,v):
    if tipo=="libre":
        try:return validar_cotas(tipo,v)
        except ValueError as exc:raise ErrorOrden("regla_incumplida",str(exc))
    for k,r in reglas(tipo).items():
        if k not in v:continue # Lo comprueba validar_cotas: solo pueden faltar las cotas nuevas.
        x=v[k]
        if r.get("type") in ("number","integer"):
            if type(x) not in (int,float) or not math.isfinite(x):
                raise ErrorOrden("datos_incoherentes","La cota "+k+" debe ser un número finito.")
            if not r["minimum"]<=x<=r["maximum"]:
                raise ErrorOrden("fuera_de_rango",f"{r.get('title',k)}: {x} fuera del intervalo {r['minimum']}–{r['maximum']}."+(" "+MOTIVO_ANGULO if k=="wallA" else ""))
        if "enum" in r and x not in r["enum"]:raise ErrorOrden("fuera_de_rango","Opción no admitida para "+k)
    try:
        cotas=validar_cotas(tipo,v)
        if tipo=="carcasa":cotas["Distribucion"]=v["Distribucion"]
        return cotas
    except ValueError as exc:raise ErrorOrden("regla_incumplida",str(exc))

def previsto(tipo,v):
    if tipo=="libre":
        from . import libre
        return libre.prevision(v)
    if tipo in NATIVAS:
        from .operaciones import prevision
        return prevision(tipo,v)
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
    h=alturas_termica(v)[1]
    oreja=8.5 if v["mount"]=="Orejetas" else 0
    return {"envolvente_mm":[w,3*d+19-t-g+oreja,h],"solidos":3,"cuerpos_mm":[
        [w,d+2*oreja,h],[w,d,t+(6.6 if v["fasten"]=="A presión" else 0)],
        [v["boardL"]+8-2*g,d-2*(t+g),t+2-g]]}

def medir(doc,tipo,v):
    from . import modelo
    # Los bloques creados con el banco 1.4.0 siguen regenerándose con Node.js.
    if hasattr(doc.Cuerpo,"Hoja"):
        if "Invalid" in doc.Cuerpo.State or doc.Cuerpo.HuellaContrato!=regenerador.huella(modelo.valores_actuales(doc,tipo)):
            raise ErrorOrden("regeneracion_fallida","La última regeneración no corresponde a las cotas actuales.")
        return receta.completar(doc,regenerador.verificar(doc.Cuerpo.Shape,tipo,v))
    from .adaptador import receta_intacta
    receta_intacta(doc,tipo,v)
    if tipo=="libre":
        from . import libre
        forma=receta.forma(doc,doc.Cuerpo);b=envolvente(forma);dims=[b.XLength,b.YLength,b.ZLength]
        resultado={"envolvente_mm":dims,"cuerpos":[{"nombre":doc.Cuerpo.Label,"envolvente_mm":dims,"volumen_mm3":forma.Volume}],
                   "solidos":len(forma.Solids),"volumen_mm3":forma.Volume}
        cambios=libre.cambios_de_forma(doc,v,forma)
        if cambios:resultado["operaciones_modificadas"]=cambios
        return receta.completar(doc,resultado)
    partes=[];cajas=[]
    for body in receta.cuerpos(doc):
        forma=receta.forma(doc,body)
        b=envolvente(forma)
        cajas.append(([b.XMin,b.YMin,b.ZMin],[b.XMax,b.YMax,b.ZMax]))
        partes.append({"nombre":body.Label,"envolvente_mm":[b.XLength,b.YLength,b.ZLength],"volumen_mm3":forma.Volume})
    esperado=previsto(tipo,v)
    if len(partes)!=esperado["solidos"]:raise ErrorOrden("regeneracion_fallida","Número inesperado de cuerpos.")
    total=[max(hi[i] for _,hi in cajas)-min(lo[i] for lo,_ in cajas) for i in range(3)]
    for real,pred in zip([total]+[p["envolvente_mm"] for p in partes],[esperado["envolvente_mm"]]+esperado["cuerpos_mm"]):
        if any(abs(a-b)>.01 for a,b in zip(real,pred)):
            raise ErrorOrden("regeneracion_fallida",f"El B-rep mide {real} y se esperaba {pred} mm.")
    volumen=sum(p["volumen_mm3"] for p in partes)
    if tipo in NATIVAS and abs(volumen-esperado["volumen_mm3"])>max(.01,esperado["volumen_mm3"]*1e-5):
        raise ErrorOrden("regeneracion_fallida",f"El B-rep tiene {volumen} mm³ y se esperaban {esperado['volumen_mm3']} mm³.")
    resultado={"envolvente_mm":total,"cuerpos":partes,"solidos":len(partes),"volumen_mm3":sum(p["volumen_mm3"] for p in partes)}
    if tipo=="organizador":
        bolsillos=[o for o in receta.operaciones(doc,doc.Cuerpo) if o.TypeId=="PartDesign::Pocket"]
        if len(bolsillos)!=esperado["compartimentos"]:
            raise ErrorOrden("regeneracion_fallida","Los vaciados nativos difieren de los compartimentos previstos.")
        resultado["compartimentos"]=len(bolsillos)
    return receta.completar(doc,resultado)

def firma(ops,v):
    """Texto de las operaciones con sus expresiones y qué coordenadas valen cero, que se dibujan sobre los ejes.
    Si no cambia, basta con recalcular la hoja."""
    from .operaciones import Cota
    return ops,[Cota(x,v,'').n==0 for op in ops for punto in op[5] for x in punto]

def compartimentos(v):
    return [[(a,b) for _,_,a,b in intervalos(v,eje,n)] for eje,n in (("length","cols"),("width","rows"))]

def rehacer_cuerpos(doc,tipo,antes,v,cuerpos,ajenas):
    """Rehace solo los cuerpos cuyas operaciones cambian; añade o quita los que tocan (platos de la garita)."""
    from . import modelo
    from .operaciones import plan, plan_local
    from .secciones import construir_cuerpo, nuevo_cuerpo, situar_cuerpo
    viejos=plan_local(tipo,antes);nuevos=plan_local(tipo,v)
    if len(cuerpos)!=len(viejos):raise ValueError("El número de cuerpos nativos ha cambiado.")
    conocidos={nombre:(body,ops,origen) for body,(nombre,ops,origen) in zip(cuerpos,viejos)}
    sobran=[body for nombre,(body,_,_) in conocidos.items() if nombre not in {n for n,_,_ in nuevos}]
    if sobran:receta.retirar(doc,sobran,ajenas)
    lista=[]
    for (nombre,ops,origen),(_,globales) in zip(nuevos,plan(tipo,v)):
        if nombre not in conocidos:
            body=nuevo_cuerpo(doc,tipo,nombre)
            situar_cuerpo(body,origen,v)
            construir_cuerpo(doc,v,ops,body)
        else:
            body,ops_antes,origen_antes=conocidos[nombre]
            # Los cuerpos anteriores a esta versión tienen el origen de la placa de impresión dentro de sus croquis.
            local=origen==('0','0') or hasattr(body,"OrigenX")
            if local and origen!=origen_antes:situar_cuerpo(body,origen,v)
            if firma(ops_antes,antes)!=firma(ops,v):
                receta.rehacer(doc,body,receta.operaciones(doc,body),lambda:construir_cuerpo(doc,v,ops if local else globales,body))
                if modelo.App.GuiUp:receta.mostrar_final(body)
        lista.append(body)
    receta.registrar(doc,ajenas,lista)

def anadir_fila(h,k,alias):
    """Fila para una cota nueva en la hoja de un documento anterior."""
    fila=str(1+max(int("".join(c for c in celda if c.isdigit())) for celda in h.getUsedCells()))
    h.set("A"+fila,PARAM.get(k,k+" (opción de importación)"))
    h.set("B"+fila,"0") # Una celda vacía no admite nombre.
    h.setAlias("B"+fila,alias)

def aplicar(doc,tipo,v,historial,pila,orden):
    from . import modelo
    from .operaciones import AMPLIADAS, plan_local
    h=doc.Parametros
    doc.UndoMode=1
    from .adaptador import ADOPTAR
    doc.openTransaction(ADOPTAR if orden.get("herramienta")=="adoptar_hoja" else "Cotas3D · Regenerar "+tipo)
    try:
        antes=json.loads(h.ContratoCotas)
        if tipo=="libre":
            from . import libre
            previas=libre.podar(doc,antes)
        rotas={o.Name for o in receta.rotas(doc)}
        cuerpos=receta.cuerpos(doc)
        ajenas=[o for body in cuerpos for o in receta.propias(doc,body)]
        # La receta solo se rehace si cambian sus operaciones y no solo sus cotas.
        # Los bloques creados por el banco 1.4.0 no tienen cuerpos: se regeneran solos al cambiar la hoja.
        if tipo=="libre":
            if orden.get("herramienta")!="adoptar_hoja":libre.actualizar_hoja(h,antes,v)
            else:
                libre.ordenar_hoja(h,v);h.recompute()
                libre.actualizar_hoja(h,libre.leer_hoja(h),v) # Lo que se ha borrado en el árbol sigue en la hoja.
            h.recompute()
            libre.actualizar(doc,previas,v,ajenas)
            libre.limpiar_hoja(h,v)
            rehacer=False
        elif tipo in AMPLIADAS and cuerpos:
            partes=lambda x:[(nombre,firma(ops,x),origen) for nombre,ops,origen in plan_local(tipo,x)]
            rehacer=partes(antes)!=partes(v)
        else:rehacer=tipo=="organizador" and (not ajenas or compartimentos(antes)!=compartimentos(v))
        for k,x in v.items() if tipo!="libre" else ():
            if x==antes.get(k) or orden.get("herramienta")=="adoptar_hoja":continue
            alias=PARAM[k] if not isinstance(x,str) else "Opcion"+k
            if not h.getCellFromAlias(alias):anadir_fila(h,k,alias)
            unidad="" if k in ("cols","rows","count","teeth","mate") else (" deg" if k in GRADOS else " mm")
            h.set(h.getCellFromAlias(alias),("'"+x) if isinstance(x,str) else "="+str(x)+unidad)
        # Antes de rehacer basta con la hoja: las operaciones antiguas se van a sustituir.
        h.recompute() if rehacer else doc.recompute()
        if rehacer:
            if tipo=="organizador":
                body=doc.Cuerpo
                borrar=[o for o in receta.operaciones(doc,body) if o not in (doc.Perfil,doc.Base)]
                receta.rehacer(doc,body,borrar,lambda:modelo.vaciar_organizador(doc,body,v,doc.Base))
                if modelo.App.GuiUp:receta.mostrar_final(body)
                receta.registrar(doc,ajenas)
            else:rehacer_cuerpos(doc,tipo,antes,v,cuerpos,ajenas)
            doc.recompute()
        receta.comprobar_propias(doc,rotas)
        if modelo.valores_actuales(doc,tipo)!=v:raise ValueError("La hoja nativa difiere del contrato.")
        medidas=medir(doc,tipo,v)
        h.ContratoCotas=json.dumps(v)
        h.RevisionCotas=str(int(h.RevisionCotas)+1)
        h.DeshacerCotas=json.dumps(pila)
        historial.append({"peticion":orden,"antes":antes,"aplicado":v,"medidas":medidas,"revision":int(h.RevisionCotas)})
        if "origen" in orden:historial[-1]["origen"]=orden["origen"]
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
    campos=PLANTILLAS_EDITABLES.get(tipo,{})
    if tipo=="libre":from . import libre_ordenes
    externos=lambda x:libre_ordenes.externo(x) if tipo=="libre" else {k:completar(tipo,x)[key] for k,key in campos.items()}
    base={"pieza_id":ident,"revision":revision,"plantilla":tipo,"modo_aula":motor.modo}
    if n=="describir_parametros":
        from .orientaciones import ficha
        if tipo=="libre":return {**base,"parametros":libre_ordenes.describir(v),"catalogo":libre_ordenes.catalogo(v["base"]),**ficha(tipo)}
        return {**base,"parametros":describir(tipo),**ficha(tipo)}
    if n!="simular_cambio" and modelo.valores_actuales(doc,tipo)!=v:raise ErrorOrden("datos_incoherentes","La hoja ha cambiado fuera del contrato. Usa Adoptar cambios de la hoja en FreeCAD.")
    if n=="simular_cambio":
        cambios=a["cambios"];sup=a.get("supuestos",{})
        if not isinstance(cambios,dict) or not cambios:raise ErrorOrden("faltan_datos","Indica qué cota quieres cambiar.")
        # Taller envía entera una «Pieza nueva»; Claude, solo lo que cambia.
        if tipo=="libre":
            if set(cambios)=={"pieza"}:nuevo=comprobar(tipo,completar(tipo,comprobar(tipo,cambios["pieza"])));sup={}
            else:nuevo,sup=libre_ordenes.cambiar(completar(tipo,v),cambios,sup,motor.modo)
            nuevo=ajustar(tipo,v,nuevo)
        elif set(cambios)-campos.keys() or not isinstance(sup,dict) or set(sup)-cambios.keys() or any(not isinstance(x,str) or not x.strip() for x in sup.values()):
            raise ErrorOrden("datos_incoherentes","Consulta describir_parametros y revisa los supuestos.")
        elif sup and motor.modo=="preguntar":raise ErrorOrden("faltan_datos","El docente exige preguntar las cotas.")
        else:nuevo=ajustar(tipo,v,comprobar(tipo,{**completar(tipo,v),**{campos[k]:x for k,x in cambios.items()}}))
        sid=str(uuid.uuid4())
        if len(motor.simulaciones)>=256:del motor.simulaciones[next(iter(motor.simulaciones))]
        motor.simulaciones[sid]=(ident,revision,v,nuevo,motor.modo)
        return {**base,"simulacion_id":sid,"previsto":previsto(tipo,nuevo),"supuestos":sup,
                "parametros":externos(nuevo)}
    if n in ("aplicar_cambio","deshacer"):
        pila=json.loads(h.DeshacerCotas)
        if n=="aplicar_cambio":
            sim=motor.simulaciones.get(a["simulacion_id"])
            if not sim or sim[:3]!=(ident,revision,v) or sim[4]!=motor.modo:raise ErrorOrden("datos_incoherentes","Vuelve a simular en esta pieza y revisión.")
            pila.append(v);nuevo=sim[3]
        else:
            if a["revision"]!=revision:raise ErrorOrden("datos_incoherentes","Revisión desactualizada.")
            if not pila:raise ErrorOrden("faltan_datos","No hay cambios para deshacer.")
            nuevo=ajustar(tipo,v,pila.pop())
        medidas=aplicar(doc,tipo,nuevo,json.loads(h.HistorialCotas),pila,{"herramienta":n,**a})
        if n=="aplicar_cambio":del motor.simulaciones[a["simulacion_id"]]
        base["revision"]=int(h.RevisionCotas);v=nuevo
    else:
        medidas=medir(doc,tipo,v)
        if n=="guardar":
            motor.guardar(doc,ident)
            base["archivo"]=doc.FileName
    aire=ventilacion.paso_aire(tipo,v)
    if aire:base["paso_aire_mm2"]=round(aire,1)
    return {**base,"valores_taller":{k:x for k,x in completar(tipo,v).items() if k!="Distribucion"},"parametros":externos(v),"medidas":medidas}
