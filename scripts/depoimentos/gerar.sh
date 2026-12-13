#!/usr/bin/env bash
# Gera os vídeos de depoimento do site a partir dos originais (que ficam só no computador, fora do Git).
# Uso, na raiz do projeto (Git Bash, com ffmpeg instalado):
#   bash scripts/depoimentos/gerar.sh            → os três
#   bash scripts/depoimentos/gerar.sh isa        → só um (ex.: depois de corrigir a legenda no .srt)
# Cada vídeo sai em 720 × 1280, 30 quadros, H.264 + AAC (toca em qualquer celular), com a legenda
# gravada na imagem, o volume igualado e o HDR do iPhone convertido para cores normais.
set -euo pipefail

SAIDA=src/assets/depoimentos
PASTA=scripts/depoimentos
HDR="zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=saturation=0.92"
LEGENDA="FontName=ManropeLegenda,FontSize=50,PrimaryColour=&H00FBF7F4,OutlineColour=&H00180D04,BackColour=&H80180D04,BorderStyle=1,Outline=4,Shadow=2,Alignment=2,MarginV=210,MarginL=40,MarginR=40"
mkdir -p "$SAIDA"

gerar() { # nome, início (s), fim (s), filtros de imagem, filtros de som
  ffmpeg -v error -stats -y -ss "$2" -to "$3" -i "depoimento-$1.MOV" -map 0:v:0 -map 0:a:0 \
    -vf "$4,fps=30,subtitles=$PASTA/$1.srt:fontsdir=$PASTA:original_size=720x1280:force_style='PlayResX=720,PlayResY=1280,$LEGENDA'" \
    -af "highpass=f=80,$5loudnorm=I=-16:TP=-1.5:LRA=11" \
    -c:v libx264 -preset slower -crf 28 -maxrate 1000k -bufsize 2500k -profile:v high -pix_fmt yuv420p \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
    -c:a aac -b:a 80k -ac 1 -ar 48000 -map_metadata -1 -movflags +faststart "$SAIDA/$1.mp4"
}

for nome in ${1:-isa alexandre guilherme}; do
  case $nome in
    isa) gerar isa 0 43.7 "scale=720:1280" "" ;;
    # o corte aproxima 1,25× para o rosto aparecer bem no celular
    alexandre) gerar alexandre 0.9 103.1 "crop=864:1536:108:346,scale=720:1280,$HDR" "" ;;
    # a sala tem um chiado constante: redução leve de ruído
    guilherme) gerar guilherme 0 94.6 "scale=720:1280,$HDR" "afftdn=nr=10:nf=-42," ;;
    *) echo "Depoimento desconhecido: $nome" && exit 1 ;;
  esac
done
ls -la "$SAIDA"
