# Prévia silenciosa

HyperFrames 0.10.70, Three.js 0.178.0, Chrome local, um worker. As capturas longas foram interrompidas pela sessão. Três trechos completos foram unidos sem recodificação.

Na raiz, com a configuração do AGENTS.md, foram usados os comandos abaixo. O arquivo partes.txt contém as linhas `file p0.mp4`, `file p1.mp4` e `file p2.mp4`, nessa ordem.

```powershell
$d = "micro-historias-3d/001-o-ladrao-de-cenouras"
rtk node @hf lint $d
rtk node @hf check $d --at 1,2.5,3.5,5,6.9,8.4,10,12.1,13.5,15,16.8,18.3,20.2,22.9,24.8,26,27.35,29.6 --json
rtk node @hf render $d --start 0 --end 9 --workers 1 --fps 30 --quality looks -o $d/.hyperframes/p0.mp4
rtk node @hf render $d --start 9 --end 19 --workers 1 --fps 30 --quality looks -o $d/.hyperframes/p1.mp4
rtk node @hf render $d --start 19 --end 30 --workers 1 --fps 30 --quality looks -o $d/.hyperframes/p2.mp4
rtk proxy ffmpeg -v error -n -f concat -i $d/.hyperframes/partes.txt -c copy -movflags +faststart $d/previa.mp4
rtk proxy ffprobe -v error -count_frames -show_entries stream=codec_type,codec_name,width,height,avg_frame_rate,nb_frames,nb_read_frames,duration:format=size -of json $d/previa.mp4
```

Lint sem erros ou avisos. Check aprovado em 18 tempos. Avisos de canvas até as bordas e filme silencioso. A linha do tempo contém 12 blocos de legenda. FFprobe leu 900 quadros H.264 a 30 fps em 720 × 1280, 30 s, sem áudio. A folha quadros.jpg reúne 20 amostras das sete cenas.
