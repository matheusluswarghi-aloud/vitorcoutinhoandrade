# Gera as 4 direções da página de links da bio (prévia para o Matheus escolher, 03/12/2026).
# Saída: v1/ … v4/index.html e index.html (comparação lado a lado). Rodar: python3 fonte/gerar.py
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
U = 'utm_source=ig&amp;utm_medium=bio&amp;utm_campaign=links-bio-ig&amp;utm_content='
L = {
 'ecg': 'https://vitorcoutinhoandrade.com/vsl/?' + U + 'ecg-descomplicado',
 'clube': 'https://clube.vitorcoutinhoandrade.com/pc-espera-clube/?' + U + 'lista-espera-clube',
 'area': 'https://hotmart.com/pt-br/club/vitor-coutinho?' + U + 'area-de-membros',
 # v5 (04/12, Matheus): a /vsl/ é a página fechada do tráfego; na bio ia a página aberta /v9 (outro time).
 # 09/12 (Matheus: "Pode trocar lá na página de links agora, jogando pra página nova do ECG"): vai a nossa /pv-ecg-bio/.
 'ecg5': 'https://vitorcoutinhoandrade.com/pv-ecg-bio/?' + U + 'ecg-descomplicado',
 # 25/12 (Gerente, com o ok do Matheus para preparar: "Pode seguir como achar melhor."): botão da Imersão no topo, para quem
 # vem do "Link na Bio" dos carrosséis de taquiarritmia. Vai direto à V4 (/pv-itp27-aberta-v4/; Matheus, 26/12: "aponta pra página v4"), não
 # pela /pv-itp27/, para o público da bio não entrar no teste A/B das campanhas. O sck vai no link porque a página é a mesma das
 # campanhas: sem ele a venda chegaria como pv-itp27-aberta-v4_<utm_content>, sem dizer que veio da bio.
 'imersao': 'https://vitorcoutinhoandrade.com/pv-itp27-aberta-v4/?' + U + 'imersao-taquiarritmias&amp;sck=links-bio-ig_imersao-taquiarritmias',
}
NOME = 'Dr. Vitor Coutinho Andrade'
QUEM = 'Cardiologista, doutor pela USP. Dez anos de emergência, ensinando o que o plantão cobra.'
ECG_T, ECG_S, ECG_B = 'ECG Descomplicado', 'Bata o olho no eletro e saiba o que fazer.', 'Quero o ECG Descomplicado'
CL_T, CL_S, CL_B = 'Clube do Plantonista', 'Matrículas fechadas. Entre na lista de espera e saiba primeiro quando abrir.', 'Entrar na lista de espera'
AR_T, AR_S, AR_B = 'Área de membros', 'Já é aluno? Seus cursos estão aqui.', 'Entrar na área de membros'

BASE = '''*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{min-height:100vh;font-family:"Schibsted Grotesk",system-ui,sans-serif;font-size:17px;line-height:1.5;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%;-webkit-user-drag:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;pointer-events:none}
a{-webkit-tap-highlight-color:transparent}
:focus-visible{outline:2px solid currentColor;outline-offset:3px}
.bt{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:52px;padding:0 18px;background:#15803D;color:#fff;border-radius:4px;font-weight:700;font-size:16.5px;letter-spacing:-.01em;text-decoration:none;box-shadow:0 14px 30px -18px rgba(21,128,61,.9)}
.bt::after{content:"";width:8px;height:8px;border:solid #fff;border-width:2.2px 2.2px 0 0;transform:rotate(45deg);margin-left:2px}
footer{padding:18px 24px calc(18px + env(safe-area-inset-bottom));font-size:12.5px;line-height:1.45;text-align:center}
'''
HEAD = '''<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>{titulo}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
'''
FIM = '''<footer>Instituto VC de Ensino Médico LTDA · CNPJ 62.218.072/0001-67 · Ubá/MG</footer>
<script>document.addEventListener("contextmenu",function(e){if(e.target.closest("img,figure"))e.preventDefault()});</script>
</body></html>
'''
def img(src, alt='', cls=''):
    c = f' class="{cls}"' if cls else ''
    return f'<img{c} src="../img/{src}" alt="{alt}" draggable="false">'

# ---------- 1 · Cards com capa (Linktree clássico, escuro) ----------
v1css = BASE + '''
body{background:radial-gradient(ellipse 90% 34% at 50% 8%,rgba(214,58,46,.24),transparent 70%) #0F0E0D no-repeat;color:#F2ECE4}
main{max-width:460px;margin:0 auto;padding:30px 18px 28px}
.av{width:104px;height:104px;margin:0 auto;border-radius:50%;overflow:hidden;box-shadow:0 0 0 3px #0F0E0D,0 0 0 5px #D63A2E}
.av img{width:100%;height:100%;object-fit:cover;object-position:50% 18%}
h1{margin-top:16px;text-align:center;font-weight:900;font-size:26px;line-height:1.1;letter-spacing:-.03em}
.arroba{text-align:center;font-size:14.5px;color:#ADA59C;margin-top:3px}
.quem{margin:10px auto 0;max-width:330px;text-align:center;font-size:15.5px;color:#ADA59C;text-wrap:pretty}
.cards{display:grid;gap:16px;margin-top:26px}
.card{background:#181614;border:1px solid #2A2622;border-radius:6px;overflow:hidden}
.card .im{aspect-ratio:16/9;overflow:hidden;background:#120F0D}
.card .im img{width:100%;height:100%;object-fit:cover}
.card .tx{padding:16px 16px 16px}
.card h2{font-weight:800;font-size:21px;line-height:1.15;letter-spacing:-.02em}
.card p{margin-top:5px;font-size:15.5px;line-height:1.45;color:#ADA59C}
.card .bt{margin-top:14px}
.card.mini{display:grid;grid-template-columns:96px 1fr;align-items:center}
.card.mini .im{aspect-ratio:auto;height:100%;min-height:96px}
.card.mini .tx{padding:14px}
.card.mini h2{font-size:18px}.card.mini p{font-size:14.5px;margin-top:3px}
.card.mini a{display:inline-block;margin-top:8px;color:#F2ECE4;font-weight:700;font-size:15px;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#7F776F}
footer{color:#7F776F;border-top:1px solid #2A2622}
'''
v1 = HEAD.format(titulo='Opção 1 · Cards com capa', css=v1css) + f'''<main>
  <figure class="av">{img('vitor.webp', NOME)}</figure>
  <h1>{NOME}</h1><p class="arroba">@vitorcoutinhoandrade</p>
  <p class="quem">{QUEM}</p>
  <div class="cards">
    <article class="card"><div class="im">{img('ecg-topo.webp','ECG Descomplicado')}</div>
      <div class="tx"><h2>{ECG_T}</h2><p>{ECG_S}</p><a class="bt" href="{L['ecg']}">{ECG_B}</a></div></article>
    <article class="card"><div class="im">{img('clube-hero.webp','Clube do Plantonista')}</div>
      <div class="tx"><h2>{CL_T}</h2><p>{CL_S}</p><a class="bt" href="{L['clube']}">{CL_B}</a></div></article>
    <article class="card mini"><div class="im">{img('area-tablet.webp','Área de membros')}</div>
      <div class="tx"><h2>{AR_T}</h2><p>{AR_S}</p><a href="{L['area']}">Entrar</a></div></article>
  </div>
</main>
''' + FIM
v1 = v1.replace('.card .im img{width:100%;height:100%;object-fit:cover}', '.card .im img{width:100%;height:100%;object-fit:cover}\n.card .im .ecg{object-position:50% 30%}') \
       .replace('src="../img/ecg-topo.webp"', 'class="ecg" src="../img/ecg-topo.webp"')

# ---------- 2 · Lista com miniatura (compacta, escuro) ----------
v2css = BASE + '''
body{background:#0F0E0D;color:#F2ECE4}
.topo{position:relative;height:300px;overflow:hidden;background:radial-gradient(ellipse 70% 70% at 50% 75%,rgba(214,58,46,.38),transparent 70%) #0F0E0D}
.topo img{position:absolute;left:50%;bottom:0;width:258px;transform:translateX(-50%);-webkit-mask-image:linear-gradient(180deg,#000 62%,transparent 100%);mask-image:linear-gradient(180deg,#000 62%,transparent 100%)}
main{max-width:460px;margin:0 auto;padding:0 18px 28px}
h1{position:relative;margin-top:-34px;text-align:center;font-weight:900;font-size:28px;line-height:1.08;letter-spacing:-.035em}
.quem{margin:10px auto 0;max-width:330px;text-align:center;font-size:15.5px;color:#ADA59C;text-wrap:pretty}
.lista{list-style:none;display:grid;gap:10px;margin-top:24px}
.it{display:grid;grid-template-columns:76px 1fr 44px;gap:14px;align-items:center;padding:10px;background:#181614;border:1px solid #2A2622;border-radius:6px;color:inherit;text-decoration:none}
.th{width:76px;height:96px;border-radius:4px;overflow:hidden;background:#120F0D}
.th img{width:100%;height:100%;object-fit:cover}
.th .bv{object-position:60% 40%}
.it b{display:block;font-weight:800;font-size:17.5px;line-height:1.15;letter-spacing:-.015em}
.it span{display:block;margin-top:4px;font-size:14px;line-height:1.4;color:#ADA59C}
.it i{width:44px;height:44px;border-radius:4px;background:#15803D;display:flex;align-items:center;justify-content:center}
.it i::after{content:"";width:9px;height:9px;border:solid #fff;border-width:2.4px 2.4px 0 0;transform:rotate(45deg);margin-left:-3px}
.pilha{position:relative}
.pilha img{position:absolute;width:52px;height:69px;object-fit:cover;border-radius:3px;box-shadow:0 6px 12px rgba(0,0,0,.5)}
.pilha img:nth-child(1){left:2px;top:8px;transform:rotate(-8deg)}
.pilha img:nth-child(2){left:22px;top:22px;transform:rotate(7deg)}
.pilha img:nth-child(3){left:12px;top:14px;z-index:2}
.th.pilha{overflow:visible;background:none}
.dest{margin-top:22px}
.dest .bt{min-height:56px;font-size:17px}
.dest p{margin-top:8px;text-align:center;font-size:13.5px;color:#7F776F}
footer{color:#7F776F;border-top:1px solid #2A2622}
'''
v2 = HEAD.format(titulo='Opção 2 · Lista com miniatura', css=v2css) + f'''<div class="topo">{img('r-Dr.VitorCA-080.webp', NOME)}</div>
<main>
  <h1>{NOME}</h1>
  <p class="quem">{QUEM}</p>
  <ul class="lista">
    <li><a class="it" href="{L['ecg']}"><span class="th">{img('ecg-capa.webp','ECG Descomplicado')}</span><span><b>{ECG_T}</b><span>{ECG_S}</span></span><i></i></a></li>
    <li><a class="it" href="{L['clube']}"><span class="th pilha">{img('c-10-dor-toracica.webp')}{img('c-09-bradiarritmias.webp')}{img('c-05-drogas-vasoativas.webp')}</span><span><b>{CL_T}</b><span>Matrículas fechadas. Entre na lista de espera.</span></span><i></i></a></li>
    <li><a class="it" href="{L['area']}"><span class="th">{img('boas-vindas.webp','Área de membros','bv')}</span><span><b>{AR_T}</b><span>{AR_S}</span></span><i></i></a></li>
  </ul>
</main>
''' + FIM

# ---------- 3 · Capa de revista (cards grandes com imagem de fundo) ----------
v3css = BASE + '''
body{background:#0F0E0D;color:#F2ECE4}
.capa{position:relative;height:430px;overflow:hidden;background:url(../img/cen-emergencia-monitor-vermelho.webp) 30% 50%/cover}
.capa::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,14,13,.35),rgba(15,14,13,.15) 40%,#0F0E0D 92%)}
.capa img{position:absolute;right:-30px;bottom:0;height:400px;width:auto;max-width:none;-webkit-mask-image:linear-gradient(180deg,#000 70%,transparent 98%);mask-image:linear-gradient(180deg,#000 70%,transparent 98%)}
.capa .nm{position:absolute;left:20px;bottom:26px;z-index:2;max-width:56%}
.capa h1{font-weight:900;font-size:34px;line-height:.98;letter-spacing:-.04em}
.capa p{margin-top:10px;font-size:14.5px;line-height:1.45;color:#D9D1C7}
main{max-width:460px;margin:0 auto;padding:6px 16px 28px;display:grid;gap:14px}
.big{position:relative;display:block;height:330px;border-radius:6px;overflow:hidden;color:#fff;text-decoration:none;background:#120F0D}
.big .fd{position:absolute;inset:0}
.big .fd img{width:100%;height:100%;object-fit:cover}
.big{height:350px}
.big::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,9,8,0) 38%,rgba(10,9,8,.95) 70%)}
.big .tx{position:absolute;left:16px;right:16px;bottom:16px;z-index:2}
.big h2{font-weight:900;font-size:27px;line-height:1.02;letter-spacing:-.035em}
.big p{margin-top:6px;font-size:15px;line-height:1.4;color:#E4DDD4}
.big .bt{margin-top:14px}
.leque{position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 40%,rgba(214,58,46,.35),transparent 70%) #120F0D}
.leque img{position:absolute;top:24px;width:100px;border-radius:4px;box-shadow:0 14px 28px rgba(0,0,0,.6)}
.leque img:nth-child(1){left:calc(50% - 158px);transform:rotate(-12deg);top:34px}
.leque img:nth-child(2){left:calc(50% - 106px);transform:rotate(-5deg);top:20px;z-index:2}
.leque img:nth-child(3){left:calc(50% - 50px);top:14px;z-index:3}
.leque img:nth-child(4){left:calc(50% + 6px);transform:rotate(5deg);top:20px;z-index:2}
.leque img:nth-child(5){left:calc(50% + 58px);transform:rotate(12deg);top:34px}
.linha{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px;border:1px solid #2A2622;border-radius:6px;color:inherit;text-decoration:none}
.linha b{font-weight:700;font-size:16.5px}.linha span{display:block;font-size:14px;color:#ADA59C}
.linha i{flex:none;width:40px;height:40px;border-radius:4px;background:#15803D;display:flex;align-items:center;justify-content:center}
.linha i::after{content:"";width:8px;height:8px;border:solid #fff;border-width:2.2px 2.2px 0 0;transform:rotate(45deg);margin-left:-3px}
footer{color:#7F776F;border-top:1px solid #2A2622}
'''
v3 = HEAD.format(titulo='Opção 3 · Capa de revista', css=v3css) + f'''<header class="capa">{img('r-IMG-7907.webp', NOME)}
  <div class="nm"><h1>Dr. Vitor<br>Coutinho<br>Andrade</h1><p>Cardiologista, doutor pela USP. Dez anos de emergência.</p></div></header>
<main>
  <a class="big" href="{L['ecg']}"><span class="fd">{img('ecg-topo.webp','ECG Descomplicado')}</span>
    <span class="tx"><h2>{ECG_T}</h2><p>{ECG_S}</p><span class="bt">{ECG_B}</span></span></a>
  <a class="big" href="{L['clube']}"><span class="leque">{img('c-10-dor-toracica.webp')}{img('c-05-drogas-vasoativas.webp')}{img('c-13-ecg-go.webp')}{img('c-09-bradiarritmias.webp')}{img('c-12-crise-hipertensiva.webp')}</span>
    <span class="tx"><h2>{CL_T}</h2><p>{CL_S}</p><span class="bt">{CL_B}</span></span></a>
  <a class="linha" href="{L['area']}"><span><b>Já é aluno?</b><span>Entrar na área de membros</span></span><i></i></a>
</main>
''' + FIM

# ---------- 4 · Papel claro (cards brancos, imagem ao lado) ----------
v4css = BASE + '''
body{background:#F1EDE6;color:#16130F}
.topo{position:relative;height:262px;overflow:hidden;background:radial-gradient(ellipse 60% 80% at 50% 100%,#E3D8CB,transparent 70%)}
.topo img{position:absolute;left:50%;bottom:0;height:226px;width:auto;max-width:none;transform:translateX(-50%)}
.topo::after{content:"";position:absolute;left:0;right:0;bottom:0;height:60px;background:linear-gradient(180deg,rgba(241,237,230,0),#F1EDE6)}
main{max-width:460px;margin:0 auto;padding:0 18px 28px}
h1{text-align:center;font-weight:900;font-size:27px;line-height:1.08;letter-spacing:-.035em}
.quem{margin:8px auto 0;max-width:330px;text-align:center;font-size:15.5px;color:#5E564D;text-wrap:pretty}
.cards{display:grid;gap:14px;margin-top:24px}
.card{display:grid;grid-template-columns:42% 1fr;background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 1px 0 #E2DBD1,0 18px 34px -26px rgba(40,30,20,.45)}
.card .im{background:#141210;min-height:150px}
.card .im img{width:100%;height:100%;object-fit:cover}
.card .tx{padding:14px 14px 14px 15px;display:flex;flex-direction:column}
.card h2{font-weight:800;font-size:18.5px;line-height:1.12;letter-spacing:-.02em}
.card p{margin-top:5px;font-size:14px;line-height:1.4;color:#5E564D;flex:1}
.card .bt{margin-top:12px;min-height:44px;font-size:14.5px;padding:0 10px}
.card .bt::after{display:none}
.aluno{display:block;margin-top:18px;padding:14px;border:1px solid #D8D0C5;border-radius:6px;text-align:center;font-size:15.5px;color:#5E564D;text-decoration:none}
.aluno b{color:#16130F;font-weight:700;text-decoration:underline;text-underline-offset:3px}
footer{color:#8A8178;border-top:1px solid #DED6CB}
'''
v4 = HEAD.format(titulo='Opção 4 · Papel claro', css=v4css) + f'''<div class="topo">{img('r-Dr.VitorCA-016.webp', NOME)}</div>
<main>
  <h1>{NOME}</h1>
  <p class="quem">{QUEM}</p>
  <div class="cards">
    <article class="card"><div class="im">{img('ecg-capa.webp','ECG Descomplicado')}</div>
      <div class="tx"><h2>{ECG_T}</h2><p>{ECG_S}</p><a class="bt" href="{L['ecg']}">Quero o curso</a></div></article>
    <article class="card"><div class="im">{img('c-01-comunidade-do-plantonista.webp','Clube do Plantonista')}</div>
      <div class="tx"><h2>{CL_T}</h2><p>Matrículas fechadas. Saiba primeiro quando abrir.</p><a class="bt" href="{L['clube']}">Lista de espera</a></div></article>
  </div>
  <a class="aluno" href="{L['area']}">Já é aluno? <b>Entrar na área de membros</b></a>
</main>
''' + FIM

# ---------- 5 · Versão final (04/12, Matheus juntou pedaços das 4) ----------
# Topo = opção 1 com a foto atual do Instagram, nome + selo azul do cabeçalho dos posts e o fundo da opção 3.
# Itens = lista da opção 2 no formato da opção 4 (capa à esquerda, botãozinho à direita), capas sem o rosto do Vitor.
SELO = '<svg viewBox="0 0 40 40" width="20" height="20" aria-label="Verificado"><path d="M20 1.5 L24.8 5.6 L31 5.1 L32.5 11.2 L37.9 14.5 L35.3 20.2 L37.9 25.9 L32.5 29.2 L31 35.3 L24.8 34.8 L20 38.9 L15.2 34.8 L9 35.3 L7.5 29.2 L2.1 25.9 L4.7 20.2 L2.1 14.5 L7.5 11.2 L9 5.1 L15.2 5.6 Z" fill="#1d9bf0"/><path d="M12.8 20.4 L17.9 25.4 L27.6 15.2" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ECG5_T, ECG5_S = 'Curso ECG Descomplicado', 'Domine o eletro e nunca mais fique inseguro sozinho no plantão.'
CL5_T = 'Lista de espera –<br>Clube do Plantonista'  # quebra fixa depois do travessão (Matheus, 04/12)
CL5_S = 'Todos os meus cursos de conduta na emergência, junto com uma comunidade fechada de plantonistas.'
# Imersão (25/12): nome inteiro, quebrado por sentido (a 375 px a coluna tem 175 px e o nome cabe só em 3 linhas: sem a quebra
# fixa saía "Taquiarritmias na / Prática"). A linha leva o dia e o "do eletro à cardioversão" do subtítulo aprovado (17/12), em
# 2 linhas, para o botão ficar da altura do do ECG.
IM5_T = 'Imersão<br>Taquiarritmias<br>na Prática'
IM5_S = 'Ao vivo no&nbsp;sábado, 30/01,<br>do eletro à&nbsp;cardioversão.'  # nbsp: a 360 px quebra "Ao vivo / no sábado…" e "do eletro / à cardioversão"
v5css = BASE + '''
body{background:#0F0E0D;color:#F2ECE4}
.capa{position:relative;padding:46px 20px 34px;text-align:center;overflow:hidden}
.capa::before{content:"";position:absolute;inset:0;background:url(../img/cen-emergencia-monitor-vermelho.webp) 30% 45%/cover}
.capa::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,14,13,.5),rgba(15,14,13,.62) 45%,#0F0E0D 100%)}
.capa>*{position:relative;z-index:1}
.av{width:108px;height:108px;margin:0 auto;border-radius:50%;overflow:hidden;box-shadow:0 0 0 3px rgba(242,236,228,.9),0 18px 36px -12px rgba(0,0,0,.8)}
.av img{width:100%;height:100%;object-fit:cover}
.pn{margin-top:16px;display:flex;align-items:center;justify-content:center;gap:6px;font-family:-apple-system,"SF Pro Text","Helvetica Neue",Arial,sans-serif;font-weight:700;font-size:22px;line-height:1.15;color:#fff}
.pn svg{flex:none}
.pu{margin-top:3px;font-family:-apple-system,"SF Pro Text","Helvetica Neue",Arial,sans-serif;font-size:15.5px;color:#a9b3bd}
main{max-width:460px;margin:0 auto;padding:0 16px 26px;display:grid;gap:12px}
.it{display:grid;grid-template-columns:72px 1fr 44px;gap:14px;align-items:center;padding:10px 12px 10px 10px;background:#181614;border:1px solid #2A2622;border-radius:6px;color:inherit;text-decoration:none}
.th{width:72px;height:104px;border-radius:4px;overflow:hidden;background:#120F0D}
.th img{width:100%;height:100%;object-fit:cover}
.it b,.cl b{display:block;font-weight:800;font-size:18px;line-height:1.15;letter-spacing:-.015em}
.it>span>span,.rod>span>span{display:block;margin-top:5px;font-size:14.5px;line-height:1.4;color:#B5ADA4;text-wrap:pretty}
.seta{width:44px;height:44px;border-radius:4px;background:#15803D;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 22px -14px rgba(21,128,61,.9)}
.seta::after{content:"";width:9px;height:9px;border:solid #fff;border-width:2.4px 2.4px 0 0;transform:rotate(45deg);margin-left:-3px}
.cl{display:block;background:#181614;border:1px solid #2A2622;border-radius:6px;overflow:hidden;color:inherit;text-decoration:none}
.mock{position:relative;padding:22px 10px 12px;background:radial-gradient(ellipse 75% 70% at 45% 45%,rgba(214,58,46,.3),transparent 72%) #120F0D}
.mock .area{width:88%}
.mock .apps{position:absolute;right:2px;bottom:6px;width:42%}
.cl .rod{display:grid;grid-template-columns:1fr 44px;gap:14px;align-items:center;padding:14px 12px 14px 16px}
.aluno{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:6px;padding:14px;border:1px solid #2A2622;border-radius:6px;font-size:15.5px;color:#B5ADA4;text-decoration:none}
.aluno b{color:#F2ECE4;font-weight:700;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#7F776F}
footer{color:#7F776F;border-top:1px solid #2A2622}
'''
v5 = HEAD.format(titulo='Opção 5 · Versão final', css=v5css) + f'''<header class="capa">
  <figure class="av">{img('vitor-ig.webp', 'Dr. Vitor Coutinho')}</figure>
  <div class="pn">Dr. Vitor Coutinho {SELO}</div><div class="pu">@vitorcoutinhoandrade</div>
</header>
<main>
  <a class="it" href="{L['imersao']}"><span class="th">{img('t-imersao.webp','Imersão Taquiarritmias na Prática')}</span><span><b>{IM5_T}</b><span>{IM5_S}</span></span><i class="seta"></i></a>
  <a class="it" href="{L['ecg5']}"><span class="th">{img('t-ecg.webp','ECG Descomplicado')}</span><span><b>{ECG5_T}</b><span>{ECG5_S}</span></span><i class="seta"></i></a>
  <a class="cl" href="{L['clube']}"><figure class="mock"><img class="area" src="../img/mk-area.webp" srcset="../img/mk-area.webp 700w, ../img/mk-area-2x.webp 1200w" sizes="(max-width:460px) 85vw, 400px" alt="Área de membros do Clube do Plantonista" draggable="false"><img class="apps" src="../img/mk-apps.webp" srcset="../img/mk-apps.webp 700w, ../img/mk-apps-2x.webp 1200w" sizes="(max-width:460px) 40vw, 190px" alt="Aplicativos ECG GO e Dose Certa" draggable="false"></figure>
    <span class="rod"><span><b>{CL5_T}</b><span>{CL5_S}</span></span><i class="seta"></i></span></a>
  <a class="aluno" href="{L['area']}">Já é aluno? <b>Entrar na área de membros</b></a>
</main>
''' + FIM

OP = [
 ('v1', 'Cards com capa', 'Linktree clássico: foto redonda, cada link num card com imagem grande, título e botão verde.'),
 ('v2', 'Lista com miniatura', 'Vitor recortado no topo e links compactos, cada um com uma capa pequena e a seta verde.'),
 ('v3', 'Capa de revista', 'Vitor grande abrindo a página e cards altos com a imagem de fundo e o texto por cima.'),
 ('v4', 'Papel claro', 'A mesma ideia em fundo claro: cards brancos, capa ao lado do texto, aluno num link discreto.'),
 ('v5', 'Versão final', 'Topo da 1 com a foto do Instagram e o selo, fundo da 3, lista da 2 no formato da 4, Clube com mockup.'),
]
for (k, _, _), html in zip(OP, [v1, v2, v3, v4, v5]):
    os.makedirs(os.path.join(R, k), exist_ok=True)
    open(os.path.join(R, k, 'index.html'), 'w').write(html)

cmp_css = BASE + '''
body{background:#1A1816;color:#F2ECE4}
header{padding:22px 18px 6px;max-width:900px}
header h1{font-weight:900;font-size:24px;letter-spacing:-.03em;line-height:1.1}
header p{margin-top:6px;font-size:15px;color:#ADA59C}
.trilho{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:16px 18px 28px;-webkit-overflow-scrolling:touch}
.op{flex:none;width:min(375px,calc(100vw - 36px));scroll-snap-align:center}
.op h2{font-weight:800;font-size:18px;letter-spacing:-.015em}
.op p{margin-top:3px;font-size:14px;line-height:1.4;color:#ADA59C;min-height:40px}
.op a{font-size:13px;color:#ADA59C}
.tela{margin-top:10px;height:760px;border-radius:22px;overflow:hidden;border:6px solid #050505;box-shadow:0 20px 40px -20px #000;background:#000}
.tela iframe{width:100%;height:100%;border:0;display:block}
'''
cmp_ = HEAD.format(titulo='Links da bio · opções', css=cmp_css) + '''<header><h1>Links da bio do Vitor · opções</h1>
<p>Arraste para o lado para ver todas. A 5 é a versão final. Os botões já levam aos links certos, com as UTMs.</p></header>
<div class="trilho">
''' + ''.join(f'''  <section class="op"><h2>{i+1} · {t}</h2><p>{d}</p><a href="{k}/" target="_blank">abrir em tela cheia</a>
    <div class="tela"><iframe src="{k}/" title="Opção {i+1}" loading="lazy"></iframe></div></section>
''' for i, (k, t, d) in enumerate(OP)) + '</div>\n</body></html>\n'
open(os.path.join(R, 'index.html'), 'w').write(cmp_)
print('ok')

# ---------- Página real: vitorcoutinhoandrade.com/links-bio-ig/ (v5 aprovada pelo Matheus em 04/12) ----------
# Mesmo corpo da v5, com o cabeçalho da página real (título, og, Pixel) e o script que repassa UTMs de outro canal.
# Indexável (sem noindex, pedido de 04/12). Imagens em links-bio-ig/img/ (copiadas da pasta de opções).
import shutil
REAL = os.path.join(os.path.dirname(R), 'links-bio-ig')
os.makedirs(os.path.join(REAL, 'img'), exist_ok=True)
for f in ['vitor-ig.webp', 't-imersao.webp', 't-ecg.webp', 'mk-area.webp', 'mk-area-2x.webp', 'mk-apps.webp', 'mk-apps-2x.webp', 'cen-emergencia-monitor-vermelho.webp']:
    shutil.copyfile(os.path.join(R, 'img', f), os.path.join(REAL, 'img', f))
corpo = v5.split('<body>\n', 1)[1].split('<footer>', 1)[0].replace('../img/', 'img/')
corpo = corpo.replace('<img src="img/vitor-ig.webp"', '<img src="img/vitor-ig.webp" width="120" height="120" fetchpriority="high"')
for k, nome in [('imersao', 'imersao-taquiarritmias'), ('ecg5', 'ecg-descomplicado'), ('clube', 'lista-espera-clube'), ('area', 'area-de-membros')]:
    corpo = corpo.replace(f'href="{L[k]}"', f'data-utm="{nome}" href="{L[k]}"')
assert corpo.count('data-utm=') == 4
css_real = v5css.replace('url(../img/', 'url(img/')
real = f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Dr. Vitor Coutinho · links</title>
<!--
 Página de links da bio do Instagram do Vitor. Gerada por links-bio-ig-opcoes/fonte/gerar.py (não editar à mão).
 Versão 04/12/2026: a v5 aprovada pelo Matheus ("pode publicar a pagina da do linktree"), no lugar da de 03/12.
 Quem troca a bio é o Vitor. Cada link leva utm_source=ig, utm_medium=bio, utm_campaign=links-bio-ig e utm_content com o
 nome do link. Se o endereço desta página vier com utm_source/utm_medium/utm_campaign (outro canal), eles passam para os links.
 O ECG vai para a página aberta vitorcoutinhoandrade.com/pv-ecg-bio/ desde 09/12 (antes, a /v9 do outro time; a /vsl/ é a
 página fechada do tráfego).
 Desde 26/12 o primeiro botão é a Imersão Taquiarritmias na Prática: página aberta /pv-itp27-aberta-v4/ (V4), com as mesmas UTMs
 e sck=links-bio-ig_imersao-taquiarritmias, para a venda chegar à Hotmart separada como vinda da bio.
-->
<meta name="description" content="Os cursos do Dr. Vitor Coutinho Andrade, cardiologista: Imersão Taquiarritmias na Prática, Curso ECG Descomplicado e a lista de espera do Clube do Plantonista.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://vitorcoutinhoandrade.com/links-bio-ig/">
<meta property="og:title" content="Dr. Vitor Coutinho Andrade">
<meta property="og:description" content="Imersão Taquiarritmias na Prática, Curso ECG Descomplicado e a lista de espera do Clube do Plantonista.">
<meta property="og:image" content="https://vitorcoutinhoandrade.com/links-bio-ig/img/og.jpg">
<meta name="theme-color" content="#0F0E0D">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>{css_real}</style>
<!-- Meta Pixel: os mesmos dois das outras páginas do domínio, só PageView. Só no domínio do Vitor e fora de ?teste=1. -->
<script>
if (/(^|\\.)vitorcoutinhoandrade\\.com$/.test(location.hostname) && new URLSearchParams(location.search).get("teste") !== "1") {{
!function(f,b,e,v,n,t,s){{if(f.fbq)return;n=f.fbq=function(){{n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)}};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','1165898412096025');
fbq('init','1742493520573514');
fbq('track','PageView');
}}
</script>
</head>
<body>
{corpo}<footer>Instituto VC de Ensino Médico LTDA · CNPJ 62.218.072/0001-67 · Ubá/MG</footer>
<script>
(function () {{
  // outro canal (story, destaque, link direto com UTM): source, medium e campaign da página passam para os links
  var q = new URLSearchParams(location.search);
  ["utm_source", "utm_medium", "utm_campaign"].forEach(function (k) {{
    var v = q.get(k); if (!v) return;
    document.querySelectorAll("a[data-utm]").forEach(function (a) {{ var u = new URL(a.href); u.searchParams.set(k, v); a.href = u.toString(); }});
  }});
  document.addEventListener("contextmenu", function (e) {{ if (e.target.closest("img, figure")) e.preventDefault(); }});
}})();
</script>
</body>
</html>
'''
open(os.path.join(REAL, 'index.html'), 'w').write(real)
print('real ok')
