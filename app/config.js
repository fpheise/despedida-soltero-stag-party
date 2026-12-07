// ════════════════════════════════════════════════════════════════════
//  CONFIGURACIÓN DE TU CHINDER: este es el ÚNICO archivo de texto que tienes que editar.
//  Ojo con las comillas: si un texto lleva un apóstrofo, escríbelo como \'  (ej: 'pa\' la casa').
// ════════════════════════════════════════════════════════════════════
const CONFIG = {
  // Idioma de la app: 'es' (español) o 'en' (inglés). Para inglés hay un ejemplo completo en config.en.js.
  idioma: 'es',

  // 'soltero': los amigos del novio aparecen como chicas.  'soltera': las amigas de la novia aparecen como chicos.
  // (En una despedida de soltera, la carpeta y el id de la protagonista igual se llaman 'novio-groom'.)
  fiesta: 'soltero',

  // Nombre de la app (logo y título). Truco: apodo del novio + "nder". Chino → chinder, Pato → patinder.
  nombreApp: 'chinder',

  // Cuándo se cobran los cupones: "Se cobra cuando <amigo> quiera ___".
  cuando: 'durante el finde',

  // Cuántos perfiles se desbloquean en cada ronda. Tiene que sumar la cantidad de perfiles (el novio incluido).
  // Ej. con 8 perfiles: [3, 3, 2]. Con 6: [2, 2, 2]. Si quieres todo de una: [8].
  rondas: [3, 3, 2],

  // Desbloqueo a distancia: súbelo a 2 (o 3), vuelve a publicar, y cuando el novio recargue parte con esa ronda desbloqueada.
  // También se puede desbloquear desde el panel secreto (mantener apretado el logo 3 segundos en el celular del novio).
  rondaMinima: 1,

  // false: cada vez que se abre o recarga la página, el juego parte de cero con las amigas en otro orden (el novio siempre al final).
  //        Sirve para volver a jugar o mostrárselo a otros.
  // true:  la partida queda guardada en el celular del novio y recargar no la reinicia. Úsalo si juegan por rondas durante varios días.
  guardarPartida: false,

  // Texto de la revelación final, cuando el novio descubre que el último perfil es él.
  revelacion: 'Sofía, la abogada bailarina comprometida, eres tú. Todas las chicas de Chinder son tus amigos. 🫶',

  // ── PERFILES ──
  // id:        el nombre de la carpeta en friends-amigos/ (las fotos se buscan en friends-amigos/<id>/tinder-chinder/). El novio SIEMPRE es id 'novio-groom'.
  // nombre:    nombre de la versión femenina.   edad: número.
  // amigo:     cómo le dicen al amigo real (es la respuesta correcta de "¿quién es ella?"). Que no se repitan.
  // bio:       3 o 4 frases coquetas y chistosas basadas en su personalidad real. Puedes usar <br> para saltos de línea.
  // intereses: 4 chips con emoji.
  // red:       su red flag, en una frase.
  // reto:      el cupón de CITA que se cobra si el novio le da like. Si le da ✕, el cupón es un castigo que elige el amigo.
  // dist:      (opcional) reemplaza el "📍 a menos de 2 metros de ti".
  // El orden de la lista no importa: se barajan al azar y el novio siempre sale al final.
  perfiles: [
    {id:'amiga-1', nombre:'Valentina', edad:30, amigo:'Amigo 1',
      bio:'Ingeniera de día, DJ de living de noche. Si me hablas de Excel me enamoro, si me hablas de cripto me voy. Busco a alguien que aguante mis playlists de 4 horas.',
      intereses:['🎧 Techno','📊 Excel','🍕 Pizza a las 3 AM','🐈 Gatos'],
      red:'Te voy a mandar un PowerPoint para explicarte por qué peleamos.',
      reto:'Valentina pone una canción y tienen 30 segundos para bailarla juntos. El que se ría primero, toma.'},
    {id:'amiga-2', nombre:'Camila', edad:31, amigo:'Amigo 2',
      bio:'Maratonista, madrugadora y competitiva a un nivel preocupante. Mi idea de relajo es un trote de 15K. Si me ganas en algo, me caso contigo.',
      intereses:['🏃‍♀️ Maratones','⛰️ Trekking','🥑 Palta','⌚ Mi reloj Garmin'],
      red:'Mi primera cita ideal empieza a las 6 de la mañana con zapatillas.',
      reto:'20 sentadillas sincronizadas mirándose a los ojos. El que se descoordine primero, toma.'},
    {id:'amiga-3', nombre:'Isidora', edad:30, amigo:'Amigo 3',
      bio:'Artista, playera y un poco bruja. Te leo el tarot en la primera cita y no te digo lo que salió. Lo que me quieras proponer como novedad, ya lo hice.',
      intereses:['🎸 Guitarra','🌊 Surf','🔮 Tarot','✍️ Poesía'],
      red:'El día uno ya te escribí un poema.',
      reto:'Isidora improvisa un verso sobre ti y tú rematas con una rima. Si no te sale, toman los dos.'},
    {id:'amiga-4', nombre:'Antonia', edad:31, amigo:'Amigo 4',
      bio:'Viajera, libre y casera a la vez. Te escucho… y lamentablemente te juzgo. Igual de feliz con una cerveza en la plaza que en una cena fancy.',
      intereses:['🎒 Mochilera','🍺 Cerveza en la plaza','🍽️ Cenas fancy','🧭 Siempre más allá'],
      red:'Te voy a mirar de arriba a abajo y no vas a saber si pasaste.',
      reto:'Antonia te mira 10 segundos en silencio, juzgándote. Si te ríes, tomas.'},
    {id:'amiga-5', nombre:'Florencia', edad:30, amigo:'Amigo 5',
      bio:'Easy going girl<br>Pisco sour lover<br>Vamos por una piscola',
      intereses:['✈️ Viajar','🕶️ Lentes de sol','🍸 Pisco sour','🌈 La marcha'],
      red:'Mi pasaporte tiene más timbres que tu lista de citas.',
      reto:'Florencia te hace 3 preguntas incómodas en 30 segundos. Por cada una que esquives, tomas.'},
    {id:'amiga-6', nombre:'Martina', edad:31, amigo:'Amigo 6',
      bio:'Misteriosa, temperamental y elocuente. Muchos corazones rotos en mi historial: busco a alguien que me haga sentir algo de nuevo… o que por lo menos me sorprenda.',
      intereses:['🍷 Vino tinto','🐕 Mis 2 perros','🎵 Música','📚 Libros'],
      red:'Te respondo con un audio de 7 minutos.',
      reto:'Martina te dice una frase sabia; tú le respondes con un piropo en verso. Si te trabas, tomas.'},
    {id:'amiga-7', nombre:'Josefa', edad:30, amigo:'Amigo 7',
      bio:'Autosuficiente, protectora y con sentido arácnido. No busco que me mantengan, busco quien me contenga.',
      intereses:['🏋️ Gym','🍺 Cerveza','⚽ Fútbol','🐶 Perros'],
      red:'Si no te contesto, estoy en el gym… o te estoy ignorando.',
      reto:'Cada uno inventa un brindis de 5 segundos. El grupo elige el más fome y el que pierde sirve la próxima ronda.'},
    // EL NOVIO: siempre id 'novio-groom' y siempre sale último. Su carpeta lleva además la foto 4_*: la de la revelación final.
    {id:'novio-groom', nombre:'Sofía', edad:30, amigo:'El Novio', dist:'📍 más cerca de lo que crees',
      bio:'Abogada y bailarina. No sé por qué estoy en Chinder si estoy comprometida… debo andar buscando una parte de mí misma.',
      intereses:['⚽ Fútbol','🎮 Videojuegos','💃 Bailar','🎤 Karaoke'],
      red:'Tengo más lesiones que pichangas jugadas.',
      reto:'Brindis de todo el grupo por el novio 🥂'},
  ],
};
