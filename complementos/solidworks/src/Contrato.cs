// © 2026 Jaime Díaz Rodríguez (Jimmy-jdr) · CC BY-NC-ND 4.0
using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Reflection;
using System.Text;
using System.Web.Script.Serialization;

namespace Cotas3D.SolidWorks {
    public sealed class Diseno {
        public string Id;
        public Dictionary<string,double> Cotas = new Dictionary<string,double>();
        public double this[string k] { get { return Cotas[k]; } }
        internal static readonly Dictionary<string,string> Nombres = new Dictionary<string,string>{
            {"outer","DiametroExterior"},{"bore","DiametroTaladro"},{"height","Altura"},{"flat","EntreCaras"},
            {"length","Largo"},{"width","Ancho"},{"pitch","Paso"},{"rows","Filas"},{"cols","Columnas"},{"sink","DiametroAvellanado"}};
        static IDictionary<string,object> Objeto(object o,string campo) {
            var m=o as IDictionary<string,object>;
            if(m==null) throw new InvalidDataException("Se esperaba un objeto en "+campo+".");
            return m;
        }
        static object Campo(IDictionary<string,object> m,string k) {
            if(!m.ContainsKey(k)) throw new InvalidDataException("Falta el campo "+k+".");
            return m[k];
        }
        static double Numero(object o,string k) {
            if(!(o is int || o is long || o is decimal || o is double)) throw new InvalidDataException(k+" debe ser numérico.");
            double n=Convert.ToDouble(o,CultureInfo.InvariantCulture);
            if(double.IsNaN(n)||double.IsInfinity(n)) throw new InvalidDataException(k+" debe ser finito.");
            return n;
        }
        static void Regla(object v,IDictionary<string,object> r,string k) {
            if(r.ContainsKey("enum")){
                foreach(object item in (IEnumerable)r["enum"]){
                    if(item is string ? item.Equals(v) : Numero(item,k)==Numero(v,k)) return;
                }
                throw new InvalidDataException("Opción no admitida en "+k+".");
            }
            if(Equals(r["type"],"array")){
                var lista=v as object[];
                if(lista==null || lista.Length!=3) throw new InvalidDataException("bed debe tener tres dimensiones.");
                foreach(var n in lista) Regla(n,Objeto(r["items"],k),k);
                return;
            }
            double x=Numero(v,k);
            if(x<Numero(r["minimum"],k)||x>Numero(r["maximum"],k)||(Equals(r["type"],"integer") && x!=Math.Truncate(x)))
                throw new InvalidDataException(k+" fuera de su dominio permitido.");
        }
        public static Diseno Leer(string path) {
            string text;
            using(var f=File.OpenRead(path)){
                if(f.Length>100000) throw new InvalidDataException("El archivo supera 100 kB.");
                using(var reader=new StreamReader(f,new UTF8Encoding(false,true),false)) text=reader.ReadToEnd().TrimStart('\uFEFF');
            }
            var json=new JavaScriptSerializer { MaxJsonLength=200000, RecursionLimit=64 };
            IDictionary<string,object> s;
            try { s=Objeto(json.DeserializeObject(text),"diseño"); }
            catch(ArgumentException){ throw new InvalidDataException("El archivo debe contener JSON válido."); }
            if(s.ContainsKey("format") && Equals(s["format"],"cotas3d-reto-1")) throw new InvalidDataException("Has elegido un reto. Exporta el JSON de la pieza desde Descargas.");
            if(Numero(Campo(s,"schema"),"schema")!=1 || (s.ContainsKey("templateRevision") && Numero(s["templateRevision"],"templateRevision")!=1))
                throw new InvalidDataException("Se necesita el esquema 1 y la revisión geométrica 1.");
            if(s.ContainsKey("units")&&!Equals(s["units"],"mm")) throw new InvalidDataException("Las longitudes deben estar en mm.");
            var d=new Diseno{ Id=Campo(s,"id") as string };
            if(Array.IndexOf(new[]{"viga","casquillo","arandela","hex","placa"},d.Id)<0) throw new InvalidDataException("Elige una viga, casquillo, arandela, distanciador hexagonal o placa.");
            string dir=Path.GetDirectoryName(typeof(Diseno).Assembly.Location);
            var schema=Objeto(json.DeserializeObject(File.ReadAllText(Path.Combine(dir,"recursos","design-1.schema.json"))),"esquema");
            var props=Objeto(schema["properties"],"properties");
            foreach(string k in new[]{"plate","bed","rotation","tolerance","nozzle","layer","material"}) Regla(Campo(s,k),Objeto(props[k],k),k);
            var values=Objeto(Campo(s,"values"),"values");
            foreach(var branch in (IEnumerable)schema["oneOf"]){
                var p=Objeto(Objeto(branch,"rama")["properties"],"properties");
                if(!Equals(Objeto(p["id"],"id")["const"],d.Id)) continue;
                var fields=Objeto(Objeto(p["values"],"values")["properties"],"cotas");
                foreach(var field in fields){
                    var v=Campo(values,field.Key);Regla(v,Objeto(field.Value,field.Key),field.Key);d.Cotas.Add(field.Key,Numero(v,field.Key));
                }
                break;
            }
            if(d.Cotas.Count==0) throw new InvalidDataException("No se ha encontrado la receta.");
            if(d.Id=="placa"){
                if(d["bore"]>d["sink"]||d["sink"]>=d["pitch"]||(d["sink"]-d["bore"])/2>=d["height"])
                    throw new InvalidDataException("El avellanado debe conservar el paso y un tramo cilíndrico.");
            } else if(d.Id!="viga" && d["bore"]>=d[d.Id=="hex"?"flat":"outer"])
                throw new InvalidDataException("El taladro debe ser menor que el exterior.");
            return d;
        }
        public double Volumen() {
            double h=this["height"];
            if(Id=="viga") return this["width"]*this["length"]*h;
            double r=this["bore"]/2;
            if(Id=="placa"){
                double R=this["sink"]/2,z=R-r;
                return this["rows"]*this["cols"]*(Math.Pow(this["pitch"],2)*h-Math.PI*(r*r*(h-z)+z*(R*R+R*r+r*r)/3));
            }
            double area=Id=="hex"? Math.Sqrt(3)*Math.Pow(this["flat"],2)/2:Math.PI*Math.Pow(this["outer"],2)/4;
            return (area-Math.PI*r*r)*h;
        }
    }
}
