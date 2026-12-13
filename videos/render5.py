# Render video 5: cut list (cuts3.KEEP) + board (board5.ass). Usage: render3.py SRC OUT [crf]
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cuts5 import KEEP
FF = r'C:\Users\ahikam\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin\ffmpeg.exe'
src, out = sys.argv[1], sys.argv[2]; crf = sys.argv[3] if len(sys.argv) > 3 else '21'
f = []
for i, (a, b) in enumerate(KEEP):
    f.append(f'[0:v]trim={a:.3f}:{b:.3f},setpts=PTS-STARTPTS[v{i}];[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.02:.3f}:d=0.02[a{i}]')
f.append(''.join(f'[v{i}][a{i}]' for i in range(len(KEEP))) + f'concat=n={len(KEEP)}:v=1:a=1[cv][ca]')
f.append('[cv]crop=600:720:350:0,pad=1280:720:680:0:color=0xFBF6EE,drawbox=x=676:y=0:w=4:h=720:color=0xAD1519:t=fill,subtitles=board5.ass[vo]')
f.append('[ca]loudnorm=I=-16:TP=-1.5:LRA=11[ao]')
cmd = [FF, '-v', 'error', '-stats', '-y', '-i', src, '-filter_complex', ';'.join(f), '-map', '[vo]', '-map', '[ao]',
       '-c:v', 'libx264', '-preset', 'medium', '-crf', crf, '-pix_fmt', 'yuv420p', '-r', '30',
       '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', out]
subprocess.run(cmd, check=True, cwd=os.path.dirname(os.path.abspath(__file__)))
