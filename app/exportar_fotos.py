# Pasa las fotos finales a la app, livianas para el celular (900 px, WebP) y genera las miniaturas borrosas (mini.js).
#   friends-amigos/<id>/tinder-chinder/1_*.png  2_*.png  3_*.png   → app/fotos/<id>-1.webp, -2, -3   (acepta png, jpg, jpeg o webp)
#   friends-amigos/novio-groom/tinder-chinder/4_*.png                    → app/fotos/novio-groom-4.webp (la foto de la revelación final)
# Uso:  python3 app/exportar_fotos.py      (requiere Pillow:  pip3 install pillow)
import base64, glob, io, json, os, re, sys
from PIL import Image, ImageOps

APP = os.path.dirname(os.path.abspath(__file__)); AMIGOS = os.path.join(os.path.dirname(APP), 'friends-amigos')
ids = re.findall(r"\bid:\s*['\"]([\w-]+)['\"]", open(os.path.join(APP, 'config.js'), encoding='utf-8').read())
errores, mini = [], {}

def buscar(carpeta, n):
    fs = [f for f in glob.glob(os.path.join(carpeta, 'tinder-chinder', f'{n}_*')) if f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp'))]
    if len(fs) > 1: errores.append(f'{carpeta}/tinder-chinder: hay {len(fs)} fotos que empiezan con "{n}_", deja solo una')
    return fs[0] if fs else None

for f in glob.glob(os.path.join(APP, 'fotos', '*.webp')): os.remove(f)   # sin restos de perfiles que ya no existen
os.makedirs(os.path.join(APP, 'fotos'), exist_ok=True)
for pid in ids:
    carpeta = os.path.join(AMIGOS, pid)
    if not os.path.isdir(carpeta): errores.append(f'config.js tiene el id "{pid}" pero no existe la carpeta friends-amigos/{pid}'); continue
    for n in (1, 2, 3, 4):
        f = buscar(carpeta, n)
        if n == 4 and pid != 'novio-groom': continue
        if not f: errores.append(f'falta friends-amigos/{pid}/tinder-chinder/{n}_<algo>.png'); continue
        im = ImageOps.exif_transpose(Image.open(f)).convert('RGB'); im.thumbnail((900, 1200))
        im.save(os.path.join(APP, 'fotos', f'{pid}-{n}.webp'), quality=78, method=6)
        if n < 4:   # miniatura de 24 px que la app muestra al instante mientras llega la foto
            t = im.copy(); t.thumbnail((24, 32)); b = io.BytesIO(); t.save(b, 'WEBP', quality=45)
            mini[f'{pid}-{n}'] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

open(os.path.join(APP, 'mini.js'), 'w').write(f'window.MINI = {json.dumps(mini)}; // generado por exportar_fotos.py, no editar\n')
if 'novio-groom' not in ids: errores.append('config.js no tiene el perfil con id "novio-groom"')
if errores: sys.exit('Revisa esto:\n- ' + '\n- '.join(errores))
assert len(mini) == 3 * len(ids) and os.path.exists(os.path.join(APP, 'fotos', 'novio-groom-4.webp'))
print(f'Listo: {len(ids)} perfiles, {len(mini) + 1} fotos en app/fotos/')
