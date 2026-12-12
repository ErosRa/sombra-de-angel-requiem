import json, numpy as np
exec(open("align_w.py").read().split("starts, ends = []")[0].replace('print("palabras','0 and print("palabras'))
x=np.fromfile("pcm.raw",dtype=np.int16).astype(np.float32)/32768
sr=16000
# banco mel simple
nf=512; fr=np.fft.rfftfreq(nf,1/sr)
mel=lambda f:2595*np.log10(1+f/700)
edges=np.linspace(mel(80),mel(7000),42); hz=700*(10**(edges/2595)-1)
fb=np.zeros((40,len(fr)))
for i in range(40):
    a,b,c=hz[i],hz[i+1],hz[i+2]
    fb[i]=np.clip(np.minimum((fr-a)/(b-a),(c-fr)/(c-b)),0,None)
def feat(s,e):
    seg=x[int(s*sr):int(e*sr)]
    if len(seg)<nf: seg=np.pad(seg,(0,nf-len(seg)))
    n=(len(seg)-nf)//160+1
    F=np.stack([seg[i*160:i*160+nf]*np.hanning(nf) for i in range(n)])
    S=np.log(fb@(np.abs(np.fft.rfft(F,axis=1))**2).T+1e-8)
    return np.r_[S.mean(1),S.std(1)]
wl={}
for a,b,n in sm.get_matching_blocks():
    for k in range(n): wl[b+k]=lines[sl[a+k]].split(":")[0]
X=[];Y=[];allf=[]
for i,(s,e,w) in enumerate(ww):
    f=feat(s,max(e,s+0.15)); allf.append(f)
    if i in wl: X.append(f);Y.append(1 if wl[i]=="KAI" else 0)
X=np.array(X);Y=np.array(Y);A=np.array(allf)
mu,sd=X.mean(0),X.std(0)+1e-6
Xn=(X-mu)/sd
# LDA de 2 clases con validación cruzada en bloques
def fit(Xa,Ya):
    m1,m0=Xa[Ya==1].mean(0),Xa[Ya==0].mean(0)
    Sw=np.cov(Xa[Ya==1].T)+np.cov(Xa[Ya==0].T)+np.eye(Xa.shape[1])*0.5
    wv=np.linalg.solve(Sw,m1-m0); th=wv@(m1+m0)/2
    return wv,th
idx=np.arange(len(Y)); acc=[]
for k in range(5):
    te=(idx*5//len(Y))==k
    wv,th=fit(Xn[~te],Y[~te]); acc.append(((Xn[te]@wv>th)==Y[te]).mean())
print("acierto por palabra",np.round(acc,3))
wv,th=fit(Xn,Y)
score=((A-mu)/sd)@wv-th
json.dump({"score":score.tolist(),"lab":{str(k):v for k,v in wl.items()}},open("spk.json","w"))
