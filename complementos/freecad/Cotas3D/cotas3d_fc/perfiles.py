"""Perfiles planos que el banco calcula de una vez a partir de la hoja: texto, dentado y eje en D.

Hacen de croquis en las formas con cientos de puntos, que FreeCAD tardaría minutos en acotar uno a uno.
En la receta, cada dato es un valor fijo o, si es un Ref, una cota u opción de la hoja."""
import math
from .contrato import PARAM
from .ventilacion import cara_tiras, texto_tapa, tiras
from .letras import caras, medida

# Nombre del perfil del llavero. Los croquis de la placa leen de él el ancho y el alto del texto.
INSCRIPCION="TextoCotas3D"
SIN_UNIDAD=("cols","rows","teeth","mate","count")

class Ref(str):
    """Clave del contrato cuyo valor se lee de la hoja."""
    def __repr__(self):return "Ref("+str.__repr__(self)+")"

class Formula(str):
    """Expresión de cotas en mm, como las de la receta."""
    def __repr__(self):return "Formula("+str.__repr__(self)+")"
    def cota(self,v,prefijo):
        from .operaciones import Cota
        return Cota(str(self),v,prefijo)

def dentado(modulo,dientes,presion,juego):
    """Contorno de una rueda recta de evolvente centrada en el origen, con los mismos puntos que el Taller."""
    z=int(dientes);alfa=math.radians(float(presion));r=modulo*z/2
    rb=r*math.cos(alfa);punta=r+modulo;raiz=r-1.25*modulo;inicio=max(rb,raiz)
    def mitad(R):
        t=math.acos(min(1,rb/R))
        return math.pi/(2*z)-juego/(4*r)+math.tan(alfa)-alfa-(math.tan(t)-t)
    flanco=[inicio+(punta-inicio)*(j/6)**1.5 for j in range(7)]
    puntos=[]
    def polar(R,a):puntos.append((R*math.cos(a),R*math.sin(a)))
    for i in range(z):
        a=2*math.pi*i/z
        polar(raiz,a-mitad(inicio))
        for R in flanco if raiz<inicio else flanco[1:]:polar(R,a-mitad(R))
        polar(punta,a)
        for R in reversed(flanco):polar(R,a+mitad(R))
        if raiz<inicio:polar(raiz,a+mitad(inicio))
        polar(raiz,a+math.pi/z)
    return puntos

def _dentado(**datos):
    import Part
    from FreeCAD import Vector
    puntos=[Vector(x,y,0) for x,y in dentado(**datos)]
    return Part.Face(Part.makePolygon(puntos+puntos[:1]))

def _eje_d(diametro,rebaje):
    """Círculo con un lado plano a «rebaje» del borde, en +X."""
    import Part
    from FreeCAD import Vector
    r=diametro/2;a=math.acos((r-rebaje)/r)
    arco=Part.Arc(*(Vector(r*math.cos(t),r*math.sin(t),0) for t in (a,math.pi,-a))).toShape()
    return Part.Face(Part.Wire([arco,Part.makeLine(arco.lastVertex().Point,arco.firstVertex().Point)]))

def _rotulos(textos,tamano,centros):
    return caras(textos,tamano,centros)

def _inscripcion(texto,tamano):
    """Texto del llavero en su sitio de la placa: a 10 mm del borde y centrado en el fondo.
    Se coloca a sí mismo: si su posición fuera una expresión de su ancho, iría un recálculo por detrás."""
    ancho,alto=medida(texto,tamano)
    return caras([texto],tamano,[(10+ancho/2,max(alto+6,12)/2)])

def _texto(texto,tamano):
    return caras([texto],tamano,[(0,0)])

def _rejilla(ancho,largo,dibujo,sentido,abertura,separacion):
    from .libre import rejilla
    return rejilla(ancho,largo,dibujo,sentido,abertura,separacion)

def _tiras(ancho,largo,abertura,separacion,angulo):
    # Rectas, cuentan las ranuras igual que las ediciones anteriores.
    return cara_tiras(tiras(ancho,largo,abertura,separacion,angulo,1e-9 if angulo else 0))

def _ventilacion(ancho,largo,dibujo,sentido,abertura,separacion,angulo,texto,tamano):
    from .libre import rejilla
    return rejilla(ancho,largo,dibujo,sentido,abertura,separacion,angulo,texto,tamano)

def _celda(clave):
    from .libre import CLAVE,alias
    if CLAVE.fullmatch(clave):return alias(clave)
    return PARAM[clave] if clave in PARAM else "Opcion"+clave

# Nombre en el documento, función y datos con su tipo de propiedad.
PERFILES={
    "rotulos":("Rotulos",_rotulos,{"textos":"App::PropertyStringList","tamano":"App::PropertyLength","centros":"App::PropertyVectorList"}),
    "inscripcion":(INSCRIPCION,_inscripcion,{"texto":"App::PropertyString","tamano":"App::PropertyLength"}),
    "texto":("Texto",_texto,{"texto":"App::PropertyString","tamano":"App::PropertyLength"}),
    "dentado":("Dentado",_dentado,{"modulo":"App::PropertyLength","dientes":"App::PropertyInteger","presion":"App::PropertyString","juego":"App::PropertyLength"}),
    "rejilla":("Aberturas",_rejilla,{"ancho":"App::PropertyLength","largo":"App::PropertyLength","dibujo":"App::PropertyString","sentido":"App::PropertyString","abertura":"App::PropertyLength","separacion":"App::PropertyLength"}),
    "tiras":("Ranuras",_tiras,{"ancho":"App::PropertyLength","largo":"App::PropertyLength","abertura":"App::PropertyLength","separacion":"App::PropertyLength","angulo":"App::PropertyAngle"}),
    "calado":("TextoCalado",texto_tapa,{"texto":"App::PropertyString","tamano":"App::PropertyLength","ancho":"App::PropertyLength","largo":"App::PropertyLength"}),
    "ventilacion":("Aberturas",_ventilacion,{"ancho":"App::PropertyLength","largo":"App::PropertyLength","dibujo":"App::PropertyString","sentido":"App::PropertyString","abertura":"App::PropertyLength","separacion":"App::PropertyLength",
        "angulo":"App::PropertyAngle","texto":"App::PropertyString","tamano":"App::PropertyLength"}),
    "eje_d":("EjeEnD",_eje_d,{"diametro":"App::PropertyLength","rebaje":"App::PropertyLength"}),
}

def cara_calculada(tipo,datos,v):
    """La misma cara que calcula el perfil del documento, para la previsión."""
    return PERFILES[tipo][1](**valores(datos,v))

def valores(datos,v):
    return {k:v[x] if isinstance(x,Ref) else x.cota(v,"").n if isinstance(x,Formula) else x for k,x in datos.items()}

class Perfil:
    """Objeto persistente. Si falta el banco, el documento conserva la forma guardada."""
    def execute(self,obj):
        _,calcular,tipos=PERFILES[obj.Calculo]
        datos={}
        for nombre,tipo in tipos.items():
            x=getattr(obj,nombre.capitalize())
            if tipo in ("App::PropertyLength","App::PropertyAngle"):x=x.Value
            elif tipo=="App::PropertyVectorList":x=[(p.x,p.y) for p in x]
            datos[nombre]=x
        if obj.Calculo=="inscripcion":obj.Ancho,obj.Alto=medida(**datos)
        forma=calcular(**datos)
        forma.Placement=obj.Placement
        obj.Shape=forma

def crear(body,titulo,tipo,datos,v):
    from FreeCAD import Vector
    nombre,_,tipos=PERFILES[tipo]
    obj=body.newObject("Part::Part2DObjectPython",nombre)
    if tipo=="inscripcion" and obj.Name!=INSCRIPCION:raise ValueError("El documento ya tiene otro objeto llamado "+INSCRIPCION+".")
    obj.Label="Perfil · "+titulo
    obj.addProperty("App::PropertyString","Calculo","Cotas3D").Calculo=tipo
    fijas=["Calculo"]
    if tipo=="inscripcion":
        for medida_ in ("Ancho","Alto"):obj.addProperty("App::PropertyLength",medida_,"Cotas3D")
        fijas+=["Ancho","Alto"]
    for k,x in valores(datos,v).items():
        propiedad=k.capitalize()
        obj.addProperty(tipos[k],propiedad,"Cotas3D")
        if tipos[k]=="App::PropertyInteger":x=int(x)
        elif tipos[k]=="App::PropertyVectorList":x=[Vector(*p,0) for p in x]
        setattr(obj,propiedad,x)
        if isinstance(datos[k],Ref):obj.setExpression(propiedad,"Parametros."+_celda(datos[k]))
        elif isinstance(datos[k],Formula) and datos[k].cota(v,"").variable:obj.setExpression(propiedad,datos[k].cota(v,"Parametros.").expr)
        fijas.append(propiedad)
    for propiedad in fijas:obj.setEditorMode(propiedad,1)
    obj.Proxy=Perfil()
    if obj.ViewObject:obj.ViewObject.Proxy=0
    return obj
