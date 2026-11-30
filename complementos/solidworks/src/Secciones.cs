// Operaciones en planos principales. Evaluación de fórmulas del catálogo local en mm.
using System;
using System.IO;
using System.Linq;
using System.Globalization;
using System.Collections.Generic;
using System.Web.Script.Serialization;
using SolidWorks.Interop.sldworks;
namespace Cotas3D.SolidWorks {
    internal sealed partial class Modelo {
        static readonly string[] idsSecciones={"carril","escuadra","bisagra","caja","corredera"};
        internal static bool UsaSecciones(string id){return Array.IndexOf(idsSecciones,id)>=0;}
        static Dictionary<string,object> Catalogo(){
            string dir=System.IO.Path.GetDirectoryName(typeof(Modelo).Assembly.Location);
            return (Dictionary<string,object>)new JavaScriptSerializer{MaxJsonLength=4000000}.DeserializeObject(File.ReadAllText(System.IO.Path.Combine(dir,"recursos","secciones.json")));
        }
        static object[] Partes(Diseno d,Dictionary<string,object> cat){
            string key=d.Id;
            if(key=="caja")key+="|"+String.Join("|",new[]{"closure","mount","vent","pcb","insert","screw"}.Select(k=>d.Opciones[k]))+"|"+(d["window"]>0?"1":"0");
            return (object[])((Dictionary<string,object>)cat["recetas"])[key];
        }
        internal static string[] Etiquetas(Diseno d){
            return Partes(d,Catalogo()).Cast<object[]>().Select(par=>(string)par[0]).ToArray();
        }
        sealed class Medida{
            internal double N; internal string E;
            internal Medida(double v,string e){N=v;E=e;}
        }
        Medida Calcular(object formula){
            var pila=new Stack<Medida>();
            foreach(object token in (object[])formula){
                string k=token as string;
                if(k==null){double n=Convert.ToDouble(token,CultureInfo.InvariantCulture);pila.Push(new Medida(n,n.ToString("R",CultureInfo.InvariantCulture)));continue;}
                if(d.Cotas.ContainsKey(k)){
                    pila.Push(new Medida(d[k],"("+Q(Diseno.Nombres[k])+" / 1mm)"));continue;
                }
                Medida b=pila.Pop();
                if(k=="neg"){pila.Push(new Medida(-b.N,"(-"+b.E+")"));continue;}
                Medida a=pila.Pop();
                if(k=="max"){pila.Push(new Medida(Math.Max(a.N,b.N),"(("+a.E+" + "+b.E+" + abs("+a.E+" - "+b.E+"))/2)"));continue;}
                double v=k=="+"?a.N+b.N:k=="-"?a.N-b.N:k=="*"?a.N*b.N:a.N/b.N;
                pila.Push(new Medida(v,"("+a.E+" "+k+" "+b.E+")"));
            }
            Medida res=pila.Pop();return new Medida(res.N,"("+res.E+" * 1mm)");
        }
        void Secciones(int parte){
            var cat=Catalogo();object[] ops=(object[])cat["operaciones"];
            var tarea=(object[])Partes(d,cat)[parte];
            var planos=new List<Feature>();
            for(Feature f=(Feature)doc.FirstFeature();f!=null && planos.Count<3;f=(Feature)f.GetNextFeature())
                if(f.GetTypeName2()=="RefPlane")planos.Add(f);
            int i=0;
            foreach(object num in (object[])tarea[1]){
                var op=(object[])ops[Convert.ToInt32(num)];string eje=(string)op[2];
                int idx=eje=="XY"?0:eje=="XZ"?1:2;
                Feature basePlano=planos[idx];
                var z=Calcular(op[3]);var h=Calcular(op[4]);
                // Front XY; Top apunta a +Y; Right apunta a +X. El catálogo XZ apunta a -Y.
                double signo=eje=="XZ"?-1:1;
                if(Math.Abs(z.N)>1e-9){
                    doc.ClearSelection2(true);Seleccion(basePlano);
                    bool invertir=signo*z.N<0;
                    var rp=(RefPlane)doc.FeatureManager.InsertRefPlane(8|(invertir?256:0),Math.Abs(z.N)/1000,0,0,0,0);
                    basePlano=Nombrar((Feature)rp,"PlanoSeccion"+i);
                    Enlazar(basePlano,1,(z.N<0?"-":"")+z.E);
                }
                Iniciar(basePlano);
                var sk=sm.ActiveSketch;
                double[] m=(double[])sk.ModelToSketchTransform.ArrayData;
                var puntos=new List<Vertice>();
                double[] n=eje=="XY"?new[]{0.0,0.0,1.0}:eje=="XZ"?new[]{0.0,-1.0,0.0}:new[]{1.0,0.0,0.0};
                foreach(object[] pt in (object[])op[5]){
                    Medida a=Calcular(pt[0]),b=Calcular(pt[1]);
                    Medida[] global=eje=="XY"?new[]{a,b,z}:eje=="XZ"?new[]{a,new Medida(-z.N,"-"+z.E),b}:new[]{z,a,b};
                    Func<int,Medida> local=j=>{
                        double v=m[9+j]*1000;var terms=new List<string>();
                        for(int k=0;k<3;k++){
                            double coef=m[3*k+j];
                            if(Math.Abs(coef)<1e-7)continue;
                            v+=coef*global[k].N;
                            terms.Add((coef<0?"-":"+")+global[k].E);
                        }
                        return new Medida(v,"(0mm "+String.Join(" ",terms)+")");
                    };
                    var x=local(0);var y=local(1);puntos.Add(new Vertice(x.N,y.N,x.E,y.E));
                }
                if(op[6]==null)Poligono(puntos.ToArray());
                else{
                    var r=Calcular(op[6]);string diam="DiametroSeccion"+i;
                    Ecuacion(diam,"2 * "+r.E);
                    var p=puntos[0];Circulo(p.X,p.Y,p.Ex,p.Ey,2*r.N,diam);
                }
                Cerrar("PerfilSeccion"+i);
                bool haciaNormal=n[0]*m[2]+n[1]*m[5]+n[2]*m[8]>0;
                bool corta=(bool)op[1];
                Feature feat=corta?doc.FeatureManager.FeatureCut3(true,false,haciaNormal,0,0,h.N/1000,0,false,false,false,false,0,0,false,false,false,false,false,true,true,true,true,false,0,0,false):
                    doc.FeatureManager.FeatureExtrusion2(true,false,!haciaNormal,0,0,h.N/1000,0,false,false,false,false,0,0,false,false,false,false,true,true,true,0,0,false);
                Enlazar(Nombrar(feat,(string)op[0]+(++i)),1,h.E);
            }
        }
        internal static void CompararReferencia(ModelDoc2 doc,Diseno d,int parte){
            var json=new JavaScriptSerializer();
            string dir=System.IO.Path.GetDirectoryName(typeof(Modelo).Assembly.Location);
            var casos=(Dictionary<string,object>)json.DeserializeObject(File.ReadAllText(System.IO.Path.Combine(dir,"recursos","ensayos.json")));
            foreach(Dictionary<string,object> caso in (object[])casos[d.Id]){
                var valores=(Dictionary<string,object>)caso["values"];
                if(!d.Cotas.All(k=>Convert.ToDouble(valores[k.Key],CultureInfo.InvariantCulture)==k.Value) ||
                   !d.Opciones.All(k=>Equals(valores[k.Key],k.Value)))continue;
                var refe=(Dictionary<string,object>)((object[])caso["parts"])[parte];
                double vol=Convert.ToDouble(refe["volumeMm3"],CultureInfo.InvariantCulture);
                Body2 body=(Body2)((object[])((PartDoc)doc).GetBodies2(0,false))[0];
                var props=(double[])body.GetMassProperties(1);
                Exigir(Math.Abs(vol-props[3]*1e9)<=Math.Max(.01,vol*.00001),"Volumen distinto de la referencia Cotas3D.");
                var caja=(object[])refe["boundsMm"];
                for(int eje=0;eje<3;eje++)for(int lado=0;lado<2;lado++){
                    int s=2*lado-1;double x,y,z;
                    body.GetExtremePoint(eje==0?s:0,eje==1?s:0,eje==2?s:0,out x,out y,out z);
                    double esperado=Convert.ToDouble(((object[])caja[lado])[eje],CultureInfo.InvariantCulture);
                    Exigir(Math.Abs(1000*(eje==0?x:eje==1?y:z)-esperado)<=.001,"Envolvente incorrecta.");
                }
                return;
            }
        }
        internal static void ComprobarCuerpo(ModelDoc2 doc){
            object[] bodies=(object[])((PartDoc)doc).GetBodies2(0,false);
            Exigir(bodies!=null && bodies.Length==1,"Se esperaba un sólido en esta pieza.");
            var b=(Body2)bodies[0];var fallos=b.Check3;
            Exigir(fallos==null||fallos.Count==0,"Fallo topológico.");
        }
    }
}
