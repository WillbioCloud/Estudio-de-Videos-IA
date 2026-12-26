"""Organiza os quadros do storyboard em uma prancha.
Uso: python board_sheet.py projects/<name> <pasta dos quadros> <out.jpg>
Cada quadro indica número, início, duração, iluminação e trecho da fala."""
import sys, os, json, glob
import numpy as np, cv2

proj, frames_dir, out = sys.argv[1:4]
labels = json.load(open(os.path.join(proj, "board_labels.json"), encoding="utf-8"))
files = sorted(glob.glob(os.path.join(frames_dir, "*.jpeg")) + glob.glob(os.path.join(frames_dir, "*.jpg")) + glob.glob(os.path.join(frames_dir, "*.png")))
if len(files) != len(labels):
    sys.exit(f"{len(files)} quadros em {frames_dir} para {len(labels)} planos no storyboard. Renderize storyboard.json novamente")
TW, TH, BAR = 300, 400, 64
tiles = []
for f, L in zip(files, labels):
    frame = cv2.imread(f)
    if frame is None:
        sys.exit(f"Não foi possível ler o quadro {f}")
    h, w = frame.shape[:2]
    scale = min(TW / w, TH / h)
    tw, th = max(1, round(w * scale)), max(1, round(h * scale))
    x, y = (TW - tw) // 2, (TH - th) // 2
    im = np.full((TH, TW, 3), 28, np.uint8)
    interpolation = cv2.INTER_AREA if scale <= 1 else cv2.INTER_LINEAR
    im[y:y + th, x:x + tw] = cv2.resize(frame, (tw, th), interpolation=interpolation)
    bar = np.full((BAR, TW, 3), 28, np.uint8)
    cv2.putText(bar, f"{L['n']}  {L['t']:.2f}s +{L['dur']:.2f}s  {L['look']}", (6, 18), cv2.FONT_HERSHEY_SIMPLEX, 0.42, (120, 220, 255), 1, cv2.LINE_AA)
    cv2.putText(bar, L["camera"][:44], (6, 37), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (200, 200, 200), 1, cv2.LINE_AA)
    cv2.putText(bar, L["line"][:44], (6, 56), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255), 1, cv2.LINE_AA)
    tiles.append(np.vstack([im, bar]))
cols = 6 if len(tiles) > 10 else 5 if len(tiles) > 4 else len(tiles)
while len(tiles) % cols: tiles.append(np.zeros_like(tiles[0]))
cv2.imwrite(out, np.vstack([np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)]), [cv2.IMWRITE_JPEG_QUALITY, 90])
print(f"Prancha do storyboard: {len(labels)} planos -> {out}")
