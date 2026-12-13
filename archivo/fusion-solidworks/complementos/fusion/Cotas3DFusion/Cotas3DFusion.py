"""Importar diseño Cotas3D · © 2026 Jaime Díaz Rodríguez (Jimmy-jdr)."""
from pathlib import Path
import traceback
import adsk.core as core
from .contrato import leer
from .modelo import construir

CMD='JimmyJdr_Cotas3D_Importar'
EVENT=CMD+'_Generar'
TITLE='Importar diseño Cotas3D'
handlers=[]
custom=None

def informar(app,exc):
    app.log(traceback.format_exc())
    if isinstance(exc,ValueError): detalle=str(exc)
    elif isinstance(exc,OSError): detalle='No se pudo leer el archivo. Comprueba que existe y tienes acceso.'
    else: detalle='Fusion no pudo completar la operación. Consulta el registro de Fusion para el detalle técnico.'
    app.userInterface.messageBox(detalle,TITLE)

class Generar(core.CustomEventHandler):
    def notify(self,args):
        app=core.Application.get()
        try:
            pieza,values=leer(args.additionalInfo)
            construir(app,pieza,values)
            app.userInterface.messageBox('Pieza creada. Abre Modificar → Cambiar parámetros para editarla.',TITLE)
        except Exception as exc:
            informar(app,exc)

class Elegir(core.CommandEventHandler):
    def notify(self,args):
        app=core.Application.get()
        try:
            dlg=app.userInterface.createFileDialog()
            dlg.title=TITLE
            dlg.filter='Diseños Cotas3D (*.json);;Todos los archivos (*.*)'
            if dlg.showOpen()==core.DialogResults.DialogOK:
                # Fusion prohíbe abrir/cerrar documentos dentro de la transacción de un comando.
                if not app.fireCustomEvent(EVENT,dlg.filename):
                    raise ValueError('No se pudo programar la importación. Vuelve a intentarlo.')
        except Exception as exc:
            informar(app,exc)

class Crear(core.CommandCreatedEventHandler):
    def notify(self,args):
        args.command.execute.add(handlers[1])

def run(context):
    global custom
    app=core.Application.get()
    ui=app.userInterface
    try:
        custom=app.registerCustomEvent(EVENT)
        handlers.extend([Generar(),Elegir(),Crear()])
        custom.add(handlers[0])
        definition=ui.commandDefinitions.addButtonDefinition(CMD,TITLE,'Reconstruye una pieza desde un JSON local.',
            str(Path(__file__).with_name('resources')))
        definition.commandCreated.add(handlers[2])
        panel=ui.allToolbarPanels.itemById('SolidCreatePanel')
        if not panel: raise ValueError('Abre el espacio Diseño, pestaña Sólido, y vuelve a cargar el complemento.')
        control=panel.controls.addCommand(definition)
        control.isPromotedByDefault=True
        control.isPromoted=True
    except Exception as exc:
        informar(app,exc)
        stop(context)

def stop(context):
    global custom
    app=core.Application.get()
    ui=app.userInterface
    panel=ui.allToolbarPanels.itemById('SolidCreatePanel')
    control=panel.controls.itemById(CMD) if panel else None
    if control: control.deleteMe()
    definition=ui.commandDefinitions.itemById(CMD)
    if definition: definition.deleteMe()
    if custom:
        app.unregisterCustomEvent(EVENT)
        custom=None
    handlers.clear()
