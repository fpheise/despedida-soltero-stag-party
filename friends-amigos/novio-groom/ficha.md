# Ficha de el novio

> **Esta es la carpeta del NOVIO.** Su perfil sale último. Además de las 3 fotos, va `tinder-chinder/4_revelacion.png`: la foto que aparece al final con "¡ERES TÚ! 💍" (idealmente una foto real o recreada del momento de la propuesta o de la pareja).

> Completa esta ficha con lo que sabes de tu amigo y su Instagram. Es la fuente de verdad para generar su versión femenina.
> **Regla de oro:** un chat nuevo de IA por amigo, y nunca subir fotos de dos amigos en la misma conversación (las caras se mezclan).

## 1. El amigo real
- **Cómo le dicen (va en `amigo:` de config.js):**
- **Personalidad en 3 palabras:**
- **Pega, hobbies, mañas, frases típicas:**
- **Contextura (delgado, atlético, robusto…):**
- **Fotos de su Instagram que se pueden recrear (lugar, pose, ropa):**

## 2. Su versión femenina
- **Nombre:**                         - **Edad:**
- **Pelo (color, largo, textura):** distinto al de las otras amigas, así no salen todas con la misma cara genérica
- **Estilo (deportista, artista, viajera…):**
- **Vibra:**

## 3. Fotos que hay que pedirle (van en `fuentes/`)
De frente con buena luz y sin lentes · de perfil a 3/4 · sonriendo · de cuerpo entero.

## 4. Ficha técnica del rostro (paso 1: pídesela a la IA con las fotos adjuntas)
Prompt: *"Te adjunto fotos de la misma persona. Todavía no generes imágenes. Describe su rostro como una ficha técnica para mantener consistencia: forma de cara y mandíbula, pómulos, ojos (forma, color, separación), cejas, nariz, labios, sonrisa, tono de piel, lunares o marcas, color y textura del pelo."*

| Rasgo | Descripción |
|---|---|
| Cara y mandíbula | |
| Pómulos | |
| Ojos | |
| Cejas | |
| Nariz | |
| Labios y sonrisa | |
| Piel y marcas | |

## 5. Prompt del retrato maestro (paso 2: copiar y pegar con las fotos adjuntas)
```
Te adjunto fotos de la misma persona (un hombre). Crea a su HERMANA GEMELA: una mujer de [EDAD] años llamada [NOMBRE]. Debe ser reconocible como familiar directa de él, pero inequívocamente una mujer atractiva y femenina, no un hombre con pelo largo.

IDENTIDAD (conservar): forma y color de ojos, forma de las cejas, forma general de la nariz, forma de la sonrisa y de los dientes, forma general de la cara, tono de piel. Rasgos ancla: [PEGA AQUÍ LA FICHA TÉCNICA].

FEMINIZAR (obligatorio):
- Rostro 100% lampiño: cero bigote, cero sombra de barba.
- Piel lisa y luminosa de mujer de 30, sin arrugas marcadas ni ojeras.
- Mandíbula y mentón más finos; nariz algo más pequeña (misma forma); labios un poco más llenos; cuello sin nuez.
- Cejas femeninas y definidas conservando su forma; pestañas largas; maquillaje natural.
- Pelo: [PELO].

FOTO: retrato de frente, de hombros hacia arriba, top simple de color sólido, fondo neutro claro, luz de ventana suave, foto realista de iPhone, sin efecto IA.
```
El retrato que apruebes se guarda como `maestro.png` en esta carpeta. Los intentos van a `versiones/`.

## 6. Las 3 fotos del perfil (paso 3: adjuntar SIEMPRE el maestro.png)
Bloque común para cada foto:
```
La imagen 1 (maestro.png) es la ÚNICA fuente de identidad: misma cara, ojos, cejas, nariz, labios, sonrisa, pelo y tono de piel. Personaje: [NOMBRE], [EDAD] años, contextura [CONTEXTURA]. Genera una foto nueva de ella.
Escena: [ESCENA].
Foto casual de iPhone para una app de citas, luz natural, un poco imperfecta, textura real de piel, vertical 3:4. Ojos visibles y cara despejada. Si es cuerpo entero, la persona ocupa el 70-80% del alto del cuadro. Foto simpática y natural, sin contenido explícito.
```
- `tinder-chinder/1_cita.png`: escena atractiva y segura (cita, fiesta, playa). Escena:
- `tinder-chinder/2_hobby.png`: haciendo su hobby o con su sello de personalidad. Escena:
- `tinder-chinder/3_instagram.png`: recrea una foto real de su Instagram. Adjunta esa foto como imagen 2 y agrega: *"La imagen 2 es SOLO referencia de escena (fondo, luz, encuadre, pose). Reemplaza completamente a la persona por la mujer de la imagen 1; no conserves nada de su cara ni de sus proporciones masculinas."* Escena:

## Si la cara se desvía
```
La cara se alejó de la referencia. Corrige solo [la nariz / los ojos / la mandíbula / la sonrisa] para que coincida exactamente con la imagen de referencia. No cambies nada más.
```
Después de 2 o 3 correcciones sin éxito, abre un chat nuevo con el maestro y esta ficha. Genera siempre desde el maestro, no editando la última foto.
