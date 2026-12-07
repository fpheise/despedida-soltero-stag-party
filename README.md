# Chinder: el Tinder falso para despedidas de soltero (y de soltera)

**Español** · [English](README.en.md)

**Conviertes a todos los amigos del novio en mujeres** (o, en una despedida de soltera, a todas las amigas de la novia en hombres) con IA, y armas una app tipo Tinder para que el protagonista juegue en su celular: like o no like, adivinar quién es cada perfil y cobrar cupones durante el fin de semana. El último perfil es él mismo.

![Pantallas: intro, perfil con fotos, perfil completo y "¿Quién es ella?"](docs/plantilla-1.png)
![Pantallas: tutorial, cupón de cita, revelación final "¡ERES TÚ!" y resumen con aciertos](docs/plantilla-2.png)
<sub>Capturas de la plantilla: la tarjeta de Isidora usa una foto real de nuestra despedida y las demás son fotos de relleno. En la despedida real, cada tarjeta muestra la versión femenina de un amigo, generada con IA.</sub>

## Cómo funciona

```mermaid
flowchart TD
  A["📸 3-4 fotos<br/>de cada amigo"] --> B["🤖 IA: retrato maestro<br/>(su 'hermana gemela')"]
  B --> C["🖼️ 3 fotos de perfil<br/>cita · hobby · su Instagram"]
  C --> D["📱 Chinder en el<br/>celular del novio"]
  D --> E["❤️ / ✕ desliza · 🤔 adivina<br/>· 🎟️ cupón o castigo"]
  D --> H["💍 último perfil:<br/>¡es él mismo!"]
```

- **Desliza** a la derecha o a la izquierda, igual que en Tinder.
- **Adivina quién es:** después de cada decisión tiene que adivinar qué amigo es. Si acierta suma 🎯, y si falla toma.
- **Cobra cupones:** un like da un cupón de **cita** (un reto con ese amigo) y un rechazo da un cupón de **castigo** (lo elige el amigo).
- **Juega por rondas:** los organizadores desbloquean las rondas durante el fin de semana, desde el celular o a distancia.
- **Revelación final:** el último perfil es el novio, con "¡ERES TÚ! 💍" y una foto de él con su pareja.

Funciona en iPhone y Android, es una sola página web sin instalar nada y cada vez que se recarga parte de cero con las amigas en otro orden (el novio siempre al final), así se puede volver a jugar o mostrársela a otros. La usamos de verdad en una despedida, probada en Android y en iPhone, y salió increíble.

**¿En inglés?** En `app/config.js` pon `idioma: 'en'`. Hay un ejemplo completo en `app/config.en.js`.

**¿Despedida de soltera?** En `app/config.js` pon `fiesta: 'soltera'` y la app habla de "chicos" y "¿quién es él?". En los prompts de cada `ficha.md`, cambia "hermana gemela / mujer" por "hermano gemelo / hombre" y "feminizar" por "masculinizar" (barba, mandíbula más marcada, pelo corto).

> **Antes de empezar:** pide permiso a tus amigos para usar sus fotos y nunca subas sus fotos reales a un repositorio público. Este repo ya ignora `friends-amigos/*/fuentes/` en Git.

---

## Lo que hay en el repo

```
friends-amigos/
  amiga-1/ … amiga-7/   una carpeta por amigo (agrega o borra las que necesites)
    ficha.md            ficha del personaje + todos los prompts listos para copiar
    fuentes/            fotos reales que te manda el amigo (NO se suben a Git)
    versiones/          intentos del retrato maestro
    maestro.png         el retrato aprobado: la "fuente de verdad" de su cara
    tinder-chinder/     las 3 fotos finales del perfil: 1_cita, 2_hobby, 3_instagram
  novio-groom/          lo mismo + tinder-chinder/4_revelacion.png (la foto final)
app/
  config.js             ← EL ÚNICO ARCHIVO QUE EDITAS: idioma, nombres, bios, retos, rondas
  config.en.js          el mismo ejemplo en inglés
  index.html            la app (no hace falta tocarla)
  exportar_fotos.py     pasa las fotos de friends-amigos/*/tinder-chinder a la app, livianas para el celular
  fotos/, mini.js       generados por exportar_fotos.py
scripts/
  generar_foto.sh       opcional: genera imágenes con Codex CLI en vez de a mano
```

La plantilla funciona apenas la descargas: trae 7 amigas de ejemplo y un novio con fotos de relleno, salvo `amiga-3`, que trae una foto real generada con IA (de nuestra despedida) para que veas el resultado que buscas. Ábrela, juega y después reemplaza todo por tu grupo.

---

## Paso a paso

### 0. Descarga y prueba la plantilla (5 min)
```bash
git clone https://github.com/fpheise/despedida-soltero-stag-party.git mi-despedida && cd mi-despedida
cd app && python3 -m http.server 8000
```
Abre http://localhost:8000/?prueba=1 en el navegador. Con `?prueba=1` está todo desbloqueado y no se guarda nada.

### 1. Arma las carpetas (10 min)
- Una carpeta por amigo dentro de `friends-amigos/`, con un nombre corto sin espacios (`amiga-1`, `juanita`…). Copia una carpeta existente para tener la `ficha.md`.
- La del novio se llama siempre **`novio-groom`**.
- ¿Son 5 amigos? Borra las carpetas que sobran. ¿Son 12? Copia más.

### 2. Pide las fotos (1 día)
A cada amigo, en privado: **3 o 4 fotos** (de frente con buena luz y sin lentes, de perfil a 3/4, sonriendo, de cuerpo entero). Van en `friends-amigos/<id>/fuentes/`. Del novio, también una foto con la novia o de la propuesta para la revelación final.

### 3. Completa cada `ficha.md` (15 min por amigo)
Quién es, su personalidad, hobbies, mañas y fotos de su Instagram que se puedan recrear. Define para cada versión femenina un **nombre, una edad, un pelo distinto y un estilo**. Si no lo haces, la IA las deja a todas con la misma cara genérica.

### 4. Genera las imágenes (lo más largo: 1 a 2 horas)
Usa ChatGPT o Gemini, o Codex CLI con `scripts/generar_foto.sh`. Los prompts están listos en cada `ficha.md`.

1. **Ficha técnica del rostro:** chat nuevo con las fotos adjuntas, todavía sin generar imágenes.
2. **Retrato maestro:** "crea a su hermana gemela". Repite hasta que te guste y guárdalo como `maestro.png`.
3. **Las 3 fotos del perfil, adjuntando siempre el `maestro.png`:**
   - `tinder-chinder/1_cita.png`: atractiva y segura.
   - `tinder-chinder/2_hobby.png`: su hobby o su sello de personalidad.
   - `tinder-chinder/3_instagram.png`: recrea una foto real de su Instagram.
4. **Del novio, además:** `tinder-chinder/4_revelacion.png`.

**Reglas que aprendimos a la mala:**
- **Un chat nuevo por amigo.** Nunca subas fotos de dos amigos en la misma conversación, porque las caras se mezclan.
- **Genera siempre desde el maestro**, nunca editando la última foto. Cada edición encadenada desvía la cara.
- Si después de 2 o 3 correcciones la cara sigue desviándose, abre un chat nuevo con el maestro y la ficha.
- Formato **vertical 3:4**, ojos visibles y cara despejada.
- Gemini suele conservar mejor la identidad. ChatGPT tiende a "embellecer" y a cambiar más la cara. ChatGPT sirve también para escribir las bios.

### 5. Escribe los perfiles en `app/config.js` (30 min)
Cada perfil tiene nombre, edad, el **apodo del amigo real** (la respuesta correcta), bio, 4 intereses, una red flag y el **reto** del cupón de cita. Ahí también configuras:
- el **nombre de la app**: apodo del novio + "nder", por ejemplo Chino → *chinder*;
- las **rondas**, que tienen que sumar la cantidad de perfiles;
- el **texto de la revelación final**.

Si algo no cuadra, la app te avisa en pantalla qué corregir.

### 6. Exporta las fotos (1 min)
Desde la carpeta principal del proyecto (`mi-despedida/`, no desde `app/`):
```bash
pip3 install pillow          # una sola vez
python3 app/exportar_fotos.py
```
Las convierte a WebP de 900 px, unas 120 KB cada una, para que carguen rápido con mala señal. También genera las miniaturas borrosas que se ven mientras cargan. Si falta una foto o sobra una, te dice cuál.

### 7. Pruébala en tu celular (con amigos que no sean el novio)
Recarga http://localhost:8000/?prueba=1, o mejor publícala (paso 8) y que 2 o 3 amigos la prueben en iPhone y Android con `?prueba=1`.

### 8. Publícala (5 min, gratis)
Con [Vercel](https://vercel.com) (cuenta gratis):
```bash
cd app && npx vercel deploy --prod
```
Te entrega un link del tipo `https://tu-proyecto.vercel.app`. Si después cambias fotos, vuelve a exportar y a publicar: los celulares que ya abrieron la app pueden tardar hasta 1 hora en ver las fotos nuevas (caché). Sirve cualquier hosting estático: Netlify, GitHub Pages, etc. Es solo la carpeta `app/`.

> No le mandes el HTML suelto por WhatsApp: la vista previa de iOS no corre JavaScript. Siempre manda un link.

### Herramientas de IA: cada uno usa sus propias cuentas
Este repo **no trae ninguna clave, token ni cuenta**. Nada se conecta solo a ningún servicio. Para generar las imágenes, cada persona usa sus propias cuentas:

| Herramienta | Para qué | Cómo se conecta |
|---|---|---|
| ChatGPT o Gemini (web) | Fichas, retrato maestro, fotos y bios, a mano | Tu cuenta, en el navegador |
| Codex CLI (opcional) | `scripts/generar_foto.sh` genera las fotos desde la terminal | `codex login` con **tu** cuenta de ChatGPT (necesita generación de imágenes) |
| Antigravity, `agy` (opcional) | Segunda opinión: criticar prompts y validar que la cara no se desvió | Inicia sesión con **tu** cuenta de Google |
| Claude Code (opcional) | Orquestar todo: completar fichas, editar `config.js`, correr los scripts, probar la app y publicarla | Tu cuenta de Claude |

Instala cada herramienta **solo desde su documentación oficial**. Si una página, un video o una IA te pide "copiar este comando en tu terminal para verificar", no lo hagas: es una estafa común (ClickFix).

Si alguna herramienta te pide una API key, guárdala en un archivo `.env`, que este repo ya ignora en Git. **Nunca** la pegues dentro de un script ni de `config.js`.

Un flujo que nos funcionó con Claude Code:
1. Claude escribe el prompt de cada foto a partir de la `ficha.md`.
2. Codex y agy lo critican en paralelo y Claude lo corrige.
3. Codex genera la foto con `generar_foto.sh`, una por amigo.
4. Claude y agy revisan la foto contra el `maestro.png`.

---

## El día de la despedida

| Qué | Cómo |
|---|---|
| Link para el novio | `https://tu-proyecto.vercel.app`, **sin** `?prueba=1`. Que lo abra en Chrome o Safari, no dentro de WhatsApp. |
| Link de prueba para los amigos | `https://tu-proyecto.vercel.app/?prueba=1`: todo desbloqueado y no se guarda nada. |
| Desbloquear la siguiente ronda | **Opción A, en su celular:** mantén apretado el logo **3 segundos**, se abre el panel secreto y tocas "Desbloquear ronda 2". **Opción B, a distancia:** en `config.js` sube `rondaMinima` a 2, vuelve a publicar y el novio recarga: parte con esa ronda desbloqueada. Con `guardarPartida: true` además conserva lo que ya jugó. |
| Se equivocó de botón | Tiene un botón para volver atrás. El panel también tiene "Deshacer última decisión". |
| Cobrar cupones | 🎟️ arriba a la derecha. Se marcan como cobrados en su celular. |

**Ojo:** por defecto, abrir o recargar la página reinicia el juego con un orden nuevo, para volver a jugar o mostrárselo a otros. Si juegan por rondas durante varios días, pon `guardarPartida: true` en `config.js`: la partida queda guardada en el navegador del celular del novio (en otro navegador u otro celular parte de cero, con las rondas ya desbloqueadas a distancia). Sin eso, cuidado: el iPhone a veces recarga solo las pestañas que llevan rato en segundo plano.

## Lo que aprendimos probando con amigos reales
- **Por hábito de Instagram, la gente desliza para cambiar de foto.** Por eso hay un tutorial al inicio y hay que arrastrar la tarjeta más de un tercio de la pantalla para decidir.
- **Casi nadie abre el perfil completo** si no hay un botón visible. Por eso existe "Ver perfil completo ⌄".
- **Se equivocan de botón.** Por eso se puede deshacer, y la adivinanza se confirma con un segundo toque.
- **Hay que probar en Android y en iPhone antes del día:** en Android, una tarjeta lanzada fuera de la pantalla descuadraba la vista, y ya está corregido.

---

Proyecto hecho entre amigos, sin relación con Tinder ni con Match Group. Licencia MIT.
