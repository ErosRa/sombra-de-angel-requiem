import json, subprocess, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

LOC = "/home/user/sombra-de-angel-requiem/docs/marketing/podcasts/locutores/"
AUD = "/root/.claude/uploads/8610ed8f-9b84-589c-ba58-689da2f1468a/d08bd45c-sombra-de-angel-requiem-2026-12-12.mp3"
BASE = "podcast_01_kai_y_demon_youtube.mp4"
OUT = "podcast_01_kai_y_demon_videollamada.mp4"
W, H, FPS = 1920, 1080, 25
PRE, TAIL = 5.0, 6.0
GOLD = (232, 196, 110)
FC = ImageFont.truetype("cinzel-latin-700-normal.ttf", 44)
FCs = ImageFont.truetype("cinzel-latin-700-normal.ttf", 26)
FV = ImageFont.truetype("vt323-latin-400-normal.ttf", 44)

CROP = {"kai": (130, 40, 990, 1047), "demon": (186, 0, 1046, 1007)}
POSES = {"kai": ["ref", "medio", "abierta", "parpadeo", "risa", "protesta"],
         "demon": ["ref", "medio", "abierta", "parpadeo", "picaro", "tirita"]}
NAME = {"kai": "KAI", "demon": "DEMON"}
BIG, PIP = (820, 960), (250, 293)
BIGPOS = {"kai": (110, 60), "demon": (990, 60)}
PIPPOS = {"kai": (1120, 40), "demon": (1395, 40)}


def load(who, pose, size, label):
    im = Image.open(LOC + "%s_%s.webp" % (who, pose)).convert("RGB").crop(CROP[who]).resize(size, Image.LANCZOS)
    d = ImageDraw.Draw(im)
    f = FC if label == "big" else FCs
    tw = d.textlength(NAME[who], font=f)
    pad, hh = (18, 64) if label == "big" else (8, 34)
    d.rounded_rectangle((14, size[1] - hh - 14, 14 + tw + pad * 2, size[1] - 14), radius=10, fill=(10, 8, 20))
    d.text((14 + pad, size[1] - 14 - hh / 2), NAME[who], font=f, fill=GOLD, anchor="lm")
    return np.asarray(im)


IMG = {}
for who in POSES:
    for p in POSES[who]:
        IMG[(who, p, "big")] = load(who, p, BIG, "big")
        IMG[(who, p, "pip")] = load(who, p, PIP, "pip")


def call_bg():
    im = Image.open("/home/user/sombra-de-angel-requiem/src/assets/img/zone_00.jpg").convert("RGB").resize((W, H))
    im = ImageEnhance.Brightness(im.filter(ImageFilter.GaussianBlur(20))).enhance(0.3)
    d = ImageDraw.Draw(im)
    d.ellipse((W // 2 - 300, 1036, W // 2 - 286, 1050), fill=(220, 40, 40))
    d.text((W // 2 - 276, 1043), "EN DIRECTO · Sombra de Ángel: Réquiem", font=FV, fill=(230, 230, 240), anchor="lm")
    return np.asarray(im).copy()


CALLBG = call_bg()
WAIT = np.asarray(Image.new("RGB", BIG, (12, 10, 22))).copy()


def frame_wait(k):
    im = Image.fromarray(WAIT.copy())
    d = ImageDraw.Draw(im)
    dots = "." * (1 + (k // 8) % 3)
    d.text((BIG[0] // 2, BIG[1] // 2), "Llamando a Demon" + dots, font=FC, fill=GOLD, anchor="mm")
    return np.asarray(im)


WAITF = [frame_wait(k) for k in range(24)]

L = json.load(open("lines.json"))
cues = json.load(open("ts.json"))
fe = np.load("feat.npy")
rms = fe[:, 0]
T = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", AUD]))
TEND = L[-1][1]

orin = next(l[0] for l in L if l[3].startswith("Y buscad a Orin"))
CALL = [(0, cues[1]), (cues[16], cues[18]), (orin, T + 0.5)]

KAI_PROT = ("¡No hagas spoilers", "¡No es verdad", "Oye.", "¡Eso no hacía falta", "¡Esa frase es mía", "¡Que esa frase", "¡Solo tienes frío")
DEM_PIC = ("Kai falla la mitad", "La mitad, Kai", "Un espía malísimo", "Espera y verás")
DEM_TIR = ("Acércate al fuego", "Cuatro. Y aun así", "Y traed una manta")


def line_at(t):
    for i, l in enumerate(L):
        if l[0] <= t < l[1]:
            return i, l
    return None, None


random.seed(7)
BLINK = {}
for who in POSES:
    s, t = set(), 0.5
    while t < T + PRE + TAIL:
        t += random.uniform(2.5, 5.5)
        for k in range(4):
            s.add(int(t * FPS) + k)
    BLINK[who] = s


def poses(t, fi):
    """devuelve (pose_kai, pose_demon, quien_habla)"""
    i, l = line_at(t)
    pk, pd = "ref", "ref"
    sp = None
    if l:
        sp = "kai" if l[2] == "KAI" else "demon"
        txt = l[3]
        fr = int(t * FPS)
        r = rms[fr] if fr < len(rms) else 0
        r = max(r, rms[fr - 1] if 0 < fr <= len(rms) else 0)
        mouth = "ref" if r < 0.035 else ("medio" if r < 0.09 else "abierta")
        if sp == "kai":
            pk = "protesta" if txt.startswith(KAI_PROT) else mouth
            if txt.startswith(KAI_PROT):
                pd = "picaro"
            if txt.startswith("Bueno, alguno se me escapa") and t < l[0] + 1.5:
                pk = mouth
        else:
            if txt.startswith(DEM_TIR):
                pd = "tirita"
            elif txt.startswith(DEM_PIC):
                pd = "picaro" if r < 0.035 else mouth
            else:
                pd = mouth
            if txt.startswith("Dos hermanos") or txt.startswith("Un espía malísimo"):
                pk = "risa"
    if t > TEND - 0.2:
        pk, pd, sp = "risa", "picaro", None
    if pk == "ref" and fi in BLINK["kai"]:
        pk = "parpadeo"
    if pd == "ref" and fi in BLINK["demon"]:
        pd = "parpadeo"
    return pk, pd, sp


def paste(dst, src, pos, active, big):
    x, y = pos
    h, w = src.shape[:2]
    b = (6 if active else 3) if big else (4 if active else 2)
    col = GOLD if active else (90, 85, 110)
    dst[y - b:y + h + b, x - b:x + w + b] = col
    dst[y:y + h, x:x + w] = src


def in_call(t):
    return any(a <= t < b for a, b in CALL)


def main():
    nb = int(T * FPS)
    dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", BASE, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    ring = ("aevalsrc='0.25*(sin(2*PI*440*t)+sin(2*PI*480*t))*(lt(mod(t,2.4),1.2))':d=%.1f:s=44100" % (PRE - 0.6))
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "%dx%d" % (W, H), "-r", str(FPS), "-i", "-",
                            "-f", "lavfi", "-i", ring, "-i", AUD,
                            "-filter_complex", "[2:a]adelay=%d|%d[v];[1:a][v]amix=inputs=2:duration=longest:normalize=0[a]" % (PRE * 1000, PRE * 1000),
                            "-map", "0:v", "-map", "[a]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
                            "-c:a", "aac", "-b:a", "192k", OUT], stdin=subprocess.PIPE)
    lastbase = None
    final = np.asarray(Image.open("seg/28.png").convert("RGB"))
    total = int((PRE + T + TAIL) * FPS)
    for fi in range(total):
        t = fi / FPS - PRE
        if 0 <= t and fi - int(PRE * FPS) < nb:
            raw = dec.stdout.read(W * H * 3)
            if len(raw) == W * H * 3:
                lastbase = np.frombuffer(raw, np.uint8).reshape(H, W, 3)
        if t < 0:
            f = CALLBG.copy()
            pk = "parpadeo" if fi in BLINK["kai"] else "ref"
            paste(f, IMG[("kai", pk, "big")], BIGPOS["kai"], True, True)
            if t < -0.6:
                paste(f, WAITF[fi % 24], BIGPOS["demon"], False, True)
            else:
                paste(f, IMG[("demon", "tirita", "big")], BIGPOS["demon"], False, True)
        elif t >= T:
            f = final
        elif in_call(t):
            pk, pd, sp = poses(t, fi)
            f = CALLBG.copy()
            paste(f, IMG[("kai", pk, "big")], BIGPOS["kai"], sp == "kai", True)
            paste(f, IMG[("demon", pd, "big")], BIGPOS["demon"], sp == "demon", True)
        else:
            pk, pd, sp = poses(t, fi)
            f = lastbase.copy()
            paste(f, IMG[("kai", pk, "pip")], PIPPOS["kai"], sp == "kai", False)
            paste(f, IMG[("demon", pd, "pip")], PIPPOS["demon"], sp == "demon", False)
        enc.stdin.write(np.ascontiguousarray(f).tobytes())
        if fi % 1500 == 0:
            print(fi, total, flush=True)
    enc.stdin.close()
    enc.wait()
    dec.kill()


if __name__ == "__main__":
    if len(sys.argv) > 1:
        for who in POSES:
            Image.fromarray(np.hstack([IMG[(who, p, "big")] for p in POSES[who]])).resize((6 * 410, 480)).save("poses_%s.jpg" % who)
    else:
        main()
