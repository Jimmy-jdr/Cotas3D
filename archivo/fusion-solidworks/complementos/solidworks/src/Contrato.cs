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
        public Dictionary<string,string> Opciones=new Dictionary<string,string>();
        public Dictionary<string,double> Cotas = new Dictionary<string,double>();
        public double this[string k] { get { return Cotas[k]; } }
        internal static readonly Dictionary<string,string> Nombres = new Dictionary<string,string>{
            {"slot","AnchoColiso"},{"leaf","AnchoHoja"},{"pin","DiametroEje"},{"rail","AnchoCarril"},{"lip","EspesorAla"},{"arm","Brazo"},{"spring","Patilla"},{"catch","Solape"},{"insertD","DiametroInserto"},{"insertL","LargoInserto"},{"pitchX","PasoX"},{"pitchY","PasoY"},{"stand","AlturaPoste"},{"pilot","Piloto"},{"window","Ventana"},{"windowH","AltoVentana"},{"span","Luz"},{"angle","Angulo"},{"tube","DiametroTubo"},{"gap","Holgura"},{"wall","Pared"},{"outer","DiametroExterior"},{"bore","DiametroTaladro"},{"height","Altura"},{"flat","EntreCaras"},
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
            if(Array.IndexOf(new[]{"viga","casquillo","arandela","hex","placa","organizador","abrazadera","puente","escuadra","carril","caja","bisagra","corredera"},d.Id)<0) throw new InvalidDataException("Esta plantilla está pendiente en SOLIDWORKS. Consulta la matriz de compatibilidad de Cotas3D.");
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
                    var v=Campo(values,field.Key);Regla(v,Objeto(field.Value,field.Key),field.Key);if(v is string)d.Opciones.Add(field.Key,(string)v);else d.Cotas.Add(field.Key,Numero(v,field.Key));
                }
                break;
            }
            if(d.Cotas.Count==0) throw new InvalidDataException("No se ha encontrado la receta.");
            if(d.Id=="placa"){
                if(d["bore"]>d["sink"]||d["sink"]>=d["pitch"]||(d["sink"]-d["bore"])/2>=d["height"])
                    throw new InvalidDataException("El avellanado debe conservar el paso y un tramo cilíndrico.");
            } else if(d.Id=="caja"){
                if(d.Opciones["pcb"]=="Cuatro postes" && (d["pitchX"]>d["length"]-2*d["wall"]-5 || d["pitchY"]>d["width"]-2*d["wall"]-5 || d["stand"]+d["wall"]+3>=d["height"]))throw new InvalidDataException("Los postes deben caber dentro de la caja.");
                if(d["window"]>0 && (d["window"]>=d["width"]-2*d["wall"] || d["windowH"]>d["height"]-3*d["wall"]))throw new InvalidDataException("La ventana debe dejar pared y fondo.");
            } else if(d.Cotas.ContainsKey("bore") && d.Id!="viga" && d.Id!="organizador" && d.Id!="abrazadera" && d.Id!="puente" && d["bore"]>=d[d.Id=="hex"?"flat":"outer"])
                throw new InvalidDataException("El taladro debe ser menor que el exterior.");
            return d;
        }
        internal IEnumerable<double[]> Tramos(string eje,string cuenta){
            int n=(int)this[cuenta]; double l=this[eje], t=this["wall"];
            for(int i=0;i<n;i++){
                double a=i==0?t:i*l/n+t/2,b=i+1==n?l-t:(i+1)*l/n-t/2;
                if(b-a>1e-8)yield return new[]{a,b,(double)i};
            }
        }
        public double Volumen() {
            if(Id=="abrazadera"){
                double r=this["tube"]/2+this["gap"],R=r+this["wall"],a=.55*r;
                Func<double,double> franja=q=>a*Math.Sqrt(q*q-a*a)+q*q*Math.Asin(a/q);
                return (Math.PI*(R*R-r*r)-franja(R)+franja(r))*this["width"];
            }
            double h=this["height"];
            if(Id=="puente"){
                double avance=h*Math.Tan(this["angle"]*Math.PI/180);
                return 10*((8+this["span"])*(h+4)-this["span"]*h+avance*(2+h/2));
            }
            if(Id=="organizador"){
                double libreX=0,libreY=0;
                foreach(var tramo in Tramos("length","cols"))libreX+=tramo[1]-tramo[0];
                foreach(var tramo in Tramos("width","rows"))libreY+=tramo[1]-tramo[0];
                return this["length"]*this["width"]*h-libreX*libreY*(h-this["wall"]);
            }
            if(Id=="viga") return this["width"]*this["length"]*h;
            double radioTaladro=this["bore"]/2;
            if(Id=="placa"){
                double R=this["sink"]/2,z=R-radioTaladro;
                return this["rows"]*this["cols"]*(Math.Pow(this["pitch"],2)*h-Math.PI*(radioTaladro*radioTaladro*(h-z)+z*(R*R+R*radioTaladro+radioTaladro*radioTaladro)/3));
            }
            double area=Id=="hex"? Math.Sqrt(3)*Math.Pow(this["flat"],2)/2:Math.PI*Math.Pow(this["outer"],2)/4;
            return (area-Math.PI*radioTaladro*radioTaladro)*h;
        }
    }
}
