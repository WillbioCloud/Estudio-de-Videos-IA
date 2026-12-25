@C:\Users\willbio\.codex\RTK.md

# Estúdio de Vídeos IA

## Organização

- Leia o CANAL.md da pasta escolhida antes de produzir. Mantenha fontes e mídias de cada vídeo em uma subpasta própria do canal.
- Reserve `diagnostico/` para a prova técnica. Separe os MP4 gerados das fontes e evite sobrescrever resultados.
- Preserve README.md, o histórico Git e as alterações do usuário. Não faça commit, push ou publicação sem pedido explícito.

## Ambiente local

- Use PowerShell com o prefixo `rtk`. A base usa Node.js 26.12.1, Chrome, FFmpeg e FFprobe instalados no Windows.
- Use apenas recursos locais. Não use serviços pagos, APIs de geração, nuvem, CDNs ou telemetria opcional. Não execute events, feedback ou atualizações automáticas.
- Peça autorização antes de instalar dependências, inclusive via npx. Skills fornecem instruções e não garantem a presença dos executáveis.
- Consulte hyperframes e hyperframes-cli para composições HTML. Para projetos Remotion, consulte remotion-best-practices e verifique as dependências locais antes de iniciar.

## HyperFrames local no PowerShell

Na raiz, configure a sessão antes de executar o CLI. O caminho abaixo corresponde ao cache npm desta máquina. Se faltar o arquivo ou a versão mudar, pare e confirme a instalação antes de prosseguir.

```powershell
$env:HYPERFRAMES_NO_TELEMETRY = "1"
$env:HYPERFRAMES_NO_UPDATE_CHECK = "1"
$env:HYPERFRAMES_SKIP_SKILLS = "1"
$env:DO_NOT_TRACK = "1"
$env:PUPPETEER_SKIP_DOWNLOAD = "true"
$env:HYPERFRAMES_BROWSER_PATH = "C:/Program Files/Google/Chrome/Application/chrome.exe"
$launcher = "$HOME/.codex/skills/hyperframes/scripts/plugin-cli.mjs"
$cli = "$env:LOCALAPPDATA/npm-cache/_npx/110f701c48e68d66/node_modules/hyperframes/bin/hyperframes.mjs"
if (!(Test-Path -LiteralPath $cli)) { throw "CLI ausente no cache npm" }
$hf = @($launcher, "--cli-version", "0.10.70", "--script", $cli)
```

Execute apenas a etapa solicitada. Exemplos para a composição técnica, com um processo de captura para economizar RAM:

```powershell
rtk node @hf doctor --json
rtk node @hf render diagnostico --fps 30 --quality draft --workers 1 -o diagnostico/teste.mp4
rtk proxy ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,avg_frame_rate,nb_frames,duration:format=size -of json diagnostico/teste.mp4
```

O primeiro render indicou 1 erro e 4 avisos no lint interno. Antes de reutilizar a composição para produção, investigue os apontamentos. O arquivo é apenas uma prova de renderização.

## Conferência de saída

Confirme a duração, resolução, taxa de quadros, número de quadros e trilhas com FFprobe. Registre os comandos usados e quaisquer avisos relevantes.
O teste de referência tem 3 segundos, 720 × 1280, 30 fps, 90 quadros e nenhuma faixa de áudio. Defina as especificações de produção em cada projeto.
