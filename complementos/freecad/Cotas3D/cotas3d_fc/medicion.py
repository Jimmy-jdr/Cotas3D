def envolvente(forma):
    """Extremos del B-rep independientes de la triangulación de pantalla."""
    return forma.optimalBoundingBox(False)
