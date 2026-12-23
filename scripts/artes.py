# Gera public/img/letra: manuscritas, "aberto" e as faixas como imagem.
# Contorno vetorial grande faz o Chrome trocar o antialias da camada inteira e serrilha botão e ícone juntos.
# Uso: python scripts/manuscrita.py && python scripts/artes.py
import json, io, os, re, unicodedata
from PIL import Image
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.abspath(__file__))+"/../"; O=R+"public/img/letra/"; os.makedirs(O,exist_ok=True)
slug=lambda t:re.sub(r"[^a-z0-9]+","-",unicodedata.normalize("NFD",t.lower()).encode("ascii","ignore").decode()).strip("-")
M=json.load(open(R+"src/data/manuscrita.json",encoding="utf8")); pag=open(R+"src/pages/index.astro",encoding="utf8").read()
PETRO,TEAL,SOL,AMBAR="#0e4a4b","#127f73","#f7c977","#fbe3ae"
with sync_playwright() as pw:
    b=pw.chromium.launch(); p=b.new_page(viewport={"width":4400,"height":2800},device_scale_factor=1)
    def tira(html,nome,w,h,larg=[None],q=90):
        # desenha no dobro e reduz: borda limpa
        p.set_content(f"<style>*{{margin:0}}body{{background:transparent}}#a{{width:{w*2}px;height:{h*2}px}}#a svg{{display:block;width:100%;height:100%}}</style><div id=a>{html}</div>")
        im=Image.open(io.BytesIO(p.locator("#a").screenshot(omit_background=True))).convert("RGBA")
        for l in larg:
            x=l or w; im.resize((x,round(x*h/w)),Image.LANCZOS).save(O+nome+("-p" if l else "")+".webp",quality=q,method=6)
    for t,g in M.items():
        x,y,w,h=map(float,g["v"].split()); alt=420 if t in("Sempre","joga!") else 170; cor=PETRO if t in("Sempre","joga!") else TEAL; e=6*h/alt
        tira(f'<svg viewBox="{x-e} {y-e} {w+2*e} {h+2*e}" preserveAspectRatio="none"><path fill="{cor}" d="{g["d"]}"/></svg>',slug(t),round(alt*w/h)+12,alt+12)
    for i,w,h,d in re.findall(r"\['([dgp])', (\d+), (\d+), '([^']+)'\]",pag):
        w,h=int(w),int(h); k=3 if i=="p" else 2
        tira(f'<svg viewBox="0 0 {w} {h}"><path d="{d}" fill="none" stroke="{SOL}" stroke-width="50"/></svg>',"trilho-"+i,w*k,h*k)
    d=re.search(r'data-linha d="([^"]+)"',pag).group(1)
    tira(f'<svg viewBox="0 0 1440 900"><path d="{d}" fill="none" stroke="{AMBAR}" stroke-width="46"/></svg>',"linha",2160,1350)
    # "aberto" em Rawline 900 com a luz aprovada nas letras, recortado no contorno
    import base64; f=base64.b64encode(open(R+"public/fonts/rawline-900.woff2","rb").read()).decode()
    p.set_viewport_size({"width":5200,"height":1700})
    p.set_content(f"""<style>@font-face{{font-family:R;src:url(data:font/woff2;base64,{f})}}*{{margin:0}}body{{background:transparent}}#a{{display:inline-block;padding:0 60px;font:900 1440px/1.1 R;letter-spacing:-.045em;color:transparent;-webkit-background-clip:text;background:radial-gradient(26% 46% at 15% 42%,#4fb3a2,transparent),radial-gradient(22% 42% at 60% 70%,#4fb3a2,transparent),radial-gradient(20% 40% at 92% 46%,#4fb3a2,transparent),#1a8575;-webkit-background-clip:text}}</style><span id=a>aberto</span>""")
    p.evaluate("document.fonts.ready"); p.wait_for_timeout(300)
    im=Image.open(io.BytesIO(p.locator("#a").screenshot(omit_background=True))).convert("RGBA"); im=im.crop(im.getchannel("A").getbbox())
    for l,s in((2400,""),(1200,"-p")): im.resize((l,round(l*im.height/im.width)),Image.LANCZOS).save(O+"aberto"+s+".webp",quality=90,method=6)
    print("aberto",im.size); b.close()
print(len(os.listdir(O)),"arquivos")
