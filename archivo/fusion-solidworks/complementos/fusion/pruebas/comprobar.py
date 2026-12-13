"""Ejecutar con Python 3 desde cualquier directorio. Sin módulos adicionales."""
import copy
import json
import sys
import tempfile
from pathlib import Path
base=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(base))
from Cotas3DFusion.contrato import leer,volumen

def main():
    ref=json.loads((base/'pruebas/referencia.json').read_text(encoding='utf8'))
    ok=bad=0
    with tempfile.TemporaryDirectory() as temp:
        path=Path(temp)/'caso.json'
        def check(data,accept):
            path.write_text(json.dumps(data),encoding='utf8')
            try: result=leer(path)
            except ValueError:
                if accept: raise
            else:
                assert accept,'Archivo inválido aceptado'
                return result
        for archivo in (base/'ejemplos').glob('*.json'):
            s=json.loads(archivo.read_text(encoding='utf8'))
            for legacy in (False,True):
                data=copy.deepcopy(s)
                if legacy:
                    data.pop('units',None);data.pop('templateRevision',None)
                pieza,v=check(data,True);ok+=1
                assert abs(volumen(pieza,v)-ref[archivo.stem])<.00001
            for key in s['values']:
                for wrong in (None,True,'4',1e7):
                    data=copy.deepcopy(s);data['values'][key]=wrong
                    check(data,False);bad+=1
        for key,value in [('units','cm'),('format','cotas3d-reto-1'),('schema',True),
                          ('templateRevision',2),('id','carcasa'),('bed',[20,20]),('layer',-1)]:
            check(dict(s,**{key:value}),False);bad+=1
    print(f'{ok} lecturas compatibles y {bad} rechazos verificados.')
if __name__=='__main__': main()
