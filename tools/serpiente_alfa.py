"""Genera la SERPIENTE ALFA a partir de la serpiente normal (mismos 8 fotogramas, otro color): escamas violeta casi negro con reflejos
magenta y vientre dorado palido; los pixeles casi amarillos (ojos) pasan a ROJO brillante. Misma receta que tools/murcielago_alfa.py.
Uso (raiz del proyecto): python3 tools/serpiente_alfa.py  -> src/assets/img/serpiente_alfa_i0..3.png y _a0..3.png"""
import os
from PIL import Image
import numpy as np
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','assets','img')
STOPS=[(0,(8,3,16)),(.3,(40,12,66)),(.6,(98,34,128)),(.85,(190,120,150)),(1,(248,222,160))]
def col(t):
    for (t0,c0),(t1,c1) in zip(STOPS,STOPS[1:]):
        if t<=t1:u=(t-t0)/(t1-t0);return tuple(c0[i]+(c1[i]-c0[i])*u for i in range(3))
    return STOPS[-1][1]
for n in ['i0','i1','i2','i3','a0','a1','a2','a3']:
    a=np.array(Image.open(os.path.join(D,'serpiente2_%s.png'%n)).convert('RGBA'));o=a.copy()
    lum=a[:,:,:3].mean(axis=2)
    for y,x in zip(*np.where(a[:,:,3]>0)):
        r,g,b=[int(v) for v in a[y,x,:3]]
        if r>150 and g>110 and b<90 and r>b*2:o[y,x,:3]=(255,40,30);continue  # ojos amarillos -> rojo
        t=min(1,max(0,(lum[y,x]-14)/150.0));o[y,x,:3]=[int(round(v)) for v in col(t)]
    Image.fromarray(o,'RGBA').save(os.path.join(D,'serpiente_alfa_%s.png'%n))
print('listo')
