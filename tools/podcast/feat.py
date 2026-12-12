import numpy as np, re, json
x=np.fromfile("pcm_cut.raw",dtype=np.int16).astype(np.float32)/32768
sr=16000; hop=640; n=len(x)//hop
F=x[:n*hop].reshape(n,hop)
rms=np.sqrt((F**2).mean(1))
win=np.hanning(hop)
S=np.abs(np.fft.rfft(F*win,axis=1))
fr=np.fft.rfftfreq(hop,1/sr)
cent=(S*fr).sum(1)/(S.sum(1)+1e-9)
# pitch via autocorr 60-400Hz
def f0(fr_):
    a=np.correlate(fr_,fr_,'full')[hop-1:]
    lo,hi=sr//400,sr//60
    k=lo+np.argmax(a[lo:hi]); return sr/k, a[k]/(a[0]+1e-9)
P=np.array([f0(F[i]) for i in range(n)])
np.save("feat.npy",np.c_[rms,cent,P])
# line estimate labels
txt=open("/tmp/claude-0/s/357613134307/scratchpad/podcast_kai_y_demon_final.txt",encoding="utf-8").read()
lines=[l for l in txt.splitlines() if re.match(r"^(KAI|DEMON): ",l)]
w=[len(l.split(": ",1)[1])+25 for l in lines]; tot=sum(w); T=n*hop/sr
lab=np.zeros(n,int); c=0
for l,ww in zip(lines,w):
    a=int(c/tot*(T-1.5)*25); b=int((c+ww)/tot*(T-1.5)*25); lab[a:b]=1 if l.startswith("KAI") else 2; c+=ww
sp=rms>0.03
for k,nm in ((1,"KAI"),(2,"DEMON")):
    m=sp&(lab==k)
    print(nm, m.sum(), "rms",rms[m].mean().round(3),"cent",cent[m].mean().round(0),"f0",np.median(P[m,0][P[m,1]>0.4]).round(0),"voiced",(P[m,1]>0.4).mean().round(2))
