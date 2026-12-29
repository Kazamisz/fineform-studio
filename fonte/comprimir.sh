# comprime.sh id tipo: emenda o fim no começo (laço sem corte) e gera mp4 leve + imagem de espera
v=$1-$2; [ $2 = pc ] && { e=960:600; q=29; } || { e=414:896; q=29; }
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 grava/$v.mp4)
O=$(dirname "$0")/../fineform/cena
C=$(python3 -c "print($D-1.3)")
ffmpeg -y -loglevel error -i grava/$v.mp4 -filter_complex "[0:v]scale=$e:flags=lanczos,setsar=1,split[a][b];[a]trim=0.7,setpts=PTS-STARTPTS[m];[b]trim=0.1:0.7,setpts=PTS-STARTPTS[i];[m][i]xfade=transition=fade:duration=0.6:offset=$C[v]" -map "[v]" -an -c:v libx264 -preset slower -crf $q -profile:v high -pix_fmt yuv420p -movflags +faststart -g 90 $O/$v.mp4
ffmpeg -y -loglevel error -i $O/$v.mp4 -frames:v 1 -quality 78 $O/$v.webp
ls -la $O/$v.mp4 | awk '{print $5,$9}'
