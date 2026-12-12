"""Recortes de ~30 s del podcast vertical para Instagram: subtítulos, frase gancho, «enlace en la bio» y cierre."""
import json, subprocess, sys, re
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops

V = "/tmp/claude-0/s/357613134307/scratchpad/vid/"
SRC = V + "podcast_01_kai_y_demon_vertical.mp4"
IMG = "/home/user/sombra-de-angel-requiem/src/assets/img/"
W, H, FPS, PRE = 1080, 1920, 25, 5.0
SUBY = 1745  # subtítulos: franja oscura de abajo, sin tapar la imagen
CUTS = [(256.85, 264.95), (453.75, 464.45)]  # trozos quitados del audio original
GOLD = (232, 196, 110)
FB = ImageFont.truetype(V + "cinzel-latin-700-normal.ttf", 62)
FH = ImageFont.truetype(V + "cinzel-latin-700-normal.ttf", 70)
FS = ImageFont.truetype(V + "vt323-latin-400-normal.ttf", 50)
TX = [(r"\bDemón\b", "Demon"), (r"\bdemon\b", "Demon"), ("Kai Kias", "Kaikías"), ("Musahashi", "musaäshi"), ("Dracan", "Drackan"),
      ("No hagas spoilers.", "¡No hagas spoilers!"), ("Eric", "Erik"), ("Ibar", "Ivar"), ("Habenki", "Habenqui"), ("Orin Ellerrante", "Orin el Errante"),
      ("peor de sonra", "peor deshonra"), ("Darren", "Daren"), ("dimos una cosa", "dime una cosa"), ("Jugada Sombra de Ángel", "Jugad a Sombra de Ángel:"),
      ("buscada Orin", "buscad a Orin"), ("Solo tienes frío tú.", "¡Solo tienes frío tú!"), ("Que esa frase es mía.", "¡Que esa frase es MÍA!"),
      ("^Esa frase es mía.", "¡Esa frase es mía!"), ("No es verdad.", "¡No es verdad!"), ("Eso no hacía falta", "¡Eso no hacía falta"),
      ("contarlo.", "contarlo!"), ("golpe crítico.", "¡golpe crítico!"), ("la bestia", "la Bestia"), ("El clan musaäshi,", "¡El Clan Musaäshi!"),
      ("el carnicero", "el Carnicero"), ("Kai pero", "Kai. Pero"), (r"\brelámpago", "Relámpago"), (r"^hielo", "Hielo"), (r"^foco", "Foco"),
      (r"^prisa", "Prisa"), ("reflejos y cura", "Reflejos y Cura"), ("Y lo mejor es el aro", "¡Y lo mejor es el aro"), ("dorado.", "dorado!"), ("^mi casa", "Mi casa"), ("¿Cómo hicimos todos?", ""), ("cuál sería?", "¿cuál sería?")]
FX = {"Demón": "Demon", "demón": "Demon", "Kai,": "Kai", "musashi": "musaäshi", "Musashi": "Musaäshi", "Musaashi": "Musaäshi", "Erick": "Erik"}

# (nombre, primera y última frase del guion, gancho)
R0 = [
    ("01_kai_falla_la_mitad", 12, 17, "¿Quién falla\nmás críticos?"),
    ("02_hielo_o_relampago", 26, 31, "¿Hielo o Relámpago?"),
    ("03_un_espia_malisimo", 44, 49, "El peor espía\nde Yuga"),
    ("04_la_bestia_y_orin", 53, 57, "Un dragón con una\nlanza en la cola"),
    ("05_erik_y_la_cicatriz", 62, 68, "¿Quién le hizo\nesa cicatriz?"),
    ("06_presentacion", 0, 5, "Demon tiene frío.\nSiempre."),
    ("07_despedida", 84, 90, "Trae una manta"),
]
L = json.load(open(V + "lines.json"))
R = [(n, PRE + max(0, L[a][0] - 0.15), PRE + min(L[b][1] + 0.6, L[b + 1][0] - 0.1 if b + 1 < len(L) else 1e9), g) for n, a, b, g in R0]


def cut_time(t):
    """tiempo del audio original → tiempo del vídeo (None si cae en un trozo quitado)"""
    d = 0
    for a, b in CUTS:
        if a <= t < b:
            return None
        if t >= b:
            d += b - a
    return t - d + PRE


def words():
    out = []
    for seg in json.load(open(V + "tr_small.json")):
        for a, b, w in seg["w"]:
            ta, tb = cut_time(a), cut_time(b)
            if ta is None or tb is None:
                continue
            w = w.strip()
            out.append([ta, tb, FX.get(w, w)])
    return out


def chunks(ws):
    """grupos de 2-4 palabras para los subtítulos"""
    out, cur = [], []
    for w in ws:
        if cur and (len(" ".join(x[2] for x in cur + [w])) > 22 or w[0] - cur[-1][1] > 0.6):
            out.append(cur)
            cur = []
        cur.append(w)
        if w[2][-1] in ".?!,…":
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    out = [(c[0][0], c[-1][1], fix(" ".join(x[2] for x in c))) for c in out]
    return [c for c in out if c[2]]


def fix(s):
    for a, b in TX:
        s = re.sub(a if a[0] in "^\\" else re.escape(a), b, s)
    return s


def outline(d, xy, s, f, fill, anchor="mm", sw=6):
    d.multiline_text(xy, s, font=f, fill=fill, anchor=anchor, align="center", stroke_width=sw, stroke_fill=(0, 0, 0), spacing=12)


def end_card():
    im = Image.open(IMG + "zone_00.jpg").convert("RGB")
    sc = max(W / im.width, H / im.height)
    im = im.resize((int(im.width * sc) + 1, int(im.height * sc) + 1))
    im = im.crop(((im.width - W) // 2, 0, (im.width - W) // 2 + W, H)).filter(ImageFilter.GaussianBlur(14))
    im = ImageEnhance.Brightness(im).enhance(0.42)
    lg = Image.open(IMG + "logo_sombra_requiem.webp").convert("RGBA").resize((1000, 562)).convert("RGB")
    box = (40, 520, 1040, 1082)
    im.paste(ImageChops.lighter(im.crop(box), lg), box)
    d = ImageDraw.Draw(im)
    outline(d, (W // 2, 1180), "Juega gratis", FH, GOLD, sw=4)
    outline(d, (W // 2, 1290), "Enlace en la bio", FS, (240, 240, 250), sw=3)
    outline(d, (W // 2, 1370), "Podcast completo en el perfil", FS, (200, 190, 230), sw=3)
    return np.asarray(im)


def bar(f):
    im = Image.fromarray(f)
    d = ImageDraw.Draw(im)
    d.rectangle((0, SUBY - 75, W, H), fill=(10, 8, 20))
    d.line((0, SUBY - 75, W, SUBY - 75), fill=GOLD, width=3)
    d.text((W // 2, H - 40), "Juega gratis · enlace en la bio", font=FS, fill=(220, 210, 240), anchor="mm")
    return im


def make(name, t0, t1, hook):
    subs = [c for c in chunks(words()) if c[0] >= t0 - 0.1 and c[0] < t1 - 0.2]
    n = int((t1 - t0) * FPS)
    END = int(2.0 * FPS)
    out = V + "recortes/" + name + ".mp4"
    dec = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", "%.2f" % t0, "-i", SRC, "-t", "%.2f" % (t1 - t0), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                           stdout=subprocess.PIPE)
    af = "afade=t=in:d=0.15,afade=t=out:st=%.2f:d=0.4,apad=pad_dur=2" % (t1 - t0 - 0.4)
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "%dx%d" % (W, H), "-r", str(FPS), "-i", "-",
                            "-ss", "%.2f" % t0, "-t", "%.2f" % (t1 - t0), "-i", SRC, "-map", "0:v", "-map", "1:a", "-af", af,
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
                            "-movflags", "+faststart", out], stdin=subprocess.PIPE)
    last = None
    for k in range(n):
        raw = dec.stdout.read(W * H * 3)
        if len(raw) == W * H * 3:
            last = np.frombuffer(raw, np.uint8).reshape(H, W, 3)
        t = t0 + k / FPS
        im = bar(last)
        d = ImageDraw.Draw(im)
        s = next((c[2] for c in subs if c[0] - 0.05 <= t < c[1] + 0.15), None)
        if s:
            outline(d, (W // 2, SUBY), s, FB, GOLD, sw=4)
        if k < 2.6 * FPS:
            d.rounded_rectangle((90, 790, 990, 1130), radius=24, fill=(12, 10, 24), outline=GOLD, width=5)
            outline(d, (W // 2, 960), hook, FH, GOLD, sw=3)
        enc.stdin.write(np.asarray(im).tobytes())
    endf = end_card().tobytes()
    for k in range(END):
        enc.stdin.write(endf)
    enc.stdin.close()
    enc.wait()
    dec.kill()
    print("OK", name, round(t1 - t0 + 2, 1), "s", flush=True)
    return subs


if __name__ == "__main__":
    import os
    os.makedirs(V + "recortes", exist_ok=True)
    pick = sys.argv[1:] or [r[0][:2] for r in R]
    for r in R:
        if r[0][:2] in pick:
            subs = make(*r)
            if "-v" in sys.argv:
                print(" | ".join(c[2] for c in subs))
