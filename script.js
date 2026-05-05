/* ===========================
   DEUTSCH FÜR DICH — script.js v2
   =========================== */

// ── VOCABULARY DATA ──────────────────────────────────────────────────────────
const vocab = [
  { de: 'Hallo',            id: 'Halo',                   t: 'greetings', d: 1, ex: 'Hallo! Wie geht es dir? — Halo! Apa kabarmu?' },
  { de: 'Guten Morgen',     id: 'Selamat Pagi',            t: 'greetings', d: 1, ex: 'Guten Morgen, Liebling! — Selamat pagi, Sayang!' },
  { de: 'Guten Tag',        id: 'Selamat Siang',           t: 'greetings', d: 1, ex: 'Guten Tag! — Selamat siang!' },
  { de: 'Guten Abend',      id: 'Selamat Malam',           t: 'greetings', d: 1, ex: 'Guten Abend! — Selamat malam!' },
  { de: 'Gute Nacht',       id: 'Selamat Tidur',           t: 'greetings', d: 1, ex: 'Gute Nacht und süße Träume! — Selamat tidur dan mimpi indah!' },
  { de: 'Auf Wiedersehen',  id: 'Sampai Jumpa',            t: 'greetings', d: 2, ex: 'Auf Wiedersehen! Tschüss! — Sampai jumpa!' },
  { de: 'Tschüss',          id: 'Dadah',                   t: 'greetings', d: 1, ex: 'Tschüss! Bis morgen! — Dadah! Sampai besok!' },
  { de: 'Danke',            id: 'Terima Kasih',            t: 'greetings', d: 1, ex: 'Danke schön! — Terima kasih banyak!' },
  { de: 'Bitte',            id: 'Tolong / Sama-sama',      t: 'greetings', d: 1, ex: 'Bitte sehr! — Sama-sama!' },
  { de: 'Entschuldigung',   id: 'Maaf / Permisi',          t: 'greetings', d: 2, ex: 'Bitte, wo ist die Toilette? — Permisi, di mana toilet?' },
  { de: 'Ja',               id: 'Ya',                      t: 'greetings', d: 1, ex: 'Ja, natürlich! — Ya, tentu saja!' },
  { de: 'Nein',             id: 'Tidak',                   t: 'greetings', d: 1, ex: 'Nein, danke. — Tidak, terima kasih.' },
  { de: 'Wie geht es dir?', id: 'Apa kabarmu?',            t: 'greetings', d: 2, ex: 'Wie geht es dir? Gut, danke! — Apa kabar? Baik, terima kasih!' },
  { de: 'Willkommen',       id: 'Selamat Datang',          t: 'greetings', d: 1, ex: 'Willkommen in Deutschland! — Selamat datang di Jerman!' },
  { de: 'Bis bald',         id: 'Sampai Nanti',            t: 'greetings', d: 1, ex: 'Bis bald, mein Freund! — Sampai nanti, temanku!' },
  { de: 'eins',   id: 'Satu',       t: 'numbers', d: 1, ex: 'Ich habe eins. — Saya punya satu.' },
  { de: 'zwei',   id: 'Dua',        t: 'numbers', d: 1, ex: 'Zwei Tassen Kaffee. — Dua cangkir kopi.' },
  { de: 'drei',   id: 'Tiga',       t: 'numbers', d: 1, ex: 'Drei Mal pro Woche. — Tiga kali seminggu.' },
  { de: 'vier',   id: 'Empat',      t: 'numbers', d: 1, ex: 'Vier Jahreszeiten. — Empat musim.' },
  { de: 'fünf',   id: 'Lima',       t: 'numbers', d: 1, ex: 'Fünf Sterne. — Lima bintang.' },
  { de: 'sechs',  id: 'Enam',       t: 'numbers', d: 1, ex: 'Sechs Monate. — Enam bulan.' },
  { de: 'sieben', id: 'Tujuh',      t: 'numbers', d: 1, ex: 'Sieben Tage. — Tujuh hari.' },
  { de: 'acht',   id: 'Delapan',    t: 'numbers', d: 1, ex: 'Acht Stunden Schlaf. — Delapan jam tidur.' },
  { de: 'neun',   id: 'Sembilan',   t: 'numbers', d: 1, ex: 'Neun Uhr morgens. — Jam sembilan pagi.' },
  { de: 'zehn',   id: 'Sepuluh',    t: 'numbers', d: 1, ex: 'Zehn Euro. — Sepuluh Euro.' },
  { de: 'zwanzig',id: 'Dua Puluh',  t: 'numbers', d: 2, ex: 'Zwanzig Minuten. — Dua puluh menit.' },
  { de: 'dreißig',id: 'Tiga Puluh', t: 'numbers', d: 2, ex: 'Dreißig Sekunden. — Tiga puluh detik.' },
  { de: 'hundert',id: 'Seratus',    t: 'numbers', d: 2, ex: 'Hundert Prozent! — Seratus persen!' },
  { de: 'tausend',id: 'Seribu',     t: 'numbers', d: 2, ex: 'Tausend Dank! — Terima kasih seribu kali!' },
  { de: 'rot',     id: 'Merah',        t: 'colors', d: 1, ex: 'Die Rose ist rot. — Mawar itu merah.' },
  { de: 'blau',    id: 'Biru',         t: 'colors', d: 1, ex: 'Der Himmel ist blau. — Langit itu biru.' },
  { de: 'grün',    id: 'Hijau',        t: 'colors', d: 1, ex: 'Das Gras ist grün. — Rumput itu hijau.' },
  { de: 'gelb',    id: 'Kuning',       t: 'colors', d: 1, ex: 'Die Sonne ist gelb. — Matahari itu kuning.' },
  { de: 'weiß',    id: 'Putih',        t: 'colors', d: 1, ex: 'Der Schnee ist weiß. — Salju itu putih.' },
  { de: 'schwarz', id: 'Hitam',        t: 'colors', d: 1, ex: 'Die Nacht ist schwarz. — Malam itu hitam.' },
  { de: 'rosa',    id: 'Merah Muda',   t: 'colors', d: 1, ex: 'Ein rosa Herz. — Sebuah hati merah muda.' },
  { de: 'lila',    id: 'Ungu',         t: 'colors', d: 1, ex: 'Meine Lieblingsfarbe ist lila. — Warna kesukaanku adalah ungu.' },
  { de: 'orange',  id: 'Oranye',       t: 'colors', d: 1, ex: 'Eine orange Katze. — Seekor kucing oranye.' },
  { de: 'braun',   id: 'Coklat',       t: 'colors', d: 1, ex: 'Braune Augen. — Mata coklat.' },
  { de: 'grau',    id: 'Abu-abu',      t: 'colors', d: 1, ex: 'Graue Wolken. — Awan abu-abu.' },
  { de: 'das Brot',       id: 'Roti',        t: 'food', a: 'das', d: 1, ex: 'Ich esse Brot zum Frühstück. — Saya makan roti saat sarapan.' },
  { de: 'die Milch',      id: 'Susu',        t: 'food', a: 'die', d: 1, ex: 'Ich trinke Milch. — Saya minum susu.' },
  { de: 'das Wasser',     id: 'Air',         t: 'food', a: 'das', d: 1, ex: 'Ein Glas Wasser bitte. — Segelas air tolong.' },
  { de: 'der Kaffee',     id: 'Kopi',        t: 'food', a: 'der', d: 1, ex: 'Ich mag Kaffee. — Saya suka kopi.' },
  { de: 'der Tee',        id: 'Teh',         t: 'food', a: 'der', d: 1, ex: 'Einen Tee mit Milch. — Teh dengan susu.' },
  { de: 'der Apfel',      id: 'Apel',        t: 'food', a: 'der', d: 2, ex: 'Ein Apfel pro Tag. — Satu apel per hari.' },
  { de: 'das Ei',         id: 'Telur',       t: 'food', a: 'das', d: 1, ex: 'Zwei Eier bitte. — Dua telur tolong.' },
  { de: 'der Fisch',      id: 'Ikan',        t: 'food', a: 'der', d: 1, ex: 'Ich esse gern Fisch. — Saya suka makan ikan.' },
  { de: 'der Kuchen',     id: 'Kue',         t: 'food', a: 'der', d: 1, ex: 'Der Kuchen ist süß. — Kuenya manis.' },
  { de: 'die Suppe',      id: 'Sup',         t: 'food', a: 'die', d: 1, ex: 'Die Suppe ist heiß. — Supnya panas.' },
  { de: 'die Banane',     id: 'Pisang',      t: 'food', a: 'die', d: 1, ex: 'Ich esse eine Banane. — Saya makan pisang.' },
  { de: 'die Schokolade', id: 'Coklat',      t: 'food', a: 'die', d: 1, ex: 'Ich liebe Schokolade. — Saya suka coklat.' },
  { de: 'das Buch',       id: 'Buku',        t: 'daily', a: 'das', d: 1, ex: 'Ich lese ein Buch. — Saya membaca buku.' },
  { de: 'die Schule',     id: 'Sekolah',     t: 'daily', a: 'die', d: 1, ex: 'Ich gehe zur Schule. — Saya pergi ke sekolah.' },
  { de: 'das Haus',       id: 'Rumah',       t: 'daily', a: 'das', d: 1, ex: 'Das ist mein Haus. — Itu adalah rumahku.' },
  { de: 'der Tag',        id: 'Hari',        t: 'daily', a: 'der', d: 1, ex: 'Einen schönen Tag! — Semoga harimu menyenangkan!' },
  { de: 'die Nacht',      id: 'Malam',       t: 'daily', a: 'die', d: 1, ex: 'Die Nacht ist schön. — Malamnya indah.' },
  { de: 'die Zeit',       id: 'Waktu',       t: 'daily', a: 'die', d: 2, ex: 'Keine Zeit! — Tidak ada waktu!' },
  { de: 'der Freund',     id: 'Teman (Laki)', t: 'daily', a: 'der', d: 2, ex: 'Er ist mein bester Freund. — Dia teman terbaikku.' },
  { de: 'die Freundin',   id: 'Pacar/Teman (Perempuan)', t: 'daily', a: 'die', d: 2, ex: 'Du bist meine Freundin. — Kamu adalah pacarku.' },
  { de: 'das Auto',       id: 'Mobil',       t: 'daily', a: 'das', d: 1, ex: 'Das Auto ist schnell. — Mobilnya cepat.' },
  { de: 'der Zug',        id: 'Kereta',      t: 'daily', a: 'der', d: 1, ex: 'Der Zug kommt pünktlich. — Keretanya tepat waktu.' },
  { de: 'die Musik',      id: 'Musik',       t: 'daily', a: 'die', d: 1, ex: 'Ich höre Musik. — Saya mendengarkan musik.' },
  { de: 'das Geld',       id: 'Uang',        t: 'daily', a: 'das', d: 1, ex: 'Ich habe kein Geld. — Saya tidak punya uang.' },
  { de: 'die Stadt',      id: 'Kota',        t: 'daily', a: 'die', d: 1, ex: 'Die Stadt ist groß. — Kotanya besar.' },
  { de: 'der Hund',       id: 'Anjing',      t: 'daily', a: 'der', d: 1, ex: 'Mein Hund heißt Max. — Anjingku bernama Max.' },
  { de: 'die Katze',      id: 'Kucing',      t: 'daily', a: 'die', d: 1, ex: 'Die Katze schläft. — Kucingnya tidur.' },
  { de: 'das Kind',       id: 'Anak',        t: 'daily', a: 'das', d: 1, ex: 'Das Kind lacht. — Anaknya tertawa.' },
  { de: 'die Familie',    id: 'Keluarga',    t: 'daily', a: 'die', d: 1, ex: 'Meine Familie ist groß. — Keluargaku besar.' },
  { de: 'die Liebe',       id: 'Cinta',               t: 'love', a: 'die', d: 1, ex: 'Die Liebe ist wunderbar! — Cinta itu luar biasa!' },
  { de: 'schön',           id: 'Cantik/Indah',         t: 'love',           d: 1, ex: 'Du bist sehr schön! — Kamu sangat cantik!' },
  { de: 'Ich liebe dich', id: 'Aku mencintaimu',       t: 'love',           d: 1, ex: 'Ich liebe dich von ganzem Herzen. — Aku mencintaimu sepenuh hati.' },
  { de: 'Ich vermisse dich', id: 'Aku merindukanmu',   t: 'love',           d: 2, ex: 'Ich vermisse dich so sehr. — Aku sangat merindukanmu.' },
  { de: 'das Herz',        id: 'Hati/Jantung',         t: 'love', a: 'das', d: 1, ex: 'Du hast mein Herz. — Kamu memiliki hatiku.' },
  { de: 'glücklich',       id: 'Bahagia',              t: 'love',           d: 1, ex: 'Ich bin so glücklich. — Aku sangat bahagia.' },
  { de: 'zusammen',        id: 'Bersama',              t: 'love',           d: 1, ex: 'Zusammen sind wir stark. — Bersama kita kuat.' },
  { de: 'groß',        id: 'Besar/Tinggi',   t: 'adjectives', d: 1, ex: 'Das Haus ist groß. — Rumah itu besar.' },
  { de: 'klein',       id: 'Kecil/Pendek',   t: 'adjectives', d: 1, ex: 'Die Katze ist klein. — Kucingnya kecil.' },
  { de: 'alt',         id: 'Tua/Lama',       t: 'adjectives', d: 1, ex: 'Er ist alt und weise. — Dia tua dan bijaksana.' },
  { de: 'jung',        id: 'Muda',           t: 'adjectives', d: 1, ex: 'Sie ist sehr jung. — Dia sangat muda.' },
  { de: 'schnell',     id: 'Cepat',          t: 'adjectives', d: 1, ex: 'Das Auto ist sehr schnell. — Mobilnya sangat cepat.' },
  { de: 'langsam',     id: 'Lambat',         t: 'adjectives', d: 1, ex: 'Sprich langsamer. — Bicaralah lebih lambat.' },
  { de: 'gut',         id: 'Baik/Bagus',     t: 'adjectives', d: 1, ex: 'Das ist sehr gut! — Itu sangat bagus!' },
  { de: 'schlecht',    id: 'Buruk/Jelek',    t: 'adjectives', d: 1, ex: 'Das Wetter ist schlecht. — Cuacanya buruk.' },
  { de: 'heiß',        id: 'Panas',          t: 'adjectives', d: 1, ex: 'Es ist sehr heiß. — Sangat panas.' },
  { de: 'kalt',        id: 'Dingin',         t: 'adjectives', d: 1, ex: 'Das Wasser ist kalt. — Airnya dingin.' },
  { de: 'lecker',      id: 'Enak/Lezat',     t: 'adjectives', d: 1, ex: 'Das Essen ist lecker! — Makanannya enak!' },
  { de: 'interessant', id: 'Menarik',        t: 'adjectives', d: 2, ex: 'Das Buch ist sehr interessant. — Bukunya sangat menarik.' },
  { de: 'essen',    id: 'Makan',          t: 'verbs', d: 2, ex: 'Ich esse gern Pizza. — Saya suka makan pizza.' },
  { de: 'trinken',  id: 'Minum',          t: 'verbs', d: 2, ex: 'Ich trinke Wasser. — Saya minum air.' },
  { de: 'schlafen', id: 'Tidur',          t: 'verbs', d: 2, ex: 'Ich schlafe acht Stunden. — Saya tidur delapan jam.' },
  { de: 'lernen',   id: 'Belajar',        t: 'verbs', d: 1, ex: 'Ich lerne Deutsch. — Saya belajar Bahasa Jerman.' },
  { de: 'spielen',  id: 'Bermain',        t: 'verbs', d: 1, ex: 'Kinder spielen gern. — Anak-anak suka bermain.' },
  { de: 'arbeiten', id: 'Bekerja',        t: 'verbs', d: 2, ex: 'Ich arbeite von zu Hause. — Saya bekerja dari rumah.' },
  { de: 'gehen',    id: 'Pergi/Berjalan', t: 'verbs', d: 1, ex: 'Ich gehe zur Schule. — Saya pergi ke sekolah.' },
  { de: 'kommen',   id: 'Datang',         t: 'verbs', d: 1, ex: 'Woher kommst du? — Dari mana kamu?' },
  { de: 'sehen',    id: 'Melihat',        t: 'verbs', d: 1, ex: 'Ich sehe dich. — Aku melihatmu.' },
  { de: 'hören',    id: 'Mendengar',      t: 'verbs', d: 1, ex: 'Ich höre Musik. — Saya mendengarkan musik.' },
  { de: 'lesen',    id: 'Membaca',        t: 'verbs', d: 2, ex: 'Ich lese jeden Tag. — Saya membaca setiap hari.' },
  { de: 'schreiben',id: 'Menulis',        t: 'verbs', d: 2, ex: 'Ich schreibe einen Brief. — Saya menulis surat.' },
  { de: 'sprechen', id: 'Berbicara',      t: 'verbs', d: 2, ex: 'Kannst du Deutsch sprechen? — Bisakah kamu berbicara Bahasa Jerman?' },
  { de: 'verstehen',id: 'Memahami',       t: 'verbs', d: 2, ex: 'Ich verstehe nicht. — Saya tidak mengerti.' },
];

const topics = [
  { key: 'all',        lbl: 'Semua',       emoji: '✨' },
  { key: 'greetings',  lbl: 'Salam',       emoji: '👋' },
  { key: 'numbers',    lbl: 'Angka',       emoji: '🔢' },
  { key: 'colors',     lbl: 'Warna',       emoji: '🎨' },
  { key: 'food',       lbl: 'Makanan',     emoji: '🍽️' },
  { key: 'daily',      lbl: 'Sehari-hari', emoji: '☀️' },
  { key: 'love',       lbl: 'Cinta',       emoji: '❤️' },
  { key: 'adjectives', lbl: 'Kata Sifat',  emoji: '🌈' },
  { key: 'verbs',      lbl: 'Kata Kerja',  emoji: '⚡' },
  { key: 'animals',    lbl: 'Hewan',       emoji: '🐾' },
  { key: 'body',       lbl: 'Tubuh',       emoji: '🫀' },
  { key: 'time',       lbl: 'Waktu',       emoji: '⏰' },
  { key: 'places',     lbl: 'Tempat',      emoji: '🏠' },
  { key: 'weather',    lbl: 'Cuaca',       emoji: '🌤️' },
  { key: 'family',     lbl: 'Keluarga',    emoji: '👨‍👩‍👧‍👦' },
];

// ── PRONOMEN DATA ─────────────────────────────────────────────────────────────
const pronounNom = [
  { de: 'ich',  id: 'saya', label: '1. tunggal', accent: '#5bc8fa',   form: 'bin' },
  { de: 'du',   id: 'kamu', label: '2. tunggal', accent: '#f987b8',   form: 'bist' },
  { de: 'er',   id: 'dia (L)', label: '3. tunggal (L)', accent: '#7edfa0', form: 'ist' },
  { de: 'sie',  id: 'dia (P)', label: '3. tunggal (P)', accent: '#c89ef5', form: 'ist' },
  { de: 'es',   id: 'itu',  label: '3. tunggal (N)', accent: '#f5c842',  form: 'ist' },
  { de: 'wir',  id: 'kami/kita', label: '1. jamak', accent: '#5bc8fa',  form: 'sind' },
  { de: 'ihr',  id: 'kalian', label: '2. jamak', accent: '#f987b8',    form: 'seid' },
  { de: 'Sie',  id: 'Anda (formal)', label: 'formal', accent: '#f5c842', form: 'sind' },
  { de: 'sie',  id: 'mereka', label: '3. jamak', accent: '#c89ef5',   form: 'sind' },
];

const pronounAkk = [
  { nom: 'ich', akk: 'mich' },
  { nom: 'du',  akk: 'dich' },
  { nom: 'er',  akk: 'ihn'  },
  { nom: 'sie', akk: 'sie'  },
  { nom: 'es',  akk: 'es'   },
  { nom: 'wir', akk: 'uns'  },
  { nom: 'ihr', akk: 'euch' },
  { nom: 'Sie', akk: 'Sie'  },
];

const pronounPoss = [
  { pron: 'ich',  masc: 'mein',   fem: 'meine',  neut: 'mein',   id: 'ku-' },
  { pron: 'du',   masc: 'dein',   fem: 'deine',  neut: 'dein',   id: 'mu-' },
  { pron: 'er',   masc: 'sein',   fem: 'seine',  neut: 'sein',   id: 'nya-' },
  { pron: 'sie',  masc: 'ihr',    fem: 'ihre',   neut: 'ihr',    id: 'nya-' },
  { pron: 'wir',  masc: 'unser',  fem: 'unsere', neut: 'unser',  id: 'kita/kami' },
  { pron: 'ihr',  masc: 'euer',   fem: 'eure',   neut: 'euer',   id: 'kalian' },
  { pron: 'Sie',  masc: 'Ihr',    fem: 'Ihre',   neut: 'Ihr',    id: 'Anda' },
];

const drillExercises = [
  { sentence: '___ bin Student.', answer: 'ich', hint: 'Saya = ?', context: 'Saya adalah mahasiswa.' },
  { sentence: '___ bist sehr schön.', answer: 'du', hint: 'Kamu = ?', context: 'Kamu sangat cantik.' },
  { sentence: '___ ist mein Freund.', answer: 'er', hint: 'Dia (laki-laki) = ?', context: 'Dia adalah temanku.' },
  { sentence: '___ ist nett.', answer: 'sie', hint: 'Dia (perempuan) = ?', context: 'Dia (perempuan) baik.' },
  { sentence: '___ sind Freunde.', answer: 'wir', hint: 'Kami = ?', context: 'Kami adalah teman.' },
  { sentence: '___ seid toll!', answer: 'ihr', hint: 'Kalian = ?', context: 'Kalian keren!' },
  { sentence: 'Ich liebe ___.', answer: 'dich', hint: 'Akkusativ dari "du"', context: 'Aku mencintaimu.' },
  { sentence: 'Er sieht ___.', answer: 'mich', hint: 'Akkusativ dari "ich"', context: 'Dia melihatku.' },
  { sentence: '___ Mutter ist nett.', answer: 'Meine', hint: 'Mein- (ich, feminin) = ?', context: 'Ibuku baik.' },
  { sentence: '___ Vater arbeitet.', answer: 'Mein', hint: 'Mein- (ich, maskulin) = ?', context: 'Ayahku bekerja.' },
  { sentence: 'Das ist ___ Buch.', answer: 'dein', hint: 'Dein- (du, netral) = ?', context: 'Itu adalah bukumu.' },
  { sentence: '___ Name ist Max.', answer: 'Sein', hint: 'Sein- (er, maskulin) = ?', context: 'Namanya Max.' },
  { sentence: 'Wir lieben ___.', answer: 'euch', hint: 'Akkusativ dari "ihr"', context: 'Kami mencintai kalian.' },
  { sentence: '___ sind in Deutschland.', answer: 'Sie', hint: 'Anda (formal, jamak) = ?', context: 'Anda berada di Jerman.' },
  { sentence: '___ heißt Anna.', answer: 'sie', hint: 'Dia (perempuan) = ?', context: 'Namanya Anna.' },
  { sentence: 'Ich sehe ___.', answer: 'ihn', hint: 'Akkusativ dari "er"', context: 'Aku melihat dia (laki-laki).' },
  { sentence: '___ haben Hunger.', answer: 'wir', hint: 'Kami = ?', context: 'Kami lapar.' },
  { sentence: 'Das ist ___ Haus.', answer: 'unser', hint: 'Milik kami (netral) = ?', context: 'Itu rumah kami.' },
];

const pronounSentences = [
  { de: 'Ich lerne Deutsch.', id: 'Saya sedang belajar Bahasa Jerman.' },
  { de: 'Du bist wunderschön.', id: 'Kamu sangat indah.' },
  { de: 'Er kommt aus Berlin.', id: 'Dia (laki) berasal dari Berlin.' },
  { de: 'Sie ist meine Freundin.', id: 'Dia adalah temanku (perempuan).' },
  { de: 'Es ist schön heute.', id: 'Hari ini indah.' },
  { de: 'Wir gehen zusammen.', id: 'Kami pergi bersama.' },
  { de: 'Ihr seid toll!', id: 'Kalian keren!' },
  { de: 'Sie sprechen Deutsch.', id: 'Mereka/Anda berbicara Bahasa Jerman.' },
  { de: 'Ich vermisse dich.', id: 'Aku merindukanmu.' },
  { de: 'Er liebt sie.', id: 'Dia (laki) mencintai dia (perempuan).' },
  { de: 'Wir verstehen uns.', id: 'Kami saling memahami.' },
  { de: 'Du machst mich glücklich.', id: 'Kamu membuatku bahagia.' },
  { de: 'Sein Name ist Thomas.', id: 'Namanya Thomas.' },
  { de: 'Ihr Haus ist groß.', id: 'Rumahnya besar.' },
  { de: 'Unser Hund heißt Max.', id: 'Anjing kami bernama Max.' },
  { de: 'Ich glaube dir.', id: 'Aku percaya padamu.' },
  { de: 'Siehst du mich?', id: 'Apakah kamu melihatku?' },
  { de: 'der Vogel', id: 'Burung', t: 'animals', a: 'der', d: 1, ex: 'Ein Vogel fliegt. — Seekor burung terbang.' },
  { de: 'das Pferd', id: 'Kuda', t: 'animals', a: 'das', d: 1, ex: 'Ich reite auf einem Pferd. — Saya menunggangi kuda.' },
  { de: 'tanzen', id: 'Menari', t: 'verbs', d: 1, ex: 'Ich tanze gern. — Saya suka menari.' },
  { de: 'singen', id: 'Bernyanyi', t: 'verbs', d: 1, ex: 'Der Vogel singt. — Burung itu bernyanyi.' },
  { de: 'laufen', id: 'Berlari', t: 'verbs', d: 1, ex: 'Ich laufe schnell. — Saya berlari cepat.' },
  { de: 'springen', id: 'Melompat', t: 'verbs', d: 1, ex: 'Das Kind springt. — Anak itu melompat.' },
  { de: 'schwimmen', id: 'Berenang', t: 'verbs', d: 2, ex: 'Ich schwimme im Meer. — Saya berenang di laut.' },
  { de: 'fahren', id: 'Mengendarai', t: 'verbs', d: 1, ex: 'Ich fahre Auto. — Saya mengendarai mobil.' },
  { de: 'fliegen', id: 'Terbang', t: 'verbs', d: 1, ex: 'Der Adler fliegt. — Elang itu terbang.' },
  { de: 'weinen', id: 'Menangis', t: 'verbs', d: 1, ex: 'Das Baby weint. — Bayi itu menangis.' },
  { de: 'lachen', id: 'Tertawa', t: 'verbs', d: 1, ex: 'Er lacht viel. — Dia banyak tertawa.' },
  { de: 'zeichnen', id: 'Menggambar', t: 'verbs', d: 2, ex: 'Ich zeichne ein Bild. — Saya menggambar gambar.' },
  { de: 'malen', id: 'Melukis', t: 'verbs', d: 1, ex: 'Sie malt ein Gemälde. — Dia melukis lukisan.' },
  { de: 'kochen', id: 'Memasak', t: 'verbs', d: 1, ex: 'Mutter kocht Essen. — Ibu memasak makanan.' },
  { de: 'backen', id: 'Memanggang', t: 'verbs', d: 1, ex: 'Ich backe Brot. — Saya memanggang roti.' },
  { de: 'waschen', id: 'Mencuci', t: 'verbs', d: 1, ex: 'Ich wasche meine Hände. — Saya mencuci tangan saya.' },
  { de: 'putzen', id: 'Membersihkan', t: 'verbs', d: 1, ex: 'Ich putze das Haus. — Saya membersihkan rumah.' },
  { de: 'kaufen', id: 'Membeli', t: 'verbs', d: 1, ex: 'Ich kaufe Äpfel. — Saya membeli apel.' },
  { de: 'verkaufen', id: 'Menjual', t: 'verbs', d: 2, ex: 'Wir verkaufen Gemüse. — Kami menjual sayuran.' },
  { de: 'geben', id: 'Memberikan', t: 'verbs', d: 1, ex: 'Ich gebe dir ein Geschenk. — Saya memberikan hadiah kepada kamu.' },
  { de: 'nehmen', id: 'Mengambil', t: 'verbs', d: 1, ex: 'Ich nehme einen Apfel. — Saya mengambil apel.' },
  { de: 'süß', id: 'Manis', t: 'adjectives', d: 1, ex: 'Der Zucker ist süß. — Gula itu manis.' },
  { de: 'bitter', id: 'Pahit', t: 'adjectives', d: 1, ex: 'Der Kaffee ist bitter. — Kopinya pahit.' },
  { de: 'sauer', id: 'Asam', t: 'adjectives', d: 1, ex: 'Die Zitrone ist sauer. — Lemonnya asam.' },
  { de: 'salzig', id: 'Asin', t: 'adjectives', d: 1, ex: 'Das Meer ist salzig. — Lautnya asin.' },
  { de: 'trocken', id: 'Kering', t: 'adjectives', d: 1, ex: 'Die Luft ist trocken. — Udaranya kering.' },
  { de: 'nass', id: 'Basah', t: 'adjectives', d: 1, ex: 'Das Wasser ist nass. — Airnya basah.' },
  { de: 'hart', id: 'Keras', t: 'adjectives', d: 1, ex: 'Der Stein ist hart. — Batuanya keras.' },
  { de: 'weich', id: 'Lembut', t: 'adjectives', d: 1, ex: 'Das Kissen ist weich. — Bantalnya lembut.' },
  { de: 'rau', id: 'Kasar', t: 'adjectives', d: 1, ex: 'Das Papier ist rau. — Kertasnya kasar.' },
  { de: 'glatt', id: 'Halus', t: 'adjectives', d: 1, ex: 'Die Haut ist glatt. — Kulitnya halus.' },
  { de: 'dünn', id: 'Tipis/Kurus', t: 'adjectives', d: 1, ex: 'Die Wand ist dünn. — Dindingnya tipis.' },
  { de: 'dick', id: 'Tebal/Gemuk', t: 'adjectives', d: 1, ex: 'Das Buch ist dick. — Bukunya tebal.' },
  { de: 'elf', id: 'Sebelas', t: 'numbers', d: 1, ex: 'Elf Uhr. — Jam sebelas.' },
  { de: 'zwölf', id: 'Dua belas', t: 'numbers', d: 1, ex: 'Zwölf Monate. — Dua belas bulan.' },
  { de: 'dreizehn', id: 'Tiga belas', t: 'numbers', d: 2, ex: 'Dreizehn Jahre. — Tiga belas tahun.' },
  { de: 'vierzehn', id: 'Empat belas', t: 'numbers', d: 2, ex: 'Vierzehn Tage. — Empat belas hari.' },
  { de: 'fünfzehn', id: 'Lima belas', t: 'numbers', d: 2, ex: 'Fünfzehn Minuten. — Lima belas menit.' },
  { de: 'sechzehn', id: 'Enam belas', t: 'numbers', d: 2, ex: 'Sechzehn Jahre. — Enam belas tahun.' },
  { de: 'siebzehn', id: 'Tujuh belas', t: 'numbers', d: 2, ex: 'Siebzehn Stunden. — Tujuh belas jam.' },
  { de: 'achtzehn', id: 'Delapan belas', t: 'numbers', d: 2, ex: 'Achtzehn Sekunden. — Delapan belas detik.' },
  { de: 'neunzehn', id: 'Sembilan belas', t: 'numbers', d: 2, ex: 'Neunzehn Euro. — Sembilan belas Euro.' },
  { de: 'vierzig', id: 'Empat puluh', t: 'numbers', d: 1, ex: 'Vierzig Grad. — Empat puluh derajat.' },
  { de: 'fünfzig', id: 'Lima puluh', t: 'numbers', d: 1, ex: 'Fünfzig Jahre. — Lima puluh tahun.' },
  { de: 'der Kopf', id: 'Kepala', t: 'body', a: 'der', d: 1, ex: 'Mein Kopf tut weh. — Kepalaku sakit.' },
  { de: 'die Augen', id: 'Mata', t: 'body', a: 'die', d: 1, ex: 'Meine Augen sind blau. — Mataku biru.' },
  { de: 'die Nase', id: 'Hidung', t: 'body', a: 'die', d: 1, ex: 'Die Nase ist groß. — Hidungnya besar.' },
  { de: 'das Ohr', id: 'Telinga', t: 'body', a: 'das', d: 1, ex: 'Das Ohr hört. — Telinganya mendengar.' },
  { de: 'der Mund', id: 'Mulut', t: 'body', a: 'der', d: 1, ex: 'Der Mund ist rot. — Mulutnya merah.' },
  { de: 'die Zunge', id: 'Lidah', t: 'body', a: 'die', d: 1, ex: 'Die Zunge schmeckt. — Lidah merasakan.' },
  { de: 'die Zähne', id: 'Gigi', t: 'body', a: 'die', d: 1, ex: 'Die Zähne sind weiß. — Giginya putih.' },
  { de: 'der Hals', id: 'Leher', t: 'body', a: 'der', d: 1, ex: 'Der Hals tut weh. — Lehernya sakit.' },
  { de: 'die Schulter', id: 'Bahu', t: 'body', a: 'die', d: 1, ex: 'Meine Schulter tut weh. — Bahuku sakit.' },
  { de: 'der Arm', id: 'Lengan', t: 'body', a: 'der', d: 1, ex: 'Der Arm ist stark. — Lengannya kuat.' },
  { de: 'der Ellenbogen', id: 'Siku', t: 'body', a: 'der', d: 2, ex: 'Der Ellenbogen tut weh. — Sikunya sakit.' },
  { de: 'die Hand', id: 'Tangan', t: 'body', a: 'die', d: 1, ex: 'Die Hand ist sauber. — Tangannya bersih.' },
  { de: 'der Montag', id: 'Senin', t: 'time', a: 'der', d: 1, ex: 'Montag ist der erste Tag. — Senin adalah hari pertama.' },
  { de: 'der Dienstag', id: 'Selasa', t: 'time', a: 'der', d: 1, ex: 'Am Dienstag arbeite ich. — Hari Selasa saya bekerja.' },
  { de: 'der Mittwoch', id: 'Rabu', t: 'time', a: 'der', d: 1, ex: 'Mittwoch ist Mitte der Woche. — Rabu adalah tengah minggu.' },
  { de: 'der Donnerstag', id: 'Kamis', t: 'time', a: 'der', d: 2, ex: 'Am Donnerstag gehe ich aus. — Hari Kamis saya keluar.' },
  { de: 'der Freitag', id: 'Jumat', t: 'time', a: 'der', d: 1, ex: 'Freitag ist fast Wochenende. — Jumat hampir akhir pekan.' },
  { de: 'der Samstag', id: 'Sabtu', t: 'time', a: 'der', d: 1, ex: 'Am Samstag schlafe ich lange. — Hari Sabtu saya tidur lama.' },
  { de: 'der Sonntag', id: 'Minggu', t: 'time', a: 'der', d: 1, ex: 'Am Sonntag besuche ich Familie. — Hari Minggu saya mengunjungi keluarga.' },
  { de: 'der Park', id: 'Taman', t: 'places', a: 'der', d: 1, ex: 'Ich gehe in den Park. — Saya pergi ke taman.' },
  { de: 'die Kirche', id: 'Gereja', t: 'places', a: 'die', d: 1, ex: 'Die Kirche ist alt. — Gerejanya tua.' },
  { de: 'das Krankenhaus', id: 'Rumah Sakit', t: 'places', a: 'das', d: 2, ex: 'Ich arbeite im Krankenhaus. — Saya bekerja di rumah sakit.' },
  { de: 'das Geschäft', id: 'Toko', t: 'places', a: 'das', d: 1, ex: 'Ich kaufe im Geschäft ein. — Saya berbelanja di toko.' },
  { de: 'das Restaurant', id: 'Restoran', t: 'places', a: 'das', d: 2, ex: 'Wir essen im Restaurant. — Kami makan di restoran.' },
  { de: 'das Kino', id: 'Bioskop', t: 'places', a: 'das', d: 1, ex: 'Gehen wir ins Kino? — Kita pergi ke bioskop?' },
  { de: 'die Bibliothek', id: 'Perpustakaan', t: 'places', a: 'die', d: 2, ex: 'Ich lese in der Bibliothek. — Saya membaca di perpustakaan.' },
  { de: 'der Bahnhof', id: 'Stasiun', t: 'places', a: 'der', d: 1, ex: 'Der Bahnhof ist groß. — Stasiunnya besar.' },
  { de: 'der Flughafen', id: 'Bandara', t: 'places', a: 'der', d: 2, ex: 'Der Flughafen ist weit weg. — Bandaranya jauh.' },
  { de: 'das Hotel', id: 'Hotel', t: 'places', a: 'das', d: 1, ex: 'Das Hotel ist komfortabel. — Hotelnya nyaman.' },
  { de: 'die Sonne', id: 'Matahari', t: 'weather', a: 'die', d: 1, ex: 'Die Sonne scheint. — Matahari bersinar.' },
  { de: 'der Mond', id: 'Bulan', t: 'weather', a: 'der', d: 1, ex: 'Der Mond ist hell. — Bulan itu terang.' },
  { de: 'der Stern', id: 'Bintang', t: 'weather', a: 'der', d: 1, ex: 'Der Stern scheint. — Bintang itu bersinar.' },
  { de: 'die Wolke', id: 'Awan', t: 'weather', a: 'die', d: 1, ex: 'Die Wolke ist weiß. — Awan itu putih.' },
  { de: 'der Regen', id: 'Hujan', t: 'weather', a: 'der', d: 1, ex: 'Es gibt Regen. — Ada hujan.' },
  { de: 'der Schnee', id: 'Salju', t: 'weather', a: 'der', d: 1, ex: 'Der Schnee ist kalt. — Salju itu dingin.' },
  { de: 'der Wind', id: 'Angin', t: 'weather', a: 'der', d: 1, ex: 'Der Wind bläst. — Angin bertiup.' },
  { de: 'das Hemd', id: 'Kemeja', t: 'daily', a: 'das', d: 1, ex: 'Das Hemd ist sauber. — Kemejanya bersih.' },
  { de: 'die Hose', id: 'Celana', t: 'daily', a: 'die', d: 1, ex: 'Die Hose ist blau. — Celananya biru.' },
  { de: 'das Kleid', id: 'Gaun/Dress', t: 'daily', a: 'das', d: 1, ex: 'Das Kleid ist schön. — Gaunnya indah.' },
  { de: 'der Mantel', id: 'Mantel', t: 'daily', a: 'der', d: 1, ex: 'Der Mantel ist warm. — Mantelnya hangat.' },
  { de: 'der Schal', id: 'Syal', t: 'daily', a: 'der', d: 1, ex: 'Der Schal ist rot. — Syalnya merah.' },
  { de: 'die Jacke', id: 'Jaket', t: 'daily', a: 'die', d: 1, ex: 'Die Jacke ist neu. — Jaketnya baru.' },
  { de: 'der Salat', id: 'Salad', t: 'food', a: 'der', d: 1, ex: 'Der Salat ist frisch. — Saladnya segar.' },
  { de: 'die Pasta', id: 'Pasta', t: 'food', a: 'die', d: 1, ex: 'Die Pasta ist lecker. — Pastanya enak.' },
  { de: 'die Pizza', id: 'Pizza', t: 'food', a: 'die', d: 1, ex: 'Die Pizza ist heiß. — Pizzanya panas.' },
  { de: 'der Käse', id: 'Keju', t: 'food', a: 'der', d: 1, ex: 'Der Käse ist gelb. — Kejunya kuning.' },
  { de: 'das Fleisch', id: 'Daging', t: 'food', a: 'das', d: 1, ex: 'Das Fleisch ist zart. — Dagingnya lembut.' },
  { de: 'traurig', id: 'Sedih', t: 'love', d: 1, ex: 'Ich bin traurig. — Saya sedih.' },
  { de: 'froh', id: 'Gembira', t: 'love', d: 1, ex: 'Ich bin froh. — Saya gembira.' },
];

// ── STATE ─────────────────────────────────────────────────────────────────────
let filtered = [...vocab], cur = 0, flipped = false;
let quizMode = 'de-id', quizVocab = [], qi = 0, qAnswered = false;
let qscore = 0, qstreak = 0, qtotal = 0, xp = 0;
let known = new Set();
let quizAnswered = new Set();
let speakTimer = null;
let drillIndex = 0, drillAnswered = false, drillCorrect = 0, drillTotal = 0;
let pronounMode = 'table';

// ── TABS ─────────────────────────────────────────────────────────────────────
function gotoTab(name, btn) {
  document.querySelectorAll('.tab-sec').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
  if (name === 'quiz')     initQuiz();
  if (name === 'progress') renderProgress();
  if (name === 'pronouns') renderPronouns();
}

// ── FLASHCARD CHIPS ──────────────────────────────────────────────────────────
function buildChips() {
  const r = document.getElementById('chip-row');
  topics.forEach(t => {
    const b = document.createElement('button');
    b.className = 'chip' + (t.key === 'all' ? ' on' : '');
    b.textContent = t.emoji + ' ' + t.lbl;
    b.onclick = () => filterT(t.key, b);
    r.appendChild(b);
  });
}

function filterT(k, btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
  btn.classList.add('on');
  filtered = k === 'all' ? [...vocab] : vocab.filter(v => v.t === k);
  cur = 0; flipped = false; updateCard();
}

// ── DIFFICULTY DOTS ──────────────────────────────────────────────────────────
function diffDots(d) {
  const colors = ['#7edfa0', '#f5c842', '#f987b8'];
  let h = '';
  for (let i = 0; i < 3; i++) {
    h += `<div class="diff-dot" style="background:${i < d ? colors[Math.min(d-1,2)] : 'rgba(255,255,255,0.1)'}"></div>`;
  }
  return h;
}

// ── UPDATE FLASHCARD ─────────────────────────────────────────────────────────
function updateCard() {
  const v = filtered[cur];
  const ci = document.getElementById('cinner');
  ci.classList.remove('flipped');
  flipped = false;

  setTimeout(() => {
    document.getElementById('cword').textContent   = v.de;
    document.getElementById('ctrans').textContent  = v.id;
    document.getElementById('carticle').textContent = v.a ? '(' + v.a + ')' : '';

    const badge = document.getElementById('carticle-badge');
    badge.className = 'art-badge';
    if (v.a) { badge.textContent = v.a; badge.classList.add(v.a); }
    else      { badge.style.display = 'none'; }

    const parts = v.ex.split('—');
    document.getElementById('cex').innerHTML =
      (parts[0]||'').trim() + '<br><em>' + (parts[1]||'').trim() + '</em>';
    document.getElementById('fdiff').innerHTML = diffDots(v.d||1);
  }, 120);

  const pct = Math.round(((cur+1)/filtered.length)*100);
  document.getElementById('pbar').style.width = pct + '%';
  document.getElementById('pbar-txt').textContent = 'Kartu ' + (cur+1) + ' dari ' + filtered.length;
  document.getElementById('s-learned').textContent = known.size;
  document.getElementById('s-xp').textContent = xp;
}

function flipCard() {
  document.getElementById('cinner').classList.toggle('flipped');
  flipped = !flipped;
}
function nextCard(e) { if(e) e.stopPropagation(); cur=(cur+1)%filtered.length; updateCard(); }
function prevCard(e) { if(e) e.stopPropagation(); cur=(cur-1+filtered.length)%filtered.length; updateCard(); }

function markKnow(yes) {
  const v = filtered[cur];
  if (yes) {
    if (!known.has(v.de)) {
      known.add(v.de); xp += 10;
      showToast('+10 XP! Kamu hafal "' + v.de + '" 🎉');
      if (known.size % 5 === 0) spawnConfetti();
    } else { showToast('Sudah dicatat! ✓'); }
  } else {
    known.delete(v.de); showToast('Akan diulang lagi 📖');
  }
  document.getElementById('s-learned').textContent = known.size;
  document.getElementById('s-xp').textContent = xp;
  setTimeout(() => nextCard(null), 400);
}

// ── SPEECH ───────────────────────────────────────────────────────────────────
function speak(text, lang) {
  if (!('speechSynthesis' in window)) { showToast('Browser tidak mendukung audio'); return; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang || 'de-DE'; u.rate = 0.82; u.pitch = 1.05;
  const ring = document.getElementById('sring');
  if (ring) { ring.classList.add('active'); setTimeout(()=>ring.classList.remove('active'), 1000); }
  window.speechSynthesis.speak(u);
}
function speakWord(e) { if(e) e.stopPropagation(); speak(filtered[cur].de, 'de-DE'); }
function speakExample(e) { if(e) e.stopPropagation(); speak(filtered[cur].ex.split('—')[0].trim(), 'de-DE'); }

// ── QUIZ ─────────────────────────────────────────────────────────────────────
function shuffle(a) {
  const b = [...a];
  for (let i=b.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [b[i],b[j]] = [b[j],b[i]];
  }
  return b;
}

function setMode(m, btn) {
  quizMode = m;
  document.querySelectorAll('.qm-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  initQuiz();
}

function initQuiz() { 
  quizVocab = shuffle(vocab.filter(v => !known.has(v.de) && !quizAnswered.has(v.de))); 
  if (quizVocab.length === 0) { 
    quizVocab = shuffle(vocab.filter(v => !known.has(v.de)));
    quizAnswered.clear();
    if (quizVocab.length === 0) {
      quizVocab = shuffle(vocab);
      quizAnswered.clear();
    }
    showToast('Soal dijawab semua! Mengulang dari awal. 🔄'); 
  } 
  qi = 0; 
  renderQ(); 
}

function renderQ() {
  qAnswered = false;
  let v = quizVocab[qi % quizVocab.length];
  
  // Skip answered questions
  while (quizAnswered.has(v.de) && quizVocab.length > 0) {
    qi++;
    v = quizVocab[qi % quizVocab.length];
  }
  
  const isListen = quizMode === 'listen';
  const isIdDe   = quizMode === 'id-de';

  if (isListen) {
    document.getElementById('qword').innerHTML =
      '<span style="font-size:52px;cursor:pointer;display:block;text-align:center" onclick="speak(\'' + v.de.replace(/'/g,"\\'") + '\')">🔊</span>';
    document.getElementById('qhint').textContent = 'Dengarkan dan pilih artinya';
    setTimeout(()=>speak(v.de,'de-DE'), 300);
  } else if (isIdDe) {
    document.getElementById('qword').textContent = v.id;
    document.getElementById('qhint').textContent  = 'Pilih terjemahan dalam Bahasa Jerman';
  } else {
    document.getElementById('qword').textContent = v.de;
    document.getElementById('qhint').textContent  = 'Pilih artinya dalam Bahasa Indonesia';
  }

  document.getElementById('qfb').textContent   = '';
  document.getElementById('next-btn').classList.add('hidden');

  const wrong = shuffle(vocab.filter(x=>x.id!==v.id)).slice(0,3);
  const opts  = shuffle([v, ...wrong]);
  const c     = document.getElementById('qopts');
  c.innerHTML = '';
  opts.forEach(o => {
    const b = document.createElement('button');
    b.className = 'obtn';
    b.textContent = isIdDe ? o.de : o.id;
    const ans     = isIdDe ? o.de : o.id;
    const correct = isIdDe ? v.de : v.id;
    b.onclick = () => checkQ(b, ans, correct, v.de);
    c.appendChild(b);
  });
}

function checkQ(btn, chosen, correct, deWord) {
  if (qAnswered) return;
  qAnswered = true;
  document.querySelectorAll('.obtn').forEach(b => {
    b.disabled = true;
    if (b.textContent === correct) b.classList.add('correct');
  });
  qtotal++;
  quizAnswered.add(deWord);
  const fb = document.getElementById('qfb');
  if (chosen === correct) {
    btn.classList.add('correct');
    qscore += 10+(qstreak*2); qstreak++; xp += 5;
    fb.textContent  = '✓ Benar! Combo ' + qstreak + 'x 🔥';
    fb.style.color  = '#7edfa0';
    speak(deWord, 'de-DE');
    known.add(deWord);
    if (qstreak > 0 && qstreak % 5 === 0) spawnConfetti();
  } else {
    btn.classList.add('wrong');
    qstreak = 0;
    fb.textContent = '✗ Jawaban: ' + correct;
    fb.style.color = '#f987b8';
  }
  qi++;
  document.getElementById('qscore').textContent  = qscore;
  document.getElementById('qstreak').textContent = qstreak;
  document.getElementById('qtotal').textContent  = qtotal;
  document.getElementById('s-xp').textContent    = xp;
  document.getElementById('s-learned').textContent = known.size;
  document.getElementById('next-btn').classList.remove('hidden');
}

function nextQ() { renderQ(); }

// ── PRONOUNS ─────────────────────────────────────────────────────────────────
function setPronounMode(mode, btn) {
  pronounMode = mode;
  document.querySelectorAll('.pm-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('pronoun-table-view').classList.add('hidden');
  document.getElementById('pronoun-drill-view').classList.add('hidden');
  document.getElementById('pronoun-sentences-view').classList.add('hidden');
  if (mode === 'table')     { document.getElementById('pronoun-table-view').classList.remove('hidden'); }
  if (mode === 'drill')     { document.getElementById('pronoun-drill-view').classList.remove('hidden'); initDrill(); }
  if (mode === 'sentences') { document.getElementById('pronoun-sentences-view').classList.remove('hidden'); }
}

function renderPronouns() {
  // Only render once
  if (document.getElementById('pronoun-cards-grid').children.length > 0) return;

  // --- NOMINATIV CARDS ---
  const grid = document.getElementById('pronoun-cards-grid');
  pronounNom.forEach(p => {
    const card = document.createElement('div');
    card.className = 'pronoun-card';
    card.style.setProperty('--accent', p.accent);
    card.innerHTML = `
      <div class="pron-de" style="color:${p.accent}">${p.de}</div>
      <div class="pron-id">${p.id}</div>
      <div class="pron-label">${p.label}</div>
      <div class="pron-form" style="color:${p.accent};opacity:.7">→ ${p.form}</div>
    `;
    card.onclick = () => speak(p.de, 'de-DE');
    grid.appendChild(card);
  });

  // --- AKKUSATIV ---
  const akkGrid = document.getElementById('pronoun-akk-grid');
  pronounAkk.forEach(p => {
    const row = document.createElement('div');
    row.className = 'akk-row';
    row.innerHTML = `<span class="akk-nom">${p.nom}</span><span class="akk-arr">→</span><span class="akk-acc">${p.akk}</span>`;
    akkGrid.appendChild(row);
  });

  // --- POSSESSIV TABLE ---
  const poss = document.getElementById('pronoun-poss-wrap');
  poss.innerHTML = `
    <table class="poss-table">
      <tr><th>Pronomen</th><th>Mask. (der)</th><th>Fem. (die)</th><th>Netral (das)</th><th>Artinya</th></tr>
      ${pronounPoss.map(p => `
        <tr>
          <td style="color:#f5c842;font-weight:700">${p.pron}</td>
          <td class="hl">${p.masc}</td>
          <td class="hl">${p.fem}</td>
          <td class="hl">${p.neut}</td>
          <td style="color:#6a7a94">${p.id}</td>
        </tr>
      `).join('')}
    </table>
    <div class="gram-tip" style="margin-top:12px">💡 Tambahkan akhiran sesuai kasusnya. Contoh: <strong>mein</strong> + -e = <strong>meine</strong> (feminin). <em>Meine Mutter ist nett.</em> = Ibuku baik.</div>
  `;

  // --- SENTENCES ---
  const sentList = document.getElementById('pronoun-sent-list');
  pronounSentences.forEach(s => {
    const row = document.createElement('div');
    row.className = 'pron-sent-row';
    row.innerHTML = `<div class="ps-de">${s.de}</div><div class="ps-id">${s.id}</div>
      <div class="ps-sp" onclick="speak('${s.de.replace(/'/g,"\\'")}','de-DE')">🔊</div>`;
    sentList.appendChild(row);
  });

  // Init drill
  initDrill();
}

// ── DRILL ────────────────────────────────────────────────────────────────────
let drillQueue = [];

function initDrill() {
  drillQueue = shuffle([...drillExercises]);
  drillIndex = 0; drillAnswered = false;
  renderDrill();
}

function renderDrill() {
  drillAnswered = false;
  const ex = drillQueue[drillIndex % drillQueue.length];

  // Display sentence with blank
  const display = ex.sentence.replace('___', '<span class="blank">___</span>');
  document.getElementById('drill-sentence').innerHTML = display;
  document.getElementById('drill-hint').textContent = '💡 ' + ex.hint + ' — ' + ex.context;
  document.getElementById('drill-fb').textContent = '';
  document.getElementById('drill-fb').style.color = '';

  // Generate options
  const allAnswers = drillExercises.map(e => e.answer);
  const unique     = [...new Set(allAnswers)];
  const wrong      = shuffle(unique.filter(a => a !== ex.answer)).slice(0, 3);
  const opts       = shuffle([ex.answer, ...wrong]);

  const container = document.getElementById('drill-opts');
  container.innerHTML = '';
  opts.forEach(o => {
    const b = document.createElement('button');
    b.className = 'obtn';
    b.textContent = o;
    b.onclick = () => checkDrill(b, o, ex.answer, ex.sentence);
    container.appendChild(b);
  });
}

function checkDrill(btn, chosen, correct, sentence) {
  if (drillAnswered) return;
  drillAnswered = true;
  drillTotal++;
  document.querySelectorAll('#drill-opts .obtn').forEach(b => {
    b.disabled = true;
    if (b.textContent === correct) b.classList.add('correct');
  });

  const fb = document.getElementById('drill-fb');
  const display = document.getElementById('drill-sentence');
  const filled  = sentence.replace('___', `<span class="blank" style="color:#7edfa0">${correct}</span>`);

  if (chosen === correct) {
    btn.classList.add('correct');
    drillCorrect++; xp += 8;
    fb.textContent = '✓ Benar! +8 XP 🎉';
    fb.style.color = '#7edfa0';
    display.innerHTML = filled;
    speak(sentence.replace('___', correct), 'de-DE');
    if (drillCorrect % 3 === 0) spawnConfetti();
  } else {
    btn.classList.add('wrong');
    fb.textContent = '✗ Jawaban: ' + correct;
    fb.style.color = '#f987b8';
    display.innerHTML = filled;
  }

  document.getElementById('drill-correct').textContent = drillCorrect;
  document.getElementById('drill-total').textContent   = drillTotal;
  document.getElementById('s-xp').textContent = xp;

  drillIndex++;
  setTimeout(() => renderDrill(), 1800);
}

// ── GRAMMAR DATA ──────────────────────────────────────────────────────────────
const gramData = [
  {
    badge: 'der', color: '#4FC3F7', title: 'Artikel (Kata Sandang)',
    body: `<p class="gram-desc">Bahasa Jerman memiliki 3 jenis kelamin: maskulin, feminin, dan netral.</p>
    <table class="gtable"><tr><th>Jenis</th><th>Artikel</th><th>Contoh</th></tr>
    <tr><td>Maskulin</td><td class="hl">der</td><td>der Mann (pria)</td></tr>
    <tr><td>Feminin</td><td class="hl">die</td><td>die Frau (wanita)</td></tr>
    <tr><td>Netral</td><td class="hl">das</td><td>das Kind (anak)</td></tr>
    <tr><td>Jamak</td><td class="hl">die</td><td>die Männer (para pria)</td></tr></table>
    <div class="gram-tip">💡 Selalu hafalkan kata benda bersama artikelnya! Bukan "Haus" tapi <strong>"das Haus"</strong>. Badge warna: <span style="color:#5bc8fa">biru = der</span>, <span style="color:#f987b8">merah muda = die</span>, <span style="color:#7edfa0">hijau = das</span>.</div>`
  },
  {
    badge: 'sein', color: '#F0C060', title: 'Kata Kerja "sein" (adalah)',
    body: `<table class="gtable"><tr><th>Subjek</th><th>sein</th><th>Contoh</th></tr>
    <tr><td>ich</td><td class="hl">bin</td><td>Ich bin Student</td></tr>
    <tr><td>du</td><td class="hl">bist</td><td>Du bist schön</td></tr>
    <tr><td>er/sie/es</td><td class="hl">ist</td><td>Er ist nett</td></tr>
    <tr><td>wir</td><td class="hl">sind</td><td>Wir sind Freunde</td></tr>
    <tr><td>ihr</td><td class="hl">seid</td><td>Ihr seid toll</td></tr>
    <tr><td>Sie/sie</td><td class="hl">sind</td><td>Sie sind nett</td></tr></table>
    <div class="gram-tip">💡 <em>Ich bin verliebt</em> = Saya sedang jatuh cinta 💕</div>`
  },
  {
    badge: 'haben', color: '#CE93D8', title: 'Kata Kerja "haben" (memiliki)',
    body: `<table class="gtable"><tr><th>Subjek</th><th>haben</th><th>Contoh</th></tr>
    <tr><td>ich</td><td class="hl">habe</td><td>Ich habe ein Buch</td></tr>
    <tr><td>du</td><td class="hl">hast</td><td>Du hast ein Herz</td></tr>
    <tr><td>er/sie/es</td><td class="hl">hat</td><td>Er hat Hunger</td></tr>
    <tr><td>wir</td><td class="hl">haben</td><td>Wir haben Zeit</td></tr>
    <tr><td>ihr</td><td class="hl">habt</td><td>Ihr habt Glück</td></tr>
    <tr><td>Sie/sie</td><td class="hl">haben</td><td>Sie haben Recht</td></tr></table>
    <div class="gram-tip">💡 <em>Ich habe dich lieb</em> = Aku menyayangimu.</div>`
  },
  {
    badge: 'W?', color: '#A5D6A7', title: 'Kata Tanya (W-Fragen)',
    body: `<table class="gtable"><tr><th>Jerman</th><th>Arti</th><th>Contoh</th></tr>
    <tr><td class="hl">Wer?</td><td>Siapa?</td><td>Wer bist du?</td></tr>
    <tr><td class="hl">Was?</td><td>Apa?</td><td>Was machst du?</td></tr>
    <tr><td class="hl">Wo?</td><td>Di mana?</td><td>Wo bist du?</td></tr>
    <tr><td class="hl">Wann?</td><td>Kapan?</td><td>Wann kommst du?</td></tr>
    <tr><td class="hl">Wie?</td><td>Bagaimana?</td><td>Wie geht's?</td></tr>
    <tr><td class="hl">Warum?</td><td>Mengapa?</td><td>Warum weinst du?</td></tr>
    <tr><td class="hl">Woher?</td><td>Dari mana?</td><td>Woher kommst du?</td></tr></table>`
  },
  {
    badge: 'Neg', color: '#F0997B', title: 'Negasi (Nicht & Kein)',
    body: `<p class="gram-desc">Dua cara mengatakan "tidak" dalam Bahasa Jerman:</p>
    <table class="gtable"><tr><th>Kata</th><th>Digunakan untuk</th><th>Contoh</th></tr>
    <tr><td class="hl">nicht</td><td>Kata kerja/sifat</td><td>Ich schlafe nicht.</td></tr>
    <tr><td class="hl">kein/keine</td><td>Kata benda</td><td>Ich habe keine Zeit.</td></tr></table>
    <div class="gram-tip">💡 <em>Ich liebe dich nicht</em> = Aku tidak mencintaimu. <em>Kein Problem!</em> = Tidak masalah!</div>`
  },
  {
    badge: 'Prä', color: '#80DEEA', title: 'Preposisi Umum',
    body: `<table class="gtable"><tr><th>Preposisi</th><th>Arti</th><th>Contoh</th></tr>
    <tr><td class="hl">in</td><td>di dalam/ke</td><td>Ich bin in Deutschland.</td></tr>
    <tr><td class="hl">mit</td><td>dengan</td><td>Kaffee mit Milch.</td></tr>
    <tr><td class="hl">für</td><td>untuk</td><td>Das ist für dich.</td></tr>
    <tr><td class="hl">von</td><td>dari</td><td>Ich komme von Jakarta.</td></tr>
    <tr><td class="hl">zu</td><td>ke/menuju</td><td>Ich gehe zur Schule.</td></tr>
    <tr><td class="hl">auf</td><td>di atas</td><td>Das Buch liegt auf dem Tisch.</td></tr></table>`
  },
];

function renderGrammar() {
  const w = document.getElementById('gram-wrap');
  gramData.forEach(g => {
    const d = document.createElement('div');
    d.className = 'gram-card';
    d.innerHTML = `<div class="gram-hd" onclick="toggleGram(this.parentElement)">
      <div class="gram-badge" style="background:${g.color}">${g.badge}</div>
      <div class="gram-title">${g.title}</div>
      <div class="gram-arr">▼</div>
    </div><div class="gram-body">${g.body}</div>`;
    w.appendChild(d);
  });
}
function toggleGram(card) { card.classList.toggle('open'); }

// ── PHRASES ───────────────────────────────────────────────────────────────────
const phrases = [
  { cat: 'Perkenalan Diri', emoji: '👤', items: [
    { de: 'Wie heißt du?',               id: 'Siapa namamu?' },
    { de: 'Ich heiße...',                id: 'Nama saya...' },
    { de: 'Woher kommst du?',            id: 'Kamu dari mana?' },
    { de: 'Ich komme aus Indonesien.',   id: 'Saya dari Indonesia.' },
    { de: 'Wie alt bist du?',            id: 'Berapa umurmu?' },
    { de: 'Ich bin 20 Jahre alt.',       id: 'Saya berumur 20 tahun.' },
    { de: 'Schön, dich kennenzulernen!', id: 'Senang berkenalan denganmu!' },
  ]},
  { cat: 'Di Restoran & Belanja', emoji: '🍽️', items: [
    { de: 'Die Speisekarte, bitte.',      id: 'Menu, tolong.' },
    { de: 'Ich möchte bestellen.',        id: 'Saya ingin memesan.' },
    { de: 'Das schmeckt sehr gut!',       id: 'Ini sangat enak!' },
    { de: 'Die Rechnung, bitte.',         id: 'Tolong bon-nya.' },
    { de: 'Wie viel kostet das?',         id: 'Berapa harganya?' },
    { de: 'Das ist zu teuer.',            id: 'Itu terlalu mahal.' },
  ]},
  { cat: 'Cinta & Perasaan', emoji: '❤️', items: [
    { de: 'Ich liebe dich.',             id: 'Aku mencintaimu.' },
    { de: 'Du bist wunderschön.',        id: 'Kamu sangat indah.' },
    { de: 'Ich vermisse dich.',          id: 'Aku merindukanmu.' },
    { de: 'Du machst mich glücklich.',   id: 'Kamu membuatku bahagia.' },
    { de: 'Ich denke immer an dich.',    id: 'Aku selalu memikirkanmu.' },
    { de: 'Du bist mein Schatz.',        id: 'Kamu adalah sayangku.' },
  ]},
  { cat: 'Kehidupan Sehari-hari', emoji: '☀️', items: [
    { de: 'Ich bin müde.',               id: 'Saya lelah.' },
    { de: 'Ich habe Hunger.',            id: 'Saya lapar.' },
    { de: 'Kein Problem!',               id: 'Tidak masalah!' },
    { de: 'Ich verstehe nicht.',         id: 'Saya tidak mengerti.' },
    { de: 'Ich lerne Deutsch.',          id: 'Saya sedang belajar Bahasa Jerman.' },
    { de: 'Es tut mir leid.',            id: 'Saya minta maaf.' },
  ]},
  { cat: 'Perjalanan & Arah', emoji: '🗺️', items: [
    { de: 'Wo ist der Bahnhof?',         id: 'Di mana stasiun?' },
    { de: 'Wie komme ich zum Hotel?',    id: 'Bagaimana cara menuju hotel?' },
    { de: 'Ich brauche Hilfe.',          id: 'Saya butuh bantuan.' },
    { de: 'Links / Rechts',              id: 'Kiri / Kanan' },
    { de: 'Geradeaus',                   id: 'Lurus terus' },
    { de: 'Wie weit ist es?',            id: 'Seberapa jauh?' },
  ]},
];

function renderPhrases() {
  const w = document.getElementById('ph-wrap');
  phrases.forEach(cat => {
    const lbl = document.createElement('span');
    lbl.className = 'ph-cat';
    lbl.textContent = cat.emoji + ' ' + cat.cat;
    w.appendChild(lbl);
    cat.items.forEach(p => {
      const row = document.createElement('div');
      row.className = 'ph-row';
      row.innerHTML = `<div class="ph-de">${p.de}</div><div class="ph-id">${p.id}</div>
        <div class="ph-sp" onclick="event.stopPropagation();speak('${p.de.replace(/'/g,"\\'")}','de-DE')">🔊</div>`;
      w.appendChild(row);
    });
  });
}

// ── PROGRESS ─────────────────────────────────────────────────────────────────
function renderProgress() {
  document.getElementById('p-known').textContent   = known.size;
  document.getElementById('p-total').textContent   = vocab.length;
  document.getElementById('p-correct').textContent = qscore;
  document.getElementById('p-xp2').textContent     = xp;

  const hm = document.getElementById('heatmap');
  hm.innerHTML = '';
  for (let i=0; i<28; i++) {
    const c = document.createElement('div');
    const lvl = i<3 ? 'l3' : i===5 ? 'l4' : i<8 ? 'l2' : i<14 ? 'l1' : '';
    c.className = 'heat-cell' + (lvl ? ' ' + lvl : '');
    hm.appendChild(c);
  }

  const kl = document.getElementById('known-list');
  kl.innerHTML = '';
  if (known.size === 0) {
    kl.innerHTML = '<span class="muted-msg">Belum ada kosakata yang dikuasai. Yuk belajar! 💪</span>';
  } else {
    known.forEach(w => {
      const badge = document.createElement('span');
      badge.style.cssText = 'background:rgba(126,223,160,0.12);border:1px solid rgba(126,223,160,0.3);color:#7edfa0;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:500;display:inline-block';
      badge.textContent = w;
      kl.appendChild(badge);
    });
  }
}

// ── TOAST ─────────────────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(speakTimer);
  speakTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

// ── CONFETTI ──────────────────────────────────────────────────────────────────
function spawnConfetti() {
  const container = document.getElementById('confetti-container');
  const colors = ['#f5c842','#5bc8fa','#f987b8','#7edfa0','#c89ef5','#ffffff'];
  for (let i = 0; i < 30; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left: ${Math.random()*100}%;
      background: ${colors[Math.floor(Math.random()*colors.length)]};
      width: ${6+Math.random()*8}px;
      height: ${6+Math.random()*8}px;
      border-radius: ${Math.random()>0.5 ? '50%' : '2px'};
      animation: confettiFall ${1.5+Math.random()*2}s ease-in ${Math.random()*0.5}s forwards;
    `;
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 3500);
  }
}

// ── PARTICLES ─────────────────────────────────────────────────────────────────
function makeParticles() {
  const c = document.getElementById('particles-bg');
  const colors = ['rgba(245,200,66,0.2)','rgba(91,200,250,0.15)','rgba(249,135,184,0.12)','rgba(126,223,160,0.15)'];
  for (let i=0; i<20; i++) {
    const p = document.createElement('div');
    const size = 3 + Math.random()*6;
    p.className = 'particle';
    p.style.cssText = `width:${size}px;height:${size}px;background:${colors[Math.floor(Math.random()*colors.length)]};left:${Math.random()*100}%;animation:floatUp ${10+Math.random()*14}s linear ${Math.random()*10}s infinite;`;
    c.appendChild(p);
  }
}

// ── INIT ───────────────────────────────────────────────────────────────────────
makeParticles();
buildChips();
renderGrammar();
renderPhrases();
updateCard();
document.getElementById('s-streak').textContent = 1;
initQuiz();
