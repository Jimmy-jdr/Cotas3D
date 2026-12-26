from collections import deque

# Formas ya comprobadas. Se guardan para que su identidad no se reutilice mientras estén aquí.
_validas=deque(maxlen=32)

def envolvente(forma):
    """Extremos del B-rep independientes de la triangulación de pantalla."""
    return forma.optimalBoundingBox(False)

def valida(forma):
    """Como isValid, sin repetir la comprobación de una misma forma: en un engranaje tarda alrededor de un segundo.
    FreeCAD crea otra forma en cada recálculo; moverla de sitio no cambia su validez."""
    if any(v.isPartner(forma) for v in _validas):return True
    if not forma.isValid():return False
    _validas.append(forma)
    return True
