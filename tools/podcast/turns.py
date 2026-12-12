import json, subprocess, numpy as np
exec(open("align_w.py").read().split("starts, ends = []")[0].replace('print("palabras','0 and print("palabras'))
sp=json.load(open("spk.json")); score=sp["score"]; lab={int(k):v for k,v in sp["lab"].items()}
AUD="/root/.claude/uploads/8610ed8f-9b84-589c-ba58-689da2f1468a/d08bd45c-sombra-de-angel-requiem-2026-12-12.mp3"
CUTS=[(256.85,264.95),(453.75,464.45)]
def newt(t):
    d=0
    for a,b in CUTS:
        if t>=b: d+=b-a
        elif t>a: return None
    return t-d
# palabra -> (hablante, línea del guion o None)
segid=[]; 
for si,seg in enumerate(tr):
    for (s,e,w) in seg["w"]:
        if norm(w): segid.append(si)
wline={}
for a,b,n in sm.get_matching_blocks():
    for k in range(n): wline[b+k]=sl[a+k]
who=[]
for i in range(len(ww)):
    if i in lab: who.append(lab[i])
    else:
        same=[score[j] for j in range(len(ww)) if segid[j]==segid[i] and j not in lab]
        who.append("KAI" if np.mean(same)>0 else "DEMON")
turns=[]
for i,(s,e,w) in enumerate(ww):
    ns,ne=newt(s),newt(e)
    if ns is None or ne is None: continue
    if turns and turns[-1]["who"]==who[i] and ns-turns[-1]["e"]<1.2:
        t=turns[-1]; t["e"]=ne; t["w"].append(i)
    else:
        turns.append({"s":ns,"e":ne,"who":who[i],"w":[i]})
out=[]
for t in turns:
    ls=sorted(set(wline[i] for i in t["w"] if i in wline))
    if ls and sum(1 for i in t["w"] if i in wline)>=0.6*len(t["w"]):
        text=" ".join(lines[k].split(": ",1)[1] for k in ls)
    else:
        text="(improv) "+" ".join(tr_w for tr_w in [ww[i][2] for i in t["w"]])
    out.append([round(t["s"],2),round(t["e"],2),t["who"],text])
json.dump(out,open("lines.json","w"),ensure_ascii=False)
for o in out: print(o[0],o[1],o[2],o[3][:50])
# audio recortado
keep=[];p=0
for a,b in CUTS: keep.append((p,a)); p=b
keep.append((p,None))
fl=[];ins=""
for k,(a,b) in enumerate(keep):
    tr_="atrim=start=%s%s,asetpts=PTS-STARTPTS,afade=t=in:d=0.03"%(a,(":end=%s"%b) if b else "")
    if b: tr_+=",afade=t=out:st=%s:d=0.04"%(b-a-0.04)
    fl.append("[0:a]%s[a%d]"%(tr_,k)); ins+="[a%d]"%k
fc=";".join(fl)+";%sconcat=n=%d:v=0:a=1[o]"%(ins,len(keep))
subprocess.check_call(["ffmpeg","-v","error","-y","-i",AUD,"-filter_complex",fc,"-map","[o]","-c:a","libmp3lame","-b:a","192k","audio_cortado.mp3"])
subprocess.check_call("ffmpeg -v error -y -i audio_cortado.mp3 -ac 1 -ar 16000 -f s16le pcm_cut.raw",shell=True)
