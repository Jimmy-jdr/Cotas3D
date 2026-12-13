using System;
using System.IO;
using System.Reflection;
using System.Collections.Generic;
using System.Web.Script.Serialization;
using Cotas3D.SolidWorks;
class Validar {
    static int Main(){
        string dir=Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);
        string tmp=Path.GetTempFileName();
        var json=new JavaScriptSerializer();
        try {
            var refs=json.Deserialize<Dictionary<string,double>>(File.ReadAllText(Path.Combine(dir,"pruebas","referencia.json")));
            foreach(var kv in refs){
                string path=Path.Combine(dir,"ejemplos",kv.Key+".json");
                var design=json.Deserialize<Dictionary<string,object>>(File.ReadAllText(path));
                design.Remove("units");design.Remove("templateRevision");
                File.WriteAllText(tmp,json.Serialize(design));
                foreach(string file in new[]{path,tmp})
                    if(Math.Abs(Diseno.Leer(file).Volumen()-kv.Value)>Math.Max(.01,kv.Value*.00001))
                        throw new Exception("Volumen incorrecto: "+kv.Key);
            }
            foreach(string path in Directory.GetFiles(Path.Combine(dir,"pruebas","invalidos"),"*.json")){
                try{Diseno.Leer(path);}catch(InvalidDataException){continue;}
                throw new Exception("Entrada incorrecta aceptada: "+Path.GetFileName(path));
            }
            Console.WriteLine("Lector JSON y referencias correctos.");return 0;
        }catch(Exception e){Console.Error.WriteLine(e);return 1;}finally{File.Delete(tmp);}
    }
}
