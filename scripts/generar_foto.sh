#!/bin/zsh
# OPCIONAL: genera imágenes con Codex CLI (cuenta de ChatGPT con generación de imágenes) en vez de usar el chat a mano.
# Un proceso por amigo y por foto: nunca mezcla fotos de dos amigos en la misma llamada.
#
#   Retrato maestro (adjunta todas las fotos de fuentes/):
#     scripts/generar_foto.sh maestro friends-amigos/amiga-1 prompt.txt
#       → friends-amigos/amiga-1/versiones/maestro_<hora>.png  (revisa, y copia el bueno como friends-amigos/amiga-1/maestro.png)
#
#   Foto del perfil (adjunta maestro.png y, opcional, una foto real de referencia de escena):
#     scripts/generar_foto.sh foto friends-amigos/amiga-1 prompt.txt 1_cita [friends-amigos/amiga-1/fuentes/ig.jpg]
#       → friends-amigos/amiga-1/tinder-chinder/1_cita.png
#
# prompt.txt = el texto del prompt (sácalo de la ficha.md de cada amigo).
set -e
modo="$1"; d="${2:A}"; prompt="${3:A}"; salida="$4"; ref="${5:+${5:A}}"   # rutas absolutas: el script trabaja en una carpeta temporal
[[ -d "$d" && -f "$prompt" ]] || { echo "uso: $0 maestro|foto <carpeta amigo> <prompt.txt> [nombre salida] [foto ref]"; exit 1 }
w=$(mktemp -d); imgs=()
if [[ "$modo" == maestro ]]; then
  for f in "$d"/fuentes/*.(jpg|jpeg|png|JPG|JPEG|PNG)(N); do cp "$f" "$w/"; imgs+=(-i "$w/${f:t}"); done
  (( ${#imgs} )) || { echo "no hay fotos en $d/fuentes/"; exit 1 }
  dest="$d/versiones/maestro_$(date +%H%M%S).png"
else
  [[ -f "$d/maestro.png" && -n "$salida" ]] || { echo "falta $d/maestro.png o el nombre de salida (ej: 1_cita)"; exit 1 }
  cp "$d/maestro.png" "$w/base.png"; imgs=(-i "$w/base.png")
  [[ -n "$ref" ]] && cp "$ref" "$w/ref.${ref:e}" && imgs+=(-i "$w/ref.${ref:e}")
  dest="$d/tinder-chinder/$salida.png"
fi
cd "$w"
{ printf 'Usa tu herramienta integrada image_gen (NO scripts, NO API) para generar UNA imagen vertical 3:4.\n\n'; cat "$prompt"
  printf '\n\nAl terminar, copia la imagen generada desde $CODEX_HOME/generated_images a este directorio como out.png y responde solo con la ruta.\n'; } \
  | codex exec --skip-git-repo-check -s workspace-write "${imgs[@]}" > log.txt 2>&1 || true
[[ -f "$w/out.png" ]] && cp "$w/out.png" "$dest" && echo "OK → $dest" || { echo "FALLÓ, revisa $w/log.txt"; exit 1 }
