// ════════════════════════════════════════════════════════════════════
//  CHINDER SETUP (English): the ONLY text file you need to edit.
//  To use it:  cp app/config.en.js app/config.js   (it replaces the Spanish example)
//  Mind the quotes: if a text has an apostrophe, write it as \'  (e.g. 'don\'t').
// ════════════════════════════════════════════════════════════════════
const CONFIG = {
  // App language: 'en' (English) or 'es' (Spanish).
  idioma: 'en',

  // 'soltero' (stag / bachelor party): the groom's friends show up as girls.
  // 'soltera' (hen / bachelorette party): the bride's friends show up as guys.
  // (At a bachelorette party, the bride's folder and id are still called 'novio-groom'.)
  fiesta: 'soltero',

  // App name (logo and title). Tip: the groom's nickname + "nder". Mike → mikender, Tom → tomnder.
  nombreApp: 'chinder',

  // When coupons can be redeemed: "Redeem it whenever <friend> wants, ___."
  cuando: 'during the weekend',

  // How many profiles unlock in each round. Must add up to the number of profiles (groom included).
  // E.g. 8 profiles: [3, 3, 2]. 6 profiles: [2, 2, 2]. All at once: [8].
  rondas: [3, 3, 2],

  // Remote unlock: raise it to 2 (or 3), publish again, and when the groom reloads he starts with that round unlocked.
  // You can also unlock from the secret panel (press and hold the logo for 3 seconds on the groom's phone).
  rondaMinima: 1,

  // false: every time the page is opened or reloaded, the game starts over with the girls in a new order (the groom always last).
  //        Handy for playing again or showing it to others.
  // true:  the game is saved on the groom's phone and reloading doesn't restart it. Use it if you play in rounds over several days.
  guardarPartida: false,

  // Final reveal text, when the groom finds out the last profile is him.
  revelacion: 'Sophie, the engaged lawyer who loves to dance, is you. Every girl on Chinder is one of your friends. 🫶',

  // ── PROFILES ──
  // id:        the folder name inside friends-amigos/ (photos are read from friends-amigos/<id>/tinder-chinder/). The groom is ALWAYS id 'novio-groom'.
  // nombre:    name of the female version.   edad: age (number).
  // amigo:     what everyone calls the real friend (the right answer to "who is she?"). No duplicates.
  // bio:       3 or 4 flirty, funny lines based on his real personality. Use <br> for line breaks.
  // intereses: 4 chips with emoji.
  // red:       her red flag, in one line.
  // reto:      the DATE coupon, redeemed if the groom swipes right. If he swipes left, the coupon is a punishment the friend picks.
  // dist:      (optional) replaces "📍 less than 6 feet away".
  // List order doesn't matter: profiles are shuffled and the groom always comes last.
  perfiles: [
    {id:'amiga-1', nombre:'Valerie', edad:30, amigo:'Friend 1',
      bio:'Engineer by day, living-room DJ by night. Talk Excel to me and I\'m yours; talk crypto and I\'m gone. Looking for someone who can survive my 4-hour playlists.',
      intereses:['🎧 Techno','📊 Excel','🍕 3 AM pizza','🐈 Cats'],
      red:'I\'ll send you a slide deck explaining why we\'re fighting.',
      reto:'Valerie picks a song and you have 30 seconds to dance to it together. First one to laugh drinks.'},
    {id:'amiga-2', nombre:'Camille', edad:31, amigo:'Friend 2',
      bio:'Marathoner, early bird and worryingly competitive. My idea of chilling is a 10-mile run. Beat me at anything and I\'ll marry you.',
      intereses:['🏃‍♀️ Marathons','⛰️ Hiking','🥑 Avocado','⌚ My Garmin'],
      red:'My ideal first date starts at 6 AM in running shoes.',
      reto:'20 synchronized squats while looking into each other\'s eyes. First one out of sync drinks.'},
    {id:'amiga-3', nombre:'Isabel', edad:30, amigo:'Friend 3',
      bio:'Artist, beach girl and a little bit of a witch. I\'ll read your tarot on the first date and won\'t tell you what came up. Whatever new thing you suggest, I\'ve already done it.',
      intereses:['🎸 Guitar','🌊 Surf','🔮 Tarot','✍️ Poetry'],
      red:'I wrote you a poem on day one.',
      reto:'Isabel improvises a verse about you and you finish it with a rhyme. If you can\'t, you both drink.'},
    {id:'amiga-4', nombre:'Antonia', edad:31, amigo:'Friend 4',
      bio:'Traveler, free spirit and homebody all at once. I listen to you… and sadly, I judge you. Just as happy with a beer in the park as at a fancy dinner.',
      intereses:['🎒 Backpacking','🍺 Beer in the park','🍽️ Fancy dinners','🧭 Always further'],
      red:'I\'ll look you up and down and you\'ll never know if you passed.',
      reto:'Antonia stares at you for 10 seconds in silence, judging you. If you laugh, you drink.'},
    {id:'amiga-5', nombre:'Florence', edad:30, amigo:'Friend 5',
      bio:'Easy going girl<br>Margarita lover<br>One more round?',
      intereses:['✈️ Travel','🕶️ Sunglasses','🍸 Margaritas','🌈 Nightlife'],
      red:'My passport has more stamps than your dating history.',
      reto:'Florence asks you 3 awkward questions in 30 seconds. Drink once for every one you dodge.'},
    {id:'amiga-6', nombre:'Martina', edad:31, amigo:'Friend 6',
      bio:'Mysterious, moody and eloquent. A long trail of broken hearts: looking for someone who makes me feel something again… or at least surprises me.',
      intereses:['🍷 Red wine','🐕 My 2 dogs','🎵 Music','📚 Books'],
      red:'I reply with 7-minute voice notes.',
      reto:'Martina says something wise; you answer with a compliment in verse. If you stumble, you drink.'},
    {id:'amiga-7', nombre:'Josie', edad:30, amigo:'Friend 7',
      bio:'Independent, protective, with a spider-sense. I\'m not looking for someone to take care of me, I\'m looking for someone who gets me.',
      intereses:['🏋️ Gym','🍺 Beer','⚽ Football','🐶 Dogs'],
      red:'If I don\'t answer, I\'m at the gym… or ignoring you.',
      reto:'Each of you makes up a 5-second toast. The group picks the lamest one and the loser pours the next round.'},
    // THE GROOM: always id 'novio-groom' and always last. His folder also has photo 4_*: the final reveal photo.
    {id:'novio-groom', nombre:'Sophie', edad:30, amigo:'The Groom', dist:'📍 closer than you think',
      bio:'Lawyer and dancer. Not sure why I\'m on Chinder if I\'m engaged… must be looking for a part of myself.',
      intereses:['⚽ Football','🎮 Video games','💃 Dancing','🎤 Karaoke'],
      red:'I have more injuries than games played.',
      reto:'The whole group toasts to the groom 🥂'},
  ],
};
