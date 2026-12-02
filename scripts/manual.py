"""Reconstruye la ilustración de la placa y el manual desde docs/manual.html.
Desde la raíz del proyecto: python scripts/manual.py (Pillow, lxml y reportlab).
"""
from pathlib import Path
from html import escape
from PIL import Image as Raster, ImageDraw, ImageFont
from lxml import html
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph, Spacer, Table, TableStyle, Image, KeepInFrame
import reportlab

root = Path(__file__).resolve().parents[1]
font = root / "vendor/DejaVuSans.ttf"
ink, green, line = "#143b3a", "#126757", "#a4c2b2"
pic = Raster.new("RGB", (1180, 394), "#f1f6f1")
draw = ImageDraw.Draw(pic)
def label(x, y, message, size, color=ink, anchor="ma"):
    draw.text((x,y),message,font=ImageFont.truetype(str(font),size),fill=color,anchor=anchor)
for cx, pitch, subtitle in [(275,15,"Diseño inicial"),(864,20,"Después de editar")]:
    scale=5.5
    w,h=3*pitch*scale,2*pitch*scale
    left,top=cx-w/2,178-h/2
    draw.rectangle((left,top,left+w,top+h),fill="#c6e2d7",outline=green,width=4)
    for i in range(3):
        for j in range(2):
            x,y=left+(i+.5)*pitch*scale,top+(j+.5)*pitch*scale
            for radius,fill in [(4,"#92bfb0"),(2,"#f1f6f1")]:
                r=radius*scale
                draw.ellipse((x-r,y-r,x+r,y+r),fill=fill,outline=green,width=2)
    label(cx,12,subtitle,22);label(cx,299,f"{3*pitch} × {2*pitch} mm",31)
    label(cx,348,f"Paso entre centros de {pitch} mm",20)
draw.line((508,181,596,181),fill=green,width=4)
draw.polygon([(596,171),(614,181),(596,191)],fill=green)
pic.save(root/"intercambio/placa-paso.png")

pdfmetrics.registerFont(TTFont("Cotas",str(font)))
bold = Path(reportlab.__file__).parent/"fonts/VeraBd.ttf"
pdfmetrics.registerFont(TTFont("CotasB",str(bold)))
pdfmetrics.registerFontFamily("Cotas",normal="Cotas",bold="CotasB",italic="Cotas",boldItalic="CotasB")
W,H=A4
margin=48
width=W-2*margin
def style(size,leading=None,**kw):
    return ParagraphStyle(str(size)+str(kw),fontName="Cotas",fontSize=size,leading=leading or size*1.43,
                          textColor=colors.HexColor(ink),alignment=TA_LEFT,**kw)
def para(text,size=10.4,**kw):
    return Paragraph(text.replace("→", '<font name="Cotas">→</font>'),style(size,**kw))
def inline(el):
    result=escape(el.text or "")
    for c in el:
        val=inline(c)
        if c.tag=="b": result+="<b>"+val+"</b>"
        elif c.tag=="br":result+="<br/>"
        elif c.tag=="a":
            url=c.get("href","")
            if url.startswith("#") or url.startswith("https://"):
                result+='<a color="#126757" href="'+escape(url,quote=True)+'">'+val+'</a>'
            else:result+=val
        else:result+=val
        result+=escape(c.tail or "")
    return result
def table(el):
    rows=el.xpath(".//tr")
    n=len(rows[0])
    ratios=[.32,.68] if n==2 else [1/n]*n
    data=[[para(("<b>"+inline(cell)+"</b>") if cell.tag=="th" else inline(cell),9.2) for cell in row] for row in rows]
    t=Table(data,colWidths=[width*r for r in ratios],hAlign="LEFT")
    t.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,0),colors.HexColor("#e4efe9")),
        ("VALIGN",(0,0),(-1,-1),"TOP"),("LINEBELOW",(0,0),(-1,-1),.35,colors.HexColor(line)),
        ("TOPPADDING",(0,0),(-1,-1),5),("BOTTOMPADDING",(0,0),(-1,-1),5)]))
    return t
doc=html.parse(str(root/"docs/manual.html"))
canvas=Canvas(str(root/"docs/manual.pdf"),pagesize=A4)
canvas.setTitle("Cotas3D 1.3.1 · Manual de uso")
canvas.setAuthor("Jaime Díaz Rodríguez (Jimmy-jdr)")
for page,section in enumerate(doc.xpath("//section"),1):
    chapter=section.get("id","indice")
    title="".join(section.xpath("./h1|./h2")[0].itertext())
    canvas.bookmarkPage(chapter);canvas.addOutlineEntry(title,chapter)
    canvas.setStrokeColor(colors.HexColor(green));canvas.setLineWidth(3)
    canvas.line(margin,H-35,W-margin,H-35)
    blocks=[]
    for el in section:
        tag=el.tag
        if tag in ("h1","h2","h3"):
            size={"h1":39,"h2":26,"h3":14}[tag]
            blocks.extend([Spacer(1,5),para("<b>"+inline(el)+"</b>",size,leading=size*1.18)])
        elif tag=="p":
            body=inline(el)
            if el.get("class")=="path":body='<font color="#126757"><b>'+body+'</b></font>'
            blocks.append(para(body))
        elif tag=="table":blocks.append(table(el))
        elif tag in ("ol","ul"):
            for i,item in enumerate(el):
                if el.get("class")=="toc":
                    a=item.find("a");label_text=escape(a.text.strip());number=a.find("b").text
                    row=Table([[para('<a href="'+a.get("href")+'">'+label_text+'</a>',10),para(number,10)]],colWidths=[width-28,28])
                    row.setStyle(TableStyle([("LINEBELOW",(0,0),(-1,0),.4,colors.HexColor(line)),("LEFTPADDING",(0,0),(-1,0),0)]));blocks.append(row)
                else:
                    prefix=str(i+1)+". " if tag=="ol" else "• "
                    blocks.append(para(prefix+inline(item),10.4,leftIndent=13,firstLineIndent=-12))
                    blocks.append(Spacer(1,2))
        elif tag=="img":
            path=(root/"docs"/el.get("src")).resolve()
            with Raster.open(path) as im:iw,ih=im.size
            lim=290 if chapter=="movil" else (152 if chapter=="indice" else 139)
            ratio=min(width/iw,lim/ih);blocks.append(Image(str(path),iw*ratio,ih*ratio))
        blocks.append(Spacer(1,6))
    box=KeepInFrame(width,H-118,blocks,hAlign="LEFT",vAlign="TOP")
    _,height=box.wrapOn(canvas,width,H-118);box.drawOn(canvas,margin,H-51-height)
    canvas.setFont("Cotas",9);canvas.setFillColor(colors.HexColor(green))
    canvas.drawString(margin,26,"Cotas3D  ·  Manual de uso  ·  1.3.1")
    canvas.drawRightString(W-margin,26,str(page));canvas.showPage()
canvas.save()
