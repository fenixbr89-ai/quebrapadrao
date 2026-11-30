# Guia de estilo — @quebra.padrao

**Antes de tudo, leia `APRENDIZADOS-VISUAIS.md` (retorno do dono).**

**Referência principal: o vídeo do Titanic** (`referencias/titanic-prancha.jpg` e `referencias/titanic/quadro-NN.jpg`, um quadro a cada 2 s).
Wizebot e Cervello (`referencias/movimento-*`) são só referência de **técnica de movimento** — nunca copiar marca, logo ou a paleta azul/verde.

## Formato
- Vertical 1080×1920, 30 fps, **entre 1min10 e 1min30** (decisão do dono; ~190–220 palavras).
- Só a narração no áudio. **Sem música e sem efeitos** — o dono adiciona depois no editor dele.

## Cores
- Fundo **preto** com vinheta radial suave (centro ~#1a1a1a → bordas #000).
- Branco, cinzas e **vermelho `#E53935`** — o vermelho é só para alerta, perigo, erro ou a palavra mais forte da frase.
- **Sempre fundo preto** (decisão do dono): nada de cena com fundo cinza.

## Legenda (o elemento mais importante)
- Inferior-central (~72% da altura), centralizada, sans-serif estilo **Inter**, ~44–48 px, no máximo 2 linhas.
- **Karaokê palavra por palavra no tempo exato da voz**: palavra ainda não falada em cinza bem escuro (quase invisível), palavra falada em branco.
- Palavras-chave em **negrito branco** ("**Titanic**", "**maior navio**", "**40**", "**iceberg**"); palavra de perigo em **negrito vermelho** ("**seis alertas**", "**aguentava.**").
- A legenda mostra só o trecho da frase atual, não o texto todo.

## Elementos visuais
- **Fotos reais** (P&B quando históricas) em molduras arredondadas (raio ~18 px, borda escura grossa, sombra), flutuando com leve movimento/zoom. Ex.: navio, iceberg, capitão, navio vizinho, bote.
- **Ícones 3D** estilo "app icon": azulejo arredondado com volume (brilho no topo, sombra embaixo), **branco** com símbolo escuro, ou **vermelho** com símbolo branco (alerta, cadeado). Pequenos ícones-satélite desfocados em volta do principal dão profundidade.
  - **Feitos em código** (CSS/SVG em Remotion). Não usar Higgsfield nem geração de imagem paga.
- **Gráficos em linha branca**: silhueta do navio e do iceberg numa linha d'água, velocímetro, casco com compartimentos enchendo de **vermelho**, anel com contador, número grande.
- **Foto recortada sem moldura** para o momento de maior impacto (Titanic: jornaleiro com "TITANIC DISASTER", quadro 26).
- **Grade de ícones** para proporção (botes: pessoas, metade em vermelho, quadro 23).
- **Repetição de alertas**: vários ícones vermelhos em volta de uma foto = "muitos avisos".
- **Final fixo (decisão do dono, 30/11/2026)**: **sem balão "você: …?"**. Só o card com a **logo real** (`estilo/marca/logo.jpg`, recorte em `videos/_marca/logo.jpg`), **@quebra.padrao**, "Te explicando coisas em 1 minuto" e botão **Seguir** → **Seguindo**. A cena da pergunta ("…? Comenta.") já mostra o card com "Seguir"; a última ("E segue o @quebra.padrao", sem ponto final) mostra "Seguindo".
- Penúltima cena: "recapitulação" — foto central com os ícones das causas em volta.

## Movimento (técnicas a aplicar, vindas de Wizebot/Cervello)
- **Tudo reto e centralizado (decisão do dono)**: sem inclinação 3D, sem rotação de fotos/ícones, sem câmera balançando de lado. Só um zoom lento e reto.
- **Imagem real sempre que existir uma livre**; ícone/gráfico só quando não houver foto.
- Profundidade de campo: elementos em primeiro plano desfocados cruzando a tela.
- Motion blur em entradas rápidas; transições por zoom/blur, não por corte seco.
- Cards de vidro (translúcidos, borda clara) para "notificações"/avisos.
- Texto girando em círculo em volta de um ícone; anéis pulsando e raios de luz atrás do elemento principal.
- Contadores animados para números (37 segundos, 1.500 pessoas).

## Roteiro
- ~150 palavras por minuto → roteiro de **~190–220 palavras** para dar 1min10–1min30.
- Estrutura: **gancho que quebra o padrão** ("O Titanic não afundou só por causa de um iceberg.") → contexto em 1 frase → fatos curtos em sequência, um por cena → número de impacto → **virada** ("Não foi um erro só. Foram vários, ao mesmo tempo.") → **pergunta** ("Qual foi o pior? Comenta.") → "E segue o @quebra.padrao."
- Frases curtas, uma ideia por frase, cada frase vira uma cena.
- Modelo completo: `roteiro-modelo-titanic.md`.

## Imagens
- Só domínio público / licença livre (Wikimedia Commons, Library of Congress, acervos históricos). Registrar fonte e licença em `videos/<slug>/imagens/FONTES.md`.
- Sem imagem livre → usar ícone 3D ou gráfico no lugar.
