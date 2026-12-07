"""Estados compartidos por el menú, el indicador y la barra de herramientas."""
ESPERAS = (2, 5, 10, 20, 30)
ESTADOS = {
    "conectado": ("●", "#238351", "Desconectar Taller (● conectado)"),
    "desconectado": ("○", "#727780", "Conectar con Taller (○ desconectado)"),
    "reintentando": ("◐", "#ae7418", "Detener reintentos (◐ reintentando)"),
}
MODOS = ("Desactivada", "preguntar", "proponer")


def estado(actual, ultimo, esperando):
    if ultimo and actual - ultimo <= 25:
        return "conectado"
    return "reintentando" if esperando else "desconectado"


def mostrar_guia(datos):
    return not datos.get("ocultar_asistente") and datos.get("asistente_completado", 0) < 1


def diferencias(antes, actual):
    return [(k, antes.get(k), actual.get(k)) for k in sorted(antes.keys() | actual.keys())
            if antes.get(k) != actual.get(k)]
