# STATUS — 2026-11-29-taliba-mulheres

- [x] Pesquisa + roteiro (`roteiro.md`, `roteiro.json`, `narracao.txt`)
- [x] Storyboard (`storyboard/prancha.jpg`) enviado ao dono junto com o texto
- [x] Prévia muda (`previa.mp4`, tempos estimados) enviada ao dono
- [x] Narração recebida (`audio/narracao.wav`, 59,2 s)
- [x] Transcrição (faster-whisper, `scripts/transcrever_whisper.py`) → `palavras.json` → `npm run sincronizar` → `timing.json` (divergência 3%)
- [x] Pausas encurtadas a pedido do dono ("muito respiro"): `scripts/apertar_pausas.py` → `audio/narracao-apertada.wav` (59,2 → 50,8 s), retranscrito
- [x] Refeito no ESTILO DOCUMENTÁRIO (vídeos + fotos em tela cheia, só legenda): `src/videos/taliba-mulheres-doc.tsx`
- [x] `final.mp4` (52,3 s) + `post.md` entregues ao dono
- [x] Versão YouTube horizontal: `npm run render -- 2026-11-29-taliba-mulheres --audio audio/narracao-apertada.wav --horizontal` → `final-youtube.mp4` — **CONCLUÍDO**

Comandos: `npm run storyboard -- 2026-11-29-taliba-mulheres [--cenas id1,id2]` · `npm run studio`
