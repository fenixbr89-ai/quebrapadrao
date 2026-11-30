# Guia de estilo — @quebra.padrao

**Referência principal: o vídeo do Titanic** (`referencias/titanic-prancha.jpg` e `referencias/titanic/quadro-NN.jpg`, um quadro a cada 2 s).
Wizebot e Cervello (`referencias/movimento-*`) são só referência de **técnica de movimento** — nunca copiar marca, logo ou a paleta azul/verde.

## Formato
- Vertical 1080×1920, 30 fps, 45–75 s (Titanic: 61 s).
- Só a narração no áudio. **Sem música e sem efeitos** — o dono adiciona depois no editor dele.

## Cores
- Fundo **preto** com vinheta radial suave (centro ~#1a1a1a → bordas #000).
- Branco, cinzas e **vermelho `#E53935`** — o vermelho é só para alerta, perigo, erro ou a palavra mais forte da frase.
- Uma cena "clara" (fundo cinza) pode aparecer uma vez como quebra de ritmo (no Titanic: contagem "5" com iceberg).

## Legenda (o elemento mais importante)
- Inferior-central (~72% da altura), centralizada, sans-serif estilo **Inter**, ~44–48 px, no máximo 2 linhas.
- **Karaokê palavra por palavra no tempo exato da voz**: palavra ainda não falada em cinza bem escuro (quase invisível), palavra falada em branco.
- Palavras-chave em **negrito branco** ("**Titanic**", "**maior navio**", "**40**", "**iceberg**"); palavra de perigo em **negrito vermelho** ("**seis alertas**", "**aguentava.**").
- A legenda mostra só o trecho da frase atual, não o texto todo.

## Estilo DOCUMENTÁRIO (pedido do dono, 30/11/2026)
Alternativa ao estilo Titanic: **só vídeos e fotos em tela cheia** (P&B, zoom lento), **a legenda karaokê por cima e nada mais** — sem moldura, ícone, card ou selo. Só o card final "Seguir" no fim.
- Componente: `src/componentes/CenaDoc.tsx`. Exemplo: `src/videos/taliba-mulheres-doc.tsx`.
- Vídeos livres: Wikimedia Commons (VOA, militares dos EUA = domínio público; CC BY com crédito). Nada de YouTube/TikTok/TV. Trechos sem logo, legenda queimada ou apresentador.
- Fotos em tela cheia: baixar em 1920 px (miniatura de 960 px fica borrada).
- **YouTube horizontal** (1920×1080): `npm run render -- <slug> --audio ... --horizontal` → `final-youtube.mp4`. Fotos em pé precisam de `posicaoH` para não cortar o rosto.

## MINIMALISTA (dono, 30/11/2026) — vale para o documentário longo
- **Sem vermelho.** Textos, legenda e gráficos só em branco/preto/cinza. **Fotos e vídeos em cores reais.**
- Tipografia fina (Inter 200–400), destaque só por peso. Nada de carimbo com borda, brilho/glow, grão, caixas pesadas.
- **Sem linha/traço embaixo das palavras** ("ficou horrível"). Movimento suave: desfoque→foco, letras se aproximando, cortina, zoom lento.
- Legenda: `tema: 'minimal'`; render/storyboard com `--minimal`.
- A versão anterior (vermelho, carimbos, grão) foi rejeitada: "muita cara de IA".

## Som (dono, 30/11/2026 — substitui o "sem música/efeitos")
- **Música de fundo** baixinha (padrão 0.18, entra/sai suave): `--musica _som/musica/<arquivo>` no render. Atual: "Lightless Dawn" (Kevin MacLeod, CC BY 3.0 → crédito na descrição).
- ~~Efeitos de interface~~ — **REMOVIDOS a pedido do dono ("pode tirar tudo")**. Não usar efeitos sonoros. Antes: clique em tarja, tom de vidro em número, "confirma" em palavra de impacto, swipe em capítulo/cortina, riser em ano rolando. Volume 0.2–0.5. Componente `Sons` (`src/componentes/Som.tsx`); lista em `videos/_som/SONS.md`.

- Dono achou a edição do documentário longo com "cara de jornal" (tarjas de local/data, linha do tempo, mapas) — evitar esse visual de telejornal.

## Vídeo LONGO — DECISÃO ATUAL (dono, 30/11/2026, vale mais que as seções abaixo)
"Igual aos meus shorts" = **estilo Titanic na horizontal, SEM VERMELHO**, com elementos aparecendo o tempo todo:
- **Fotos e vídeos SEMPRE EM TELA CHEIA** (cores reais, zoom lento) — "não quero no quadradinho pequeno".
- Por cima/entre elas: ícone 3D branco como selo, card de vidro de aviso (data + regra), contador branco grande, receita/documento, mapa em linha, ano rolando, fileira de ícones com X, balão de pergunta, card final.
- Legenda `tema: 'mono'` (branca, destaque em negrito). Música de fundo baixa. Sem efeitos sonoros.
- **Gráficos ficam pouco na tela (~2 s, `curto()`)** e a frase continua sobre foto/vídeo em tela cheia — "não quero que fique muito tempo".
- **Nada de card pequeno** (ex.: receita "Bibi"): o nome aparece GRANDE sobre a foto em tela cheia (`nome()`).
- Rejeitados: só imagem o tempo todo ("cara de telejornal"); animações finas/tarjas/linha do tempo ("cara de jornal/IA"); foto pequena em moldura.
- Exemplo: `src/videos/taliba-documentario-shorts.tsx`. Render: `--horizontal --mono --musica _som/musica/lightless-dawn.ogg`.

## (histórico) Vídeo LONGO só com imagem
Depois de ver as animações ("cara de jornal"), o dono escolheu: **longo na horizontal, mas só foto/vídeo em tela cheia (cores reais) + legenda branca + música de fundo.**
Sem tarja, mapa, linha do tempo, número animado, frase grande, capítulo ou efeito sonoro. Só zoom/deslize lento na imagem.

## Documentário LONGO (YouTube, 5+ min) — versão com animações (REJEITADA, guardada só como referência) — "tem que prender o público" (dono, 30/11/2026)
Base documentário (tela cheia + legenda), mas com **edição animada o tempo todo**, uma animação por vez:
anos contando (`AnoContando`), carimbo vermelho (`Carimbo`), mapa em linha com pinos e arcos (`Mapa`), linha do tempo deslizante (`LinhaDoTempo`),
contadores (`NumeroGrande`), tarja de local/data (`LowerThird`), texto cinético (`TextoCinetico`), lista riscada (`ListaRiscada`), onda de voz silenciada (`OndaSilenciada`),
cartão de capítulo (`Capitulo`), grão de filme (`Grao`), soco de zoom/rotação na câmera (`CenaDoc punchEm/rot`). **Sem transições chamativas.** Exemplo: `src/videos/taliba-documentario.tsx`.

## Elementos visuais
> **Preferências do dono (fixas, 29/11/2026):**
> 1. **Um elemento só e grande por cena**, no centro. Nada de ícones pequenos espalhados/flutuando nos cantos ("satélites") nem vários elementos dividindo a tela.
> 2. **Todo elemento com imagem real dentro** (foto livre em moldura). Ícone/gráfico só quando não existir foto livre para aquela ideia — e aí o ícone também deve ser um só e grande.
- **Fotos reais** (P&B quando históricas) em molduras arredondadas (raio ~18 px, borda escura grossa, sombra), flutuando com leve movimento/zoom. Ex.: navio, iceberg, capitão, navio vizinho, bote.
- **Ícones 3D** estilo "app icon": azulejo arredondado com volume (brilho no topo, sombra embaixo), **branco** com símbolo escuro, ou **vermelho** com símbolo branco (alerta, cadeado). Pequenos ícones-satélite desfocados em volta do principal dão profundidade.
  - **Feitos em código** (CSS/SVG em Remotion). Não usar Higgsfield nem geração de imagem paga.
- **Gráficos em linha branca**: silhueta do navio e do iceberg numa linha d'água, velocímetro, casco com compartimentos enchendo de **vermelho**, anel com contador, número grande.
- **Foto recortada sem moldura** para o momento de maior impacto (Titanic: jornaleiro com "TITANIC DISASTER", quadro 26).
- **Grade de ícones** para proporção (botes: pessoas, metade em vermelho, quadro 23).
- **Repetição de alertas**: vários ícones vermelhos em volta de uma foto = "muitos avisos".
- **Final fixo** (ver `titanic/quadro-29.jpg` a `31`; o botão "Seguir" vira "Seguindo"): balão "você: <pergunta>?" + card com avatar "?", **@quebra.padrao**, "Te explicando coisas em 1 minuto" e botão **Seguir**. Legenda: "E segue o @quebra.padrao."
- Penúltima cena: "recapitulação" — foto central com os ícones das causas em volta.

## Movimento (técnicas a aplicar, vindas de Wizebot/Cervello)
- Câmera com leve deriva/zoom contínuo em toda cena; nada fica parado.
- Inclinação 3D (perspectiva) em fotos e cards ao entrar/sair.
- Profundidade de campo: elementos em primeiro plano desfocados cruzando a tela.
- Motion blur em entradas rápidas; transições por zoom/blur, não por corte seco.
- Cards de vidro (translúcidos, borda clara) para "notificações"/avisos.
- Texto girando em círculo em volta de um ícone; anéis pulsando e raios de luz atrás do elemento principal.
- Contadores animados para números (37 segundos, 1.500 pessoas).

## Ritmo da narração
- **Sem "respiro"** (preferência do dono, 30/11/2026): pausas entre frases de no máximo ~0,2 s. Sempre rodar `scripts/apertar_pausas.py` no áudio antes de sincronizar.

## Roteiro
- ~150 palavras por minuto (Titanic: ~150 palavras em 61 s).
- Estrutura: **gancho que quebra o padrão** ("O Titanic não afundou só por causa de um iceberg.") → contexto em 1 frase → fatos curtos em sequência, um por cena → número de impacto → **virada** ("Não foi um erro só. Foram vários, ao mesmo tempo.") → **pergunta** ("Qual foi o pior? Comenta.") → "E segue o @quebra.padrao."
- Frases curtas, uma ideia por frase, cada frase vira uma cena.
- Modelo completo: `roteiro-modelo-titanic.md`.

## Imagens
- Só domínio público / licença livre (Wikimedia Commons, Library of Congress, acervos históricos). Registrar fonte e licença em `videos/<slug>/imagens/FONTES.md`.
- Sem imagem livre → usar ícone 3D ou gráfico no lugar.
