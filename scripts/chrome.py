"""CHROME DREAMS / 128 bars at 64 bpm. Render from project root with
numpy, scipy, soundfile, and extracted FreePats FSBS Clean bridge small
SFZ/FLAC (CC0) under .local. All sequencing, effects and synthesis original.
"""
from pathlib import Path
import re,sys
import numpy as np
from scipy.signal import butter,sosfilt,oaconvolve
import soundfile as sf
rng=np.random.default_rng(195708)
U=rng.uniform
R=32000; B=60/64; bars=24 if 'short' in sys.argv else 128
duration=bars*4*B
n=int(R*duration)
def buf(): return np.zeros((n,2),'f')
def sec(t): return np.arange(round(t*R))/R
def hz(m): return 440*2**((m-69)/12)
tau=np.pi*2
def osc(f,t,phase=0): return np.sin(tau*f*t+phase)
def filt(x,f,mode='low',order=2):
 return sosfilt(butter(order,f,mode,fs=R,output='sos'),x,axis=0).astype('f')
def place(z,s,x,v,pan=0):
 start=round(s*R)%n
 a=x.astype('f')[:,None]*(v*np.array([np.sqrt(1-pan),np.sqrt(1+pan)],'f'))
 size=min(len(x),n-start)
 z[start:start+size]+=a[:size]
 if size<len(x):z[:len(x)-size]+=a[size:]
def env(t,a,d):return np.minimum(1,t/max(.0001,a))**1.55 * np.exp(-t/d)
def verb(x,length,damping,w):
 y=x.copy()
 t=sec(length)
 for i in (0,1):
  ir=filt(rng.normal(size=len(t)),[190,damping],'bandpass')*env(np.maximum(0,t-.038),.055,length/5.9)
  ir=(ir/np.linalg.norm(ir)).astype('f')
  v=oaconvolve(x[:,i]*.68+x[:,1-i]*.32,ir)
  v[:len(v)-n]+=v[n:]
  y[:,i]+=v[:n]*w
 return y
def repeats(x):
 y=x.copy()
 for i in range(1,6):
  d=round(B*R*(.75*i+(.015 if i%2 else .0)))
  a=filt(x[:,::-1] if i%2 else x,4000-i*450)*(.49**i)
  y[d:]+=a[:-d]
  y[:d]+=a[-d:]
 return y
samples={}
bank=next(Path('.local').glob('EGuitar*/*.sfz'))
for group in bank.read_text().split('<region>')[1:]:
 key=int(re.search('pitch_keycenter=(\\d+)',group)[1])
 path=re.search('sample=([^\\n]+)',group)[1]
 x,rate=sf.read(bank.parent/path)
 samples[key]=x/max(.10,np.std(x[:10000]))
def note(z,s,m,v,l,pan,a=.014,bend=.0):
 k=min(samples,key=lambda k:abs(k-m))
 x=samples[k];t=sec(l)
 speed=rate*2**((m-k+U(-.026,.026))/12)
 idx=speed*(t+.00012*osc(4.7,t)+bend*.006*(1-np.exp(-t/.11)))
 y=np.interp(idx,np.arange(len(x)),x,right=0)
 y*=env(t,a,2.4+a)*np.minimum(1,(l-t)/min(l*.51,.64))**2
 place(z,s,y,v*U(.9,1.08),pan)
def rev(z,s,m,v,pan):
 t=sec(3.6)
 x=samples[min(samples,key=lambda k:abs(k-m))]
 y=np.interp((3.6-t)*rate*hz(m)/hz(min(samples,key=lambda k:abs(k-m))),np.arange(len(x)),x,right=0)
 place(z,s-3.36,y*env(t,3.3,50)*np.minimum(1,(3.6-t)/.34)**2,v,pan)
# chord charts: bass / open guitar voicing / upper harmonic
D=(38,50,57,61,64,69,76); A=(33,45,52,59,61,64,71)
Fs=(30,42,52,57,61,68,73); E=(40,47,56,59,64,66,71)
Bm=(35,47,54,57,62,66,73); Cs=(37,49,56,59,64,68,76)
G=(32,44,52,59,64,68,71); As=(37,49,52,57,59,64,73)
charts=[[D,D,Fs,Fs,A,A,E,E],[D,D,A,As,Bm,Bm,E,E],[Fs,Fs,D,D,A,A,G,E],[Bm,Bm,Cs,Cs,D,D,E,E],[D,D,As,As,Fs,Fs,A,E],[D,D,E,E,Fs,Fs,Cs,Cs]]
section=[0,0,1,0,2,1,3,4,3,5,2,1,4,0,1,0]
def chord(i):return charts[section[i//8]][i%8]
g=buf(); cloud=buf(); rhythm=buf()
figs=[[(0,1),(.53,3),(1.01,4),(1.77,5),(2.49,3),(3.22,4)],
      [(0,2),(.74,4),(1.5,3),(2,5),(2.80,4),(3.5,2)],
      [(0,1),(.48,2),(1,4),(1.53,3),(2.52,5),(3,4),(3.55,3)],
      [(0,2),(.52,3),(1.48,5),(2.02,4),(3.25,3)]]
for i in range(bars):
 s=i*4*B;c=chord(i);q=i//8; j=i%8
 force=[.60,.8,.78,.88,.90,.82,.46,.67,.88,.98,1,.91,.8,.66,.61,.48][q]
 pattern=figs[(i+2*(q%2))%4]
 if i<4 or 48<=i<52 or i>=120:pattern=[(0,3 if i%2==0 else 4),(1.55,5),(3,4)] if i%2==0 else [(.6,2),(2.5,4)]
 if i>=124 or i==0:pattern=[]
 for a,k in pattern:
  note(g,s+a*B+U(-.019,.023),c[k],force*(.080 if a==0 else .059),U(1.42,2.8),-.38 if k<4 else -.14,U(.01,.036))
 if i%2==0:
  if j==0 or i in (12,46,50,62,86,110,118):rev(cloud,s,c[4],.073,.5)
  for k in [2,3,4,5]:
   note(cloud,s+U(-.07,.24),c[k],force*.074,6.4,.74 if k%2 else -.71,U(.54,1.25))
  if 68<=i<98:
   for k in (1,2,3,4):
    note(g,s+.035*(k-1),c[k],.041,3.8,.44,.022)
 if (q in (2,4,7,9,10,11,13) and j%2==1) or (68<i<94):
  for a,k in [(0,5),(.75,4),(1.5,5),(2.25,6),(3,5)]:
   if q==10 or U()<.78:note(g,s+a*B+U(.0,.034),c[k],.031,2,.64,.055)
 # Bowed tone slowly changing beneath picked strings
 if i%2==0 and i<124:
  for m in [c[1],c[3],c[4]]:
   t=sec(12);f=hz(m)
   for p in (-1,1):
    y=(osc(f*(1+.0016*p),t,.55*osc(.27,t))+osc(f*2.002,t)*.17+osc(f*3.001,t)*.06)
    place(cloud,s-1.65,y*np.sin(np.pi*t/12)**2,.021*force,p*.78)
 # bass, with quiet pickups between chords
 if 8<=i<120:
  for a,m,l in ([(0,c[0],3.5),(3.5,chord(i+1)[0]+12,.72)] if i%4==3 else [(0,c[0],4.2)]):
   t=sec(B*l);f=hz(m)
   b=osc(f,t,-.15*np.exp(-t*25))+.26*osc(f*2,t)+.12*osc(f*3,t)
   place(rhythm,s+B*a,b*env(t,.063,3.05)*np.clip((B*l-t)/.51,0,1),force*(.125 if a==0 else .055))
 # Half time pocket, brushed backbeat, brushed metal hats
 if q in (3,4,5,8,9,10,11,12) and i not in (47,103):
  dyn=force*(.72 if q in (3,12) else 1)
  for a in ([0,1.53,3.25] if i%2==1 else [0,2.78]):
   t=sec(.84);y=np.sin(tau*(48*t-1.3*np.exp(-29*t)))+.079*rng.normal(size=len(t))*np.exp(-100*t)
   place(rhythm,s+a*B,y*env(t,.006,.166),(.25 if a==0 else .15)*dyn)
  t=sec(.92)
  y=filt(rng.normal(size=len(t)),[480,6400],'bandpass')*env(t,.005,.117)+.40*osc(171,t)*env(t,.005,.087)
  place(rhythm,s+2*B+.032,y,.134*dyn,-.06)
  for h in range(8):
   if q in [3,12] and h%2: continue
   t=sec(.4);y=filt(rng.normal(size=len(t)),[5500,11700],'bandpass')*env(t,.006,U(.035,.080))
   place(rhythm,s+B*h/2+U(-.014,.025),y,(.025 if h%2 else .037)*dyn,.37)
# Melodies are answered, withheld, and resolved across eight-bar phrases.
phrases=[
 [(0,69,2), (2.75,73,1.2),(4,71,3),(7.53,69,1),(8.5,68,4),(13.5,64,2),(16,61,3),(18.5,64,3),(23,66,1),(24,64,5)],
 [(.5,66,3),(3,69,1.25),(4.5,76,3),(8,73,4),(14,71,2),(16,69,3),(20,66,2),(22.5,64,1),(24,59,3),(26.5,64,3)],
 [(0,61,3),(2.5,64,2),(4,68,3),(10,69,3),(14,73,2),(16,71,2),(18,69,3),(22,64,2),(24.25,68,3),(29,66,2.4)],
 [(1.5,62,3),(5,66,2),(7,69,1.3),(8,68,3),(12.5,71,2),(16,73,4),(21.5,69,2),(24.5,68,4),(29,64,2)],
 [(0,64,2),(1.5,66,3),(5,69,2.5),(8,71,2),(10,73,4),(17.5,76,2),(20,73,2),(24,71,3),(29,68,2)],
 [(0,76,2.3),(2,73,3),(6,69,1.9),(8,71,3),(11,76,2),(14.5,80,1.3),(16,81,3),(20,80,2),(22,76,2),(24,73,4),(29.5,71,2)]]
for q in range(bars//8):
 for idx,(beat,m,l) in enumerate(phrases[section[q]]):
  if (q==0 and idx<5) or (q==15 and beat>12) or (q==6 and idx%2==0):continue
  s=(q*32+beat)*B+U(.005,.048)
  gain=.093 if q<8 or q>11 else .106
  note(g,s,m,gain,l*B+.42,.23,.072 if idx%3 else .17,.78)
  if q in (4,8,9,10,11) and idx%3!=1:
   note(cloud,s+.039,m-12,.044,l*B+.58,-.55,.11)
# Rings and reversals made from inharmonic partials, without stock FX
for i in (0,7,20,32,47,59,64,78,95,109,121,126):
 if i>=bars: break
 t=sec(8.2)
 f=hz(chord(i)[4])
 for k,p in enumerate([.5,1,2.001,2.998,4.14,5.38,7.07]):
  y=osc(f*p,t,.20*osc(.46,t))*env(t,.019+.021*k,1.74-.15*k)*(1-t/t[-1])
  place(cloud,i*4*B+.08,y,.056/(1+.58*k),U(-.7,.7))
 t=sec(4.8)
 air=filt(rng.normal(size=len(t)),[1400,4700],'bandpass')
 place(cloud,i*4*B-2.25,air*np.sin(np.pi*t/4.8)**5,.010,U(-.8,.8))
print('mix',duration,flush=True)
g=filt(g,[112,6500],'bandpass')
g=verb(repeats(np.tanh(g*2.0)*.52),5.1,4100,.65)
cloud=verb(filt(cloud,[96,4200],'bandpass'),7.8,3000,.90)
rhythm=verb(rhythm,1.96,3400,.20)
mix=g+cloud+rhythm
for i in range(2):
 mix[:,i]+=filt(rng.normal(size=n),[170,3900],'bandpass')*.003
mix=filt(mix,32,'high')
mix=np.tanh(mix*1.43)*.93
if bars==24:mix[-5*R:]*=np.linspace(1,0,5*R)[:,None]
sf.write('.local/'+('excerpt' if bars==24 else 'chrome')+'.wav',mix,R,subtype='PCM_24')
print('peak',abs(mix).max(),'rms',np.std(mix),flush=True)
