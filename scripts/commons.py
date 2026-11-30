#!/usr/bin/env python3
"""Busca e baixa imagens livres do Wikimedia Commons (pelas páginas HTML — a API costuma
ficar bloqueada por limite de requisições neste ambiente).

  python3 scripts/commons.py buscar "great white shark"             → lista arquivos + licença
  python3 scripts/commons.py baixar <slug> <nome-local> "File:X.jpg" → videos/<slug>/imagens/<nome>.jpg + FONTES.md
"""
import hashlib, html, re, subprocess, sys, time, urllib.parse, pathlib

UA = "quebrapadrao-storyboard/1.0 (educational video project)"
LIVRE = re.compile(r"^(public domain|pd|cc0|cc[- ]by)", re.I)


def curl(url, saida=None):
    for tentativa in range(2 if saida else 5):
        time.sleep(1.5 + tentativa * 8)
        args = ["curl", "-s", "-L", "-A", UA, "-w", "\n%{http_code}", url]
        if saida:
            args[-2:-2] = []
            r = subprocess.run(["curl", "-s", "-L", "-f", "--max-time", "60", "-A", UA, "-o", saida, url])
            if r.returncode == 0 and pathlib.Path(saida).stat().st_size > 5000:
                return True
            continue
        r = subprocess.run(args[:1] + ["--max-time", "40"] + args[1:], capture_output=True, text=True)
        corpo, _, codigo = r.stdout.rpartition("\n")
        if codigo == "200":
            return corpo
    return None


def buscar(termo, n=8):
    url = "https://commons.wikimedia.org/w/index.php?" + urllib.parse.urlencode(
        {"search": termo + " filetype:bitmap", "title": "Special:Search", "ns6": 1, "fulltext": 1, "limit": n})
    pag = curl(url) or ""
    vistos = []
    for t in re.findall(r'href="/wiki/(File:[^"]+)"', pag):
        t = urllib.parse.unquote(html.unescape(t))
        if t not in vistos:
            vistos.append(t)
    return vistos[:n]


def pagina(titulo):
    pag = curl("https://commons.wikimedia.org/wiki/" + urllib.parse.quote(titulo.replace(" ", "_")))
    if not pag:
        return None
    img = re.search(r'og:image" content="([^"?]+)', pag)
    lic = re.search(r'licensetpl&#95;short"[^>]*>([^<]+)', pag)
    autor = re.search(r'licensetpl&#95;attr"[^>]*>(.*?)</span>', pag, re.S)
    w = re.search(r'og:image:width" content="(\d+)', pag)
    h = re.search(r'og:image:height" content="(\d+)', pag)
    return {
        "titulo": titulo,
        "imagem": img.group(1) if img else None,
        "licenca": html.unescape(lic.group(1)).strip() if lic else "?",
        "autor": re.sub("<[^>]+>", "", html.unescape(autor.group(1))).strip().split("\n")[0][:80] if autor else "?",
        "pagina": "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(titulo.replace(" ", "_")),
        "tam": f"{w.group(1) if w else '?'}x{h.group(1) if h else '?'}",
    }


def baixar(slug, nome, titulo, info=None):
    i = info or pagina(titulo)
    if not i or not i["imagem"]:
        sys.exit(f"Sem imagem: {titulo}")
    if not LIVRE.search(i["licenca"]):
        sys.exit(f"Licença não livre: {i['licenca']}")
    pasta = pathlib.Path("videos") / slug / "imagens"
    pasta.mkdir(parents=True, exist_ok=True)
    tmp = pasta / (nome + ".orig")
    # o Commons limita miniaturas novas: tenta tamanhos padrão e o original, com pausas
    arq = urllib.parse.unquote(i["titulo"].split(":", 1)[1]).replace(" ", "_")
    h = hashlib.md5(arq.encode()).hexdigest()
    q = urllib.parse.quote(arq)
    base = f"https://upload.wikimedia.org/wikipedia/commons"
    ext = ".jpg" if arq.lower().endswith((".tif", ".tiff")) else (".png" if arq.lower().endswith(".svg") else "")
    urls = [f"{base}/thumb/{h[0]}/{h[:2]}/{q}/{w}px-{q}{ext}" for w in (960, 1280)] + [f"{base}/{h[0]}/{h[:2]}/{q}"]
    for rodada in range(3):
        if any(curl(u, str(tmp)) for u in urls):
            break
        time.sleep(20)
    else:
        sys.exit("falha ao baixar " + arq)
    dest = pasta / (nome + ".jpg")
    subprocess.run(["convert", str(tmp) + "[0]", "-resize", "1400x1400>", "-quality", "88", str(dest)], check=True)
    tmp.unlink()
    fontes = pasta / "FONTES.md"
    if not fontes.exists():
        fontes.write_text("# Fontes das imagens\n\n| Arquivo | Origem | Autor | Licença |\n|---|---|---|---|\n")
    linhas = [l for l in fontes.read_text().splitlines() if not l.startswith(f"| {dest.name} |")]
    linhas.append(f"| {dest.name} | [{i['titulo']}]({i['pagina']}) | {i['autor']} | {i['licenca']} |")
    fontes.write_text("\n".join(linhas) + "\n")
    print(dest, i["licenca"], flush=True)


if __name__ == "__main__":
    if sys.argv[1] == "buscar":
        for t in buscar(sys.argv[2]):
            i = pagina(t)
            if i:
                print(f"{t} | {i['licenca']} | {i['tam']}", flush=True)
    else:
        baixar(*sys.argv[2:5])
