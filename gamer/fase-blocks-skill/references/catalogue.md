# Catálogo do motor 3D

As posições usam studs. Um avatar mede 5,2 studs de altura. As cores seguem o formato `#rrggbb`.

## 1. Personagens (`cast.json`)
```json
{
  "pip": { "skin": "#d9a27a",
           "hair": { "style": "bun", "color": "#2a6f6a" },
           "outfit": { "torso": { "kind": "plain", "color": "#f2c230" },
                       "sleeves": { "color": "#f2c230", "length": 1, "cuff": "#2b3a67" },
                       "legs": { "color": "#2b3a67", "length": 1, "shoes": "#141826" } } }
}
```
Use nomes em minúsculas como chaves e repita essas chaves nos planos.

| Parte | Opções |
|---|---|
| `hair.style` | `sidePart`, `bob`, `long`, `ponytail`, `tufts`, `bun`, `curly`, `spikyTop`, `bald`, `beanie`, `rainHat` (chapéu de aba larga). `color` define a cor do cabelo ou chapéu |
| `torso.kind` | `plain` {color} · `stripes` {color, color2, bands} · `plaid` {color, color2} · `varsity` {color, strip, trim} com jaqueta aberta e camiseta na cor `strip` · `coat` {color, trim} com gola, bolsos, botões e fivela na cor `trim` |
| `sleeves` | `color`, `length` de 0 a 1 (0,4 para manga curta), `cuff` para a cor do punho listrado. Omita para combinar com o tronco |
| `legs` | `color`, `length` abaixo de 1 para bermudas e `shoes` para calçados |

Os avatares têm cores lisas e foscas, sem mãos, pescoço, cotovelos ou joelhos. Diferencie os personagens pelo cabelo e pela roupa. Reserve uma cor para o protagonista e confira a leitura de dia e à noite. A luz quente pode transformar amarelo em laranja.

## 2. Expressões (`faces`)
Os rostos são desenhos planos com sombras suaves, rubor e brilho nos olhos. Troque a expressão na palavra que motiva a reação. Em planos com mais de um segundo, inclua outra expressão no meio do plano.

- `"talk": true` sincroniza a boca e um leve movimento de cabeça com a fala do plano. Use `[firstWord, lastWord]` para limitar o trecho. Gritos e dentes cerrados mantêm a pose.
- Cada personagem pisca por três quadros a cada 2,5 a 4 segundos. Use `"blink": false` para desativar.
- `"look": [x, y]` desloca as pupilas entre −0,05 e 0,05. Use `[0, -0.05]` para cima e `[-0.05, 0]` para a esquerda de quem assiste.

| Nome | Aparência | Uso |
|---|---|---|
| `neutralTalk` | Olhos redondos e boca entreaberta | Narração |
| `bigHappy` | Olhos redondos e sorriso aberto | Alegria |
| `laugh` | Olhos fechados em ondas e sorriso largo | Risada |
| `happyArcs` | Olhos em arco e sorriso discreto | Satisfação e figurantes |
| `dotSmile` | Olhos pequenos e sorriso largo | Acolhimento |
| `smug` | Olhos semicerrados, sobrancelha erguida e sorriso de canto | Ironia |
| `angryTalk` | Sobrancelhas inclinadas e boca aberta | Impor uma regra |
| `angryFrown` | Sobrancelhas inclinadas e boca curvada para baixo | Desaprovação |
| `grittedAngry` | Sobrancelhas inclinadas e dentes à mostra | Raiva |
| `hollowShock` | Olhos pretos com ponto branco e boca tensa | Medo de uma notícia |
| `scream` | Boca bem aberta com dentes | Pânico |
| `worried` | Sobrancelhas elevadas no centro e olhar lateral | Inquietação |
| `nervous` | Sobrancelhas tensas e boca em zigue-zague | Suspense |
| `disgust` | Olhos angulares e boca pequena | Nojo |
| `deadpan` | Olhos retos e boca ondulada | Humor seco |
| `blank` | Olhos redondos e boca em traço | Espanto |
| `eyesClosedTalk`, `mouthSmall` | Poses intermediárias de fala | Alternar com `neutralTalk` a cada 3 ou 4 quadros |

Prévia de expressões com `sheet.faces` e `FaceSheet`, somente após autorização.

## 3. Gestos (`clips`)
Inicie o gesto em uma palavra. A pose se forma em 2 a 4 quadros e se mantém.

| Gesto | Movimento |
|---|---|
| `rest` | Braços abaixados |
| `shrugOut` | Abre os braços, ultrapassa um pouco a posição e sustenta a pose |
| `handUpQuick` | Ergue rapidamente o braço direito para a frente |
| `pointUp` | Mantém o braço direito alto por cerca de 15 quadros e abaixa |
| `armsUp` | Mantém os dois braços erguidos em pânico ou comemoração |
| `wave` | Acena duas vezes com o braço direito e abaixa |
| `reachForward` | Estende o braço direito para a frente e para baixo |
| `presentPlate` | Eleva devagar o braço direito até a horizontal |
| `castForward` | Projeta o braço direito para a frente e inclina o corpo para trás |
| `castUpBoth` | Ergue os dois braços ligeiramente abertos |
| `cheerLoop` | Repete a comemoração com braços erguidos e pequenos saltos |
| `walk` | Repete os passos no lugar |
| `runLeaning` | Corre no lugar com o corpo inclinado e os braços para trás |

Para deslocar o personagem com `walk` ou `runLeaning`, use `to` ou `path` conforme o [formato dos planos](story-format.md). Os passos acompanham a distância. Use cerca de 0,23 stud por quadro ao andar e 0,46 ao correr. Omita `yaw` para olhar na direção do movimento. Desloque câmera e alvo juntos e deixe o caminho livre. A prévia autorizada usa `ClipSheet`.

## 4. Cenários
| Cenário | Descrição | Uso | Iluminação de referência |
|---|---|---|---|
| `tabletPlaza` | Pátio de cascalho com muralha escura, placa, braseiro e cúpulas ao fundo | Diálogos e regras | `DAY_COOL` |
| `fireStreet` | Rua de pedra, casas de telhado vermelho à esquerda e braseiros na calçada | Multidões e anoitecer | `DAY_SUN` |
| `waterStreet` | Rua clara de telhados azulados sem braseiros | Cidade rival | Sem ajuste específico |
| `kitchen` | Cozinha de tijolos com azulejos, janela, mesa e cadeiras | Família | `INTERIOR_NEUTRAL` com reforço de luz |
| `nightField` | Campo com palha e casas no horizonte | Batalhas e eventos noturnos | `NIGHT_EMBER` |
| `aerialKingdoms` | Canal entre cidades de telhados azuis à esquerda e vermelhos à direita | Abertura aérea | `DAY_SUN` |
| `fireCourtyard` | Pátio de pedra vermelha com portão, torres, bandeiras e tochas | Cerimônias e anúncios | `FIRE_WARM` |
| `waterCourtyard` | Pátio claro com tapete e bandeiras verde-azulados, sem tochas | Cerimônias rivais | `PEACH_HIGHKEY` |
| `volcano` | Vulcão com fissuras luminosas e casas na base | Ameaça e desfecho | `DAY_SUN` e `NIGHT_EMBER` |

Ajustes em `setParams`

- `fireStreet` e `waterStreet` aceitam `"flames": false` para apagar o fogo e `"bowls": null` para retirar os braseiros. Em `houses`, use `lit` de 0 a 1 para janelas acesas, `sides` com `left` e `right`, `rightX`, `rightZ0`, `height`, `wall` e `roofColor`. Em `ground`, ajuste `stone`, `stoneDark` e `gap`. A rua livre começa em x > −9,5. Casas em x = −17 e braseiros em x = −7,6 a cada 16 studs desde z = −4.
- `kitchen` aceita `chairs` como lista de {x, z, yaw}, `table` como null ou {x, z, yaw, length, width, height} e `window` com {z, width, y0, y1}. A sala vai de x = −15 a 15, com fundo em z = −11 e janela à esquerda. Posicione o elenco perto de (−4, −3) e a câmera em [9, 4.5, 2.5].
- `nightField`: `houses`: `{ "z", "count", "lit", "wall", "roof", "height" }`, `ground`: `{ "dark", "light" }`.
- Em `tabletPlaza`, a parede fica em z = −29. Use personagens na origem e câmera em +Z.
- Em `fireCourtyard` e `waterCourtyard`, a muralha de 20 × 70 fica em `wallZ` = −22. Distribua figurantes ao lado do tapete em x = 0. Use `"carpet": null` e `"torches": false` para removê-los. Ajuste `stone`, `stoneDark`, `floor`, `banner`, `emblem` e `roof`. Use `"shadow": { "focus": [0, 0, -8], "extent": 50 }`.
- Em `volcano`, a base fica a 260 studs (`distance`) e o cone mede 170 de altura. `"erupt": true` ativa a erupção. Use `lavaGlow` em 1,6 de dia ou 3 à noite. `"houses": null` remove as casas e `lit` controla as janelas. Mire em [0, 60, -240] a partir da origem. Use `yaw: 180` para mostrar o personagem de costas e `"shadow": { "focus": [0, 0, -200], "extent": 260 }` de dia.
- Em `aerialKingdoms`, posicione a câmera a 180 studs de altura, olhando pelo canal em −Z. Use `"shadow": { "focus": [0, 0, -600], "extent": 700 }`. Os personagens ficam invisíveis nessa altura.

## 5. Iluminação
| Identificador | Ambiente | Ajuste da referência |
|---|---|---|
| `DAY_COOL` | Luz fria suave e céu claro | Calibrado na origem |
| `DAY_SUN` | Sol quente, céu azul e nuvens | Para névoa na rua, use `"fog": {"color": "#c4d2ec", "density": 0.0028}` |
| `NIGHT_EMBER` | Céu vinho, luz quente frontal e fogo intenso | Calibrado na origem |
| `DUSK_MAGENTA` | Entardecer violeta | Valores iniciais |
| `RAIN_OVERCAST` | Cinza sem sombras e neblina densa | Combine com `rain` |
| `FIRE_WARM` | Dia alaranjado | Brilho elevado |
| `PEACH_HIGHKEY` | Dia quente e suave | Um pouco escuro |
| `INTERIOR_NEUTRAL` | Interior diurno | Para iluminar mais, use `"lookOverrides": { "lights": { "hemi": { "sky": "#e6ddd2", "ground": "#8a7a6a", "intensity": 1.9 }, "key": { "color": "#fff0dc", "intensity": 1.8, "from": [0.5, 0.8, 0.7], "shadow": true } } }` |

Experimente dia claro na abertura, entardecer na virada e noite no clímax. Cada grupo de `lookOverrides` substitui o grupo inteiro. Em `lights`, use `hemi` com {sky, ground, intensity} e `key` com {color, intensity, from, shadow}. A direção `from` [x, y, z] deve iluminar os rostos pelo lado da câmera. Ajuste `fog` com {color, density} e `post.bloom` com {strength, radius, threshold}.

## 6. Efeitos visuais (`vfx`)
| Tipo | Parâmetros | Uso |
|---|---|---|
| `embers` | `count` (450), `box` [w, h, d] (60, 30, 60), `centre` [x, y, z], `size` (0.34), `gain` (2.2), `rise`, `wind` | Faíscas ascendentes. Use tamanho 0,15 ao longe e 0,34 perto da câmera |
| `flame` | `pos`, `size` (1.2), `light` (9) | Fogo em tochas, braseiros ou mãos |
| `jet` | `from`, `dir`, `length` (10), `start` em quadros locais | Jato de fogo cerca de 10 quadros após `castForward` |
| `fireballs` | `count` (6), `from`, `velocity` por quadro, `spread`, `size` (3,2), `every` em quadros | Bolas luminosas com rastro a pelo menos 40 studs da câmera |
| `rain` | `count` (3200), `box`, `centre`, `length`, `opacity` | Posicione o volume de chuva alguns studs à frente da câmera |
| `steam` | `pos`, `count`, `spread`, `rise`, `size`, `color`, `opacity` | Vapor ou fumaça que sobe devagar |
| `cloud` | `pos`, `size`, `dark` de 0 a 1, `rain`, `appear`, `pour`, `vanish`, `glow` | Nuvem que surge, intensifica a chuva e desaparece nos quadros indicados. Use tamanho 3 em y = 7,3 ou 15 em y = 11,5. Chuva de 0 a 1,2 e brilho de 0,22 à noite. Mire em y = 4,1 a uma distância de 12,5 |
| Qualquer efeito | `follow` indica o índice do personagem e `lag` o atraso em quadros | Para uma nuvem sobre alguém andando, use 6 a 8 quadros |
| `props` | `items` com `shape` (`box` ou `cyl`), `pos`, `size` [w, h, d] ou [radius, height], `color`, `rotX`, `rotY`, `rotZ`, `glow` | Blocos foscos para objetos pequenos ou de fundo |
| `water` | `pos`, `size` [w, length], `deep`, `light`, `line`, `lineAmount`, `foam`, `glint`, `glintGain` | Superfície com ondulações. À noite, use `"deep": "#0f4a34", "light": "#2f8a58", "line": "#9fe0b8", "lineAmount": 0.38` |

## 7. Narração
Use apenas a gravação aprovada do projeto. O campo `audio` em `story.json` recebe o caminho relativo a `public/`. Confira a cópia em `public/audio/` antes da prévia. Use `cue` para sincronizar os cortes com a fala. Omita os campos de efeitos sonoros. A lista `sounds.json` contém apenas marcações.

## 8. Enquadramentos e movimentos de câmera
Use duas ou três chaves por movimento. A cabeça de um personagem em pé fica perto de [x, 4.3, z].

| Movimento | Chaves | Uso |
|---|---|---|
| Aproximação | Mantenha o alvo e aproxime a câmera de 8% a 15% com `linear` | Maioria dos planos |
| Plano médio | Distância de 10 a 13 studs, altura de 4 a 4,5 e alvo entre 3,6 e 4 | Narração |
| Primeiro plano | Distância de 5 a 7 studs e alvo em y = 4,3 | Reações |
| Plano geral | Distância de 25 a 35 studs e altura de 7 a 10 | Grupos e lugares |
| Afastamento | Até `u: 0.45`, eleve e afaste de 3 a 7 vezes com `easeOutQuad`. Desacelere até `u: 1` | Revelar o local |
| Entrada rápida | Em `f: -1`, desloque o alvo lateralmente de 6 a 10 studs. Volte ao personagem em `f: 4` com `easeOutCubic` e aproxime até `u: 1` | Mudar o foco |
| Saída rápida | Segure até `u: 0.93` e desloque o alvo lateralmente de 8 a 10 studs até `u: 1.07` com `easeInQuart` | Corte em movimento |
| Órbita | Gire de 15° a 25° ao redor do alvo com `easeInQuad` | Diálogo em interior |
| Impacto | `{ "f0": N, "f1": N+10, "ampDeg": [0.5, 0.5], "mode": "alt", "decay": 0.75 }` | Colisão |
| Vibração | `{ "f0": N, "f1": N+50, "ampDeg": [0.04, 0.5], "mode": "alt", "bursts": 2 }` | Explosões no alto |
| Tremor | `{ "f0": N, "f1": N+25, "ampDeg": [0.25, 0.35], "mode": "random" }` | Suspense no último plano |

Se o enquadramento cortar a cabeça, tente alvo entre 4,6 e 4,8 e distância de 7,5 a 8,5 no primeiro plano. Para o plano médio, tente alvo entre 3,9 e 4,1 e distância de 11,5 a 12,5. À noite, limite o tamanho de `flame` a 3 para evitar brilho excessivo.

A linha de base da legenda fica a 71% da altura. Mantenha os rostos entre 30% e 45% a partir do topo e deixe o centro livre em planos com duas pessoas.
