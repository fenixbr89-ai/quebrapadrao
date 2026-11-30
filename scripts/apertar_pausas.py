"""Encurta as pausas ("respiros") da narração e ajusta os tempos das palavras.

Uso: python3 scripts/apertar_pausas.py <slug> <audio_entrada> [pausa_max=0.2] [limiar_db=-35]
- Detecta silêncios (ffmpeg silencedetect) e deixa cada um com no máximo `pausa_max` segundos.
- Grava videos/<slug>/audio/narracao-apertada.wav
- Reescreve videos/<slug>/palavras.json com os tempos remapeados (guarda o original em palavras-original.json).
Depois: npm run sincronizar -- <slug> && npm run render -- <slug> --audio audio/narracao-apertada.wav
"""
import json, os, re, subprocess, sys, wave

import numpy as np

SR = 48000


def main(slug: str, entrada: str, pausa_max: str = "0.2", limiar: str = "-35") -> None:
    pmax = float(pausa_max)
    d = os.path.join("videos", slug)
    log = subprocess.run(
        ["ffmpeg", "-i", entrada, "-af", f"silencedetect=n={limiar}dB:d=0.12", "-f", "null", "-"],
        capture_output=True, text=True,
    ).stderr
    ini = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", log)]
    fim = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", log)]
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", entrada, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"],
                         check=True, capture_output=True).stdout
    a = np.frombuffer(pcm, dtype=np.int16)
    dur = len(a) / SR
    # trechos a remover: miolo de cada silêncio, deixando pmax/2 de cada lado
    cortes = []
    for s, e in zip(ini, fim):
        if e - s > pmax:
            cortes.append((s + pmax / 2, e - pmax / 2))
    # silêncio no começo: deixa só 0,1 s
    if ini and ini[0] < 0.05 and fim:
        cortes = [(0.0, max(0.0, fim[0] - 0.1))] + [c for c in cortes if c[0] > fim[0]]
    partes, pos = [], 0.0
    for s, e in cortes:
        partes.append(a[int(pos * SR):int(s * SR)])
        pos = e
    partes.append(a[int(pos * SR):])
    novo = np.concatenate(partes)
    saida = os.path.join(d, "audio", "narracao-apertada.wav")
    with wave.open(saida, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(novo.tobytes())

    def remap(t: float) -> float:
        tira = 0.0
        for s, e in cortes:
            if t >= e: tira += e - s
            elif t > s: return s - tira  # dentro de um corte → encosta no começo
        return t - tira

    pj = os.path.join(d, "palavras.json")
    orig = os.path.join(d, "palavras-original.json")
    if not os.path.exists(orig):
        os.rename(pj, orig)
    bruto = json.load(open(orig, encoding="utf-8"))
    pal = bruto["palavras"] if isinstance(bruto, dict) else bruto
    for p in pal:
        p["inicio"] = round(remap(p["inicio"]), 3)
        p["fim"] = round(max(remap(p["fim"]), p["inicio"] + 0.05), 3)
    json.dump({"palavras": pal, "duracao": round(len(novo) / SR, 3)}, open(pj, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(cortes)} pausas encurtadas: {dur:.1f} s → {len(novo) / SR:.1f} s → {saida}")


if __name__ == "__main__":
    main(*sys.argv[1:])
