import sys,os,wave,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import importlib; C=importlib.import_module(sys.argv[3]); KEEP=C.KEEP
wf=wave.open(sys.argv[1]); A=np.frombuffer(wf.readframes(wf.getnframes()),np.int16)
out=np.concatenate([A[int(a*16000):int(b*16000)] for a,b in KEEP])
w=wave.open(sys.argv[2],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(16000); w.writeframes(out.tobytes())
joins=[]; t=0
for a,b in KEEP[:-1]: t+=b-a; joins.append(t)
print(' '.join(f'{max(0,j-5):.2f}-{j+5:.2f}' for j in joins))
