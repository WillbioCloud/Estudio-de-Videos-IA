# Fase Blocks • guia local

Preparação estática em `gamer/fase-blocks-skill`. Adaptado da skill local `blocky-3d-story-video`. A pasta é uma cópia seletiva independente. Não houve registro como skill, integração ao estúdio, instalação ou teste de execução.

## Conteúdo e decisões

- [SKILL.md](SKILL.md) define o fluxo e as aprovações. As pausas dependem do operador. Os utilitários não verificam consentimento.
- [Catálogo](references/catalogue.md) e [formato dos planos](references/story-format.md) preservam os identificadores técnicos originais. Use os identificadores exatos no JSON e explique os resultados em PT-BR. Consulte também os esquemas em `template/src/schema`.
- `template/src` contém o motor Three.js, as composições Remotion e as legendas. `data/cast.json` e `params/` atendem aos imports do motor. O elenco padrão serve só para referência. A fonte Poppins Bold acompanha sua licença em `public/fonts/`.
- `template/scripts` inclui seis utilitários. O alinhamento foi adaptado para português com modelo local, a tabela de planos recebeu cabeçalhos em português e as fichas têm nomes separados. O manifesto não concede permissão de instalação ao esbuild.
- Ficaram fora o laboratório e seus perfis, o episódio de exemplo, os geradores de histórias, os testes de voz remota, a coleta e biblioteca de efeitos, o mixer e as rotinas de aprendizado. A versão inicial usa só a narração. Não preencha campos de efeitos sonoros. `sounds.json` é uma lista de eventos, sem áudio embutido.

## Mapa para uma produção futura autorizada

Mantenha este modelo intacto. Quando houver autorização para criar um projeto, use uma pasta nova por vídeo em gamer, com cópia de trabalho de `template/`, fontes em `projects/<id-versao>/`, prévias técnicas em `diagnostico/` e entregas separadas em `out/`. Use caminhos locais verificados. Alguns utilitários regravam saídas de mesmo nome. Crie uma versão nova antes de revisar. Não reaproveite diretórios de outros vídeos.

| Etapa | Entrada e saída previstas |
|---|---|
| Voz | `align.py` recebe WAV, `script.txt` UTF-8, destino `words.json` e diretório de modelo multilíngue local. É possível fornecer tempos revisados manualmente com `speech_end` em segundos e `words` contendo `w`, `t` e `end`. `voice_check.py` recebe WAV e JSON. Seus limites de ritmo vieram da referência em inglês e são apenas indicativos. |
| Elenco | `sheet-props.ts` recebe a pasta do projeto e o programa. Use `sheet.cast.json` em CastSheet e `sheet.faces.json` em FaceSheet. |
| Planos | `build-video.ts` lê `story.json`, `words.json` e `cast.json` na pasta informada e escreve `final.json` e `sounds.json`. Use índices desde zero e cortes crescentes. Em `story.audio`, indique `audio/<id-versao>.wav` relativo a `public/`, com cópia da voz aprovada. |
| Prancha | `storyboard.ts` produz `beats.md`, `board_labels.json` e `storyboard.json`. A composição Final com este último gera um quadro por plano. `board_sheet.py` recebe pasta do projeto, pasta exclusiva com imagens ordenadas e caminho JPEG novo. |
| Vídeo | Entrada `src/index.ts`, composição `Final` com `final.json`. Padrão de 720 × 1280 (9:16) a 30 fps. Cada dimensão explícita em `story.json` prevalece sobre o padrão. As fichas mantêm resoluções próprias. |

## Dependências e verificações pendentes

Conferir offline [package.json](template/package.json), [tsconfig.json](template/tsconfig.json) e [requirements.txt](template/requirements.txt). A origem não trouxe arquivo de trava. Versões, disponibilidade, licenças e compatibilidade ainda precisam de revisão.

1. Revisar código e caminhos antes de executar. Conferir Node.js, TypeScript, tsx, React, React DOM, Three.js, Zod, Remotion e CLI, Chrome com WebGL, FFmpeg e FFprobe. Garantir operação sem downloads e sem telemetria opcional, inclusive em dependências. Se faltar recurso, parar.
2. Para os auxiliares Python, conferir NumPy, imageio-ffmpeg, OpenCV headless e faster-whisper com modelo local completo. Testar falta de modelo em ambiente sem rede, acentos, pausas, palavras interpoladas e áudio vazio.
3. Validar tipos, JSON, referências do elenco, fichas e tempos. Conferir acentos na prancha do OpenCV. Testar revisões e recusas em cada pausa.
4. Só após autorização, testar um trecho curto com voz e conferir metadados e reprodução. Nenhum resultado de render ou de integração foi verificado.

## Conferência visual pendente em 9:16

- A câmera usa a razão entre largura e altura. Com o mesmo campo de visão vertical, a cena mostra menos espaço nas laterais. Confira rostos, mãos, grupos, indicadores e trajetórias no início, meio e fim de cada movimento.
- Em `src/remotion/Captions.tsx`, a linha de base nominal permanece a cerca de 71% da altura (909 px em 1280). A fonte, o contorno e a sombra crescem 33% em relação a 720 × 960, com a mesma largura disponível e sem quebra de linha. Confira palavras longas, acentos, margens e sobreposição à ação no tamanho final.
- A prancha centraliza o quadro inteiro em uma área de 300 × 400, com margens quando necessário. Em 9:16, a imagem ocupa 225 × 400. Compare com o quadro original e confira também episódios com proporção personalizada.
