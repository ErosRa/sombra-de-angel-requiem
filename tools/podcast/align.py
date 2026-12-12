import re, json, numpy as np
txt=open("/tmp/claude-0/s/357613134307/scratchpad/podcast_kai_y_demon_final.txt",encoding="utf-8").read()
lines=[l for l in txt.splitlines() if re.match(r"^(KAI|DEMON): ",l) and "voz " not in l[:12]]
L=[len(l.split(": ",1)[1]) for l in lines]
sil=[tuple(map(float,l.split())) for l in open("sil2.txt")]
T=565.37
# speech start/end
t0=0.0 if sil[0][0]>0.05 else sil[0][1]
tend=T if sil[-1][1]<T-0.1 else sil[-1][0]
cand=[((s+e)/2, e-s) for s,e in sil if s>t0+0.3 and e<tend-0.3]
N=len(lines); M=len(cand)
rate=(tend-t0)/sum(L)
INF=1e18
# dp[i][j]: boundary i (after line i) at cand j
pos=[c[0] for c in cand]; gl=[c[1] for c in cand]
dp=np.full((N-1,M),INF); bk=np.zeros((N-1,M),int)
def cost(dur,exp,g):
    return ((dur-exp)/(0.35*exp+0.8))**2 - 3.0*min(g,1.0)
for j in range(M):
    dp[0][j]=cost(pos[j]-t0,L[0]*rate,gl[j])
for i in range(1,N-1):
    for j in range(M):
        best=INF;bb=0
        for k in range(max(0,j-40),j):
            v=dp[i-1][k]
            if v>=INF: continue
            v+=cost(pos[j]-pos[k],L[i]*rate,gl[j])
            if v<best: best=v;bb=k
        dp[i][j]=best;bk[i][j]=bb
# last line to end
fin=[dp[N-2][j]+cost(tend-pos[j],L[-1]*rate,0) for j in range(M)]
j=int(np.argmin(fin)); print("COST",min(fin)); b=[0]*(N-1)
for i in range(N-2,-1,-1):
    b[i]=j; j=bk[i][j]
starts=[t0]+[pos[x] for x in b]
ends=[pos[x] for x in b]+[tend]
out=[(round(s,2),round(e,2),l.split(":")[0],l.split(": ",1)[1][:50]) for s,e,l in zip(starts,ends,lines)]
json.dump(out,open("lines.json","w"),ensure_ascii=False)
for o in out: print(o[0],o[1],o[2],o[3][:40])
