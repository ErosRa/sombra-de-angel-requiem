"""Vídeo base (fondo, imagen o clip del juego y título) para el podcast. LAYOUT=h (1920x1080) o v (1080x1920)."""
import subprocess, os, json
from PIL import Image, ImageFilter, ImageDraw, ImageFont, ImageEnhance, ImageChops

R = "/home/user/sombra-de-angel-requiem"
IMG = R + "/src/assets/img/"
RED = R + "/src/redes/"
V = "/tmp/claude-0/s/357613134307/scratchpad/vid/"
CLIP = V + "clips/"
AUD = V + "audio_cortado.mp3"
LAY = os.environ.get("LAYOUT", "h")
W, H = (1920, 1080) if LAY == "h" else (1080, 1920)
OUT = V + ("base_h.mp4" if LAY == "h" else "base_v.mp4")
SEG = V + "seg_" + LAY + "/"
GOLD = (232, 196, 110)
FONT = V + "cinzel-latin-700-normal.ttf"
FT2 = ImageFont.truetype(FONT, 40)
FS = ImageFont.truetype(V + "vt323-latin-400-normal.ttf", 52 if LAY == "h" else 50)
FF = ImageFont.truetype(V + "vt323-latin-400-normal.ttf", 38)

# panel de imagen/clip: (x, y, ancho, alto) y recorte del clip del móvil (1080x1920)
if LAY == "h":
    PANEL, REEL = (180, 60, 768, 960), (310, 60)
else:
    PANEL, REEL = (180, 640, 720, 900), (270, 640)
# combate: de la arena a las cartas (sin título ni etapas); menús: la parte de arriba
CROP = (40, 590, 1040, 1840)
CROPMENU = (0, 150, 1080, 1500)
MENUS = ("arbol", "magias", "mascotas", "taller", "farmeo", "mochila", "cofre")
CLIPSS = {"hielo": 2.4}  # segundo del clip donde empieza (para que la magia salga al decirla)

# (frase de inicio, tipo, recurso, fondo, título, subtítulo[, segundos tras el inicio de la frase])
CUES = [
 ("Acércate al fuego", "logo", None, "zone_00", "", "Un podcast con Kai y Demon"),
 ("Sombra de Ángel: Réquiem es un RPG", "clip", "rapido", "zone_00", "RPG por turnos", "Fantasía oscura en pixel art\nGratis · navegador y móvil"),
 ("Y detrás hay una novela", "reel", "dom13_reel.mp4", "zone_00", "Nació de una novela", "De E. R. Arenas\ne I. L. Arenas"),
 ("Bueno, vamos al combate", "clip", "menu", "zone_selva", "Combate por turnos", "Ataca, usa habilidades,\nmagias y objetos"),
 ("Y mientras eliges, el tiempo", "clip", "menu", "zone_selva", "El tiempo se para", "Piensa con calma"),
 ("¡Y lo mejor es el aro dorado!", "reel", "sab12_reel.mp4", "zone_selva", "El aro dorado", "Tócalo a tiempo:\n¡golpe crítico!"),
 ("Bueno, alguno se me escapa", "img", "dom13_c_2.jpg", "zone_selva", "Cada enemigo,\nsu truco", "Cazador · Coraza\nChupasangre · Veneno"),
 ("Bueno, alguno se me escapa", "clip", "selva", "zone_selva", "Cada enemigo,\nsu truco", "Cazador · Coraza\nChupasangre · Veneno", 9),
 ("Hablemos del grupo.", "img", "lun14_c_4.jpg", "zone_selva", "Tres héroes", "Cada uno con su equipo"),
 ("Ahora mismo hay tres héroes", "clip", "kuro", "zone_selva", "Kuro", "El protagonista\nPonle tu nombre"),
 ("Ahora mismo hay tres héroes", "clip", "arbol", "zone_selva", "Árbol de habilidades", "Más de 80 casillas\nTú eliges el camino", 6),
 ("Luego está Lyra la celestial", "clip", "lyra", "zone_selva", "Lyra la celestial", "Luz sanadora"),
 ("Luego está Lyra la celestial", "clip", "provocar", "zone_selva", "Lyra la celestial", "Provoca a los enemigos", 4.5),
 ("Y Valerius.", "clip", "valerius", "zone_selva", "Valerius", "Katana y ataque final"),
 ("Ese muchacho tiene un toque", "clip", "quebrantador", "zone_selva", "Valerius", "Golpe quebrantador"),
 ("Y todos usan magias", "clip", "magias", "zone_clan", "Siete magias", "Escudo de luz · Relámpago\nHielo · Foco · Prisa\nReflejos · Cura"),
 ("hielo frio elegante", "clip", "hielo", "zone_clan", "Hielo", "Frío y elegante"),
 ("yo me quedo con relampago", "clip", "relampago", "zone_clan", "Relámpago", "Rápido y directo"),
 ("oye que el relampago tambien", "reel", "mar15_reel.mp4", "zone_clan", "Relámpago", "Ignora la defensa\ndel enemigo"),
 ("y el escudo de luz cuando", "clip", "escudo", "zone_clan", "Escudo de luz", "Para el golpe gordo"),
 ("Vale, vale. Y luego está el equipo", "clip", "farmeo", "zone_clan", "Tala y mina", "Tu protagonista\nconsigue materiales"),
 ("Vale, vale. Y luego está el equipo", "clip", "taller", "zone_clan", "Fabrica tu equipo", "Armas, armaduras, anillos…", 6),
 ("Y cada pieza la puedes pasar", "clip", "mochila", "zone_clan", "Equipo legendario", "Pásalo entre tus héroes"),
 ("Y mascotas.", "clip", "mascotas", "zone_selva", "Mascotas", "Cada enemigo puede\nser tu mascota"),
 ("claro a ti los que chupan sangre", "sprite", "lobo_alfa_i0.png", "zone_selva", "Lobo alfa", "Corre, muerde\ny no se asusta"),
 ("Bueno, Demon, ahora te toca", "img", "dom13_c_5.jpg", "zone_00", "Yuga", "Musaäshi · Demonios · Dega"),
 ("Y en el juego todo esto aparece", "clip", "selva", "zone_selva", "La Selva\nde los Antiguos", "Etapas 1 a 30"),
 ("Y al final de la selva te espera", "clip", "bestia", "zone_selva", "La Bestia invocada", "Un dragón con una lanza\nclavada en la cola"),
 ("Y escondido entre las ruinas", "sprite", "orin_busto.png", "zone_selva", "Orin el Errante", "Un demonio sin cuernos"),
 ("Lo es. Por eso se esconde", "clip", "orin", "zone_selva", "Orin el Errante", "Búscalo tras el muro\nde la Selva"),
 ("Y luego está Daren padre", "sprite", "daren_busto.png", "zone_clan", "Daren padre", "Forja tu primera katana"),
 ("¡El Clan Musaäshi!", "clip", "clan", "zone_clan", "El Clan Musaäshi", "Desde la etapa 31\nEl reto de verdad"),
 ("¡El Clan Musaäshi!", "clip", "carnicero", "zone_clan", "El Carnicero\nde Lunín", "Jefe del Clan", 8.5),
 ("Y Erik. El hijo de Ivar.", "sprite", "erik_i0.png", "zone_clan", "Erik", "Hijo de Ivar"),
 ("Erik… Erik tiene motivos", "clip", "erik", "zone_clan", "Erik", "Lanza de dos puntas"),
 ("Hablemos de los demás jugadores", "card", None, "zone_clan", "Juega con otros", "Arena · Ranking · Amigos\nChat · Mercado\nPremios cada lunes"),
 ("y ojo con el equipo de defensa", "card", None, "zone_clan", "Equipo de defensa", "Otros te retan\naunque no estés"),
 ("y ojo con el equipo de defensa", "card", None, "zone_00", "Mientras duermes", "Tu equipo sigue\nganando premios", 9.5),
 ("Y el Cubil de Nika", "sprite", "lobo_alfa_a0.png", "zone_selva", "El Cubil de Nika", "Incursión"),
 ("Ah, y tu partida se guarda", "card", None, "zone_00", "Tu partida\nen la nube", "Entra con Discord o Google"),
 ("¡Está en camino la Senda", "card", None, "zone_00", "Próximamente", "La Senda de los Tres Reinos\n¿De cuál serás?"),
 ("Bueno, viajeros.", "clip", "cofre", "zone_00", "Juega gratis", "Combates, jefes, magias\ny equipo legendario"),
 ("…jugad a Sombra de Ángel", "final", None, "zone_00", "Juega gratis", "erosra.github.io/sombra-de-angel-requiem\n\nDiscord: discord.gg/vtFGKxQX3m"),
]


def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))


def timings():
    L = json.load(open(V + "lines.json"))
    out = []
    for c in CUES:
        k = next(k for k, l in enumerate(L) if c[0][:30] in l[3])
        out.append(L[k][0] + (c[6] if len(c) > 6 else 0))
    out[0] = 0
    for k in range(1, len(out)):
        out[k] = max(out[k], out[k - 1] + 2.5)
    return out, dur(AUD)


def bg(name):
    im = Image.open(IMG + name + ".jpg").convert("RGB")
    sc = max(W / im.width, H / im.height)
    im = im.resize((int(im.width * sc) + 1, int(im.height * sc) + 1))
    x0 = (im.width - W) // 2
    im = im.crop((x0, 0, x0 + W, H)).filter(ImageFilter.GaussianBlur(14))
    return ImageEnhance.Brightness(im).enhance(0.42)


def text(d, x, y, s, f, fill, anchor="la", sp=10):
    d.multiline_text((x, y), s, font=f, fill=fill, anchor=anchor, spacing=sp, align="center" if anchor[0] == "m" else "left")


def fit(d, s, maxw, sz):
    ft = ImageFont.truetype(FONT, sz)
    while max(d.textlength(x, font=ft) for x in s.split("\n")) > maxw and sz > 36:
        sz -= 4
        ft = ImageFont.truetype(FONT, sz)
    return ft


def frame(kind, res, bgn, title, sub):
    im = bg(bgn)
    d = ImageDraw.Draw(im)
    x, y, w, h = PANEL
    if kind == "img":
        m = Image.open(RED + res).convert("RGB")
        k = min(w / m.width, h / m.height)
        m = m.resize((int(m.width * k), int(m.height * k)))
        x1 = x + (w - m.width) // 2
        im.paste(m, (x1, y))
        d.rectangle((x1 - 4, y - 4, x1 + m.width + 4, y + m.height + 4), outline=GOLD, width=4)
    elif kind == "sprite":
        m = Image.open(IMG + res).convert("RGBA")
        m = m.crop(m.getbbox())
        k = min(w * .8 / m.width, h * .8 / m.height)
        m = m.resize((int(m.width * k), int(m.height * k)), Image.NEAREST)
        im.paste(m, (x + (w - m.width) // 2, y + (h - m.height) // 2), m)
    elif kind == "clip":
        d.rectangle((x - 4, y - 4, x + w + 4, y + h + 4), outline=GOLD, width=4)
    elif kind == "reel":
        rh = 960 if LAY == "h" else h
        d.rectangle((REEL[0] - 4, REEL[1] - 4, REEL[0] + 544, REEL[1] + rh + 4), outline=GOLD, width=4)
    if kind in ("img", "sprite", "reel", "clip"):
        if LAY == "h":
            ft = fit(d, title, 700, 78)
            text(d, 1120, 380, title, ft, GOLD, sp=14)
            n = title.count("\n") + 1
            text(d, 1120, 380 + n * 100 + 30, sub, FS, (235, 235, 245))
        else:
            t1 = title.replace("\n", " ")
            text(d, W // 2, 1580, t1, fit(d, t1, 980, 76), GOLD, "ma")
            text(d, W // 2, 1680, sub, FS, (235, 235, 245), "ma", 8)
    elif kind in ("logo", "final"):
        lg = Image.open(IMG + "logo_sombra_requiem.webp").convert("RGBA")
        lg = lg.resize((1000, 562)).convert("RGB")
        y0 = (90 if kind == "final" else 160) if LAY == "h" else 460
        box = ((W - 1000) // 2, y0, (W + 1000) // 2, y0 + 562)
        im.paste(ImageChops.lighter(im.crop(box), lg), box)
        ty = y0 + 600
        if kind == "final":
            text(d, W // 2, ty, title, fit(d, title, W - 80, 78), GOLD, "ma")
            sub2 = sub if LAY == "h" else sub.replace("erosra.github.io/", "erosra.github.io/\n")
            text(d, W // 2, ty + 110, sub2, FS, (235, 235, 245), "ma")
        else:
            text(d, W // 2, ty, title or sub, FT2 if not title else fit(d, title, W - 80, 78), GOLD, "ma")
    else:  # card / quote
        y0 = 330 if LAY == "h" else 860
        text(d, W // 2, y0, title, fit(d, title, W - 100, 78), GOLD, "ma", 14)
        n = title.count("\n") + 1
        text(d, W // 2, y0 + n * 100 + 60, sub, FS if kind == "card" else FT2, (235, 235, 245), "ma", 18)
    if kind != "final":
        if LAY == "h":
            text(d, W - 110, H - 50, "Juega gratis · enlace en la descripción", FF, (200, 190, 230), "rd")
        else:
            text(d, W // 2, H - 40, "Juega gratis · enlace en la descripción", FF, (200, 190, 230), "md")
    return im


def main():
    ts, T = timings()
    json.dump(ts, open(V + "ts.json", "w"))
    os.makedirs(SEG, exist_ok=True)
    lst = []
    x, y, w, h = PANEL
    for i, c in enumerate(CUES):
        kind, res, bgn, title, sub = c[1:6]
        d0 = (ts[i + 1] if i + 1 < len(CUES) else T) - ts[i]
        png = SEG + "%02d.png" % i
        frame(kind, res, bgn, title, sub).save(png)
        mp4 = SEG + "%02d.mp4" % i
        base = ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-framerate", "25", "-i", png]
        if kind == "reel":
            rh = 960 if LAY == "h" else h
            fc = "[1:v]fps=25,scale=540:960,crop=540:%d:0:0[r];[0:v][r]overlay=%d:%d,format=yuv420p" % (rh, REEL[0], REEL[1])
            cmd = base + ["-stream_loop", "-1", "-i", RED + res, "-filter_complex", fc]
        elif kind == "clip":
            cx0, cy0, cx1, cy1 = CROPMENU if res in MENUS else CROP
            fc = "[1:v]fps=25,crop=%d:%d:%d:%d,scale=%d:%d[r];[0:v][r]overlay=%d:%d,format=yuv420p" % (cx1 - cx0, cy1 - cy0, cx0, cy0, w, h, x, y)
            ss = ["-ss", str(CLIPSS[res])] if res in CLIPSS else []
            cmd = base + ["-stream_loop", "-1"] + ss + ["-i", CLIP + res + ".mp4", "-filter_complex", fc]
        else:
            z = "zoompan=z='min(1+0.0004*on,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=%dx%d:fps=25,format=yuv420p" % (W, H)
            cmd = base + ["-vf", z]
        cmd += ["-t", "%.3f" % d0, "-r", "25", "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", mp4]
        subprocess.check_call(cmd)
        lst.append("file '%s'" % mp4)
        print(i, round(ts[i], 1), round(d0, 1), title.replace("\n", " "), flush=True)
    open(SEG + "list.txt", "w").write("\n".join(lst))
    subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", SEG + "list.txt", "-c:v", "copy", OUT])


if __name__ == "__main__":
    main()
