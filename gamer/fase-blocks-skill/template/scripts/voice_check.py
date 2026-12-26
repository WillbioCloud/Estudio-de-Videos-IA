"""Avalia a narração após o alinhamento com align.py.
Uso: python voice_check.py <narration.wav> <words.json>
Avalia ritmo, pausas, volume, saturação e ruído. As referências em inglês
(188 palavras por minuto e pausa mediana de 0,36 s) são apenas indicativas."""
import sys, json, subprocess
import numpy as np, imageio_ffmpeg

wav, wj = sys.argv[1:3]
d = json.load(open(wj, encoding="utf-8")); words, end = d["words"], d["speech_end"]
raw = subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-i", wav, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
start = words[0]["t"]; dur = end - start
wpm = len(words) / dur * 60
gaps = [(words[i + 1]["t"] - words[i]["end"], i) for i in range(len(words) - 1)]
pauses = [g for g in gaps if g[0] >= 0.15]
med = float(np.median([g[0] for g in pauses])) if pauses else 0.0
long = [(round(g, 2), words[i]["w"], words[i + 1]["w"]) for g, i in gaps if g > 0.9]
win = 1600; n = len(a) // win; rms = np.sqrt((a[:n * win].reshape(n, win) ** 2).mean(axis=1) + 1e-12); db = 20 * np.log10(rms)
speech = db[db > -40]; noise = np.percentile(db, 5)
peak = float(np.abs(a).max()); clipped = float((np.abs(a) > 0.985).mean() * 100)
issues = []
def line(name, value, ok, note=""):
    print(f"  {'ok  ' if ok else 'WARN'} {name:26s} {value}{('   ' + note) if note and not ok else ''}")
    if not ok: issues.append(name)
print(f"Narração: {len(words)} palavras, fala de {start:.2f} a {end:.2f} s ({dur:.1f} s)")
line("Ritmo", f"{wpm:.0f} palavras/min (referência 188)", 160 <= wpm <= 215, "regrave mais rápido" if wpm < 160 else "regrave um pouco mais devagar")
line("Pausa mediana", f"{med:.2f} s em {len(pauses)} pausas (referência 0,36 s)", 0.15 <= med <= 0.6 or not pauses)
line("Pausas longas (> 0.9 s)", f"{len(long)}: {long[:4]}", True)
line("Silêncio inicial", f"{start:.2f} s", start < 0.6, "revise o silêncio inicial")
line("Volume da fala", f"{np.median(speech):.1f} dBFS de mediana", np.median(speech) > -35, "volume muito baixo")
line("Pico e saturação", f"pico de {20 * np.log10(max(peak, 1e-6)):.1f} dBFS, {clipped:.3f} % das amostras saturadas", clipped < 0.05, "há saturação. Reduza o ganho de entrada")
line("Ruído de fundo", f"{noise:.1f} dBFS (fala {np.median(speech) - noise:.0f} dB acima do ruído)", np.median(speech) - noise > 25, "verifique o ruído do ambiente ou do microfone")
print("Confira se as pausas longas são intencionais e combinam com o ritmo da narração.")
print("RESULTADO:", "nenhum problema detectado" if not issues else "revisar: " + ", ".join(issues))
