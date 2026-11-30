"""Transcreve a narração com tempo por palavra (faster-whisper, via Hugging Face).

Uso:  python3 scripts/transcrever_whisper.py <audio> <saida.json> [modelo=small]
Saída: [{"palavra": "talibã", "inicio": 0.42, "fim": 0.9}, ...]  (segundos)

Preparação: pip install faster-whisper  (o modelo baixa do huggingface.co, que está liberado).
Alternativa sem Hugging Face: scripts/transcrever.py (Vosk; precisa de alphacephei.com liberado).
"""
import json, subprocess, sys

import numpy as np

from faster_whisper import WhisperModel


def main(audio: str, saida: str, modelo: str = "small") -> None:
    m = WhisperModel(modelo, device="cpu", compute_type="int8")
    # decodifica com o ffmpeg do sistema (evita incompatibilidade do pacote av)
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", audio, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         check=True, capture_output=True).stdout
    audio = np.frombuffer(pcm, dtype=np.float32)
    segs, info = m.transcribe(audio, language="pt", word_timestamps=True, vad_filter=False, beam_size=5)
    palavras = [
        {"palavra": w.word.strip(), "inicio": round(w.start, 3), "fim": round(w.end, 3)}
        for s in segs for w in (s.words or [])
    ]
    with open(saida, "w", encoding="utf-8") as f:
        json.dump({"palavras": palavras, "duracao": round(info.duration, 3)}, f, ensure_ascii=False, indent=1)
    print(f"{len(palavras)} palavras, {info.duration:.1f} s → {saida}")


if __name__ == "__main__":
    main(*sys.argv[1:])
