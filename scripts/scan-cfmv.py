"""Varre o site gerado (dist) atrás de texto que pode render notificação do CRMV.
Base: Resolução CFMV 1.649/2025 e Manual de Publicidade 2026.
Uso: npx astro build && python scripts/scan-cfmv.py     (sai com 1 se houver ERRO)
shortcut: pega termos conhecidos, não interpreta contexto; texto novo ainda precisa do ok do RT."""
import glob, html, re, sys
sys.stdout.reconfigure(encoding='utf8')
RT = 'Guilherme Dallazen Aguiar, CRMV-PR 12.451'
ERRO = {
 'promessa de resultado': r'garant(e|imos|ia|ido)\b|100 ?%|cura (total|definitiva|garantida)|sem risco|risco zero|resultado (certo|garantido)|preserv\w+ a (vida|visão)|salva(r|mos)? (a )?vidas?|totalmente segur',
 'superioridade ou exclusividade': r'\bo melhor\b|\ba melhor\b|melhores (veterin|profiss|hospita)|(?<!nenhum )\búnic[oa] (hospital|clínica|na cidade|da região)|mais complet[oa] (da|de|do)|\blíder\b|referência (em|na|no)|número 1|pioneir|incomparáve|excelência|de ponta\b(?! grossa)|alta precisão|última geração|diferencial',
 'comparação com outros': r'outr[oa]s (clínicas|hospitais)|em vez de realizar|diferente d[ea]s? (outr|demais)',
 'preço, brinde ou promoção': r'grátis|gratuit|promoç|desconto|brinde|sorteio|R\$|a partir de \d|parcel[ae]|sem taxa|economi[az]',
 'plano sem validação': r'plano regulamentado|carência zero|cobertura total',
 'medo ou sofrimento': r'\bmorr|\bmorte|\bfatal|agoni|desesper|antes que seja tarde|cada minuto|tarde demais|aterroriz',
 'especialidade sem título': r'especialista|especializad[oa]s?|especialização',
 'vacinação como serviço 24 horas': r'vacin\w+ 24',
 'nota interna vazada': r'\bcolocar que\b|\bfrisar\b|lorem|(?-i:\bTODO\b)',
}
AVISO = {
 'conferir se está ativo e registrado': r'tomografia|ressonância|laser|acupuntura|oxigenoterapia',
 'conferir contexto': r'\bsegur(o|a|ança)\b|\brápid[oa]|imediat[oa]|\bmoderno',
}
# exceções lidas uma a uma: (termo encontrado, trecho em volta)
OK = [('especializad', 'areas-veterinarias-especializadas')]
def texto(h):
    h = re.sub(r'<(script|style|svg)\b.*?</\1>', ' ', h, flags=re.S)
    metas = ' '.join(re.findall(r'(?:content|alt|aria-label)="([^"]*)"', h))
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h) + ' ' + metas).replace('\u2060', ''))
def acha(t, regras):
    for nome, r in regras.items():
        for m in re.finditer(r, t, re.I):
            volta = t[max(0, m.start()-50):m.end()+50]
            if not any(a in m.group(0).lower() and b in volta for a, b in OK): yield nome, m.group(0), volta
def testa():
    ruim = 'Garantimos a cura. O melhor hospital, com desconto e especialista. Vacinação 24 horas.'
    assert len({n for n, *_ in acha(ruim, ERRO)}) >= 5 and not list(acha('Atendimento 24 horas para cães e gatos.', ERRO))
testa()
pg = sorted(glob.glob('dist/**/*.html', recursive=True)); assert pg, 'rode npx astro build antes'
erros = 0; avisos = {}
for f in pg:
    t = texto(open(f, encoding='utf8').read())
    if RT not in t: erros += 1; print('ERRO ', f, 'sem responsável técnico')
    for n, w, v in acha(t, ERRO): erros += 1; print(f'ERRO  {f} [{n}] "{w}": ...{v}...')
    for n, w, v in acha(t, AVISO): avisos.setdefault((n, v.strip()), []).append(f)
for m in re.finditer(r"nome: '(Dra?\. [^']+)'(?:(?!crmv:|\n).)*\n", open('src/data/site.js', encoding='utf8').read()): avisos[('falta o CRMV', m[1])] = ['src/data/site.js']
for (n, v), fs in avisos.items(): print(f'aviso [{n}] {len(fs)}x {fs[0]}: ...{v}...')
print(f'\n{len(pg)} páginas, {erros} erros, {len(avisos)} avisos'); sys.exit(bool(erros))
