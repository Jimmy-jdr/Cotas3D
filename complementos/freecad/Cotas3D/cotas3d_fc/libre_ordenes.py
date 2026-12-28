"""Órdenes de Claude sobre una «Pieza nueva»: nombres legibles, datos que faltan y supuestos.

Claude envía la base, sus cotas y una lista de operaciones. Aquí se pasan a las cotas sueltas de libre.py, que las comprueba
con las reglas del Taller. No necesita FreeCAD."""
from cotas3d_catalogo import ErrorOrden, LIBRE_BASE, LIBRE_OPERACION
from . import libre

CATALOGO=libre.CATALOGO
FUERA={**{x:k for k,x in LIBRE_BASE.items()},"base":"base"}
FUERA_OP={x:k for k,x in LIBRE_OPERACION.items()}
# Lo que nadie ha pedido no se añade ni se pregunta.
NEUTRAS=("ang","corner","top","bottom","inner","seat","bore","shape","cols","rows","tw","tt","hook","gap")
SOLO_SI={"d":{"Saliente":"forma = Cilíndrico"},"w":{"Saliente":"forma = Rectangular","Rejilla":"dibujo distinto de Texto"},"l":{"Saliente":"forma = Rectangular","Rejilla":"dibujo distinto de Texto"},
    "opening":"dibujo distinto de Texto","bar":"dibujo distinto de Texto","ang":"dibujo = Ranuras y sentido = A lo largo de Y","text":{"Rejilla":"dibujo = Texto"},"size":{"Rejilla":"dibujo = Texto"},
    "bd":"interior = Con taladro","end":{"Saliente":"interior = Con taladro"},"depth":"fondo = Ciego","sink":"boca distinta de Sin avellanar",
    "x":"colocacion = Desde los bordes o Desde el centro","y":"colocacion = Desde los bordes o Desde el centro",
    "margin":"colocacion = En las esquinas","pcd":"colocacion = En círculo","count":"colocacion = En círculo",
    "cols":"colocacion = Centrado o Desde…","rows":"colocacion = Centrado o Desde…","px":"columnas > 1","py":"filas > 1","dir":"dibujo = Ranuras"}
GRUESAS=("Placa","Cilindro","Hexágono")

def _incoherente(texto):return ErrorOrden("datos_incoherentes",texto)

def _solo_si(tipo,corta):
    regla=SOLO_SI.get(corta)
    if corta[-1]=="R":return FUERA[corta[:-1]]+" distinto de Sin borde"
    return regla.get(tipo) if isinstance(regla,dict) else regla

def nombre(clave):
    """Nombre de una cota en las órdenes: largo_mm u operaciones[2].diametro_mm."""
    m=libre.CLAVE.fullmatch(clave)
    return "operaciones["+m.group(1)+"]."+FUERA_OP[m.group(2)] if m else FUERA[clave]

def _regla(p,tipo=None):
    r={"type":"string","enum":p["choices"]} if "choices" in p else {"type":"string","maxLength":12} if "min" not in p else \
        {"type":"integer" if p["step"]==1 else "number","minimum":p["min"],"maximum":p["max"],"default":p["value"]}
    condicion=_solo_si(tipo,p["id"])
    if condicion:r["solo_si"]=condicion
    if p.get("help"):r["description"]=p["help"]
    return r

def _medida(forma):
    if not forma:return "0"
    return " + ".join((FUERA[k] if x==1 else "%g × %s"%(round(x,3),FUERA[k])) for k,x in forma.items()).replace("+ -1 × ","− ").replace("+ -","− ")

def _eje(u):
    for i,letra in enumerate("XYZ"):
        if abs(abs(u[i])-1)<1e-9:return ("+" if u[i]>0 else "-")+letra
    return "(%s)"%", ".join("%g"%round(x,3) for x in u)

def _caras(base):
    caras={}
    for n,c in CATALOGO["caras"][base].items():
        d={"x_hacia":_eje(c["u"]),"y_hacia":_eje(c["v"])}
        if "rect" in c:d.update(x_mm="de %s a %s"%(_medida(c["rect"][0]),_medida(c["rect"][2])),y_mm="de %s a %s"%(_medida(c["rect"][1]),_medida(c["rect"][3])))
        else:d["origen"]="centro de la cara"
        d["fondo"]=_medida(c["fondo"]);caras[n]=d
    return caras

def catalogo(base=None):
    """Bases, operaciones, caras y límites para listar_plantillas y describir_parametros."""
    bases=[base] if base else list(CATALOGO["bases"])
    return {"base":{"type":"string","enum":list(CATALOGO["bases"])},
        "bases":{b:{FUERA[p["id"]]:_regla(p) for p in CATALOGO["bases"][b]} for b in bases},
        "caras":{b:_caras(b) for b in bases},
        "colocaciones":{"caras rectangulares":libre.lugares("Placa","Taladro","Superior"),"caras redondas o hexagonales":libre.lugares("Cilindro","Taladro","Superior"),
            "excepciones":"En las esquinas no vale para Rejilla, Texto ni Pestaña. En círculo solo vale para Taladro. Pestaña solo va en caras horizontales: "+", ".join(sorted({c for b in CATALOGO["caras"] for c in libre.caras(b,"Pestaña")}))+". Su posición es el borde de la placa que sujeta."},
        "operaciones":{t:{FUERA_OP[p["id"]]:_regla(p,t) for p in lista if p["id"] not in ("face","place")} for t,lista in CATALOGO["operaciones"].items()},
        "maximos":{"operaciones":CATALOGO["maxOperaciones"],"formas_repetidas":CATALOGO["maxAgujeros"]}}

def externo(v):
    """La pieza con los nombres de Claude. Solo salen las cotas que cuentan con las opciones elegidas."""
    v=libre.completar(v)
    d={"base":v["base"],**{FUERA[p["id"]]:v[p["id"]] for p in CATALOGO["bases"][v["base"]] if libre.interviene(v,p["id"])}}
    d["operaciones"]=[{"operacion":n,"tipo":v["op%d_type"%n],**{FUERA_OP[p["id"]]:v["op%d_%s"%(n,p["id"])]
        for p in CATALOGO["operaciones"][v["op%d_type"%n]] if libre.interviene(v,"op%d_%s"%(n,p["id"]))}} for n in libre.numeros(v)]
    return d

def describir(v):
    """Valor, límites y celda de la hoja Parametros de cada cota que cuenta."""
    escritas=set(v);v=libre.completar(v)
    d={};operaciones={n:{"operacion":n,"tipo":v["op%d_type"%n],"campos":{}} for n in libre.numeros(v)}
    for clave,p in libre.parametros(v):
        if not libre.interviene(v,clave):continue
        m=libre.CLAVE.fullmatch(clave)
        r={"valor":v[clave],**({"enum":p["choices"]} if "choices" in p else {"minimum":p["min"],"maximum":p["max"]} if "min" in p else {}),**({"celda":libre.alias(clave)} if clave in escritas else {})}
        if m:operaciones[int(m.group(1))]["campos"][FUERA_OP[m.group(2)]]=r
        else:d[FUERA[clave]]=r
    return {**d,"operaciones":list(operaciones.values())}

def _partida(v):
    """Valores del catálogo para cada cota de la base y de las operaciones de v."""
    d={}
    for clave,p in libre.parametros(v):
        m=libre.CLAVE.fullmatch(clave);corta=m.group(2) if m else clave
        d[clave]=p["choices"][0] if corta in ("face","place","type") else v["base"] if clave=="base" else p["value"]
    return d

def resumida(v):
    """Lo que el enlace a Taller necesita: el resto lo pone Taller con sus valores de partida."""
    partida={clave:p.get("value") for clave,p in libre.parametros(v)}
    cara=next(iter(CATALOGO["caras"][v["base"]]))
    return {k:x for k,x in v.items() if k=="base" or k.endswith("_type") or x!=(cara if k.endswith("_face") else partida[k])}

def _explicaciones(sup,enviadas,donde):
    if not isinstance(sup,dict) or set(sup)-set(enviadas) or any(not isinstance(x,str) or not x.strip() for x in sup.values()):
        raise _incoherente("Explica cada supuesto"+donde+" con el nombre de una cota enviada.")
    return sup

def _operacion(antes,o,n,quien):
    """Cotas enviadas de una operación, con sus nombres internos."""
    tipo=antes["op%d_type"%n] if "op%d_type"%n in antes else o.get("tipo")
    if not isinstance(tipo,str) or tipo not in CATALOGO["operaciones"]:
        raise _incoherente(quien+": indica en tipo "+", ".join(CATALOGO["operaciones"])+".")
    if o.get("tipo",tipo)!=tipo:raise _incoherente(quien+" es de tipo "+tipo+". Para cambiar el tipo, quita esa operación y añade otra.")
    validas=["tipo"]+[FUERA_OP[p["id"]] for p in CATALOGO["operaciones"][tipo]]
    sobran=[k for k in o if k not in validas and k not in ("operacion","supuestos")]
    if sobran:raise _incoherente(quien+": "+", ".join(map(str,sobran))+" no es una cota de "+tipo+". Usa: "+", ".join(validas[1:])+".")
    return {"op%d_%s"%(n,LIBRE_OPERACION[k]):x for k,x in {**o,"tipo":tipo}.items() if k in validas}

def _resolver(antes,cambios,sup,modo):
    if not isinstance(cambios,dict):raise _incoherente("Revisa los nombres de los parámetros de la pieza.")
    base=cambios.get("base",antes.get("base"))
    if base is None:raise ErrorOrden("faltan_datos","Indica o confirma: base ("+", ".join(CATALOGO["bases"])+").")
    if not isinstance(base,str) or base not in CATALOGO["bases"]:raise _incoherente("Elige una base: "+", ".join(CATALOGO["bases"])+".")
    propias=[FUERA[p["id"]] for p in CATALOGO["bases"][base]]
    sobran=[k for k in cambios if k not in propias and k not in ("base","operaciones")]
    if sobran:raise _incoherente(", ".join(map(str,sobran))+" no es una cota de la base "+base+". Usa: "+", ".join(propias)+" y operaciones.")
    supuestos=dict(_explicaciones(sup,[k for k in cambios if k!="operaciones"],""))
    enviado={"base":base,**{LIBRE_BASE[k]:x for k,x in cambios.items() if k in LIBRE_BASE}}
    # Operaciones: las que se editan o se quitan llevan su número; las nuevas toman el siguiente.
    lista=cambios.get("operaciones",[])
    if not isinstance(lista,list) or any(not isinstance(o,dict) for o in lista):raise _incoherente("operaciones debe ser una lista de operaciones.")
    numeros=libre.numeros(antes);ultimo=max(numeros or [0]);vistas=set();quitadas=set()
    for o in lista:
        if "operacion" in o:
            n=o["operacion"]
            if not antes:raise _incoherente("Al crear la pieza no se indica operacion: se numeran por su orden en la lista.")
            if type(n) is not int or n not in numeros:
                raise _incoherente("La pieza no tiene la operación "+str(n)[:20]+". Tiene: "+(", ".join(libre.titulo(antes,x) for x in numeros) or "ninguna")+".")
            if n in vistas:raise _incoherente("La operación "+str(n)+" aparece dos veces en la lista.")
            vistas.add(n)
            if "quitar" in o:
                if o["quitar"] is not True or set(o)!={"operacion","quitar"}:raise _incoherente("Para quitar la operación "+str(n)+" envía solo operacion y quitar = true.")
                quitadas.add(n);continue
            if not set(o)-{"operacion","supuestos"}:raise _incoherente("Indica qué cambia en la operación "+str(n)+".")
        else:
            if "quitar" in o:raise _incoherente("Indica en operacion el número de la que se quita.")
            ultimo+=1;n=ultimo
        enviado.update(_operacion(antes,o,n,"operaciones["+str(n)+"]"))
        for k,x in _explicaciones(o.get("supuestos",{}),[k for k in o if k in LIBRE_OPERACION]," de operaciones["+str(n)+"]").items():supuestos["operaciones[%d].%s"%(n,k)]=x
    # Lo que sigue valiendo de la pieza anterior.
    previo={k:x for k,x in antes.items() if not any(k.startswith("op%d_"%n) for n in quitadas)}
    if antes and antes["base"]!=base and not (base in GRUESAS and antes["base"] in GRUESAS):previo.pop("height",None)
    v={**previo,**enviado}
    for n in libre.numeros(v):
        cara,lugar="op%d_face"%n,"op%d_place"%n
        if cara not in enviado and v.get(cara) not in libre.caras(base,v["op%d_type"%n]):v.pop(cara,None);previo.pop(cara,None)
        if lugar not in enviado and v.get(lugar) not in libre.lugares(base,v["op%d_type"%n],v.get(cara,next(iter(CATALOGO["caras"][base])))):v.pop(lugar,None);previo.pop(lugar,None)
    partida=_partida(v)
    v={k:v.get(k,x) for k,x in partida.items()}
    # Una opción mal escrita no puede decidir qué cotas cuentan: se avisa antes.
    try:
        for k,p in libre.parametros(v):
            if "choices" in p:libre.comprobar_opcion(p,v[k])
    except ValueError as exc:raise ErrorOrden("regla_incumplida",str(exc))
    for n in libre.numeros(v):
        k="op%d_dir"%n
        if v.get(k)=="A lo largo de X" and libre.es_pared(base,v["op%d_face"%n]) and (antes.get(k)!=v[k] or antes.get("op%d_face"%n)!=v["op%d_face"%n]):
            raise ErrorOrden("regla_incumplida",libre.titulo(v,n)+". "+CATALOGO["motivoAngulo"]+" Usa sentido = A lo largo de Y y angulo_ranuras_grados de -45 a 45.")
    pendientes=[]
    for k in v:
        corta=k.rpartition("_")[2];cuenta=libre.interviene(v,k)
        if k in enviado:
            if not cuenta and isinstance(partida[k],(int,float)) and enviado[k]!=partida[k] and enviado[k]!=antes.get(k):
                m=libre.CLAVE.fullmatch(k)
                raise _incoherente(nombre(k)+" no se usa con las opciones elegidas. Solo cuenta si "+(_solo_si(v["op%s_type"%m.group(1)] if m else None,corta) or "la opción correspondiente está activa")+".")
        elif cuenta and corta not in NEUTRAS and not (k in previo and libre.interviene(antes,k)):pendientes.append(k)
    if modo=="preguntar" and (pendientes or supuestos):
        raise ErrorOrden("faltan_datos","Indica o confirma: "+", ".join([nombre(k) for k in pendientes]+list(supuestos))+".")
    for k in pendientes:supuestos[nombre(k)]="Valor de partida de Cotas3D: "+str(v[k]) if k not in previo else "Valor que ya guardaba la pieza: "+str(v[k])
    try:return libre.validar(v),supuestos
    except ValueError as exc:raise ErrorOrden("regla_incumplida",str(exc))

def crear(parametros,supuestos,modo):
    return _resolver({},parametros,supuestos,modo)

def cambiar(antes,cambios,supuestos,modo):
    if not cambios or cambios=={"operaciones":[]}:raise ErrorOrden("faltan_datos","Indica qué cota u operación quieres cambiar.")
    return _resolver(antes,cambios,supuestos,modo)
