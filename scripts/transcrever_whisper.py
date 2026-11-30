#!/usr/bin/env python3
"""Transcreve a narração com tempo por palavra (faster-whisper, português).
Alternativa ao transcrever.py (Vosk) quando alphacephei.com estiver bloqueado; o modelo vem do Hugging Face.

Uso:  python3 scripts/transcrever_whisper.py <audio> <saida.json> [modelo=small]
Saída: [{"palavra": "titanic", "inicio": 0.42, "fim": 0.9}, ...]  (segundos)
Preparação: pip install faster-whisper
"""
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

audio, saida = sys.argv[1], sys.argv[2]
modelo = sys.argv[3] if len(sys.argv) > 3 else "small"
m = WhisperModel(modelo, device="cpu", compute_type="int8")
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", audio, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
segs, _ = m.transcribe(np.frombuffer(pcm, np.float32), language="pt", word_timestamps=True, vad_filter=False, beam_size=5)
palavras = [
    {"palavra": w.word.strip(), "inicio": round(w.start, 3), "fim": round(w.end, 3)}
    for s in segs for w in (s.words or [])
]
json.dump(palavras, open(saida, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(palavras)} palavras → {saida}")
