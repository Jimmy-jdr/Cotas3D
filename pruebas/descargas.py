"""Ejecutar desde cualquier carpeta con Python 3."""
import json
from html.parser import HTMLParser
from pathlib import Path

class Descargas(HTMLParser):
    def __init__(self):
        super().__init__()
        self.dentro = self.avanzado = False
        self.enlaces = [[], []]
        self.ids = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'section':
            self.dentro = a.get('id') == 'descargas'
        if self.dentro:
            if tag == 'details':
                assert 'open' not in a
                self.avanzado = True
            if tag == 'a':
                self.enlaces[int(self.avanzado)].append(a['href'])
            if 'id' in a:
                self.ids.append(a['id'])
    def handle_endtag(self, tag):
        if tag == 'details':
            self.avanzado = False
        if tag == 'section':
            self.dentro = False

root = Path(__file__).resolve().parents[1]
panel = Descargas()
panel.feed((root/'index.html').read_text(encoding='utf-8'))
assert panel.enlaces[0] == ['./docs/manual.pdf','./descargas/Cotas3D-Actualizador-escritorio.zip','./ejemplos/caja-esp32-dht22.json','./traer.html']
todos = sum(panel.enlaces, [])
assert len(todos) == len(set(todos))
for ruta in todos:
    archivo, _, ancla = ruta.partition('#')
    assert (root/archivo).is_file(), ruta
    # «texto.html#CHANGELOG.md» abre ese texto con el botón de volver: lo que va detrás es un archivo.
    if archivo.endswith('texto.html'):
        assert (root/ancla).is_file(), ruta
    elif ancla:
        assert ('id="'+ancla+'"') in (root/archivo).read_text(encoding='utf-8')
assert {'guiaIAEquipo','movilIAEquipo','manualPDF','ficha','reportStatus'} <= set(panel.ids)
assert json.loads((root/'manifest.json').read_text())['id'] == '/Cotas3D/'
assert "id:'/Cotas3D/'" in (root/'build.mjs').read_text()
print(f'{len(todos)} enlaces únicos con destino, cuatro accesos principales en orden, controles de escritorio y móvil e identidad PWA correctos.')
