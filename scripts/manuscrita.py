# Gera src/data/manuscrita.json: palavras em Reginetta convertidas em contorno.
# A Reginetta não vai para o site como arquivo de fonte (licença de webfont não confirmada).
import json,os,sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
sys.stdout.reconfigure(encoding="utf8")
F=TTFont(os.environ["LOCALAPPDATA"]+"/Microsoft/Windows/Fonts/Reginetta-Regular.otf"); G=F.getGlyphSet(); C=F.getBestCmap()
K={}
if "GPOS" in F:
    for l in F["GPOS"].table.LookupList.Lookup:
        for s in l.SubTable:
            s=getattr(s,"ExtSubTable",s)
            if s.LookupType!=2: continue
            for i,g in enumerate(s.Coverage.glyphs):
                if s.Format==1:
                    for r in s.PairSet[i].PairValueRecord: K.setdefault((g,r.SecondGlyph),getattr(r.Value1,"XAdvance",0) or 0)
                else:
                    a=s.ClassDef1.classDefs.get(g,0)
                    for h in C.values():
                        v=s.Class1Record[a].Class2Record[s.ClassDef2.classDefs.get(h,0)].Value1
                        if v and getattr(v,"XAdvance",0): K.setdefault((g,h),v.XAdvance)
P=["Sempre","Sempre aberto","juntos","cuidado","madrugada","joga!","ano","cada um","gente","perto","Aline","Alexandre","Andriele","Antonielle","Bruna","Carina","Carolina","Guilherme","Joslaine","Lícia","Maria Laura","Maria Luiza","Nayara","Nikolly","Raphaela"]+sys.argv[1:]
o={}
for p in P:
    x=0;pen=SVGPathPen(G,ntos=lambda v:str(round(v)));bp=BoundsPen(G);ant=None
    for c in p:
        if ord(c) not in C: print("sem glifo:",p,c); continue
        g=C[ord(c)]; x+=K.get((ant,g),0)
        for q in (pen,bp): G[g].draw(TransformPen(q,(1,0,0,-1,x,0)))
        x+=G[g].width; ant=g
    b=bp.bounds; o[p]={"v":f"{b[0]:.0f} {b[1]:.0f} {b[2]-b[0]:.0f} {b[3]-b[1]:.0f}","d":pen.getCommands()}
json.dump(o,open(os.path.dirname(__file__)+"/../src/data/manuscrita.json","w",encoding="utf8"),ensure_ascii=False)
print(len(o),"palavras; kern",len(K))
