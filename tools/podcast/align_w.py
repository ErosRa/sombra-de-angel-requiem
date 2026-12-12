import json, re, sys, unicodedata
from difflib import SequenceMatcher

SCRIPT = "/tmp/claude-0/s/357613134307/scratchpad/podcast_kai_y_demon_final.txt"
TR = sys.argv[1] if len(sys.argv) > 1 else "tr_small.json"


def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9ñ]", "", w)


txt = open(SCRIPT, encoding="utf-8").read()
lines = [l for l in txt.splitlines() if re.match(r"^(KAI|DEMON): ", l) and "voz " not in l[:12]]
sw, sl = [], []  # palabras del guion y a qué frase pertenecen
for i, l in enumerate(lines):
    for w in l.split(": ", 1)[1].split():
        n = norm(w)
        if n:
            sw.append(n)
            sl.append(i)
tr = json.load(open(TR))
ww = [(s, e, norm(w)) for seg in tr for (s, e, w) in seg["w"] if norm(w)]
sm = SequenceMatcher(None, sw, [w[2] for w in ww], autojunk=False)
t_of = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        t_of[a + k] = (ww[b + k][0], ww[b + k][1])
print("palabras guion", len(sw), "whisper", len(ww), "casadas", len(t_of))
starts, ends = [], []
for i in range(len(lines)):
    idx = [k for k in range(len(sw)) if sl[k] == i]
    m = [t_of[k] for k in idx if k in t_of]
    starts.append(m[0][0] if m else None)
    ends.append(m[-1][1] if m else None)
# rellenar huecos interpolando
for i in range(len(lines)):
    if starts[i] is None:
        p = max([j for j in range(i) if ends[j] is not None], default=None)
        q = min([j for j in range(i + 1, len(lines)) if starts[j] is not None], default=None)
        a = ends[p] if p is not None else 0
        b = starts[q] if q is not None else a + 2
        starts[i], ends[i] = a + 0.05, b - 0.05
        print("SIN CASAR:", lines[i][:60])
out = []
for i, l in enumerate(lines):
    who, t = l.split(": ", 1)
    out.append([round(starts[i], 2), round(ends[i], 2), who, t])
json.dump(out, open("lines.json", "w"), ensure_ascii=False)
for o in out:
    print(o[0], o[1], o[2], o[3][:45])
