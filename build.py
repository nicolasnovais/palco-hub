"""Junta src/app.html, src/tema.css e src/dados.js em um único index.html."""
from pathlib import Path

here = Path(__file__).parent
read = lambda n: (here / "src" / n).read_text(encoding="utf-8")

HEAD = """<title>Palco Hub</title>
<meta name="description" content="Painel de operação gratuito para influencers e profissionais de live: fila de produtos, contador de vendas, roteiro, banners, conteúdo, publis e resultados.">
<meta name="theme-color" content="#ffffff">
<meta property="og:title" content="Palco Hub">
<meta property="og:description" content="Da preparação da live ao pagamento da publi, em um painel só.">
<meta property="og:type" content="website">
<meta property="og:image" content="https://nicolasnovais.github.io/palco-hub/docs/capa.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icone.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icone-192.png">
<script>if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js')</script>"""

page = read("app.html")
for key, value in {
    "__HEAD__": HEAD,
    "__TEMA__": read("tema.css"),
    "__DADOS__": read("dados.js"),
    "__MARCA__": "PH",
    "__NOME__": "Palco Hub",
}.items():
    assert key in page, key
    page = page.replace(key, value)
(here / "index.html").write_text(page, encoding="utf-8", newline="\n")
print("index.html pronto")
