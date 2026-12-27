"""Contrato 1.0.8/1.1.x, independiente del CAD. Longitudes en mm."""
import json
import math
import re
from pathlib import Path
from . import ventilacion

SCHEMA = json.loads(Path(__file__).with_name('design-1.schema.json').read_text(encoding='utf8'))
NOMBRES = {'viga':'Probeta de flexión', 'casquillo':'Casquillo', 'arandela':'Arandela',
           'hex':'Distanciador hexagonal', 'abrazadera':'Abrazadera para tubo', 'carcasa':'Carcasa de componentes','termica':'Caja ESP32 + DHT22','garita':'Garita de platos','engranaje':'Engranajes rectos','caja':'Caja configurable','corredera':'Caja con tapa deslizante','escuadra':'Soporte en L','bisagra':'Bisagra','carril':'Clip TH 35','puente':'Probeta de puente y voladizo','organizador':'Organizador', 'placa':'Placa perforada'}
PARAM = {'length':'Largo', 'width':'Ancho', 'height':'Altura', 'outer':'DiametroExterior',
         'bore':'DiametroTaladro', 'flat':'EntreCaras', 'cols':'Columnas', 'rows':'Filas',
         'tube':'DiametroTubo','gap':'Holgura','dia':'DiametroPlato','count':'NumeroPlatos','spacing':'PasoVertical','skirt':'Desnivel','thick':'EspesorPlato','rod':'DiametroVarilla','module':'Modulo','teeth':'DientesPinon','mate':'DientesRueda','lash':'JuegoTangencial','shaft':'DiametroEje','keyW':'AnchoChaveta','keyD':'ProfundidadChaveta','margin':'Margen','headroom':'ReservaSuperior','slot':'AnchoColiso','leaf':'AnchoHoja','pin':'DiametroEje','rail':'AnchoCarril','lip':'EspesorAla','arm':'Brazo','spring':'Patilla','catch':'Solape','insertD':'DiametroInserto','insertL':'LargoInserto','pitchX':'PasoX','pitchY':'PasoY','stand':'AlturaPoste','pilot':'Piloto','window':'Ventana','windowH':'AltoVentana','angle':'Angulo','span':'Luz','wall':'Pared', 'pitch':'Paso', 'sink':'DiametroAvellanado'}

PARAM.update({'boardL': 'LongitudPCB', 'boardW': 'AnchoPCB', 'boardH': 'AlturaPCB', 'sensorL': 'LargoSensor', 'sensorW': 'AnchoSensor', 'sensorH': 'AlturaSensor', 'air': 'CamaraAire', 'usbW': 'AnchoUSB', 'usbH': 'AltoUSB', 'usbZ': 'NivelUSB', 'usbY': 'DescentroUSB', 'glandD': 'DiametroPasacables', 'opening': 'Abertura', 'pilotD': 'PilotoInserto', 'pilotL': 'ProfundidadInserto', 'pass': 'PasoHilos'})

NOMBRES.update(llavero="Llavero",calibre="Galga de holguras",libre="Pieza nueva")
PARAM.update(font="TamanoLetra",depth="ProfundidadTexto")
PARAM.update(boxH="AlturaCaja",boardT="GrosorPCB",tabW="AnchoPestana",tabT="GrosorPestana",tabHook="GanchoPestana")
PARAM.update(ventA="AnguloRanuras",ventSize="TamanoTextoCalado",wallA="AnguloRanurasPared")
GRADOS=("angle","ventA","wallA")
MOTIVO_ANGULO="En una pared, más de 45° desde la vertical dejaría el borde de arriba en el aire y el plástico se descolgaría al imprimir."

def numero(v):
    return type(v) is int or (type(v) is float and math.isfinite(v))

def revisar(v, regla, campo):
    if 'enum' in regla and (isinstance(v,bool) or v not in regla['enum']):
        raise ValueError(f'{campo}: opción desconocida.')
    if regla.get('type') in ('integer','number'):
        if not numero(v) or not regla['minimum'] <= v <= regla['maximum']:
            raise ValueError(f"{campo}: indica un valor entre {regla['minimum']} y {regla['maximum']}.")
        if regla['type']=='integer' and int(v)!=v:
            raise ValueError(f'{campo}: introduce un número entero.')
    if regla.get('type')=='array':
        if not isinstance(v,list) or not regla['minItems']<=len(v)<=regla['maxItems']:
            raise ValueError(f'{campo}: dimensiones de la cama incorrectas.')
        for item in v:
            revisar(item,regla['items'],campo)

def numero_invalido(token):
    raise ValueError('Número JSON no válido.')

def leer(path):
    with open(path,'rb') as f:
        raw=f.read(100001)
    if len(raw)>100000:
        raise ValueError('El diseño supera 100 kB.')
    try:
        s=json.loads(raw.decode('utf-8-sig'),parse_constant=numero_invalido)
    except (ValueError,RecursionError) as exc:
        raise ValueError('El archivo debe contener JSON válido en UTF-8.') from exc
    if not isinstance(s,dict):
        raise ValueError('Elige un JSON de diseño de Cotas3D.')
    if s.get('format')=='cotas3d-reto-1':
        raise ValueError('Este archivo es un reto. Exporta la pieza desde Aula y descargas → JSON.')
    for key in SCHEMA['required']:
        if key not in s: raise ValueError(f'Falta el campo {key}.')
    for key in ('schema','templateRevision'):
        val=s.get(key,1)
        if not numero(val) or val!=1: raise ValueError(f'{key}: se necesita la revisión 1.')
    if s.get('units','mm')!='mm': raise ValueError('Las dimensiones deben estar en mm.')
    pieza=s['id']
    if not isinstance(pieza,str) or pieza not in NOMBRES:
        raise ValueError('Plantilla pendiente en este complemento. Consulta la matriz de compatibilidad.')
    for k in ('plate','bed','rotation','tolerance','nozzle','layer','material'):
        revisar(s[k],SCHEMA['properties'][k],k)
    valores=validar_cotas(pieza,completar(pieza,s['values']) if isinstance(s['values'],dict) else s['values'])
    from .impresion import postura_elegida
    postura_elegida(s)
    if pieza=='carcasa':
        valores['Distribucion']=distribucion(s)
        ventilacion.comprobar(pieza,valores)
    return pieza,valores

def _reglas(pieza):
    return next(r for r in SCHEMA['oneOf'] if r['properties']['id']['const']==pieza)['properties']['values']

def cotas_nuevas(pieza):
    """Cotas que no tenían los diseños de ediciones anteriores, con el valor que deja la pieza como estaba."""
    if pieza=='libre':return {}
    reglas=_reglas(pieza)
    return {k:r['default'] for k,r in reglas['properties'].items() if k not in reglas['required']}

def completar(pieza,v):
    if pieza=='libre':
        from .libre import completar as completar_libre
        return completar_libre(v)
    return {**cotas_nuevas(pieza),**v}

def ajustar(pieza,antes,v):
    """Las cotas nuevas entran en un documento anterior solo cuando cambian la pieza: así su árbol no se rehace sin motivo."""
    if pieza=='libre':
        from .libre import ajustar as ajustar_libre
        return ajustar_libre(antes,v)
    nuevas=cotas_nuevas(pieza)
    if not nuevas:return v
    completas=completar(pieza,v)
    if nuevas.keys()&antes.keys():return completas
    if pieza=='termica':
        sin_efecto=(completas['hold']=='Bridas' and completas['boxH']<=alturas_termica(completas)[0]
                    and completas['grille']!='Texto' and not completas['ventA'] and not completas['wallA'])
    else:sin_efecto=completas['vent']!='Texto' and not completas['ventA']
    return {k:x for k,x in v.items() if k not in nuevas} if sin_efecto else completas

def alturas_termica(v):
    """Altura que necesita la caja, la que tiene y la de los apoyos, que crecen con ella."""
    minima=max(3*v['wall']+v['stand']+v['boardH']+6,v['wall']+v['sensorH']+8,24)
    total=max(minima,v.get('boxH',0))
    return minima,total,v['stand']*total/minima

def validar_cotas(pieza,v):
    if pieza=='libre':
        from .libre import validar
        return validar(v)
    reglas=_reglas(pieza)
    if not isinstance(v,dict): raise ValueError('Faltan las cotas de la pieza.')
    for k,rule in reglas['properties'].items():
        if k not in v and k not in reglas['required']:continue
        if k not in v: raise ValueError(f'Falta values.{k}.')
        revisar(v[k],rule,'values.'+k)
    if 'vent_text' in v and (not isinstance(v['vent_text'],str) or not re.fullmatch(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{1,12}",v['vent_text']) or not v['vent_text'].strip()):
        raise ValueError("Texto calado admite de 1 a 12 letras, cifras, espacios o guiones y debe contener algún carácter visible.")
    if pieza!='carcasa' or 'Distribucion' in v:ventilacion.comprobar(pieza,v)
    if pieza=="llavero":
        texto=v["text"]
        if not isinstance(texto,str) or not re.fullmatch(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{1,12}",texto) or not texto.strip():
            raise ValueError("La inscripción debe tener de 1 a 12 letras, números, espacios o guiones y algún carácter visible.")
        if v["mode"]=="Grabado" and v["depth"]>=v["height"]:
            raise ValueError("El grabado debe ser menos profundo que el espesor.")
    if pieza=='termica':
        if not isinstance(v['mark'],str) or v['mark'].strip():raise ValueError('El grabado térmico está pendiente de reconstrucción fiel.')
        apoyo=alturas_termica(v)[2]
        if apoyo+v['usbZ']-v['usbH']/2<.8:raise ValueError('La ventana USB invade el fondo.')
        if v.get('hold')=='Pestañas':
            c=completar(pieza,v)
            flexion=150*c['tabT']*c['tabHook']/(apoyo+c['boardT']+.1+c['tabHook'])**2
            if flexion>4:raise ValueError(f"Las pestañas se doblarían un {flexion:.1f} % y se partirían. El máximo es 4 %: sube los apoyos o reduce el grosor o el gancho.".replace('.',',',1))
    if pieza=='garita' and v['spacing']<=v['thick']+v['skirt']+.8:
        raise ValueError('El paso debe dejar ventilación entre platos.')
    if pieza=='engranaje':
        if v['key']=='Eje en D' and v['keyD']>=v['shaft']/2:raise ValueError('El plano D debe ser menor que el radio del eje.')
        z=min(v['mate'],v['teeth'])
        if z<math.ceil(2/math.sin(math.radians(float(v['pressure'])))**2-1e-9) or v['shaft']/2+(v['keyD'] if v['key']=='Chavetero' else 0)+1>=v['module']*(z/2-1.25):
            raise ValueError('Comprueba los dientes y el material alrededor del eje.')
    if pieza=='caja':
        if v['pcb']=='Cuatro postes' and (v['pitchX']>v['length']-2*v['wall']-5 or v['pitchY']>v['width']-2*v['wall']-5 or v['stand']+v['wall']+3>=v['height']):
            raise ValueError('Los postes de PCB deben caber dentro de la caja.')
        if v['window'] and (v['window']>=v['width']-2*v['wall'] or v['windowH']>v['height']-3*v['wall']):
            raise ValueError('La ventana debe conservar pared y fondo.')
    if pieza in ('arandela','casquillo','hex') and v['flat' if pieza=='hex' else 'outer']<=v['bore']:
        raise ValueError('El taladro debe ser menor que el exterior.')
    if pieza=='placa' and not (v['bore']<=v['sink']<v['pitch'] and (v['sink']-v['bore'])/2<v['height']):
        raise ValueError('El avellanado debe conservar pared, paso y tramo cilíndrico.')
    return {k:v[k] for k in reglas['properties'] if k in v}

def volumen(pieza,v):
    if pieza=='abrazadera':
        r=v['tube']/2+v['gap']
        R=r+v['wall']
        a=.55*r
        def franja(radio):
            return a*math.sqrt(radio**2-a*a)+radio**2*math.asin(a/radio)
        return (math.pi*(R*R-r*r)-franja(R)+franja(r))*v['width']
    h=v['height']
    if pieza=='organizador':
        area=sum((x1-x0)*(y1-y0) for x0,x1,_,_ in intervalos(v,'length','cols') for y0,y1,_,_ in intervalos(v,'width','rows'))
        return v['length']*v['width']*h-area*(h-v['wall'])
    if pieza=='puente':
        avance=h*math.tan(math.radians(v['angle']))
        return 10*((8+v['span'])*(h+4)-v['span']*h+avance*(2+h/2))
    if pieza=='viga': return v['length']*v['width']*h
    if pieza=='placa':
        r,R=v['bore']/2,v['sink']/2
        z=R-r
        vacio=math.pi*(r*r*(h-z)+z*(R*R+R*r+r*r)/3)
        return v['cols']*v['rows']*(v['pitch']**2*h-vacio)
    base=math.sqrt(3)*v['flat']**2/2 if pieza=='hex' else math.pi*v['outer']**2/4
    return h*(base-math.pi*v['bore']**2/4)

def intervalos(v,dimension,cuenta):
    """Tramos libres entre paredes de borde y divisores centrados en i·L/n."""
    n=int(v[cuenta])
    largo,t=v[dimension],v['wall']
    for i in range(n):
        a=t if i==0 else i*largo/n+t/2
        b=largo-t if i+1==n else (i+1)*largo/n-t/2
        if b-a>1e-8:
            ea='Pared' if i==0 else f"{PARAM[dimension]} * {i} / {n} + Pared / 2"
            eb=PARAM[dimension]+' - Pared' if i+1==n else f"{PARAM[dimension]} * {i+1} / {n} - Pared / 2"
            yield a,b,ea,eb

def contornos_puente(v):
    h,l=v['height'],v['span']
    a=h*math.tan(math.radians(v['angle']))
    e='-Altura * tan(Angulo)'
    return [
        [(0,0,None,None),(l+8,0,'Luz + 8 mm',None),(l+8,h+4,'Luz + 8 mm','Altura + 4 mm'),
         (-a,h+4,e,'Altura + 4 mm'),(-a,h+2,e,'Altura + 2 mm'),(0,2,None,'2 mm')],
        [(4,2,'4 mm','2 mm'),(4+l,2,'4 mm + Luz','2 mm'),
         (4+l,h+2,'4 mm + Luz','Altura + 2 mm'),(4,h+2,'4 mm','Altura + 2 mm')]]

def distribucion(s):
    ps=s.get('placements')
    if not isinstance(ps,list) or not 1<=len(ps)<=12:raise ValueError("La carcasa requiere entre uno y doce componentes.")
    for p in ps:
        if not isinstance(p,dict) or not isinstance(p.get('component'),dict):raise ValueError("Ficha de componente inválida.")
        c=p['component']
        if not isinstance(c.get('name'),str) or not c['name'].strip() or len(c['name'])>80 or not isinstance(c.get('source'),str) or len(c['source'])>300:raise ValueError("Falta el nombre o la fuente del componente.")
        if not all(numero(c.get(k)) and 0<=c[k]<=300 for k in ('w','d','h','port','portH','portY','portZ','keep')) or min(c['w'],c['d'],c['h'])<1:raise ValueError("Dimensiones de módulo inválidas.")
        if c['portY']-c['port']/2<0 or c['portY']+c['port']/2>c['d'] or c['port'] and (c['portH']<=0 or c['portZ']+c['portH']>c['h']):raise ValueError("Ventana fuera del módulo.")
        if not all(numero(p.get(k)) and abs(p[k])<=250 for k in ('x','y')) or not numero(p.get('turn')) or p['turn'] not in (0,90,180,270):raise ValueError("Posición o giro no válido.")
        if not isinstance(c.get('holes'),list) or len(c['holes'])>12 or not all(isinstance(h,list) and len(h)==2 and all(numero(t) for t in h) and 0<=h[0]<=c['w'] and 0<=h[1]<=c['d'] for h in c['holes']):raise ValueError("Taladros de módulo inválidos.")
        if 'window' in c and not isinstance(c['window'],bool):raise ValueError("Opción de ventana no válida.")
    return json.dumps(ps,ensure_ascii=False,separators=(',',':'))
