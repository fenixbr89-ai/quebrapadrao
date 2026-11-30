#!/usr/bin/env python3
"""Baixa em lote a 1ª foto livre de cada busca no Commons. Depois CONFIRA a folha de contato
(videos/<slug>/imagens/_contato.jpg) — busca automática pode trazer foto errada.
Uso: python3 scripts/fotos_lote.py lote.tsv   (linhas: slug<TAB>nome<TAB>busca ou File:...)"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import commons

for linha in open(sys.argv[1]):
    if not linha.strip() or linha.startswith("#"):
        continue
    slug, nome, busca = [c.strip() for c in linha.split("\t")]
    slug = "2026-11-30-" + slug if not slug.startswith("20") else slug
    if any((pathlib.Path("videos") / slug / "imagens").glob(nome + ".jpg")):
        continue
    titulos = [busca] if busca.startswith("File:") else commons.buscar(busca, 6)
    for t in titulos:
        i = commons.pagina(t)
        if not i or not i["imagem"] or not commons.LIVRE.search(i["licenca"]):
            continue
        try:
            commons.baixar(slug, nome, t, i)
            break
        except SystemExit as e:
            print("FALHOU", nome, e, flush=True)
    else:
        print("SEM FOTO LIVRE", slug, nome, flush=True)
