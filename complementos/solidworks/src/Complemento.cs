using System;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using Microsoft.Win32;
using SolidWorks.Interop.sldworks;
using SolidWorks.Interop.swpublished;
using SolidWorks.Interop.swconst;
using Path=System.IO.Path;

[assembly: AssemblyTitle("Cotas3D para SOLIDWORKS")]
[assembly: AssemblyVersion("1.1.1.0")]
[assembly: AssemblyCopyright("© 2026 Jaime Díaz Rodríguez (Jimmy-jdr)")]
[assembly: ComVisible(false)]
namespace Cotas3D.SolidWorks {
    [ComVisible(true),Guid("067B3936-100C-4828-A0EF-FFB72D21E04F"),InterfaceType(ComInterfaceType.InterfaceIsIDispatch)]
    public interface IComandos {
        [DispId(1)] void Importar();
        [DispId(2)] void Ensayar();
    }
    [ComVisible(true),Guid("497C978B-85F4-4353-8D0D-4B60C3F3F273"),ProgId("Cotas3D.SolidWorks.Importador"),
     ClassInterface(ClassInterfaceType.None),ComDefaultInterface(typeof(IComandos))]
    public sealed class Complemento:ISwAddin,IComandos {
        const int Grupo=92031;
        const string Titulo="Cotas3D";
        SldWorks sw;
        CommandManager manager;
        CommandTab tab;
        static string Dir {get{return Path.GetDirectoryName(typeof(Complemento).Assembly.Location);}}
        public bool ConnectToSW(object ThisSW,int Cookie){
            try{
                sw=(SldWorks)ThisSW;
                sw.SetAddinCallbackInfo2(0,this,Cookie);
                manager=sw.GetCommandManager(Cookie);
                int err=0;
                CommandGroup grupo=manager.CreateCommandGroup2(Grupo,Titulo,"Diseños paramétricos Cotas3D","Importar JSON",-1,true,ref err);
                if(grupo==null)throw new Exception("No se pudo crear la barra de herramientas.");
                var icons=new[]{20,32,40,64,96,128}.Select(n=>Path.Combine(Dir,"recursos","logo"+n+".png")).ToArray();
                grupo.IconList=icons;grupo.MainIconList=icons;
                int importar=grupo.AddCommandItem2("Importar diseño Cotas3D",-1,"Abrir un diseño JSON local","Importar diseño Cotas3D",0,"Importar","",1,3);
                grupo.AddCommandItem2("Comprobar instalación Cotas3D",-1,"Ensayo de edición y reapertura","Comprobar instalación",0,"Ensayar","",2,1);
                grupo.HasToolbar=true;grupo.HasMenu=true;grupo.Activate();
                int pieza=(int)swDocumentTypes_e.swDocPART;
                tab=manager.GetCommandTab(pieza,Titulo);
                if(tab!=null)manager.RemoveCommandTab(tab);
                tab=manager.AddCommandTab(pieza,Titulo);
                CommandTabBox box=tab.AddCommandTabBox();
                if(!box.AddCommands(new[]{grupo.get_CommandID(importar)},new[]{(int)swCommandTabButtonTextDisplay_e.swCommandTabButton_TextBelow}))
                    throw new Exception("No se pudo añadir el botón al CommandManager.");
                return true;
            }catch(Exception e){Aviso("No se pudo cargar el complemento. "+e.Message);DisconnectFromSW();return false;}
        }
        public bool DisconnectFromSW(){
            if(manager!=null){
                if(tab!=null)manager.RemoveCommandTab(tab);
                manager.RemoveCommandGroup2(Grupo,true);
            }
            tab=null;manager=null;sw=null;return true;
        }
        static void Aviso(string mensaje){MessageBox.Show(mensaje,Titulo,MessageBoxButtons.OK,MessageBoxIcon.Information);}
        ModelDoc2 Crear(Diseno d,int parte=0){
            string plantilla=sw.GetUserPreferenceStringValue((int)swUserPreferenceStringValue_e.swDefaultTemplatePart);
            if(!File.Exists(plantilla))throw new InvalidDataException("Selecciona una plantilla de pieza en Opciones del sistema → Plantillas predeterminadas.");
            ModelDoc2 doc=(ModelDoc2)sw.NewDocument(plantilla,0,0,0);
            if(doc==null)throw new InvalidDataException("No se pudo abrir una pieza nueva.");
            int pref=(int)swUserPreferenceToggle_e.swInputDimValOnCreate;
            bool old=sw.GetUserPreferenceToggle(pref);
            try{
                sw.SetUserPreferenceToggle(pref,false);
                new Modelo(doc,d).Construir(parte);
                return doc;
            }catch{sw.CloseDoc(doc.GetTitle());throw;}
            finally{sw.SetUserPreferenceToggle(pref,old);}
        }
        ModelDoc2 ImportarDocumento(Diseno d,string destino){
            if(!Modelo.UsaSecciones(d.Id))return Crear(d);
            string[] nombres=Modelo.Etiquetas(d);
            if(nombres.Length==1)return Crear(d);
            string plantilla=sw.GetUserPreferenceStringValue((int)swUserPreferenceStringValue_e.swDefaultTemplateAssembly);
            if(!File.Exists(plantilla))throw new IOException("Selecciona una plantilla predeterminada de ensamblaje.");
            string carpeta=Path.Combine(destino,"Cotas3D-"+d.Id+"-"+Guid.NewGuid().ToString("N").Substring(0,8));
            Directory.CreateDirectory(carpeta);
            var creados=new System.Collections.Generic.List<ModelDoc2>();
            ModelDoc2 conjunto=null;
            try{
                var rutas=new string[nombres.Length];
                for(int i=0;i<nombres.Length;i++){
                    var doc=Crear(d,i);creados.Add(doc);
                    rutas[i]=Path.Combine(carpeta,nombres[i]+".sldprt");
                    Guardar(doc,rutas[i]);
                }
                conjunto=(ModelDoc2)sw.NewDocument(plantilla,0,0,0);
                if(conjunto==null)throw new IOException("No se pudo crear el ensamblaje.");
                var asm=(AssemblyDoc)conjunto;
                for(int i=0;i<rutas.Length;i++){
                    var componente=asm.AddComponent5(rutas[i],0,"",false,"",0,0,0);
                    if(componente==null)throw new IOException("No se pudo insertar "+nombres[i]);
                    // El segundo componente está libre al insertarlo. Colocación por origen.
                    var util=(MathUtility)sw.GetMathUtility();
                    double[] m={1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0};
                    if(i==1 && d.Id=="caja"){
                        m[4]=-1;m[8]=-1;m[9]=-(d["length"]+12)/1000;m[10]=d["width"]/1000;m[11]=(d["height"]+d["wall"])/1000;
                    }else if(i==1 && d.Id=="corredera"){
                        m[9]=-(d["length"]+6)/1000;m[10]=(d["wall"]/2+d["gap"])/1000;m[11]=(d["height"]-2*d["wall"])/1000;
                    }
                    componente.Transform2=(MathTransform)util.CreateTransform(m);
                    var real=(double[])((MathTransform)componente.Transform2).ArrayData;
                    for(int j=0;j<13;j++)if(Math.Abs(real[j]-m[j])>1e-8)throw new IOException("Posición incorrecta de "+nombres[i]);
                }
                conjunto.ForceRebuild3(false);
                Guardar(conjunto,Path.Combine(carpeta,d.Id+".sldasm"));
                conjunto.ViewZoomtofit2();return conjunto;
            }catch{
                if(conjunto!=null)sw.CloseDoc(conjunto.GetTitle());
                throw;
            }finally{foreach(var doc in creados)sw.CloseDoc(doc.GetTitle());}
        }
        static void Guardar(ModelDoc2 doc,string ruta){
            int error=0,aviso=0;
            if(!doc.Extension.SaveAs(ruta,0,1,null,ref error,ref aviso)||error!=0)throw new IOException("Error al guardar "+ruta+" ("+error+").");
        }
        public void Importar(){
            using(var dlg=new OpenFileDialog{Title="Importar diseño Cotas3D",Filter="Diseños JSON (*.json)|*.json",CheckFileExists=true}){
                if(dlg.ShowDialog()!=DialogResult.OK)return;
                try{
                    var d=Diseno.Leer(dlg.FileName);string dir=null;
                    if(Modelo.UsaSecciones(d.Id) && Modelo.Etiquetas(d).Length>1){
                        using(var folder=new FolderBrowserDialog{Description="Carpeta para guardar las piezas y el ensamblaje"}){
                            if(folder.ShowDialog()!=DialogResult.OK)return;dir=folder.SelectedPath;
                        }
                    }
                    ImportarDocumento(d,dir);Aviso("Diseño creado. Abre las ecuaciones de cada pieza para editar sus cotas.");
                }
                catch(Exception e){Aviso("No se completó la importación. "+e.Message);}
            }
        }
        static void Cambiar(ModelDoc2 doc,Diseno d,string key,double nuevo){
            EquationMgr eq=(EquationMgr)doc.GetEquationMgr();
            string lhs="\""+Diseno.Nombres[key]+"\"";
            for(int i=0;i<eq.GetCount();i++){
                if(eq.get_Equation(i).Split('=')[0].Trim()!=lhs) continue;
                string unit=(key=="cols"||key=="rows")?"":"mm";
                eq.set_Equation(i,lhs+" = "+nuevo.ToString("R",CultureInfo.InvariantCulture)+unit);
                d.Cotas[key]=nuevo;doc.ForceRebuild3(false);Modelo.Verificar(doc,d);return;
            }
            throw new InvalidDataException("Falta la variable "+lhs+".");
        }
        public void Ensayar(){
            string folder=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments),"Cotas3D-ensayo-"+Guid.NewGuid().ToString("N").Substring(0,10));
            try{
                Directory.CreateDirectory(folder);
                using(var log=new StreamWriter(Path.Combine(folder,"resultados.txt"),false,System.Text.Encoding.UTF8)){
                    log.WriteLine("SOLIDWORKS "+sw.RevisionNumber()+" · "+Environment.OSVersion+" · "+DateTime.Now);
                    foreach(string file in Directory.GetFiles(Path.Combine(Dir,"ejemplos"),"*.json").Concat(Directory.GetFiles(Path.Combine(Dir,"pruebas","extremos"),"*.json")).Concat(Directory.GetFiles(Path.Combine(Dir,"pruebas","secciones"),"*.json"))){
                        ModelDoc2 doc=null;
                        try{
                            Diseno d=Diseno.Leer(file);
                            if(Modelo.UsaSecciones(d.Id)){
                                string[] partes=Modelo.Etiquetas(d);
                                for(int i=0;i<partes.Length;i++){
                                    var valores=Diseno.Leer(file);doc=Crear(valores,i);
                                    string k=valores.Id=="carril"?"width":valores.Id=="bisagra"?"leaf":"length";
                                    double original=valores[k];
                                    double incremento=2;
                                    Cambiar(doc,valores,k,original+(file.EndsWith("-maximo.json")?-incremento:incremento));
                                    Modelo.CompararReferencia(doc,valores,i);
                                    string ruta=Path.Combine(folder,Path.GetFileNameWithoutExtension(file)+"-"+i+".sldprt");Guardar(doc,ruta);
                                    sw.CloseDoc(doc.GetTitle());doc=null;int e=0,w=0;
                                    doc=(ModelDoc2)sw.OpenDoc6(ruta,1,1,"",ref e,ref w);
                                    if(doc==null || e!=0)throw new IOException("Error al reabrir la pieza.");
                                    Modelo.ComprobarCuerpo(doc);Modelo.CompararReferencia(doc,valores,i);
                                    Cambiar(doc,valores,k,original);Modelo.CompararReferencia(doc,valores,i);
                                    sw.CloseDoc(doc.GetTitle());doc=null;
                                }
                                if(partes.Length>1){
                                    doc=ImportarDocumento(d,folder);string ruta=doc.GetPathName();
                                    sw.CloseDoc(doc.GetTitle());doc=null;int e=0,w=0;
                                    doc=(ModelDoc2)sw.OpenDoc6(ruta,2,1,"",ref e,ref w);
                                    if(doc==null || ((AssemblyDoc)doc).GetComponentCount(true)!=partes.Length)throw new IOException("Ensamblaje incompleto.");
                                }
                                log.WriteLine("CORRECTO · "+Path.GetFileName(file)+" · piezas editadas y reabiertas.");continue;
                            }
                            doc=Crear(d);
                            string key=d.Id=="placa"?"pitch":d.Id=="abrazadera"?"width":"height";
                            Cambiar(doc,d,key,key=="pitch" ? (d[key]>=31?25:d[key]+5) : (d[key]>=69?d[key]-2:d[key]+1));
                            if(d.Id=="viga")Cambiar(doc,d,"length",d["length"]==300?299:d["length"]+1);
                            if(d.Id=="casquillo" || d.Id=="arandela")Cambiar(doc,d,"bore",d["bore"]+1);
                            if(d.Id=="hex")Cambiar(doc,d,"flat",d["flat"]+1);
                            if(d.Id=="placa" && d["cols"]>1) Cambiar(doc,d,"cols",d["cols"]==6?5:4);
                            string dest=Path.Combine(folder,Path.GetFileNameWithoutExtension(file)+".sldprt");
                            int error=0,warning=0;
                            if(!doc.Extension.SaveAs(dest,0,1,null,ref error,ref warning)||error!=0)throw new IOException("Error al guardar: "+error);
                            sw.CloseDoc(doc.GetTitle());doc=null;
                            doc=(ModelDoc2)sw.OpenDoc6(dest,1,1,"",ref error,ref warning);
                            if(doc==null || error!=0)throw new IOException("Error al reabrir: "+error);
                            Modelo.Verificar(doc,d);string segunda=d.Id=="abrazadera"?"width":"height";
                            Cambiar(doc,d,segunda,d[segunda]>=70?69:d[segunda]+1);
                            log.WriteLine("CORRECTO · "+Path.GetFileName(file)+" · edición, guardado, reapertura y segunda edición.");
                        }catch(Exception e){log.WriteLine("REVISAR · "+Path.GetFileName(file)+" · "+e.ToString());}
                        finally{if(doc!=null)sw.CloseDoc(doc.GetTitle());log.Flush();}
                    }
                }
                Aviso("Ensayo terminado. Consulta resultados.txt en "+folder);
            }catch(Exception e){Aviso("Ensayo interrumpido. "+e.Message);}
        }
        [ComRegisterFunction]
        public static void Registrar(Type type){
            using(var key=Registry.LocalMachine.CreateSubKey(@"SOFTWARE\SolidWorks\Addins\"+type.GUID.ToString("B"))){
                key.SetValue("",0,RegistryValueKind.DWord);key.SetValue("Title",Titulo);
                key.SetValue("Description","Importar diseños paramétricos desde Cotas3D.");
            }
        }
        [ComUnregisterFunction]
        public static void Desregistrar(Type type){
            Registry.LocalMachine.DeleteSubKeyTree(@"SOFTWARE\SolidWorks\Addins\"+type.GUID.ToString("B"),false);
        }
    }
}
