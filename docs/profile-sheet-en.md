# Profile sheet: __FRIEND__

> English version of each friend's `ficha.md`. Copy it into every folder in `friends-amigos/` (you can replace `ficha.md` with it).
> Fill it in with what you know about your friend and his Instagram. It is the source of truth for his female version.
> **Golden rule:** one new AI chat per friend. Never upload photos of two friends in the same conversation, because the faces blend.

## 1. The real friend
- **What everyone calls him (goes in `amigo:` in config.js):**
- **Personality in 3 words:**
- **Job, hobbies, quirks, catchphrases:**
- **Build (slim, athletic, stocky…):**
- **Instagram photos you could recreate (place, pose, outfit):**

## 2. His female version
- **Name:**                         - **Age:**
- **Hair (color, length, texture):** different from the other girls, so they don't all end up with the same generic face
- **Style (sporty, artsy, traveler…):**
- **Vibe:**

## 3. Photos to ask him for (they go in `fuentes/`)
Front-facing in good light without glasses · three-quarter profile · smiling · full body.

## 4. Face sheet (step 1: ask the AI with the photos attached)
Prompt: *"I'm attaching photos of the same person. Don't generate images yet. Describe his face as a technical sheet for consistency: face shape and jawline, cheekbones, eyes (shape, color, spacing), eyebrows, nose, lips, smile, skin tone, moles or marks, hair color and texture."*

| Feature | Description |
|---|---|
| Face and jaw | |
| Cheekbones | |
| Eyes | |
| Eyebrows | |
| Nose | |
| Lips and smile | |
| Skin and marks | |

## 5. Master portrait prompt (step 2: copy and paste with the photos attached)
```
I'm attaching photos of the same person (a man). Create his TWIN SISTER: a [AGE]-year-old woman named [NAME]. She must be recognizable as his close relative, but unmistakably an attractive, feminine woman, not a man with long hair.

IDENTITY (keep): eye shape and color, eyebrow shape, overall nose shape, smile and teeth shape, overall face shape, skin tone. Anchor features: [PASTE THE FACE SHEET HERE].

FEMINIZE (required):
- 100% hairless face: no mustache, no stubble shadow.
- Smooth, glowing skin of a 30-year-old woman, no deep wrinkles or dark circles.
- Slimmer jaw and chin; slightly smaller nose (same shape); slightly fuller lips; no Adam's apple.
- Feminine, defined eyebrows keeping their shape; long eyelashes; natural makeup.
- Hair: [HAIR].

PHOTO: front-facing portrait, shoulders up, simple solid-color top, light neutral background, soft window light, realistic iPhone photo, no AI look.
```
Save the portrait you approve as `maestro.png` in this folder. Attempts go in `versiones/`.

## 6. The 3 profile photos (step 3: ALWAYS attach maestro.png)
Shared block for every photo:
```
Image 1 (maestro.png) is the ONLY identity source: same face, eyes, eyebrows, nose, lips, smile, hair and skin tone. Character: [NAME], [AGE] years old, [BUILD] build. Generate a new photo of her.
Scene: [SCENE].
Casual iPhone photo for a dating app, natural light, slightly imperfect, real skin texture, vertical 3:4. Eyes visible and face unobstructed. If full body, the person fills 70-80% of the frame height. Friendly, natural photo, no explicit content.
```
- `tinder-chinder/1_cita.png`: attractive, confident scene (date, party, beach). Scene:
- `tinder-chinder/2_hobby.png`: doing her hobby or showing her personality trademark. Scene:
- `tinder-chinder/3_instagram.png`: recreates a real photo from his Instagram. Attach that photo as image 2 and add: *"Image 2 is ONLY a scene reference (background, light, framing, pose). Completely replace the person with the woman from image 1; keep nothing of his face or masculine proportions."* Scene:

## If the face drifts
```
The face drifted from the reference. Fix only [the nose / the eyes / the jaw / the smile] so it matches the reference image exactly. Don't change anything else.
```
After 2 or 3 failed fixes, open a new chat with the master portrait and this sheet. Always generate from the master, never by editing the last photo.

**Bachelorette party?** Swap "a man / twin sister / woman / feminize" for "a woman / twin brother / man / masculinize" (beard, stronger jaw, short hair).
