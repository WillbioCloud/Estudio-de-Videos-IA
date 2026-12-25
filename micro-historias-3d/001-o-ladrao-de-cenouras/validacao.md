# O ladrão de cenouras • revisão de 35 s

Render na nuvem com Chromium e Three.js. Abertura e revelação capturadas em PNG. Investigação e desfecho vieram dos MP4 aprovados, sem recodificação. A lista ordem.txt intercala 0.mp4, investigacao-04-13.mp4, 390.mp4 e previa-19-35.mp4.

O MP4 de 35 s ficou fora do repositório. O arquivo previa.mp4 é da versão anterior de 30 s. As 14 legendas do SRT coincidem com o HTML em texto e tempo.

Registro dos comandos no ambiente de renderização. Os scripts auxiliares e os arquivos intermediários ficaram na sessão em nuvem.

```bash
dir=.hyperframes/completo
v=/workspace/entrega/o-ladrao-de-cenouras-35s.mp4
python "$dir/captura.py" $(seq 0 119) $(seq 390 569)
for pair in '0 120' '390 180'; do
 set -- $pair
 ffmpeg -v error -n -framerate 30 -start_number "$1" -i "$dir/%d.png" -frames:v "$2" -an -c:v libx264 -crf 16 -pix_fmt yuv420p "$dir/$1.mp4"
done
ffmpeg -v warning -n -f concat -safe 0 -i "$dir/ordem.txt" -c:v copy -an -movflags +faststart "$v"
bash "$dir/final.sh"
```

FFprobe confirmou 35,000 s, 1050 quadros em intervalos regulares de 1/30 s, 720 × 1280, uma faixa H.264 e nenhuma de áudio. FFmpeg decodificou o filme sem erros. A comparação por framemd5 confirmou a identidade dos quadros de cada trecho, inclusive os 270 da investigação e os 480 do desfecho. Cortes conferidos visualmente em 4, 13 e 19 s. Tesseract reconheceu R$ 49,90 em todos os 42 quadros do close. Sem avisos na montagem.
