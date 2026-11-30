using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using SolidWorks.Interop.sldworks;
using SolidWorks.Interop.swconst;

namespace Cotas3D.SolidWorks {
    internal sealed class Modelo {
        readonly ModelDoc2 doc;
        readonly SketchManager sm;
        readonly Diseno d;
        readonly EquationMgr equations;
        readonly List<Feature> features=new List<Feature>();
        readonly HashSet<string> puntosAcotados=new HashSet<string>();
        SketchPoint referencia;
        SketchLine[] lados;
        Feature plano;
        const double RefMM=40;
        internal Modelo(ModelDoc2 model,Diseno design){
            doc=model; d=design; sm=doc.SketchManager; equations=(EquationMgr)doc.GetEquationMgr();
        }
        static string Q(string s){return "\""+s+"\"";}
        static void Exigir(bool ok,string msg){if(!ok) throw new InvalidDataException(msg);}
        void Ecuacion(string nombre,string exp){
            nombre=String.Join("@",nombre.Split('@').Take(2));
            string eq=Q(nombre)+" = "+exp;
            Exigir(equations.Add2(-1,eq,true)>=0,"No se pudo vincular "+eq);
        }
        void Seleccion(Feature f,bool append=false,int marca=0){
            Exigir(f!=null && f.Select2(append,marca),"No se pudo seleccionar la operación.");
        }
        Feature Nombrar(Feature f,string nombre){
            Exigir(f!=null,"No se pudo construir "+nombre+"."); f.Name=nombre; features.Add(f); return f;
        }
        void Enlazar(Feature feature,int index,string formula){
            string k="D"+index+"@"+feature.Name;
            Exigir(doc.Parameter(k)!=null,"No se encontró la cota "+k);
            Ecuacion(k,formula);
        }
        void Iniciar(Feature soporte){
            doc.ClearSelection2(true); Seleccion(soporte); sm.InsertSketch(true);
            Exigir(sm.ActiveSketch!=null,"No se pudo activar el croquis.");
            puntosAcotados.Clear();
            sm.AddToDB=true;
            referencia=sm.CreatePoint(-RefMM/1000,-RefMM/1000,0);
            sm.AddToDB=false;
            doc.ClearSelection2(true); referencia.Select4(false,null); doc.SketchAddConstraints("sgFIXED");
        }
        Feature Cerrar(string nombre){
            sm.AddToDB=false; doc.ClearSelection2(true); doc.EditRebuild3();
            Sketch sketch=sm.ActiveSketch;
            Exigir(sketch.GetConstrainedStatus()==(int)swConstrainedStatus_e.swFullyConstrained,
                "El croquis "+nombre+" no está completamente definido.");
            sm.InsertSketch(true);
            Feature f=(Feature)sketch;f.Name=nombre;doc.ClearSelection2(true);Seleccion(f);return f;
        }
        void Posicionar(SketchPoint p,string x,string y){
            // Punto de referencia a -40 mm en ambos ejes. Así las cotas son siempre positivas,
            // incluso para vértices simétricos o centros que coinciden con el origen.
            if(!puntosAcotados.Add(String.Join(":",(int[])p.GetID())))return;
            for(int eje=0;eje<2;eje++){
                doc.ClearSelection2(true);
                Exigir(referencia.Select4(false,null)&&p.Select4(true,null),"No se pudieron seleccionar los puntos de cota.");
                DisplayDimension dd=(DisplayDimension)(eje==0?doc.AddHorizontalDimension2(p.X,-.045,0):doc.AddVerticalDimension2(-.045,p.Y,0));
                Exigir(dd!=null,"No se pudo acotar la posición del punto.");
                Ecuacion(((Dimension)dd.GetDimension2(0)).FullName,"40mm + ("+(eje==0?x:y)+")");
            }
        }
        sealed class Vertice {
            internal double X,Y;internal string Ex,Ey;
            internal Vertice(double x,double y,string ex,string ey){X=x;Y=y;Ex=ex;Ey=ey;}
        }
        void Poligono(Vertice[] v){
            sm.AddToDB=true;
            lados=new SketchLine[v.Length];
            for(int i=0;i<v.Length;i++){
                var a=v[i];var b=v[(i+1)%v.Length];
                lados[i]=(SketchLine)sm.CreateLine(a.X/1000,a.Y/1000,0,b.X/1000,b.Y/1000,0);
            }
            sm.AddToDB=false;
            for(int i=0;i<v.Length;i++){
                SketchPoint a=(SketchPoint)lados[(i+v.Length-1)%v.Length].GetEndPoint2();
                SketchPoint b=(SketchPoint)lados[i].GetStartPoint2();
                int[] ai=(int[])a.GetID(),bi=(int[])b.GetID();
                if(!ai.SequenceEqual(bi)){
                    doc.ClearSelection2(true);a.Select4(false,null);b.Select4(true,null);
                    doc.SketchAddConstraints("sgMERGEPOINTS");
                }
            }
            for(int i=0;i<v.Length;i++) Posicionar((SketchPoint)lados[i].GetStartPoint2(),v[i].Ex,v[i].Ey);
        }
        void Circulo(double x,double y,string ex,string ey,double diam,string nombre){
            sm.AddToDB=true;
            SketchSegment seg=sm.CreateCircleByRadius(x/1000,y/1000,0,diam/2000);
            sm.AddToDB=false;
            Posicionar((SketchPoint)((SketchArc)seg).GetCenterPoint2(),ex,ey);
            doc.ClearSelection2(true);seg.Select4(false,null);
            DisplayDimension dd=(DisplayDimension)doc.AddDiameterDimension2((x+diam*.6)/1000,y/1000,0);
            Exigir(dd!=null,"No se pudo acotar el diámetro.");Ecuacion(((Dimension)dd.GetDimension2(0)).FullName,Q(nombre));
        }
        string Cantidad(string clave){return d[clave]==1?"1":Q(Diseno.Nombres[clave]);}
        void Base(){
            Iniciar(plano);
            string cero="0mm";
            if(d.Id=="viga"||d.Id=="placa"){
                bool placa=d.Id=="placa";
                double x=placa?d["cols"]*d["pitch"]:d["length"],y=placa?d["rows"]*d["pitch"]:d["width"];
                string ex=placa?Cantidad("cols")+" * "+Q("Paso"):Q("Largo");
                string ey=placa?Cantidad("rows")+" * "+Q("Paso"):Q("Ancho");
                Poligono(new[]{new Vertice(0,0,cero,cero),new Vertice(x,0,ex,cero),new Vertice(x,y,ex,ey),new Vertice(0,y,cero,ey)});
            }else if(d.Id=="hex"){
                double a=d["flat"]/2,b=d["flat"]/Math.Sqrt(3);
                string x=Q("EntreCaras")+"/2",y=Q("EntreCaras")+"/SQR(3)";
                Poligono(new[]{new Vertice(0,b,cero,y),new Vertice(a,b/2,x,y+"/2"),new Vertice(a,-b/2,x,"-"+y+"/2"),
                    new Vertice(0,-b,cero,"-"+y),new Vertice(-a,-b/2,"-"+x,"-"+y+"/2"),new Vertice(-a,b/2,"-"+x,y+"/2")});
                Circulo(0,0,cero,cero,d["bore"],"DiametroTaladro");
            }else{
                Circulo(0,0,cero,cero,d["outer"],"DiametroExterior");
                Circulo(0,0,cero,cero,d["bore"],"DiametroTaladro");
            }
            Cerrar("PerfilBase");
            var boss=Nombrar(doc.FeatureManager.FeatureExtrusion2(true,false,false,0,0,d["height"]/1000,0,false,false,false,false,
                0,0,false,false,false,false,true,true,true,0,0,false),"BaseParametrica");
            Enlazar(boss,1,Q("Altura"));
        }
        Feature Corte(Feature superior,bool conico){
            Iniciar(superior);double centro=d["pitch"]/2;string pos=Q("Paso")+" / 2";
            Circulo(centro,centro,pos,pos,d[conico?"sink":"bore"],conico?"DiametroAvellanado":"DiametroTaladro");
            Cerrar(conico?"PerfilAvellanado":"PerfilTaladro");
            double profundidad=conico?(d["sink"]-d["bore"])/2000:d["height"]/1000;
            Feature f=Nombrar(doc.FeatureManager.FeatureCut3(true,false,false,conico?0:1,0,profundidad,0,
                conico,false,true,false,Math.PI/4,0,false,false,false,false,false,true,true,true,true,false,0,0,false),
                conico?"Avellanado90":"TaladroPasante");
            if(conico) Enlazar(f,1,"("+Q("DiametroAvellanado")+" - "+Q("DiametroTaladro")+")/2");
            return f;
        }
        void Marca(SketchLine linea,int n){
            SelectData sd=((SelectionMgr)doc.SelectionManager).CreateSelectData();sd.Mark=n;
            Exigir(((SketchSegment)linea).Select4(true,sd),"Dirección del patrón no disponible.");
        }
        void VincularPar(Feature patron,int primero,string clave){
            // Las cotas de cantidad y distancia se distinguen por su valor en SI.
            string n1="D"+primero+"@"+patron.Name,n2="D"+(primero+1)+"@"+patron.Name;
            Dimension a=(Dimension)doc.Parameter(n1),b=(Dimension)doc.Parameter(n2);
            Exigir(a!=null && b!=null,"Faltan cotas del patrón.");
            if(a.SystemValue<1){var tmp=a;a=b;b=tmp;}
            Exigir(Math.Abs(a.SystemValue-d[clave])<1e-7&&Math.Abs(b.SystemValue-d["pitch"]/1000)<1e-7,
                "No se pudieron identificar cantidad y paso en la matriz.");
            Ecuacion(a.FullName,Q(Diseno.Nombres[clave])); Ecuacion(b.FullName,Q("Paso"));
        }
        void Placa(){
            doc.ClearSelection2(true);Seleccion(plano);
            RefPlane rp=(RefPlane)doc.FeatureManager.InsertRefPlane(8,d["height"]/1000,0,0,0,0);
            Exigir(rp!=null,"No se pudo crear el plano de taladrado.");
            Feature top=Nombrar((Feature)rp,"PlanoSuperior");Enlazar(top,1,Q("Altura"));
            var semillas=new List<Feature>{Corte(top,false)};
            if(d["sink"]>d["bore"])semillas.Add(Corte(top,true));
            int cols=(int)d["cols"],rows=(int)d["rows"];
            if(cols==1 && rows==1)return;
            doc.ClearSelection2(true);
            Marca(lados[cols>1?0:1],1);if(cols>1 && rows>1)Marca(lados[1],2);
            foreach(var f in semillas)Seleccion(f,true,4);
            var patron=Nombrar(doc.FeatureManager.FeatureLinearPattern3(cols>1?cols:rows,d["pitch"]/1000,
                cols>1?rows:1,d["pitch"]/1000,false,false,"","",false,false),"MatrizTaladros");
            VincularPar(patron,1,cols>1?"cols":"rows");if(cols>1 && rows>1)VincularPar(patron,3,"rows");
        }
        internal void Construir(){
            for(Feature f=(Feature)doc.FirstFeature();f!=null;f=(Feature)f.GetNextFeature()){
                if(f.GetTypeName2()=="RefPlane"){plano=f;break;}
            }
            Exigir(plano!=null,"Se necesita una plantilla de pieza con planos estándar.");
            foreach(var kv in d.Cotas){
                bool cuenta=kv.Key=="cols"||kv.Key=="rows";
                if((cuenta && kv.Value==1)||(kv.Key=="sink"&&kv.Value==d["bore"]))continue;
                Ecuacion(Diseno.Nombres[kv.Key],kv.Value.ToString("R",CultureInfo.InvariantCulture)+(cuenta?"":"mm"));
            }
            bool before=sm.AddToDB;
            try{Base();if(d.Id=="placa")Placa();}finally{sm.AddToDB=before;}
            doc.ClearSelection2(true);doc.ForceRebuild3(false);
            foreach(Feature f in features){bool warning;int code=f.GetErrorCode2(out warning);
                Exigir(code==0,"Reconstrucción pendiente en "+f.Name+" ("+code+").");}
            Verificar(doc,d);
            doc.ViewZoomtofit2();
        }
        internal static void Verificar(ModelDoc2 doc,Diseno d){
            var cuerpos=(object[])((PartDoc)doc).GetBodies2((int)swBodyType_e.swSolidBody,false);
            Exigir(cuerpos!=null&&cuerpos.Length==1,"Se esperaba un solo sólido.");
            var body=(Body2)cuerpos[0];
            var fallos=(FaultEntity)body.Check3;
            Exigir(fallos==null || fallos.Count==0,"El núcleo de SOLIDWORKS detectó un fallo topológico.");
            if(d.Id=="casquillo" || d.Id=="arandela" || d.Id=="hex"){
                var diametros=new List<double>();
                foreach(Face2 cara in (object[])body.GetFaces()){
                    Surface superficie=(Surface)cara.GetSurface();
                    if(!superficie.IsCylinder())continue;
                    var cil=(double[])superficie.CylinderParams;
                    Exigir(Math.Abs(cil[0])*1000<=.001 && Math.Abs(cil[1])*1000<=.001 &&
                        Math.Abs(Math.Abs(cil[5])-1)<=1e-8,"Eje cilíndrico descentrado o inclinado.");
                    diametros.Add(cil[6]*2000);
                }
                var esperados=d.Id=="hex"?new[]{d["bore"]}:new[]{d["bore"],d["outer"]};
                foreach(double diam in esperados)Exigir(diametros.Any(n=>Math.Abs(n-diam)<=.001),"Diámetro incorrecto.");
            }
            if(d.Id=="placa"){
                var centros=new HashSet<int>();int conicos=0;
                foreach(Face2 face in (object[])body.GetFaces()){
                    Surface sup=(Surface)face.GetSurface();
                    if(sup.IsCone())conicos++;
                    if(!sup.IsCylinder())continue;
                    var c=(double[])sup.CylinderParams;
                    double px=c[0]*1000,py=c[1]*1000,paso=d["pitch"];
                    int i=(int)Math.Round(px/paso-.5),j=(int)Math.Round(py/paso-.5);
                    Exigir(i>=0 && j>=0 && i<d["cols"] && j<d["rows"] &&
                        Math.Abs(px-(i+.5)*paso)<=.001 && Math.Abs(py-(j+.5)*paso)<=.001 &&
                        Math.Abs(c[6]*2000-d["bore"])<=.001,"Centro o diámetro de taladro incorrecto.");
                    centros.Add(i+10*j);
                }
                if(d["sink"]>d["bore"]){
                    var bocas=new HashSet<int>();var fondos=new HashSet<int>();
                    foreach(Edge borde in (object[])body.GetEdges()){
                        Curve curva=(Curve)borde.GetCurve();
                        if(!curva.IsCircle())continue;
                        var circ=(double[])curva.CircleParams;
                        double paso=d["pitch"],z=circ[2]*1000,diam=circ[6]*2000;
                        int i=(int)Math.Round(circ[0]*1000/paso-.5),j=(int)Math.Round(circ[1]*1000/paso-.5);
                        if(i<0 || j<0 || i>=d["cols"] || j>=d["rows"] ||
                            Math.Abs(circ[0]*1000-(i+.5)*paso)>.001 || Math.Abs(circ[1]*1000-(j+.5)*paso)>.001)continue;
                        if(Math.Abs(z-d["height"])<=.001 && Math.Abs(diam-d["sink"])<=.001)bocas.Add(i+10*j);
                        double fondo=d["height"]-(d["sink"]-d["bore"])/2;
                        if(Math.Abs(z-fondo)<=.001 && Math.Abs(diam-d["bore"])<=.001)fondos.Add(i+10*j);
                    }
                    Exigir(bocas.SetEquals(centros) && fondos.SetEquals(centros),"Altura o diámetro del asiento cónico incorrecto.");
                }
                Exigir(centros.Count==(int)(d["cols"]*d["rows"]) && conicos==(d["sink"]>d["bore"]?centros.Count:0),
                    "Número de agujeros o avellanados incorrecto.");
            }
            var props=(double[])body.GetMassProperties(1);
            double esperado=d.Volumen(),medido=props[3]*1e9;
            Exigir(Math.Abs(medido-esperado)<=Math.Max(.01,esperado*.00001),"Volumen fuera de tolerancia.");
            double w,h;
            if(d.Id=="placa"){w=d["cols"]*d["pitch"];h=d["rows"]*d["pitch"];}
            else if(d.Id=="viga"){w=d["length"];h=d["width"];}
            else if(d.Id=="hex"){w=d["flat"];h=2*w/Math.Sqrt(3);}
            else{w=d["outer"];h=w;}
            bool centrado=d.Id!="placa"&&d.Id!="viga";
            double[] min={centrado?-w/2:0,centrado?-h/2:0,0},size={w,h,d["height"]};
            for(int i=0;i<3;i++)foreach(int sign in new[]{-1,1}){
                double x,y,z;body.GetExtremePoint(i==0?sign:0,i==1?sign:0,i==2?sign:0,out x,out y,out z);
                double a=(i==0?x:i==1?y:z)*1000;
                Exigir(Math.Abs(a-min[i]-(sign>0?size[i]:0))<=.001,"Envolvente incorrecta en "+"XYZ"[i]+".");
            }
        }
    }
}
