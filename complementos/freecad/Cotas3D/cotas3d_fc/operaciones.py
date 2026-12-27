"""Plan de operaciones en mm para piezas de varias secciones. Sólo expresiones del código."""
import ast
import json
from functools import lru_cache
import operator
import math
import re
from .contrato import PARAM, completar
from .letras import medida
from .perfiles import INSCRIPCION, SIN_UNIDAD, Formula, Ref, cara_calculada

OPS={ast.Add:operator.add,ast.Sub:operator.sub,ast.Mult:operator.mul,ast.Div:operator.truediv}

class Cota:
    def __init__(self,texto,v,prefijo):
        arbol=ast.parse(re.sub(r'\bpass\b','paso_hilos',str(texto)),mode='eval').body
        def visitar(n):
            if isinstance(n,ast.Constant) and type(n.value) in (float,int):
                return n.value,str(n.value)
            if isinstance(n,ast.Call) and isinstance(n.func,ast.Name) and n.func.id in ('cos','sin') and len(n.args)==1:
                x,e=visitar(n.args[0]);fn=n.func.id
                return getattr(math,fn)(x),fn+'(('+e+') * (1 rad))'
            if isinstance(n,ast.Call) and isinstance(n.func,ast.Name) and n.func.id=='max' and len(n.args)==2:
                x,a=visitar(n.args[0]);y,b=visitar(n.args[1]);return max(x,y),f'(({a}+{b}+abs({a}-{b}))/2)'
            if isinstance(n,ast.Name) and n.id in ('textoAncho','textoAlto'):
                lado=n.id[5:]
                return medida(v['text'],v['font'])[lado=='Alto'],"("+INSCRIPCION+"."+lado+" / (1 mm))"
            if isinstance(n,ast.Name):
                clave='pass' if n.id=='paso_hilos' else n.id
                return v[clave],"("+prefijo+PARAM[clave]+(")" if clave in SIN_UNIDAD else " / (1 mm))")
            if isinstance(n,ast.UnaryOp) and isinstance(n.op,ast.USub):
                x,e=visitar(n.operand);return -x,"(-"+e+")"
            if isinstance(n,ast.BinOp) and type(n.op) in OPS:
                x,a=visitar(n.left);y,b=visitar(n.right)
                op={ast.Add:"+",ast.Sub:"-",ast.Mult:"*",ast.Div:"/"}[type(n.op)]
                return OPS[type(n.op)](x,y),"("+a+op+b+")"
            raise ValueError("Expresión dimensional desconocida.")
        self.n,e=visitar(arbol)
        self.expr=e+" * (1 mm)"
        self.variable=any(isinstance(n,ast.Name) for n in ast.walk(arbol))

def plan(pieza,v):
    """Operaciones de cada cuerpo en las coordenadas de la placa de impresión, como en el Taller."""
    return [(nombre,ops) for nombre,ops,_ in _plan(pieza,v)]

def plan_local(pieza,v):
    """Las mismas operaciones respecto al origen de cada cuerpo, y las expresiones X e Y de ese origen.
    Así lo que el alumno añade a una tapa se mueve con ella."""
    return _plan(pieza,v,True)

def _plan(pieza,v,local=False):
    partes=[]
    def parte(nombre):
        seq=[];partes.append((nombre,seq,('0','0')));return seq
    def situar(x,y):
        """Origen del último cuerpo. Devuelve lo que hay que sumar a sus coordenadas."""
        partes[-1]=(*partes[-1][:2],(x,y))
        return ('0','0') if local else (x,y)
    def caja(nombre,x,y,z,w,d,h,quitar=False):
        seq.append((nombre,quitar,'XY',z,h,[(x,y),(f'({x})+({w})',y),(f'({x})+({w})',f'({y})+({d})'),(x,f'({y})+({d})')],None))
    def cilindro(nombre,x,y,z,radio,h,quitar=False,plano='XY'):
        seq.append((nombre,quitar,plano,z,h,[(x,y)],radio))
    def prisma(nombre,plano,inicio,largo,puntos):
        seq.append((nombre,False,plano,inicio,largo,puntos,None))
    def calculado(nombre,tipo,x,y,z,h,quitar=False,plano='CAL',**datos):
        """Extrusión de un perfil de perfiles.py colocado en (x, y)."""
        seq.append((nombre,quitar,plano,z,h,[(x,y)],(tipo,datos)))
    if pieza=='corredera':
        seq=parte("Caja con guías")
        caja("Exterior",0,0,0,"length","width","height")
        caja("Interior","wall","wall","wall","length-2*wall","width-2*wall","height",True)
        caja("Entrada",-1,"wall/2","height-2*wall-gap","wall+2","width-wall","2*wall+gap+0.1",True)
        for y in ["wall/2","width-wall"]:
            caja("Guía",-0.1,y,"height-2*wall-gap","length-wall+0.1","wall/2+0.05","wall+2*gap",True)
        seq=parte("Tapa deslizante")
        dx,_=situar('length+6','0')
        caja("Tapa",dx,0,0,"length-wall-gap","width-wall-2*gap","wall")
    elif pieza=='bisagra':
        r='(pin/2)';R='(pin/2+gap+wall)';libre='(height-2*(wall+gap))'
        seq=parte("Hoja con eje")
        cilindro("Eje",0,0,0,r,"height")
        cilindro("Cabeza inferior",0,0,0,R,"wall")
        cilindro("Cabeza superior",0,0,"height-wall",R,"wall")
        # Unir las dos raíces al eje antes de añadir la hoja para mantener un sólido tras cada etapa.
        for z in [0,'height-wall']:
            caja("Raíz",'-'+R,'-wall/2',z,R,'wall','wall')
        caja("Hoja fija",'-'+R+'-leaf','-wall/2',0,'leaf+0.4','wall','height')
        caja("Holgura del giro",'-'+R+'-gap','-wall','wall+0.01','0.41+gap','2*wall',libre+'+2*gap-0.02',True)
        seq=parte("Hoja móvil")
        cilindro("Casquillo",0,0,'wall+gap',R,libre)
        cilindro("Paso del eje",0,0,'wall+gap-0.1',r+'+gap',libre+'+0.2',True)
        caja("Unión a la hoja",R+'-0.4','-wall/2','wall+gap','1+gap','wall',libre)
        caja("Hoja móvil",R+'+gap','-wall/2',0,'leaf','wall','height')
    elif pieza=='escuadra':
        seq=parte("Soporte L")
        caja("Pie",0,0,0,"length","width","wall")
        caja("Ala",0,0,0,"wall","width","height")
        prisma("Nervio",'XZ','-(width+wall)/2','wall',[('wall','wall'),('.65*length','wall'),('wall','.85*height')])
        for frac in [0.23,0.77]:
            y=f'{frac}*width'
            caja("Coliso recto",'.35*length',y+'-slot/2',-1,'.34*length','slot','wall+2',True)
            for x in ['.35*length','.69*length']:
                cilindro("Extremo de coliso",x,y,-1,'slot/2','wall+2',True)
            cilindro("Taladro de ala",y,'.7*height',-1,'slot/2','wall+2',True,'YZ')
    elif pieza=='carril':
        seq=parte('Clip TH 35')
        edge='(rail/2+gap)';outer='(rail/2+gap+spring)';u='(2.8+arm+lip+gap)';tip='(rail/2-catch)'
        caja("Dorso",'-'+outer,0,0,'2*'+outer,2.8,'width')
        for signo in ['','-']:
            pts=[(edge,0),(outer,0),(outer,u+'+2'),(edge+'+0.4',u+'+2.6'),(tip,u+'+0.6'),(tip,u),(edge,u)]
            prisma("Patilla","XY",0,'width',[(signo+'('+x+')',y) for x,y in pts])
            caja("Asiento",signo+'(rail/2-2.6)-1.2',2.8,0,2.4,'arm','width')
        for x in [-8,8]:
            # Plano XZ, normal hacia -Y, empieza a Y=3.8 y atraviesa hasta Y=-1.
            cilindro("Taladro del dorso",x,'width/2',-3.8,1.7,4.8,True,'XZ')
    elif pieza=='caja':
        seq=parte("Base")
        caja("Exterior",0,0,0,'length','width','height')
        caja("Vaciado",'wall','wall','wall','length-2*wall','width-2*wall','height',True)
        if v['pcb']=='Cuatro postes':
            for x in ['(length-pitchX)/2','(length+pitchX)/2']:
                for y in ['(width-pitchY)/2','(width+pitchY)/2']:
                    cilindro('Poste PCB',x,y,'wall','pilot/2+1.2','stand')
                    cilindro('Piloto PCB',x,y,'wall','pilot/2','stand+0.2',True)
        if v['window']:
            caja('Ventana',-1,'(width-window)/2','wall+1','wall+2','window','windowH',True)
        def fijaciones(tapa):
            dia=float(v['screw'][1:])
            inserto=v['insert']=='Inserto térmico'
            piloto='insertD' if inserto else str(dia*.82)
            prof='insertL' if inserto else '8'
            rad=f'max(({piloto})/2+1.5,3)'
            sep=f'(wall+{rad}-0.4)'
            for x in [sep,'length-'+sep]:
                for y in [sep,'width-'+sep]:
                    if tapa:cilindro('Paso de tornillo',dx+'+'+x,y,-1,(dia+.4)/2,'wall+2',True)
                    else:
                        cilindro('Pilar roscado',x,y,'wall',rad,'height-wall')
                        cilindro('Alojamiento',x,y,'height-'+prof,'('+piloto+')/2',prof+'+1',True)
        if v['closure']=='Tornillos':fijaciones(False)
        elif v['closure']=='Pestañas':
            for x in [-.1,'length-wall-.1']:
                caja('Ventana de retención',x,'width/2-3-gap','height-6-gap','wall+.2','6+2*gap','2.5+2*gap',True)
        if v['mount']=='Orejetas':
            for x in [-3,'length+3']:
                cilindro('Oreja',x,'width/2',0,5,'wall')
                cilindro('Fijación',x,'width/2',-1,2,'wall+2',True)
        elif v['mount']=='Bocallaves':
            for x in ['length*.3','length*.7']:
                cilindro('Cabeza de llave',x,'width/2',-1,3,'wall+2',True)
                caja('Ranura',x+'-1.5','width/2',-1,3,5,'wall+2',True)
                cilindro('Fondo de llave',x,'width/2+5',-1,1.5,'wall+2',True)
        seq=parte("Tapa")
        dx,_=situar('length+12','0')
        caja('Tapa',dx,0,0,'length','width','wall')
        if v['closure']=='Labio':
            caja('Labio',dx+'+wall+gap','wall+gap','wall','length-2*(wall+gap)','width-2*(wall+gap)',2)
            caja('Vaciar labio',dx+'+wall+gap+1.2','wall+gap+1.2','wall','length-2*(wall+gap)-2.4','width-2*(wall+gap)-2.4',2.2,True)
        elif v['closure']=='Tornillos':fijaciones(True)
        else:
            for izq in (True,False):
                pts=[('wall+gap','wall'),('wall+gap+1.2','wall'),('wall+gap+1.2','wall+7'),('wall+gap','wall+7'),
                     ('wall+gap-.75','wall+5'),('wall+gap-.75','wall+4'),('wall+gap','wall+4')]
                prisma('Pestaña','XZ','-width/2-3',6,[(dx+'+('+('' if izq else 'length-')+'('+x+'))',z) for x,z in pts])
        if v['vent']=='Texto':
            mx,my='(wall+gap+2.2)','(wall+gap+2.2)'
            if v['closure']=='Tornillos':
                piloto='insertD' if v['insert']=='Inserto térmico' else str(float(v['screw'][1:])*.82)
                mx,my='(wall+1)',f'(wall+2*max(({piloto})/2+1.5,3)+.6)'
            calculado('Texto calado','calado',dx+'+length/2','width/2',-1,'wall+2',True,texto=Ref('vent_text'),tamano=Ref('ventSize'),
                ancho=Formula('length-2*'+mx),largo=Formula('width-2*'+my))
        elif v['vent']=='Ranuras' and 'ventA' in v:
            calculado('Ventilación','tiras',dx+'+length/2','width/2',-1,'wall+2',True,ancho=10,largo=Formula('width*.3'),abertura=2,separacion=2,angulo=Ref('ventA'))
        elif v['vent']=='Ranuras':
            for i in [-4,0,4]:
                caja('Ventilación',f'{dx}+length/2+({i})-1','width*.35',-1,2,'width*.3','wall+2',True)
    elif pieza=='calibre':
        seq=parte('Galga diametral')
        caja('Placa',0,0,0,62,25,'height')
        encajes=[((i+1)*.05,7+(i%5)*12,7+i//5*12) for i in range(10)]
        for juego,x,y in encajes:
            cilindro(f'Alojamiento Ø{5+juego:.2f}',x,y,-1,f'{(5+juego)/2:.4f}','height+2',True)
        # Todos en un perfil: FreeCAD tarda diez veces más con una operación por texto.
        calculado('Rótulos','rotulos',0,0,'height',.4,textos=[f'{juego:.2f}' for juego,_,_ in encajes],
                  tamano=2.9,centros=[(x,round(y-4.6,4)) for _,x,y in encajes])
        seq=parte('Pasador 5 mm')
        dx,dy=situar('69','12')
        cilindro('Pasador',dx,dy,0,2.5,'height+7')
    elif pieza=='llavero':
        seq=parte('Identificador')
        fondo='max(textoAlto+6,12)'
        caja('Placa',0,0,0,'textoAncho+14',fondo,'height')
        cilindro('Anilla',4,fondo+'/2',-1,2,'height+2',True)
        grabado=v['mode']=='Grabado'
        calculado('Inscripción','inscripcion',0,0,'height-depth' if grabado else 'height','depth',grabado,texto=Ref('text'),tamano=Ref('font'))
    elif pieza=='engranaje':
        for nombre,dientes in (('Piñón','teeth'),('Rueda','mate')):
            seq=parte(nombre)
            dx='0'
            if nombre=='Rueda':dx,_=situar('module*((teeth+mate)/2+2)+5','0')
            calculado('Dentado','dentado',dx,0,0,'height',modulo=Ref('module'),dientes=Ref(dientes),presion=Ref('pressure'),juego=Ref('lash'))
            if v['key']=='Eje en D':
                calculado('Alojamiento en D','eje_d',dx,0,-1,'height+2',True,diametro=Ref('shaft'),rebaje=Ref('keyD'))
                continue
            cilindro('Alojamiento',dx,0,-1,'shaft/2','height+2',True)
            if v['key']=='Chavetero':
                caja('Chavetero',dx,'-keyW/2',-1,'shaft/2+keyD','keyW','height+2',True)
    elif pieza=='garita':
        n=int(v['count'])+2
        import math
        cols=math.ceil(math.sqrt(n))
        for i in range(n):
            nombre='Base del sensor' if i==0 else ('Techo' if i==n-1 else 'Plato '+str(i))
            seq=parte(nombre)
            x=f'({i%cols}*(dia+4))'
            y=f'({i//cols}*(dia+4))'
            if i:x,y=situar(x,y)
            if i==0:
                cilindro('Base',0,0,0,'dia/2-8','thick')
            else:
                # Dos conos truncados concéntricos; el vaciado se genera por revolución
                # de una sección axial para conservar el espesor vertical del alero.
                inner='0' if i==n-1 else 'dia/2-15.5'
                pts=[(inner,0),('dia/2-8',0),('dia/2','skirt'),('dia/2','skirt+thick'),('dia/2-8','thick'),(inner,'thick')]
                seq.append(('Alero',False,'REV',0,(x,y),pts,None))
            for ang in [0,120,240]:
                a=math.radians(ang)
                xx=x+f'+(dia/2-11.5)*({math.cos(a):.15f})'
                yy=y+f'+(dia/2-11.5)*({math.sin(a):.15f})'
                if i:cilindro('Separador',xx,yy,'thick',3.4,'spacing-thick')
                cilindro('Paso de varilla',xx,yy,-1,'rod/2','spacing+2',True)
            if not i:
                for k in [-9.3,7.9]:caja('Cuna',k,-12.8,'thick',1.4,25.6,2.4)
                for k in [-11.5,10]:caja('Paso de brida',k,-2,-.1,1.5,4,'thick+.2',True)
                cilindro('Paso de cable',0,-16,-1,2.8,'thick+2',True)
    elif pieza=='termica':
        if v['mark'].strip():raise ValueError("Grabado de la tapa térmica pendiente de validación tipográfica.")
        divide='(wall+boardL+8)';fin='('+divide+'+2*wall+air)'
        W='('+fin+'+sensorW+15+wall)';D='(max(boardW,sensorL)+18+2*wall)'
        H='max(max(wall+stand+boardH+2*wall+6,wall+sensorH+8),24)';S='stand'
        # Un documento anterior no tiene estas cotas en su hoja y conserva la receta con la que se creó.
        if 'boxH' in v:S='(stand*max('+H+',boxH)/'+H+')';H='max('+H+',boxH)'
        bx='(wall+gap)';by='(('+D+'-boardW)/2)';sx='('+fin+'+7)';sy='(('+D+'-sensorL)/2)'
        seq=parte("Base de dos cámaras")
        caja("Caja",0,0,0,W,D,H)
        caja("Interior","wall","wall","wall",W+"-2*wall",D+"-2*wall",H,True)
        for x in [divide,divide+'+wall+air']:caja('Tabique',x,'wall','wall','wall',D+'-2*wall',H+'-wall')
        caja('Paso de hilos',divide+'-.2',D+'/2-pass/2','wall','2*wall+air+.4','pass',3.5,True)
        for x in [bx+'+6',bx+'+boardL-10']:
            for y,outer in [(by+'-1.2',by+'-1.2-gap'),(by+'+boardW-1.5',by+'+boardW+gap')]:
                caja('Apoyo PCB',x,y,'wall',4,2.7,S)
                caja('Retención',x,outer,'wall',4,1.2,S+'+1.6')
        if v.get('hold')=='Pestañas':
            x0='('+bx+'+boardL+gap)';vuelo='(gap+tabHook)';punta='(wall+'+S+'+boardT+.1+tabHook)';fin_z=punta+'+.4+2*'+vuelo
            perfil=[(x0,'wall'),(x0,punta+'-'+vuelo),(x0+'-'+vuelo,punta),(x0+'-'+vuelo,punta+'+.4'),(x0,fin_z),
                    (x0+'+tabT',fin_z),(x0+'+tabT','wall+.8'),(x0+'+tabT+.8','wall')]
            for y in [by+'+.5+tabW',by+'+boardW-.5']:prisma('Pestaña de placa','XZ','-('+y+')','tabW',perfil)
        else:
            for y in [by+'-2.8',by+'+boardW+1.3']:caja('Brida de placa',bx+'+boardL*.5-2',y,-1,4,1.5,'wall+2',True)
        for x,k in [(sx+'-gap-1.4',-2),(sx+'+sensorW+gap',1.65)]:
            caja('Cuna del sensor',x,sy,'wall',1.4,'sensorL',2.4)
            caja('Brida de sensor',x+f'+({k})',D+'/2-2',-.1,1.5,4,'wall+.2',True)
        caja('Ventana USB',-1,D+'/2+usbY-usbW/2','wall+'+S+'+usbZ-usbH/2','wall+2','usbW','usbH',True)
        if 'wallA' in v:
            x=bx+'+boardL*.27+7'
            for nombre,centro,alto,z in [('Entrada de aire','wall+4.3',5,'-(wall+.5)'),('Salida de aire',H+'-2*wall-6',6,'-('+D+'+.5)')]:
                calculado(nombre,'tiras',x,centro,z,'wall+1',True,'CALXZ',ancho=14,largo=alto,abertura=2,separacion=2,angulo=Ref('wallA'))
        else:
            for i in range(4):
                x=bx+f'+boardL*.27+{i*4}'
                caja('Entrada de aire',x,-.5,'wall+1.8',2,'wall+1',5,True)
                caja('Salida de aire',x,D+'-wall-.5',H+'-2*wall-9',2,'wall+1',6,True)
        if v['gland']=='Pasacables':
            cilindro('Pasacables',divide+'-10',H+'*.48','-wall-1','glandD/2','wall+2',True,'XZ')
        if v['mount']=='Orejetas':
            for y in [-3,D+'+3']:
                cilindro('Oreja',W+'*.46',y,0,5.5,'wall')
                cilindro('Montaje',W+'*.46',y,-1,2,'wall+2',True)
        for y in ['wall',D+'-wall-2']:caja('Apoyo tapa interior','wall',y,H+'-wall-3.5',divide+'-wall',2,1.5)
        R='(pilotD/2+1.6)';off='(wall+'+R+'-.4)'
        X=[off,W+'-'+off];Y=[off,D+'-'+off]
        xx='('+fin+'+('+W+'-wall-'+fin+')/2)'
        if v['fasten']=='M3 con insertos':
            for x in X:
                for y in Y:
                    cilindro('Pilar',x,y,'wall',R,H+'-wall')
                    cilindro('Inserto',x,y,H+'-pilotL','pilotD/2','pilotL+1',True)
        else:
            for y in ['-.2',D+'-wall-.2']:caja('Ventana de cierre',xx+'-3-gap',y,H+'-6.7-gap','6+2*gap','wall+.4','3.2+2*gap',True)
        seq=parte("Tapa superior ventilada")
        _,dy=situar('0','('+D+'+13)')
        caja('Tapa',0,dy,0,W,D,'wall')
        if v['fasten']=='M3 con insertos':
            for x in X:
                for y in Y:cilindro('Paso M3',x,dy+'+'+y,-1,1.7,'wall+2',True)
        else:
            for front in (True,False):
                pts=[('wall+gap','wall'),('wall+gap+1.4','wall'),('wall+gap+1.4','wall+6.6'),('wall+gap','wall+6.6'),
                     ('wall+gap-.85','wall+5'),('wall+gap-.85','wall+4'),('wall+gap','wall+4')]
                prisma('Pestaña','YZ',xx+'-3',6,[(dy+'+'+('' if front else D+'-')+'('+y+')',z) for y,z in pts])
        cx=sx+'+sensorW/2';cy=dy+'+'+D+'/2';span='(sensorL-3)'
        if v['grille']=='Texto':
            borde='(wall+gap+2.4)' if v['fasten']=='A presión' else '(wall+pilotD+3.8)'
            calculado('Texto calado','calado',fin+'+(sensorW+15)/2',cy,-1,'wall+2',True,texto=Ref('vent_text'),tamano=Ref('ventSize'),
                ancho=Formula('sensorW+13'),largo=Formula(D+'-2*'+borde))
        elif v['grille']=='Ranuras' and 'ventA' in v:
            calculado('Rejilla','tiras',cx,cy,-1,'wall+2',True,ancho=Ref('sensorW'),largo=Formula('sensorL-3'),abertura=Ref('opening'),separacion=2,angulo=Ref('ventA'))
        elif v['grille']=='Ranuras':
            n=max(1,int((v['sensorW']+2)/(v['opening']+2)))
            for j in range(n):
                caja('Ranura',cx+f'+({j-(n-1)/2})*(opening+2)-opening/2',cy+'-'+span+'/2',-1,'opening',span,'wall+2',True)
        else:
            nx=max(1,int(v['sensorW']/(v['opening']+2.4)));ny=max(1,int((v['sensorL']-3)/(v['opening']+2.4)))
            for i in range(nx):
                for j in range(ny):
                    x=cx+f'+({i-(nx-1)/2})*(opening+2.4)';y=cy+f'+({j-(ny-1)/2})*(opening+2.4)'
                    if v['grille']=='Agujeros':cilindro('Ventilación',x,y,-1,'opening/2','wall+2',True)
                    else:
                        a='(opening/2)';b='(opening/1.7320508075688772)'
                        pts=[('0',b),(a,b+'/2'),(a,'-'+b+'/2'),('0','-'+b),('-'+a,'-'+b+'/2'),('-'+a,b+'/2')]
                        seq.append(('Rejilla hexagonal',True,'XY',-1,'wall+2',[(x+'+('+u+')',y+'+('+w+')') for u,w in pts],None))
        seq=parte("Tapa interior ESP32")
        _,dy=situar('0','(2*'+D+'+19)');inset='(wall+gap)'
        caja('Cubierta interior',inset,dy+'+'+inset,0,divide+'-wall-2*gap',D+'-2*'+inset,'wall')
        if v['fasten']=='M3 con insertos':
            cut=off+'+'+R+'+gap'
            for y in ['-1',D+'-('+cut+')']:
                caja('Escotadura',-1,dy+'+('+y+')',-1,cut+'+1',cut+'+1','wall+2',True)
        for y in [inset+'+4',D+'-'+inset+'-6']:caja('Tope',divide+'-8',dy+'+'+y,'wall',3,2,'2-gap')
    elif pieza=='carcasa':
        import json
        coloc=json.loads(v['Distribucion'])
        minx=min(p['x'] for p in coloc);miny=min(p['y'] for p in coloc)
        W=max(p['x']+p['component']['w' if p['turn']%180==0 else 'd'] for p in coloc)-minx
        D=max(p['y']+p['component']['d' if p['turn']%180==0 else 'w'] for p in coloc)-miny
        H=max(p['component']['h'] for p in coloc)
        dim={'length':f'({W}+2*(wall+margin))','width':f'({D}+2*(wall+margin))','height':f'(wall+stand+{H}+headroom)'}
        partes=_plan('caja',dict(v,window=0,pcb='Sin postes'),local)
        def sustituir(expr):
            return re.sub(r'\b(length|width|height)\b',lambda m:dim[m.group()],str(expr))
        partes=[(nombre,ops,tuple(sustituir(x) for x in origen)) for nombre,ops,origen in partes]
        for _,ops,_ in partes:
            for i,(titulo,corte,pl,z,h,pts,radio) in enumerate(ops):
                ops[i]=(titulo,corte,pl,sustituir(z),sustituir(h),[(sustituir(x),sustituir(y)) for x,y in pts],None if radio is None else (radio[0],{k:Formula(sustituir(x)) if isinstance(x,Formula) else x for k,x in radio[1].items()}) if isinstance(radio,tuple) else sustituir(radio))
        seq=partes[0][1]
        for p in coloc:
            c=p['component'];turn=p['turn']
            def xy(u,w):
                a,b={0:(u,w),90:(c['d']-w,u),180:(c['w']-u,c['d']-w),270:(w,c['w']-u)}[turn]
                return f'(wall+margin+({p["x"]-minx+a}))',f'(wall+margin+({p["y"]-miny+b}))'
            for u,w in c['holes']:
                x,y=xy(u,w)
                cilindro('Poste PCB',x,y,'wall','pilot/2+1.3','stand')
                cilindro('Taladro piloto',x,y,'wall','pilot/2','stand+.1',True)
            if c['port'] and c.get('window',True):
                x,y=xy(0,c['portY']);pw=f'({c["port"]}+2*gap)';z=f'wall+stand+{c["portZ"]}-gap';ph=f'{c["portH"]}+2*gap'
                if turn%180==0:caja('Ventana de conector',-1 if turn==0 else dim['length']+'-wall-.2',y+'-'+pw+'/2',z,'wall+1.4',pw,ph,True)
                else:caja('Ventana de conector',x+'-'+pw+'/2',-1 if turn==90 else dim['width']+'-wall-.2',z,pw,'wall+1.4',ph,True)
    else:
        raise ValueError("Receta no definida.")
    return partes

PLANOS={'XY':((1,0,0),(0,1,0),(0,0,1)),'XZ':((1,0,0),(0,0,1),(0,-1,0)),'YZ':((0,1,0),(0,0,1),(1,0,0))}
AMPLIADAS={'llavero','calibre','escuadra','carril','bisagra','corredera','caja','engranaje','garita','termica','carcasa'}

@lru_cache(maxsize=16)
def _ejecutar(pieza,contenido):
    import FreeCAD as App
    import Part
    from .medicion import envolvente, valida
    v=json.loads(contenido)
    resultado=[]
    for nombre,ops in plan(pieza,v):
        forma=None
        for titulo,cortar,plano,z,altura,contorno,radio in ops:
            def mm(x):return Cota(x,v,'').n
            if plano=='REV':
                x,y=map(mm,altura)
                puntos=[App.Vector(x+mm(r),y,mm(z)) for r,z in contorno]
                bloque=Part.Face(Part.makePolygon(puntos+puntos[:1])).revolve(App.Vector(x,y,0),App.Vector(0,0,1),360)
                forma=bloque if forma is None else (forma.cut(bloque) if cortar else forma.fuse(bloque))
                continue
            if plano.startswith('CAL'):
                bloque=cara_calculada(*radio,v).translated(App.Vector(*map(mm,(*contorno[0],z)))).extrude(App.Vector(0,0,mm(altura)))
                if plano=='CALXZ':bloque.transformShape(App.Placement(App.Vector(),App.Rotation(*(App.Vector(*vec) for vec in PLANOS['XZ']),'ZXY')).toMatrix())
                if forma is None:forma=bloque;continue
                forma=forma.cut(bloque) if cortar else forma.fuse(bloque)
                continue
            if radio is None:
                puntos=[App.Vector(mm(x),mm(y),0) for x,y in contorno]
                cara=Part.Face(Part.makePolygon(puntos+puntos[:1]))
            else:
                x,y=contorno[0]
                cara=Part.Face(Part.Wire(Part.makeCircle(mm(radio),App.Vector(mm(x),mm(y),0))))
            u,w,n=[App.Vector(*vec) for vec in PLANOS[plano]]
            # Pad y Pocket invertido crecen en el sentido de la normal del croquis.
            bloque=cara.extrude(App.Vector(0,0,mm(altura)))
            bloque.transformShape(App.Placement(n*mm(z),App.Rotation(u,w,n,'ZXY')).toMatrix())
            if forma is None:
                if cortar:raise ValueError("La receta empieza con un corte en "+titulo)
                forma=bloque
            else:
                forma=forma.cut(bloque) if cortar else forma.fuse(bloque)
        forma=forma.removeSplitter()
        if forma.isNull() or not valida(forma) or len(forma.Solids)!=1:
            raise ValueError("Sólido de previsión incorrecto en "+nombre)
        b=envolvente(forma)
        resultado.append((nombre,forma.Volume,(b.XMin,b.YMin,b.ZMin,b.XMax,b.YMax,b.ZMax)))
    return tuple(resultado)

def ejecutar_plan(pieza,v):
    """Ejecuta la receta con sólidos de OpenCascade, sin croquis ni Node.js."""
    return _ejecutar(pieza,json.dumps(v,sort_keys=True))

def prevision(pieza,v):
    partes=ejecutar_plan(pieza,v)
    cajas=[caja for _,_,caja in partes]
    return {"solidos":len(partes),"envolvente_mm":[max(c[i+3] for c in cajas)-min(c[i] for c in cajas) for i in range(3)],
            "volumen_mm3":sum(vol for _,vol,_ in partes),"cuerpos_mm":[[c[i+3]-c[i] for i in range(3)] for c in cajas]}

def contrastar(pieza,v,medidas):
    import json
    from pathlib import Path
    from math import isfinite
    if len(medidas)!=len(plan(pieza,v)) or not all(isfinite(vol) and vol>0 for vol,_ in medidas):
        raise ValueError("Número de piezas o volumen incorrecto.")
    if any(len(caja)!=6 or not all(isfinite(x) for x in caja) for _,caja in medidas):
        raise ValueError("La envolvente debe contener seis coordenadas finitas.")
    casos=json.loads(Path(__file__).with_name("ensayos.json").read_text(encoding="utf8"))[pieza]
    for caso in casos:
        if pieza=='carcasa' and json.loads(v['Distribucion'])!=caso.get('placements'):continue
        if completar(pieza,caso["values"])!={k:x for k,x in completar(pieza,v).items() if k!='Distribucion'}:continue
        for (vol,caja),ref in zip(medidas,caso["parts"]):
            if abs(vol-ref["volumeMm3"])>max(.01,ref["volumeMm3"]*.00001):
                raise ValueError("Volumen incorrecto en "+ref["name"])
            if max(abs(x-y) for x,y in zip(caja,sum(ref["boundsMm"],[])))>.001:
                raise ValueError("Posición o dimensiones incorrectas en "+ref["name"])
        return True
    return False
