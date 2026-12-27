"""Impresoras en las que cabe una pieza. Repite las reglas de js/medidas.js."""
import json
from pathlib import Path

CAMAS=json.loads(Path(__file__).with_name("camas.json").read_text(encoding="utf8"))

def _cuerpos(m,tipo):
    if tipo=="bisagra":return [m["envolvente_mm"]] # Se imprime montada.
    if "cuerpos_mm" in m:return m["cuerpos_mm"]
    if "cuerpos" in m:return [c["envolvente_mm"] for c in m["cuerpos"]]
    return [m["envolvente_mm"]]

def impresion(m,tipo=None):
    """Para la respuesta a Claude: cada cuerpo se imprime por separado y puede girarse un cuarto de vuelta."""
    cuerpos=_cuerpos(m,tipo)
    cabe=lambda c,cama:c[2]<=cama[2]+.01 and any(x<=cama[0]+.01 and y<=cama[1]+.01 for x,y in ((c[0],c[1]),(c[1],c[0])))
    lista=[nombre for nombre,cama in CAMAS.items() if all(cabe(c,cama) for c in cuerpos)]
    avisos=[]
    if not lista:avisos.append("No cabe en ninguna de las impresoras habituales: "+", ".join(f"{n} ({' × '.join(map(str,c))} mm)" for n,c in CAMAS.items())+".")
    if any(z>=60 and z>4*min(x,y) for x,y,z in cuerpos):avisos.append("Es una pieza alta y estrecha: puede despegarse al imprimir. Conviene un borde de adherencia.")
    return {"impresoras":lista,**({"aviso_impresion":" ".join(avisos)} if avisos else {})}
