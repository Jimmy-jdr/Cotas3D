"""Impresoras en las que cabe una pieza. Repite las reglas de js/medidas.js."""
import json
import math
from pathlib import Path

CAMAS=json.loads(Path(__file__).with_name("camas.json").read_text(encoding="utf8"))

def _cuerpos(m,tipo):
    if tipo=="bisagra":return [m["envolvente_mm"]] # Se imprime montada.
    if "cuerpos_mm" in m:return m["cuerpos_mm"]
    if "cuerpos" in m:return [c["envolvente_mm"] for c in m["cuerpos"]]
    return [m["envolvente_mm"]]

REDONDAS=("casquillo","arandela","engranaje","garita") # Girarlas en la cama no cambia lo que ocupan.

def cabe(c,cama,tipo=None):
    """Una pieza puede girarse sobre la cama, en grados enteros, y un prisma también ir de pie sobre un lado."""
    def plana(a,b,h):
        if h>cama[2]+.01:return False
        for g in ((0,90) if tipo in REDONDAS else range(180)):
            r=math.radians(g);s,k=abs(math.sin(r)),abs(math.cos(r))
            if a*k+b*s<=cama[0]+.01 and a*s+b*k<=cama[1]+.01:return True
        return False
    x,y,z=c
    return plana(x,y,z) or tipo=="hex" and (plana(x,z,y) or plana(y,z,x))

def impresion(m,tipo=None):
    """Para la respuesta a Claude: cada cuerpo se coloca por separado y el conjunto puede ir en varias placas."""
    cuerpos=_cuerpos(m,tipo)
    lista=[nombre for nombre,cama in CAMAS.items() if all(cabe(c,cama,tipo) for c in cuerpos)]
    avisos=[]
    if not lista:avisos.append("No cabe en ninguna de las impresoras habituales: "+", ".join(f"{n} ({' × '.join(map(str,c))} mm)" for n,c in CAMAS.items())+".")
    if any(z>=60 and z>4*min(x,y) for x,y,z in cuerpos):avisos.append("Es una pieza alta y estrecha: puede despegarse al imprimir. Conviene un borde de adherencia.")
    return {"impresoras":lista,**({"aviso_impresion":" ".join(avisos)} if avisos else {})}
