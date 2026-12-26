# Formato de `story.json`

`scripts/build-video.ts` combina `story.json` e `words.json` e confere parte dos campos. Omita efeitos sonoros e use apenas áudio local aprovado.

## Estrutura principal
```json
{
  "width": 720,
  "height": 1280,
  "audio": "audio/<name>.wav",
  "names": ["Nana"],
  "endHoldFrames": 32,
  "shots": []
}
```
- `audio` aponta para a cópia da narração em `public/audio/`, com caminho relativo a `public/`. Substitua `<name>` pelo identificador da versão aprovada.
- `names` preserva a grafia dos nomes nas legendas.
- `endHoldFrames` mantém a imagem após a última palavra por 32 quadros por padrão (1,07 s).
- A saída padrão é 720 × 1280 (9:16) a 30 fps. Cada campo omitido assume seu padrão. Para manter um episódio em 3:4, por exemplo, informe `"width": 720` e `"height": 960`.
- Preencha `shots` com os planos antes de usar o arquivo.

## Palavras e marcações
Numere as palavras a partir de zero, ignorando a pontuação. Confira os índices em `words.json`, gerado por `align.py` ou revisado manualmente. O campo `cue` indica a primeira palavra do plano. Comece com `cue: 0` e use índices crescentes.

## Exemplo de plano posterior ao primeiro
```json
{
  "id": "3_nana",
  "cue": 9,
  "set": "kitchen",
  "setParams": { "chairs": [] },
  "look": "INTERIOR_NEUTRAL",
  "lookOverrides": { "fog": { "color": "#c4d2ec", "density": 0.003 } },
  "shadow": { "focus": [-4, 3, -3], "extent": 26 },
  "actors": [],
  "crowds": [],
  "vfx": [],
  "camera": { "keys": [{ "u": 0, "pos": [9, 4.5, 2.5], "target": [-4, 3, -3] }] },
  "motionBlur": "auto"
}
```

| Campo | Significado |
|---|---|
| `cue` | Índice da primeira palavra do plano |
| `set`, `setParams` | Cenário e ajustes opcionais do catálogo |
| `look`, `lookOverrides` | Iluminação e substituições de grupos inteiros como `sky`, `fog`, `lights` e `post` |
| `shadow` | Centro `focus` em [x, y, z] e meia largura `extent` em studs. O padrão é 14 ao redor do primeiro personagem. Para planos abertos, use de 40 a 90 |
| `motionBlur` | `"auto"` aplica desfoque em movimentos rápidos da câmera. Use `"off"` para desativar ou indique intervalos como `[[0, 4]]` |

Um avatar mede 5,2 studs de altura e 2 de largura, ou 4 com os braços. O chão fica em y = 0. Quando a câmera olha para −Z, +X aponta para a direita.

## Personagens
```json
{ "character": "pip", "pos": [-3.5, -2], "yaw": 25,
  "clips": [ { "clip": "pointUp", "word": 11 } ],
  "faces": [ { "f": 0, "v": "neutralTalk" }, { "word": 14, "v": "angryTalk" } ],
  "prop": "spear", "contactShadow": 0.7 }
```
- `character` corresponde a uma chave de `cast.json`. A posição `pos` usa [x, z] no chão. Em `yaw`, 0° aponta para +Z e 90° para +X.
- `clips` inicia gestos na palavra `word` ou no quadro local `at`. Valores negativos antecipam a pose. Um gesto posterior substitui o anterior nas articulações que movimenta.
- `faces` muda a expressão em `word` ou no quadro local `f`. Inclua uma expressão em `f: 0`.
- `talk` aceita `true` ou `[firstWord, lastWord]` para sincronizar a boca. `look` desloca as pupilas em [x, y]. `"blink": false` desativa as piscadas.
- `to` define o destino [x, z] ao fim do plano. Em `path`, cada ponto traz `pos` e um tempo em `u`, `f` ou `word`. Omita `yaw` para acompanhar a direção. Antecipe `walk` ou `runLeaning` com `"at": -100`.
- `"prop": "spear"` coloca uma haste com bandeira na mão direita. `propColor` define a cor da bandeira.

## Figurantes
```json
{ "palette": "fire", "count": 60, "area": [-16, -80, -10, 6], "facing": 90, "cheer": 0.2, "spears": 0.3, "seed": 3 }
```
Cada figurante tem rosto e pisca. Em `mood`, escolha `calm` (padrão), `worried`, `panic`, `cheer` ou `stunned`. A fração `walk` varia de 0 a 1. A direção `walkDir` usa graus e assume `facing` por padrão. Use `"bothWays": true` para os dois sentidos, com retorno nas extremidades, `"run": true` para correr e `speed` em studs por quadro.

`area` delimita o retângulo [x0, z0, x1, z1]. Em `palette`, `fire` usa vermelho, amarelo e preto, e `water` usa verde-azulado, azul, branco e roxo. `cheer` e `spears` indicam frações do grupo. A maioria pode ficar parada.

## Câmera
```json
{ "fov": 47,
  "keys": [ { "u": 0, "pos": [1.5, 4.2, 11], "target": [-3.2, 3.8, -2] },
            { "u": 1, "pos": [1.2, 4.2, 9.6], "target": [-3.2, 3.8, -2], "ease": "linear" } ],
  "shake": [ { "f0": 12, "f1": 60, "ampDeg": [0.04, 0.5], "mode": "alt", "bursts": 2 } ] }
```
- Cada chave define a posição e o alvo da câmera. Use `u` de 0 a 1 para a fração do plano ou `f` para quadros locais. Valores negativos iniciam o movimento antes do corte.
- `ease` controla o movimento que termina na chave. As opções incluem `linear`, `easeOutQuad`, `easeOutCubic`, `easeOutQuart`, `easeInQuad`, `easeInCubic`, `easeInQuart`, `easeInSine`, `easeOutSine`, `easeInOutSine`, `easeInOutQuad`.
- `fov` usa 47 por padrão. Experimente 40 em interiores tranquilos.
- `shake` vai de `f0` a `f1` com amplitude em graus [horizontal, vertical]. Em `mode`, `alt` alterna a cada quadro e `random` varia aleatoriamente. Use `decay` de 0,72 a 0,75 por quadro para impactos e `bursts` para pulsos repetidos.

## Efeitos visuais
```json
{ "type": "embers", "count": 300, "box": [60, 30, 60], "centre": [0, 12, -14], "size": 0.16 }
```
Consulte o [catálogo](catalogue.md) para os parâmetros e movimentos de câmera.
