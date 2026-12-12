import re, subprocess, os, json
from PIL import Image, ImageFilter, ImageDraw, ImageFont, ImageEnhance, ImageChops

R = "/home/user/sombra-de-angel-requiem"
IMG = R + "/src/assets/img/"
RED = R + "/src/redes/"
AUD = "/root/.claude/uploads/8610ed8f-9b84-589c-ba58-689da2f1468a/d08bd45c-sombra-de-angel-requiem-2026-12-12.mp3"
SCRIPT = "/tmp/claude-0/s/357613134307/scratchpad/podcast_kai_y_demon_final.txt"
W, H = 1920, 1080
GOLD = (232, 196, 110)
FT = ImageFont.truetype("cinzel-latin-700-normal.ttf", 78)
FT2 = ImageFont.truetype("cinzel-latin-700-normal.ttf", 40)
FS = ImageFont.truetype("vt323-latin-400-normal.ttf", 52)
FF = ImageFont.truetype("vt323-latin-400-normal.ttf", 38)

# (frase de inicio, tipo, recurso, fondo, título, subtítulo)
CUES = [
 ("Acércate al fuego", "logo", None, "zone_00", "", "Un podcast con Kai y Demon"),
 ("Sombra de Ángel: Réquiem es un RPG", "img", "dom13_c_1.jpg", "zone_00", "RPG por turnos", "Fantasía oscura en pixel art\nGratis · navegador y móvil"),
 ("Y detrás hay una novela", "reel", "dom13_reel.mp4", "zone_00", "Nació de una novela", "De E. R. Arenas\ne I. L. Arenas"),
 ("Bueno, vamos al combate", "img", "mar15_c_3.jpg", "zone_selva", "Combate por turnos", "Ataca, usa habilidades,\nmagias y objetos"),
 ("¡Y lo mejor es el aro dorado!", "reel", "sab12_reel.mp4", "zone_selva", "El aro dorado", "Tócalo a tiempo:\n¡golpe crítico!"),
 ("Bueno, alguno se me escapa", "img", "dom13_c_2.jpg", "zone_selva", "Cada enemigo,\nsu truco", "Cazador · Coraza\nChupasangre · Veneno"),
 ("Hablemos del grupo.", "img", "lun14_c_4.jpg", "zone_selva", "Tres héroes", "Cada uno con su equipo"),
 ("Ahora mismo hay tres héroes", "img", "sab12_c_1.jpg", "zone_selva", "Kuro", "El protagonista\nPonle tu nombre"),
 ("Luego está Lyra la celestial", "img", "sab12_c_2.jpg", "zone_selva", "Lyra la celestial", "Cura y protege"),
 ("Y Valerius.", "img", "sab12_c_3.jpg", "zone_selva", "Valerius", "Katana y ataque final"),
 ("Y todos usan magias", "img", "mar15_c_1.jpg", "zone_clan", "Siete magias", "Escudo de luz · Relámpago\nHielo · Foco · Prisa\nReflejos · Cura"),
 ("Las gemas tienen su secreto", "reel", "mar15_reel.mp4", "zone_clan", "Relámpago", "Ignora la defensa\ndel enemigo"),
 ("Vale, vale. Y luego está el equipo", "img", "lun14_c_2.jpg", "zone_clan", "Fabrica tu equipo", "Tala, mina y forja\nen el taller"),
 ("Y cada pieza la puedes pasar", "img", "lun14_c_3.jpg", "zone_clan", "Equipo legendario", "Pásalo entre tus héroes"),
 ("Y mascotas.", "sprite", "lobo_alfa_i0.png", "zone_selva", "Mascotas", "Cada enemigo puede\nser tu mascota"),
 ("Bueno, Demon, ahora te toca", "img", "dom13_c_5.jpg", "zone_00", "Yuga", "Musaäshi · Demonios · Dega"),
 ("Y yo llegué a tu reino como espía", "logo", None, "zone_00", "El espía y el rey", ""),
 ("Que mi madre era un ángel", "quote", None, "zone_00", "Sombra de ángel", "«La oscuridad no es lo contrario\nde la luz: es poder de ángel»"),
 ("Y en el juego todo esto aparece", "img", "dom13_c_2.jpg", "zone_selva", "La Selva\nde los Antiguos", "Etapas 1 a 30"),
 ("Y al final de la selva te espera", "img", "dom13_c_4.jpg", "zone_selva", "La Bestia invocada", "Un dragón con una lanza\nclavada en la cola"),
 ("Y escondido entre las ruinas", "sprite", "orin_busto.png", "zone_selva", "Orin el Errante", "Búscalo tras el muro\nde la Selva"),
 ("Y luego está Daren padre", "sprite", "daren_busto.png", "zone_clan", "Daren padre", "Forja tu primera katana"),
 ("¡El Clan Musaäshi!", "img", "dom13_c_3.jpg", "zone_clan", "El Clan Musaäshi", "Desde la etapa 31\nEl reto de verdad"),
 ("Y Erik. El hijo de Ivar.", "sprite", "erik_i0.png", "zone_clan", "Erik", "Hijo de Ivar"),
 ("Hablemos de los demás jugadores", "card", None, "zone_clan", "Juega con otros", "Arena · Ranking · Amigos\nChat · Mercado\nPremios cada lunes"),
 ("Y el Cubil de Nika", "sprite", "lobo_alfa_a0.png", "zone_selva", "El Cubil de Nika", "Incursión"),
 ("Ah, y tu partida se guarda", "card", None, "zone_00", "Tu partida\nen la nube", "Entra con Discord o Google"),
 ("¡Está en camino la Senda", "card", None, "zone_00", "Próximamente", "La Senda de los Tres Reinos\n¿De cuál serás?"),
 ("Bueno, viajeros.", "final", None, "zone_00", "Juega gratis", "erosra.github.io/sombra-de-angel-requiem\n\nDiscord: discord.gg/vtFGKxQX3m"),
]

def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))

def timings():
    L = json.load(open("lines.json"))
    T = dur(AUD)
    out = []
    for frase, *rest in CUES:
        k = next(k for k, l in enumerate(L) if frase[:30] in l[3] or l[3].startswith(frase[:30]))
        out.append(L[k][0])
    out[0] = 0
    for k in range(1, len(out)):
        out[k] = max(out[k], out[k - 1] + 3)
    return out, T

def bg(name):
    im = Image.open(IMG + name + ".jpg").convert("RGB")
    sc = max(W / im.width, H / im.height)
    im = im.resize((int(im.width * sc) + 1, int(im.height * sc) + 1))
    im = im.crop((0, 0, W, H)).filter(ImageFilter.GaussianBlur(14))
    return ImageEnhance.Brightness(im).enhance(0.42)

def text(d, x, y, s, f, fill, anchor="la", sp=10):
    d.multiline_text((x, y), s, font=f, fill=fill, anchor=anchor, spacing=sp, align="center" if anchor[0] == "m" else "left")

def frame(kind, res, bgn, title, sub):
    im = bg(bgn)
    d = ImageDraw.Draw(im)
    tx = 1120
    if kind in ("img", "sprite"):
        if kind == "img":
            m = Image.open(RED + res).convert("RGB").resize((768, 960))
            im.paste(m, (180, 60))
            d.rectangle((176, 56, 952, 1024), outline=GOLD, width=4)
        else:
            m = Image.open(IMG + res).convert("RGBA")
            k = min(640 / m.width, 640 / m.height)
            m = m.resize((int(m.width * k), int(m.height * k)), Image.NEAREST)
            im.paste(m, (560 - m.width // 2, 560 - m.height // 2), m)
    if kind in ("img", "sprite", "reel"):
        ft = FT
        sz = 78
        while max(d.textlength(x, font=ft) for x in title.split("\n")) > 700 and sz > 40:
            sz -= 4
            ft = ImageFont.truetype("cinzel-latin-700-normal.ttf", sz)
        text(d, tx, 380, title, ft, GOLD, sp=14)
        n = title.count("\n") + 1
        text(d, tx, 380 + n * 100 + 30, sub, FS, (235, 235, 245))
    elif kind in ("logo", "final"):
        lg = Image.open(IMG + "logo_sombra_requiem.webp").convert("RGBA")
        lg = lg.resize((1000, 562)).convert("RGB")
        y0 = 90 if kind == "final" else 160
        box = (460, y0, 1460, y0 + 562)
        im.paste(ImageChops.lighter(im.crop(box), lg), box)
        if kind == "final":
            text(d, W // 2, 690, title, FT, GOLD, "ma")
            text(d, W // 2, 800, sub, FS, (235, 235, 245), "ma")
        else:
            text(d, W // 2, 760, title or sub, FT2 if not title else FT, GOLD, "ma")
    else:  # card / quote
        text(d, W // 2, 330, title, FT, GOLD, "ma", 14)
        n = title.count("\n") + 1
        text(d, W // 2, 330 + n * 100 + 60, sub, FS if kind == "card" else FT2, (235, 235, 245), "ma", 18)
    if kind != "final":
        text(d, W - 110, H - 50, "Juega gratis · enlace en la descripción", FF, (200, 190, 230), "rd")
    return im

def main():
    ts, T = timings()
    json.dump(ts, open("ts.json", "w"))
    os.makedirs("seg", exist_ok=True)
    lst = []
    for i, c in enumerate(CUES):
        kind, res, bgn, title, sub = c[1:]
        d0 = (ts[i + 1] if i + 1 < len(CUES) else T) - ts[i]
        png = "seg/%02d.png" % i
        frame(kind, res, bgn, title, sub).save(png)
        mp4 = "seg/%02d.mp4" % i
        if kind == "reel":
            fc = "[1:v]scale=540:960[r];[0:v][r]overlay=310:60,drawbox=x=306:y=56:w=548:h=968:color=0xE8C46E:t=4,format=yuv420p"
            cmd = ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", png, "-stream_loop", "-1", "-i", RED + res,
                   "-filter_complex", fc, "-t", "%.3f" % d0, "-r", "25", "-an"]
        else:
            z = "zoompan=z='min(1+0.0004*on,1.08)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps=25,format=yuv420p"
            cmd = ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-framerate", "25", "-i", png, "-vf", z, "-t", "%.3f" % d0]
        cmd += ["-c:v", "libx264", "-preset", "veryfast", "-crf", "20", mp4]
        subprocess.check_call(cmd)
        lst.append("file '%s'" % os.path.abspath(mp4))
        print(i, ts[i], round(d0, 1), title.replace("\n", " "))
    open("list.txt", "w").write("\n".join(lst))
    subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", "list.txt", "-i", AUD,
                           "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest",
                           "podcast_01_kai_y_demon_youtube.mp4"])

main()
