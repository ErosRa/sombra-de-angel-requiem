from faster_whisper import WhisperModel
import json,sys
m=WhisperModel(sys.argv[2],device="cpu",compute_type="int8")
import numpy as np
audio=np.fromfile("pcm.raw",dtype=np.int16).astype(np.float32)/32768
segs,_=m.transcribe(audio,language="es",word_timestamps=True,vad_filter=False)
out=[]
for s in segs:
    out.append({"s":s.start,"e":s.end,"t":s.text.strip(),"w":[(w.start,w.end,w.word) for w in s.words]})
    print(round(s.start,1),s.text.strip()[:70],flush=True)
json.dump(out,open("tr_%s.json"%sys.argv[2],"w"),ensure_ascii=False)
