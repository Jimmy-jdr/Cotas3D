"""Contrato 1.0.8/1.1.x, independiente del CAD. Longitudes en mm."""
import json
import math
from pathlib import Path

SCHEMA = json.loads(Path(__file__).with_name('design-1.schema.json').read_text(encoding='utf8'))
NOMBRES = {'viga':'Probeta de flexión', 'casquillo':'Casquillo', 'arandela':'Arandela',
           'hex':'Distanciador hexagonal', 'placa':'Placa perforada'}
PARAM = {'length':'Largo', 'width':'Ancho', 'height':'Altura', 'outer':'DiametroExterior',
         'bore':'DiametroTaladro', 'flat':'EntreCaras', 'cols':'Columnas', 'rows':'Filas',
         'pitch':'Paso', 'sink':'DiametroAvellanado'}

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
        raise ValueError('Plantilla no disponible en FreeCAD 1.0.0. Elige viga, casquillo, arandela, hex o placa.')
    for k in ('plate','bed','rotation','tolerance','nozzle','layer','material'):
        revisar(s[k],SCHEMA['properties'][k],k)
    return pieza,validar_cotas(pieza,s['values'])

def validar_cotas(pieza,v):
    reglas=next(r for r in SCHEMA['oneOf'] if r['properties']['id']['const']==pieza)['properties']['values']
    if not isinstance(v,dict): raise ValueError('Faltan las cotas de la pieza.')
    for k,rule in reglas['properties'].items():
        if k not in v: raise ValueError(f'Falta values.{k}.')
        revisar(v[k],rule,'values.'+k)
    if pieza in ('arandela','casquillo','hex') and v['flat' if pieza=='hex' else 'outer']<=v['bore']:
        raise ValueError('El taladro debe ser menor que el exterior.')
    if pieza=='placa' and not (v['bore']<=v['sink']<v['pitch'] and (v['sink']-v['bore'])/2<v['height']):
        raise ValueError('El avellanado debe conservar pared, paso y tramo cilíndrico.')
    return {k:v[k] for k in reglas['required']}

def volumen(pieza,v):
    h=v['height']
    if pieza=='viga': return v['length']*v['width']*h
    if pieza=='placa':
        r,R=v['bore']/2,v['sink']/2
        z=R-r
        vacio=math.pi*(r*r*(h-z)+z*(R*R+R*r+r*r)/3)
        return v['cols']*v['rows']*(v['pitch']**2*h-vacio)
    base=math.sqrt(3)*v['flat']**2/2 if pieza=='hex' else math.pi*v['outer']**2/4
    return h*(base-math.pi*v['bore']**2/4)
