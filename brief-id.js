// Indonesian copy keyed by title, so it remains available when Sheet IDs change.
// Custom briefs can supply an optional translations.id object with the same fields.
const BDG_BRIEF_ID = {
  'Back to the Course': ['Ikuti sekelompok pegolf di Bukit Darmo Golf saat menunggu hujan reda. Tangkap kegembiraan mereka ketika Golf Operations mengizinkan permainan berlanjut.', 'Bangkitkan antusiasme penonton untuk kembali menikmati lapangan yang terasa segar setelah hujan.'],
  'While the Rain Falls': ['Jelajahi sisi tenang golf di Bukit Darmo Golf melalui bunyi gerimis di payung, langkah kaki di fairway, dan suara putt saat bermain dalam gerimis ringan. Permainan dan perekaman harus mendapat persetujuan Golf Operations.', 'Tampilkan keindahan tenang pengalaman bermain golf di Bukit Darmo Golf saat gerimis ringan, setelah Golf Operations memastikan kondisi aman.'],
  "Don't Let the Rain Ruin Your Game": ['Bagikan empat kiat praktis untuk putaran golf yang aman saat gerimis: siapkan perlengkapan, jaga grip tetap kering, periksa pijakan, dan sesuaikan pilihan stik dengan jarak gulir bola di rumput basah. Permainan dan perekaman hanya dilakukan setelah Golf Operations memastikan kondisi aman.', 'Berikan panduan praktis yang telah diverifikasi pegolf profesional untuk bermain aman saat gerimis, setelah Golf Operations menyetujui permainan dan perekaman.'],
  'The Hands Behind the Course': ['Ikuti satu anggota tim perawatan Bukit Darmo Golf saat melakukan pemeriksaan nyata setelah hujan. Tampilkan satu tugas dan manfaatnya bagi kondisi lapangan, sambil menegaskan bahwa ia mewakili tim yang lebih luas.', 'Tumbuhkan apresiasi terhadap tim perawatan melalui satu tugas nyata setelah hujan yang dilakukan salah satu anggotanya dan manfaatnya bagi golfer.'],
  'Where Does the Rain Go?': ['Telusuri aliran air hujan dari area lapangan yang mudah dikenali hingga titik tujuan drainase yang telah dikonfirmasi. Gunakan lokasi terverifikasi, rekaman nyata, diagram sederhana untuk bagian yang tersembunyi, dan penjelasan dari Operations.', 'Bantu penonton memahami cara Bukit Darmo Golf mengelola air hujan dan mengapa drainase penting bagi perawatan lapangan.'],
  'A Fresh Look for Your Next Practice': ['Tampilkan perubahan di driving range melalui detail renovasi yang sudah dikonfirmasi dan perbandingan sebelum-sesudah dengan sudut serupa bila rekaman lama tersedia. Akhiri dengan suasana area yang telah diperbarui saat digunakan golfer.', 'Bantu penonton mengenali pembaruan fasilitas yang sudah dikonfirmasi dan membayangkan sesi latihan berikutnya.'],
  'Your Next Golf Hangout': ['Ikuti sekelompok teman dalam sesi santai di driving range: datang, bergantian mencoba, saling menyemangati, dan berbincang di sela pukulan.', 'Tampilkan driving range sebagai kegiatan kelompok yang ramah bagi golfer dengan tingkat pengalaman berbeda.'],
  'Every Golfer Starts Somewhere': ['Ikuti pemula dalam kunjungan pertamanya ke driving range: mengenal posisi dasar, menerima satu arahan sederhana, mencoba ayunan pertama, dan menikmati kemajuan kecil.', 'Membuat latihan pertama terasa nyaman melalui langkah sederhana dan bimbingan instruktur yang sabar.'],
  'Make Every Swing Count': ['Susun sesi latihan yang terarah: lakukan pemanasan, pilih target, ulangi pukulan dengan rutinitas yang nyaman, lalu catat satu hal untuk sesi berikutnya.', 'Bagikan tips praktis yang sudah diverifikasi instruktur untuk sesi latihan yang aman dan fokus.'],
  'Every Golf Group Has One': ['Sketsa ringan dan akrab tentang empat karakter di driving range: si Perfeksionis, si Pengincar Jarak, si Pelatih, dan si Santai. Ajak penonton memilih karakter yang paling mirip dengan mereka.', 'Buat hiburan yang terasa dekat dan mengajak penonton berkomentar tanpa merendahkan golfer.'],
  "Friendly Rivalry, Real Bragging Rights": ["Tampilkan bagaimana permainan santai berubah jadi persaingan saat para sahabat mulai mencatat skor. Ikuti candaan, ketegangan saat melakukan putt penentu, dan hasil akhir yang bisa dibanggakan sampai putaran berikutnya.","Tampilkan keakraban, persaingan seru, dan reaksi spontan yang membuat satu putaran bersama teman begitu berkesan."],
  "Two Golfers vs. One Pro": ["Dua pegolf bekerja sama menghadapi seorang profesional. Dalam format scramble, keduanya memukul lalu memilih posisi bola terbaik untuk pukulan berikutnya. Ikuti skor hingga hasil akhir.","Bangun ketegangan lewat adu strategi tim melawan keahlian pegolf profesional."],
  "Can You Guess the Distance?": ["Para pegolf menebak jarak ke satu sasaran, lalu penonton ikut menebak sebelum hasil alat pengukur jarak ditampilkan.","Ajak penonton ikut menebak sambil menguji kejelian golfer dalam memperkirakan jarak."],
  "Risk It or Play It Safe?": ["Dua pegolf dengan kemampuan seimbang memainkan satu hole dari tee yang sama dengan bola masing-masing. Satu memilih jalur agresif agar pukulan ke green lebih pendek. Lawannya mengincar bagian fairway yang lebih aman. Skor terendah menang. Jika skor sama, hasilnya seri.","Tunjukkan bagaimana pilihan strategi di lapangan memengaruhi hasil permainan pada satu hole."],
  "Mystery Club Challenge": ["Satu stik misteri diundi untuk dipakai bersama oleh tiga pegolf. Setiap pemain mendapat dua kesempatan menuju sasaran yang sama. Pukulan terdekat menentukan pemenang.","Tampilkan kreativitas, kemampuan beradaptasi, dan hasil tak terduga lewat tantangan golf yang seru."],
  "Little Wonders of Bukit Darmo Golf": ["Seorang pegolf berhenti sejenak di antara pukulan untuk memperhatikan tanda-tanda kehidupan di sekitar lapangan: daun yang bergemerisik, burung di tepi kolam, dan riak air.","Ajak penonton memperhatikan satwa dan detail alam yang sering terlewat saat bermain di Bukit Darmo Golf."],
  "More to Explore Around BDG": ["Telusuri jalur menuju Bukit Darmo Golf, lalu ikuti pegolf ke Fairway Nine Mall seusai bermain. Tampilkan perjalanan dengan golf cart hanya jika diizinkan. Sorot The Adhiwangsa dan destinasi sekitar sebelum kembali ke fairway yang tenang.","Perkenalkan Bukit Darmo Golf sebagai destinasi golf yang mudah dijangkau di Surabaya Barat. Tampilkan koneksi ke Fairway Nine Mall, pilihan aktivitas di sekitar, dan kontras antara kesibukan kota dan hijaunya lapangan."],
  "Discover the Full Course Experience": ["Jelajahi Bukit Darmo Golf dari tekstur green hingga beragam karakter 18 hole. Kunjungi fasilitas latihan dan clubhouse, lalu lihat cara pegolf menghadapi pilihan hole par 3, par 4, dan par 5.","Bantu pegolf membayangkan pengalaman bermain secara utuh dan memahami peran desain lapangan, fasilitas, serta kondisi area bermain."],
  "Picture-Perfect Moments": ["Jelajahi spot foto di Bukit Darmo Golf, dari bentangan fairway hingga tepi kolam dan clubhouse. Padukan gaya busana golf, potret bersama, dan tawa spontan dengan hasil fotonya.","Beri inspirasi kepada pengunjung untuk memilih latar yang sesuai dengan gaya mereka dan mengabadikan momen yang ingin dibagikan."],
  "Your Golf Event Starts Here": ["Rangkai dokumentasi golf bareng, turnamen, dan acara perusahaan di Bukit Darmo Golf. Ikuti keseruan sejak registrasi hingga penyerahan hadiah, termasuk tantangan bertema, obrolan antarpeserta, dan perayaan bersama.","Bantu komunitas, perusahaan, dan penyelenggara membayangkan acara golf mereka serta mulai merencanakannya bersama klub."],
  "A Day at Bukit Darmo Golf": ["Ikuti seorang pegolf sejak disambut di meja registrasi, bersiap di ruang loker, melakukan pemanasan, hingga bermain 18 hole. Perlihatkan fasilitas dan pelayanan staf sepanjang kunjungan, lalu tutup dengan makan, minum, dan obrolan bersama di clubhouse.","Perlihatkan kepada pengunjung apa saja yang bisa mereka nikmati sebelum, selama, dan sesudah bermain di Bukit Darmo Golf, mulai dari layanan staf hingga santapan di clubhouse."],
  "Always Another Reason to Play": ["Presenter mengajak penonton merasakan puasnya pukulan yang tepat, tantangan golf yang tak pernah habis, kegembiraan saat kemampuan meningkat, dan kebersamaan di luar permainan. Grafis pixel art menandai pencapaian, kenaikan level, dan tantangan baru.","Ajak pegolf dan penonton awam memahami mengapa permainan yang sulit dan penuh kejutan ini selalu membuat orang ingin kembali."],
  "It's Never Just a Game": ["Ikuti para pegolf saat menjalin pertemanan, menghadapi pukulan sulit, dan belajar bersabar dengan diri sendiri. Langkah santai dan obrolan seusai bermain memperlihatkan arti golf dalam keseharian mereka.","Tunjukkan bagaimana golf memberi ruang untuk menjalin hubungan, melatih ketangguhan, dan menikmati waktu di luar rutinitas."],
  "What Brings You Back?": ["Empat atau lima pegolf berbagi alasan mereka kembali ke Bukit Darmo Golf. Padukan cerita tentang lapangan, fasilitas, lokasi, suasana, dan komunitas dengan gambar tempat serta orang yang mereka sebut.","Bantu calon pengunjung memahami keistimewaan BDG melalui pengalaman langsung para pegolf dengan latar belakang berbeda."],
  "This Is Bukit Darmo Golf": ["Tutup kampanye Rediscover Bukit Darmo Golf 2027 dengan perjalanan sinematik dari hamparan fairway dan fasilitas klub hingga orang-orang yang menghidupkannya. Padukan cuplikan di balik layar dan momen pilihan dari seluruh kampanye untuk merangkai kisah tentang ayunan pertama, persaingan seru, dan persahabatan yang tumbuh di luar lapangan.","Tinggalkan kesan mendalam tentang keunikan Bukit Darmo Golf melalui satu film penutup yang menyatukan keindahan lapangan, peran tim, dan pengalaman bersama para pegolf."],
};

const BDG_CAMPAIGN_ID = {
  rain: {
    overview:['The Rain Story adalah rangkaian konten dalam kampanye Rediscover Bukit Darmo Golf 2027 yang menampilkan berbagai sisi BDG selama musim hujan.','Lima film pendek mengajak penonton mengikuti pegolf yang kembali bermain, menikmati suasana gerimis, mempelajari kiat bermain di lapangan basah, mengenal tim perawatan, dan menelusuri perjalanan air hujan di BDG.'],
    flowIntro:'Seri ini dibuka dengan kembalinya pegolf ke lapangan setelah hujan. Setelah menikmati suara gerimis dan mempelajari kiat bermain di lapangan basah, kita berkenalan dengan tim perawatan dan mengikuti perjalanan air hujan.',
    recommendations:['Rekam aktivitas saat atau setelah hujan hanya dengan izin Operations; segera hentikan permainan dan perekaman di area terbuka saat alarm berbunyi atau kondisi tidak aman.','Lanjutkan perekaman golf setelah hujan hanya setelah Operations memeriksa dan resmi menyatakan lapangan aman.','Tampilkan pekerjaan perawatan yang benar-benar dilakukan dan konfirmasikan detailnya dengan tim.','Gunakan infrastruktur drainase yang nyata dan dapat diakses; minta Operations memeriksa penjelasan, jalur, atau ilustrasi.','Jaga konsistensi identitas kampanye di kelima video.'],
    conclusion:['The Rain Story menampilkan lima sisi BDG saat musim hujan, dari kembali bermain hingga sistem di bawah lapangan.','Bersama-sama, cerita ini memberi golfer sudut pandang baru tentang lapangan dan perawatan di balik setiap putaran.'],
    quote:'Hujan adalah bagian dari alam. Cara kita mengelolanya membawa perubahan.'
  },
  morning: {
    overview:['Driving Range Experience memperkenalkan BDG sebagai tempat berlatih, belajar, bersosialisasi, dan menikmati golf.','Lima video pendek membahas fasilitas yang diperbarui, berkumpul dengan teman, pengalaman pemula, tips latihan, dan karakter dalam kelompok golf.'],
    recommendations:['Konfirmasi detail renovasi dan dokumentasi sebelumnya dengan tim operasional.','Koordinasikan perekaman dengan staf range dan hindari mengganggu pengunjung.','Periksa tips bersama instruktur dan ikuti aturan keselamatan range.','Jaga konsistensi identitas dan cerita kampanye.'],
    conclusion:['Dari kunjungan pertama hingga ayunan yang lebih baik, driving range menjadi tempat para golfer belajar, teman-teman terhubung, dan setiap sesi latihan punya tujuan.'],
    quote:'Sudut pandang baru. Pengalaman golf yang lebih baik.'
  },
  perfect: {
    period: 'APRIL 2027',
    periodFull: 'April 2027',
    desc: 'Satu permainan. Banyak cara untuk lebih dekat.',
    tagline: 'Satu Permainan. Banyak Cara untuk Lebih Dekat.',
    quote: 'Setiap tantangan menghadirkan persaingan seru, banyak tawa, dan alasan baru untuk bermain bersama.',
    overview: [
      'Golf Experience menghadirkan keseruan bermain bersama di Bukit Darmo Golf, ketika persaingan antarteman, tantangan tak terduga, dan momen kebersamaan membuat setiap putaran berkesan.',
      'Melalui lima video pendek, para golfer menguji kemampuan, intuisi, dan strategi mereka, mulai dari menghadapi golfer profesional hingga mencoba tantangan dengan stik misteri.',
    ],
    flowIntro: 'Lima cerita menghadirkan sisi sosial dan kompetitif permainan golf melalui persaingan antarteman, adu kemampuan, dan berbagai kejutan seru.',
    recommendations: [
      'Jelaskan aturan, tujuan, dan cara menentukan pemenang sebelum setiap tantangan dimulai.',
      'Tangkap reaksi spontan, candaan, dan interaksi alami antarpemain.',
      'Gunakan grafis skor, jarak, dan hasil tantangan agar penonton mudah mengikuti permainan.',
      'Pastikan setiap peserta mendapatkan kesempatan yang adil sesuai format tantangan.',
      'Koordinasikan lokasi, jadwal, dan keselamatan produksi dengan Golf Operations tanpa mengganggu pemain lain.',
    ],
    conclusion: ['Dari persaingan antarteman hingga tantangan tak terduga, Golf Experience merayakan momen yang membuat para golfer semakin akrab. Di Bukit Darmo Golf, setiap putaran menjadi kesempatan untuk berkompetisi, tertawa, dan menciptakan kenangan bersama teman.'],
  },
  more: {
    "name": "What Makes Bukit Darmo Golf Different?",
    "accentWord": "What Makes",
    "restWord": "Bukit Darmo Golf Different?",
    "period": "MAR – MEI",
    "periodFull": "Maret – Mei 2027",
    "desc": "Kenali satwa, panorama kota, 18 hole, spot foto, dan acara golf yang memberi BDG ciri khasnya.",
    "tagline": "Melihat Lebih Dekat Keunikan Bukit Darmo Golf.",
    "quote": "Temukan Lebih dari Sekadar Permainan di Bukit Darmo Golf.",
    "overview": [
      "Apa yang membuat Bukit Darmo Golf berbeda? Lima film dalam kampanye Rediscover Bukit Darmo Golf 2027 mengajak penonton mengenal lapangan ini dan kawasan Surabaya Barat di sekitarnya.",
      "Perjalanan dimulai dengan mengamati satwa di tepi fairway dan kolam. Telusuri jalan yang menghubungkan klub dengan destinasi sekitar, lalu kembali untuk mengenal karakter 18 hole dan fasilitas latihan pegolf.",
      "Dua film terakhir memperlihatkan cara pengunjung menikmati BDG, mulai dari mencari sudut foto favorit hingga menggelar acara golf bersama komunitas atau perusahaan."
    ],
    "flowIntro": "Sepanjang Maret–Mei 2027, seri ini beranjak dari alam dan suasana kota menuju pengalaman bermain, fotografi, dan acara golf. Setiap film menawarkan alasan berbeda untuk berkunjung.",
    "recommendations": [
      "Survei lapangan dan lokasi sekitar. Pastikan fasilitas, aktivitas, dan objek yang bisa direkam.",
      "01 · Amati satwa sebelum syuting. Pastikan jenisnya dan jaga jarak agar aktivitasnya tidak terganggu.",
      "02 · Periksa akses publik, penanda lokasi, dan izin rekam. Konfirmasikan rute serta pengaturan golf cart dengan pihak Fairway Nine Mall sebelum menampilkan perjalanan.",
      "03 · Tinjau hole pilihan bersama staf lapangan dan pegolf profesional. Periksa nilai par, kondisi permukaan, dan fasilitas latihan.",
      "04 · Survei spot foto pada jam syuting yang direncanakan untuk menilai cahaya, latar, dan sudut pengambilan gambar.",
      "05 · Pastikan izin penggunaan arsip gobar, turnamen, dan acara bertema. Periksa format acara, fasilitas, dan dukungan yang tersedia sebelum mempromosikannya.",
      "Tinjau rekaman The Rain Story dan renovasi driving range agar adegan tidak berulang. Atur jadwal bersama untuk lokasi dan peserta yang sama.",
      "Minta izin peserta, penyelenggara, dan pengelola lokasi. Periksa kebenaran informasi serta jaga konsistensi identitas merek dan warna di kelima film."
    ],
    "conclusion": [
      "Burung di tepi kolam, gedung kota di balik fairway, dan pilihan pukulan dari tee memperlihatkan sisi yang berbeda dari Bukit Darmo Golf.",
      "Tempat yang sama juga menjadi latar foto dan ruang berkumpul bagi teman, komunitas, serta perusahaan. Kelima film ini memperlihatkan apa saja yang bisa pengunjung jelajahi, mainkan, dan selenggarakan di BDG."
    ]
  },
  green: {
    "period": "MEI – JUN",
    "periodFull": "Mei – Juni 2027",
    "desc": "Setiap pengalaman menyimpan cerita dan alasan untuk kembali.",
    "tagline": "Merayakan setiap pengalaman. Ada cerita di balik setiap kunjungan kembali.",
    "quote": "18 hole, tak terhitung cerita. Setiap pengalaman memberi kita alasan untuk kembali.",
    "overview": [
      "Rediscover Bukit Darmo Golf menjadi puncak kampanye 2027. Lima film merangkai kembali cerita dari fairway sehabis hujan, sesi latihan di driving range, hingga putaran bersama teman di tengah lanskap Surabaya Barat.",
      "Ikuti perjalanan seorang pegolf dari registrasi hingga makan di clubhouse. Kenali daya tarik golf, persahabatan yang terjalin, proses pengembangan diri, dan alasan para pegolf terus memilih Bukit Darmo Golf.",
      "Dalam film This Is Bukit Darmo Golf, cerita para pegolf yang kembali bermain berpadu dengan kisah tim di balik lapangan. Cuplikan pilihan dari setiap tema menyatu dalam satu potret Bukit Darmo Golf."
    ],
    "flowIntro": "Empat film pertama mengikuti keseharian pegolf, menggali daya tarik permainan, menelusuri persahabatan yang terjalin, dan mengungkap alasan pemain kembali. Film kelima, This Is Bukit Darmo Golf, menyatukan cerita dari seluruh tema kampanye.",
    "recommendations": [
      "A Day at Bukit Darmo Golf — Ikuti pegolf yang sama sejak registrasi hingga makan bersama seusai bermain.",
      "Always Another Reason to Play — Latih empat pokok cerita bersama presenter dan siapkan grafis pixel art dengan gaya yang konsisten.",
      "It's Never Just a Game — Rekam interaksi, tantangan pribadi, dan perkembangan pemain tanpa mengarahkan reaksi mereka.",
      "What Brings You Back? — Undang pegolf rutin dari beragam latar belakang untuk bercerita dengan kata-kata sendiri.",
      "This Is Bukit Darmo Golf — Kumpulkan rekaman dari seluruh tema yang sudah mendapat izin penggunaan ulang dan lengkapi adegan yang masih kurang.",
      "Susun jadwal syuting bersama sesuai ketersediaan pemain, lokasi, dan fasilitas. Konfirmasikan layanan dengan tim terkait.",
      "Minta izin peserta dan koordinasikan waktu serta akses syuting yang aman dengan staf lapangan.",
      "Jaga konsistensi identitas merek, warna, dan gaya visual di kelima film."
    ],
    "conclusion": [
      "Kunjungan dimulai di meja registrasi dan berlanjut setelah putt terakhir. Setiap film menghadirkan alasan untuk kembali, dari puasnya memperbaiki pukulan hingga teman yang menanti di tee pertama.",
      "Seluruh perjalanan kampanye bermuara pada film This Is Bukit Darmo Golf. Ayunan pertama di driving range, tawa bersama di green, dan kerja tim di balik setiap putaran menghadirkan kisah satu klub dari berbagai sudut pandang.",
      "18 hole, tak terhitung cerita. Setiap pengalaman menyimpan kisah."
    ]
  }
};

// Older Sheets rows may contain only part of the bundled Indonesian copy.
function themeIndonesianCopy(theme) {
  const saved = theme.translations?.id || {};
  if (theme.id !== 'more' && theme.id !== 'green') return saved;
  const seed = SEED_THEMES.find(item => item.id === theme.id);
  const copy = { ...saved };
  for (const [field, value] of Object.entries(BDG_CAMPAIGN_ID[theme.id])) {
    if (field in copy) continue;
    const source = theme[field];
    const legacyFinale = theme.id === 'green' && field === 'recommendations'
      && JSON.stringify(source) === JSON.stringify(seed[field]).replace('Always Another Reason to Play', 'Why We Keep Coming Back');
    if (legacyFinale || JSON.stringify(source) === JSON.stringify(seed[field])) copy[field] = value;
  }
  if (theme.id === 'more' && saved.overview?.length === 1 &&
      saved.overview[0] === 'The Things That Make Us Different menjelajahi alam, lokasi, lapangan, momen gaya hidup, dan acara yang membentuk karakter Bukit Darmo Golf.') {
    copy.overview = BDG_CAMPAIGN_ID.more.overview;
  }
  return copy;
}

function campaignCopy(theme, field, language) {
  if (language !== 'id') return theme[field];
  const custom = themeIndonesianCopy(theme)[field];
  if (Array.isArray(custom)) return custom.some(item => String(item ?? '').trim()) ? custom : theme[field];
  if (typeof custom === 'string') return custom.trim() ? custom : theme[field];
  return custom ?? theme[field];
}

function briefCopy(brief, field, language) {
  if (language !== 'id') return brief[field];
  const custom = brief.translations?.id?.[field];
  if (custom != null) return custom;
  const copy = BDG_BRIEF_ID[brief.title];
  const detail = BDG_BRIEF_DETAILS[brief.title];
  return (field === 'summary' ? copy?.[0] : field === 'objective' ? copy?.[1] : detail?.[field]) || brief[field];
}

function hasBriefTranslation(brief, field) {
  return brief.translations?.id?.[field] != null || BDG_BRIEF_DETAILS[brief.title]?.[field] != null;
}

const BDG_BRIEF_DETAILS = {
  "Little Wonders of Bukit Darmo Golf": {
    storyFocus: "Jejak kehidupan di sela pukulan",
    concept: "Jeda di Antara Pukulan",
    hook: "Tadi dengar suara apa sebelum stik diayunkan?",
    key: "Jeda antarpukulan memberi kita waktu untuk melihat siapa saja yang menghuni lapangan ini.",
    ost: "Di Sela Dua Pukulan",
    cta: "Apa yang pernah kamu lihat di sela permainan di BDG?",
    focus: [
      ["Sejenak di Tepi Fairway","Buka dengan pegolf yang menengadah saat daun bergemerisik."],
      ["Gerak di Antara Dahan","Ikuti dahan yang bergerak. Jika tupai muncul, biarkan kamera mengamatinya."],
      ["Di Atas Fairway","Ikuti bayangan yang melintas hingga ke tajuk pohon atau burung yang terbang."],
      ["Riak di Permukaan Air","Dari tepi kolam, rekam riak yang perlahan melebar."],
      ["Kembali ke Permainan","Kembali ke pegolf tadi dan tutup dengan bunyi pukulan."],
    ],
    visual: [
      "Gunakan suara alam untuk mengantar setiap gambar detail. Sisakan jeda hening sebelum ayunan.",
    ],
    safety: [
      "Jaga jarak. Jangan memberi makan atau mengusik satwa. Pastikan nama spesies dan gunakan detail lanskap jika satwa tidak terlihat.",
    ],
  },
  "More to Explore Around BDG": {
    "concept": "Destinasi Golf di Tengah Kota Surabaya Barat",
    "storyFocus": "Akses menuju BDG, aktivitas di Fairway Nine Mall, dan suasana hijau di tengah Surabaya Barat.",
    "hook": "Mencari tempat bermain golf yang mudah dijangkau dan punya banyak pilihan aktivitas setelah bermain?",
    "key": "Di tengah kota, Bukit Darmo Golf menawarkan banyak cara menikmati waktu di luar permainan.",
    "ost": "Lebih dari Sekadar Satu Putaran Golf di Surabaya Barat.",
    "cta": "Jelajahi tempat-tempat di sekitar setelah bermain.",
    "focus": [
      [
        "Lokasi dan Akses",
        "Petakan akses melalui Gerbang Tol Satelit, HR Muhammad, Mayjen Sungkono, dan Jalan Bukit Darmo Golf. Cantumkan jalur Bukit Darmo Golf Estate hanya setelah memastikan akses publik dan aturan kawasan."
      ],
      [
        "Dari Lapangan ke Mal",
        "Ikuti pegolf dari green terakhir ke Fairway Nine Mall. Rekam perjalanan golf cart setelah rute dan pengaturannya disetujui. Tampilkan pintu masuk dan momen makan atau minum kopi bersama."
      ],
      [
        "Sekitar Bukit Darmo Golf",
        "Tandai Fairway Nine Mall, The Adhiwangsa, dan Pakuwon Mall di peta. Cocokkan penanda dengan gambar jalan, hotel, hunian, dan kawasan bisnis."
      ],
      [
        "Ruang Hijau di Kota",
        "Beralih dari lalu lintas dan gedung tinggi ke pepohonan, hamparan fairway, dan kolam. Tutup dengan panorama lapangan berlatar gedung kota."
      ]
    ],
    "visual": [
      "Buka dengan gambar udara Surabaya Barat. Pertahankan penanda BDG saat animasi garis memperlihatkan rute yang sudah diverifikasi.",
      "Sambungkan setiap penanda peta dengan rekaman perjalanan di simpang atau lokasi yang sama. Hindari janji waktu tempuh atau kondisi lalu lintas.",
      "Redam suara kota secara bertahap dan hadirkan suara alami lapangan ketika gambar beralih dari gedung ke pepohonan."
    ],
    "safety": [
      "Periksa rute, nama tempat, dan izin rekam. Hindari klaim waktu tempuh atau akses langsung yang belum terverifikasi.",
      "Susun produksi dengan berpegang pada empat unsur utama penceritaan: aksesibilitas, keterpaduan golf dengan pusat perbelanjaan, destinasi di sekitar, dan pengalaman jeda dari suasana perkotaan.",
      "Sebelum produksi, siapkan peta lokasi syuting untuk menentukan urutan pengambilan gambar yang paling efisien.",
      "Tentukan titik pengambilan gambar yang sesuai di sekitar Fairway Nine Mall dan The Adhiwangsa untuk memperlihatkan lingkungan perkotaan di sekitarnya.",
      "Ambil B-roll tambahan berupa jalan dan gedung di sekitar, eksterior mal, lanskap lapangan golf, serta transisi visual dari suasana kota ke area hijau."
    ]
  },
  "Discover the Full Course Experience": {
    "concept": "Mengenal Lapangan, Fasilitas, dan Pengalaman Bermain",
    "storyFocus": "Kenali permukaan lapangan, desain hole, fasilitas latihan, dan tantangan di sepanjang 18 hole.",
    "hook": "Sudah tahu semua yang ada di Bukit Darmo Golf?",
    "key": "Setiap lapangan punya karakter. Temukan apa yang membuat lapangan kami berbeda.",
    "ost": "LEBIH BANYAK YANG BISA DIJELAJAHI. 18 Hole. Tak Terhitung Pengalaman Bermain.",
    "cta": "Jelajahi Lapangan Bukit Darmo Golf.",
    "focus": [
      [
        "Detail Permukaan Lapangan",
        "Beralih dari panorama fairway ke detail tee box, tekstur rumput, pasir bunker, dan permukaan green."
      ],
      [
        "Karakter Setiap Hole",
        "Perlihatkan bentuk hole par 3, par 4, dan par 5 pilihan dari tee hingga green. Sorot kolam, bunker, atau belokan yang menjadi ciri khasnya."
      ],
      [
        "Fasilitas Pendukung Golf",
        "Rekam aktivitas di Aquatic Driving Range, area latihan pukulan, putting green, dan area chipping. Tampilkan golf cart, loker, dan fasilitas clubhouse yang tersedia."
      ],
      [
        "Tantangan Saat Bermain",
        "Minta pegolf menjelaskan pilihan stik atau titik jatuh bola, lalu ikuti hasil pukulannya."
      ],
      [
        "Pengalaman Bermain Seutuhnya",
        "Rangkai pemanasan, pukulan pertama, approach, dan putt terakhir dengan momen spontan antarpemain."
      ]
    ],
    "visual": [
      "Padukan panorama hole dengan detail rumput dan pergerakan bola. Cantumkan nomor hole dan nilai par yang sudah dicek.",
      "Hubungkan latihan dan permainan lewat transisi singkat. Rekam fasilitas saat digunakan dan pertahankan suara ayunan serta pukulan."
    ],
    "safety": [
      "Tinjau hole pilihan bersama pegolf profesional. Periksa tata letak, nilai par, dan penjelasan teknis sebelum syuting.",
      "Pastikan fasilitas yang ditampilkan tersedia dan boleh direkam. Hindari mengulang cerita renovasi driving range atau drainase.",
      "Minta persetujuan peserta dan pilih posisi kamera di luar jalur permainan aktif."
    ]
  },
  "Picture-Perfect Moments": {
    "concept": "Menjelajahi Spot Foto Terbaik di Bukit Darmo Golf",
    "storyFocus": "Jelajahi spot foto, gaya berpakaian, dan momen spontan di BDG.",
    "hook": "Sedang mencari spot foto berikutnya?",
    "key": "Lebih dari sekadar foto golf, ada momen yang layak diabadikan.",
    "ost": "MOMEN YANG LAYAK DIABADIKAN.",
    "cta": "Abadikan Momenmu di Bukit Darmo Golf.",
    "focus": [
      [
        "Panorama di Fairway",
        "Bingkai pegolf dengan latar fairway, deretan pohon, dan gedung kota. Tampilkan hasil foto lanskapnya."
      ],
      [
        "Spot Foto Khas",
        "Jelajahi sudut pilihan di Aquatic Driving Range, sekitar kolam, dan clubhouse. Bedakan komposisi di tiap lokasi."
      ],
      [
        "Gaya dan Busana Golf",
        "Beralih dari detail busana serta aksesori ke potret dengan stik dan tas golf. Tangkap momen spontan di sela pose."
      ],
      [
        "Sudut yang Tepat",
        "Perlihatkan bagaimana perubahan kecil pada sudut kamera atau cahaya menonjolkan latar dalam potret."
      ],
      [
        "Momen untuk Dibagikan",
        "Tutup dengan galeri lanskap, potret, dan foto spontan dari berbagai lokasi saat teman-teman memilih favorit mereka."
      ]
    ],
    "visual": [
      "Perkenalkan tiap lokasi lewat gambar lebar. Sambungkan gerakan kamera ke hasil foto dengan suara rana yang lembut.",
      "Selang-selingkan potret berpose dengan momen spontan. Jaga warna dan pencahayaan tetap selaras di galeri akhir."
    ],
    "safety": [
      "Survei beberapa lokasi pada jam yang direncanakan. Periksa cahaya, latar, dan akses sebelum memilih sudut.",
      "Siapkan busana dan properti bersama peserta. Minta izin penggunaan video dan foto dari semua orang yang ditampilkan.",
      "Gunakan lokasi yang diizinkan saat jeda bermain dan jaga akses fasilitas tetap terbuka tanpa mengganggu permainan."
    ]
  },
  "Your Golf Event Starts Here": {
    "concept": "Bukit Darmo Golf sebagai Destinasi Gathering dan Acara Golf",
    "storyFocus": "Dari main golf bareng hingga turnamen, acara perusahaan, dan tantangan bertema.",
    "hook": "Sedang merencanakan golf bareng atau turnamen? Adakan di Bukit Darmo Golf!",
    "key": "Apa pun yang mempertemukan komunitas golfmu, mulailah di Bukit Darmo Golf.",
    "ost": "ACARA GOLFMU DIMULAI DI SINI. GOBAR. TURNAMEN. ACARA PERUSAHAAN. DAN LAINNYA.",
    "cta": "Rencanakan Acara Golf Berikutnya di Bukit Darmo Golf.",
    "focus": [
      [
        "Kumpulkan Teman Bermain",
        "Tampilkan suasana gobar, pertemuan komunitas, atau acara perusahaan melalui sapaan, foto bersama, dan pukulan pertama."
      ],
      [
        "Gelar Turnamen Golf",
        "Rangkai registrasi, identitas acara, pengarahan, pembukaan, papan skor, dan penyerahan trofi."
      ],
      [
        "Kreasikan Acara Golfmu",
        "Gunakan dokumentasi berizin dari acara bertema seperti Par-tigo, lomba longest drive, atau kompetisi putting yang benar-benar berlangsung."
      ],
      [
        "Kebersamaan Seusai Turnamen",
        "Rekam momen berkenalan, tawa, dan perayaan bersama di clubhouse. Sertakan jamuan jika menjadi bagian acara."
      ],
      [
        "Acara Golf Berikutnya",
        "Gabungkan cuplikan terbaik dari berbagai acara. Tutup dengan ajakan merencanakan acara dan kontak resmi yang sudah dicek."
      ]
    ],
    "visual": [
      "Rangkai cuplikan berbagai acara dengan tempo dinamis. Beri label agar penonton bisa membedakan gobar, acara perusahaan, dan turnamen.",
      "Seimbangkan kompetisi dengan obrolan dan perayaan. Selaraskan warna arsip dan rekaman baru, lalu beri waktu untuk membaca ajakan penutup."
    ],
    "safety": [
      "Tinjau arsip yang tersedia seperti PGC Golf, Par-tigo, Garuda 17 Swingfest, dan Metro Golf League. Pastikan izin penggunaan ulang dan lengkapi adegan bila perlu.",
      "Periksa format acara, fasilitas, dukungan, dan kontak bersama klub. Tandai pilihan yang perlu dibicarakan lebih lanjut dan hindari menjanjikan paket yang belum pasti.",
      "Minta izin penyelenggara dan peserta. Lindungi data registrasi dan jangan mengganggu jalannya permainan."
    ]
  },
  "A Day at Bukit Darmo Golf": {
    "storyFocus": "Dari registrasi di clubhouse hingga makan bersama seusai bermain.",
    "concept": "Pengalaman Lengkap Bermain Golf di Bukit Darmo Golf",
    "hook": "Kamu pikir pengalaman bermain golf dimulai dan berakhir di lapangan?",
    "key": "Masih banyak yang bisa dinikmati di luar 18 hole.",
    "ost": "LEBIH DARI YANG TERLIHAT.",
    "cta": "Nikmati Lebih Banyak Pengalaman di Bukit Darmo Golf.",
    "focus": [
      [
        "Kedatangan dan Registrasi",
        "Ikuti pegolf dari pintu masuk clubhouse ke meja registrasi. Rekam sambutan staf dan proses pendaftaran."
      ],
      [
        "Persiapan Sebelum Bermain",
        "Rekam pegolf berganti sepatu di ruang loker, memeriksa perlengkapan, dan melakukan pemanasan di driving range atau putting green."
      ],
      [
        "Pengalaman di Lapangan",
        "Rekam persiapan golf cart dan pukulan pertama. Padukan pukulan di fairway, approach, dan putt dengan panorama lapangan dan interaksi antarpemain."
      ],
      [
        "Seusai Satu Putaran",
        "Ikuti rombongan meninggalkan green terakhir dan kembali ke clubhouse untuk beristirahat."
      ],
      [
        "Santapan di Clubhouse",
        "Perlihatkan suasana restoran, detail hidangan, dan minuman yang disajikan. Tutup dengan obrolan santai di meja makan."
      ]
    ],
    "visual": [
      "Ikuti pegolf yang sama di setiap lokasi. Sambungkan gerakan antaradegan agar perjalanan terasa utuh.",
      "Padukan panorama dengan detail perlengkapan, ayunan, dan hidangan. Hubungkan adegan lewat suara obrolan, golf cart, dan pukulan bola."
    ],
    "safety": [
      "Siapkan satu atau dua pegolf. Jadwalkan adegan sesuai urutan kunjungan dari resepsionis, ruang loker, area latihan, golf cart, lapangan, hingga restoran.",
      "Pastikan layanan tersedia bersama staf dan siapkan pilihan hidangan serta minuman bersama tim restoran.",
      "Minta izin peserta, jaga privasi di ruang ganti, dan pastikan syuting tidak mengganggu permainan."
    ]
  },
  "Always Another Reason to Play": {
    "storyFocus": "Empat alasan pegolf terus kembali bermain.",
    "concept": "Mengapa Golf Selalu Menarik?",
    "hook": "Mengapa kita terus kembali ke permainan yang tak pernah bisa kita kuasai sepenuhnya?",
    "key": "Selalu ada pukulan berikutnya, tantangan baru, dan alasan lain untuk kembali.",
    "ost": "MENGAPA KITA TERUS KEMBALI.",
    "cta": "Selalu Ada Alasan untuk Bermain Lagi.",
    "focus": [
      [
        "Pukulan yang Dinanti",
        "Setelah beberapa percobaan, rekam pukulan yang pas dan reaksi pegolf. Munculkan grafis pencapaian saat stik mengenai bola."
      ],
      [
        "Tantangan Tanpa Akhir",
        "Ubah posisi atau jarak bola. Minta presenter menjelaskan pilihan pukulan yang berbeda. Tampilkan grafis level dan tantangan baru."
      ],
      [
        "Senangnya Melihat Kemajuan",
        "Bandingkan rekaman latihan dari waktu berbeda. Tandai peningkatan akurasi atau konsistensi yang nyata dengan grafis kenaikan level."
      ],
      [
        "Di Luar Permainan",
        "Redupkan grafis saat teman-teman berjalan bersama, tertawa, dan merencanakan putaran berikutnya."
      ]
    ],
    "visual": [
      "Selang-selingkan presenter yang berbicara ke kamera dengan contoh nyata di area latihan dan lapangan. Beri jeda yang jelas antarbab.",
      "Samakan gaya pixel art untuk lencana, indikator kemajuan, dan pergantian level. Jaga agar wajah dan lintasan bola tetap terlihat."
    ],
    "safety": [
      "Latih empat poin bersama satu presenter. Siapkan grafis dan penanda suara sebelum syuting.",
      "Rekam percobaan dan reaksi asli. Gunakan rekaman yang sebanding untuk menunjukkan kemajuan dan sisakan ruang untuk grafis.",
      "Pastikan izin lokasi dan persetujuan peserta. Tempatkan presenter dan kru di luar area pukulan aktif."
    ]
  },
  "It's Never Just a Game": {
    "storyFocus": "Persahabatan, tantangan diri, perkembangan pribadi, dan jeda dari rutinitas.",
    "concept": "Menemukan Makna Golf di Luar Permainan",
    "hook": "Bermain golf bukan sekadar memukul bola. Ada banyak cerita di sepanjang perjalanan.",
    "key": "Golf lebih dari sekadar permainan. Ada persahabatan, tantangan, dan pelajaran di setiap putaran.",
    "ost": "TAK PERNAH SEKADAR PERMAINAN.",
    "cta": "Rasakan Lebih dari Sekadar Permainan di Bukit Darmo Golf.",
    "focus": [
      [
        "Awal Sebuah Pertemanan",
        "Rekam perkenalan di tee, langkah bersama, dan perhatian kecil yang membuat rekan bermain menjadi teman."
      ],
      [
        "Menghadapi Tantangan Diri",
        "Ikuti pegolf setelah pukulan meleset. Rekam saat ia menarik napas, mengamati posisi bola, dan memilih pukulan berikutnya."
      ],
      [
        "Proses Mengembangkan Diri",
        "Kembali ke sesi latihan. Tunjukkan kesabaran saat mengulang gerakan dan kepercayaan diri yang tumbuh setelah melakukan penyesuaian."
      ],
      [
        "Di Luar Permainan",
        "Perlambat tempo lewat panorama fairway, jeda untuk menikmati suasana, dan obrolan santai seusai bermain."
      ]
    ],
    "visual": [
      "Bangun alur emosi dari obrolan akrab, rasa kecewa, dan kembalinya konsentrasi hingga momen tenang.",
      "Selang-selingkan detail ekspresi dan gerak tubuh dengan panorama lapangan. Beri ruang bagi suara langkah, tarikan napas, dan obrolan alami."
    ],
    "safety": [
      "Pilih pegolf dari beragam latar belakang. Rekam interaksi alami tanpa merekayasa kegagalan atau reaksi.",
      "Sediakan waktu untuk latihan, permainan, dan momen spontan setelahnya. Minta izin sebelum merekam percakapan pribadi.",
      "Pastikan posisi pengambilan gambar aman dan tidak mengganggu rutinitas pemain."
    ]
  },
  "What Brings You Back?": {
    "storyFocus": "Pegolf yang rutin bermain di BDG berbagi alasan mereka kembali.",
    "concept": "Alasan Pegolf Kembali ke Bukit Darmo Golf",
    "hook": "Apa yang membuat para pegolf terus memilih Bukit Darmo Golf?",
    "key": "Setiap pegolf punya alasan untuk kembali. Kalau kamu?",
    "ost": "APA YANG MEMBUATMU KEMBALI?",
    "cta": "Apa Alasanmu untuk Kembali?",
    "focus": [
      [
        "Kenali Para Pegolf",
        "Perkenalkan para pegolf saat mereka tiba, menyiapkan perlengkapan, dan bersiap bermain."
      ],
      [
        "Alasan Mereka Kembali",
        "Ajak setiap pegolf memilih satu atau dua hal yang paling berarti, dari kondisi lapangan, fasilitas, lokasi, suasana, komunitas, hingga pengalaman secara keseluruhan."
      ],
      [
        "Cerita dalam Gambar",
        "Pertahankan suara narasumber saat menampilkan green, fasilitas, sosok yang akrab, atau kebiasaan yang mereka ceritakan."
      ],
      [
        "Beragam Alasan untuk Kembali",
        "Rangkai jawaban yang berbeda dan tutup dengan pertanyaan tentang alasan penonton kembali."
      ]
    ],
    "visual": [
      "Buka dengan jawaban spontan. Tampilkan nama secara singkat, lalu sambungkan tiap wawancara dengan gambar yang sesuai.",
      "Jaga kejernihan suara di tengah suasana lapangan. Pilih satu gagasan khas dari setiap narasumber untuk versi akhir."
    ],
    "safety": [
      "Undang empat atau lima pegolf rutin dari beragam latar belakang. Bagikan pertanyaan terbuka terlebih dahulu dan biarkan mereka menjawab dengan kata-kata sendiri.",
      "Periksa kualitas suara wawancara dan minta izin penggunaan nama, gambar, serta kutipan.",
      "Periksa kebenaran informasi layanan dan fasilitas. Pertahankan maksud setiap narasumber saat menyunting."
    ]
  },
  "This Is Bukit Darmo Golf": {
    "storyFocus": "Film penutup tentang lapangan, orang-orang, dan cerita yang membentuk karakter Bukit Darmo Golf.",
    "concept": "Merayakan Segala Hal yang Membuat Bukit Darmo Golf Istimewa",
    "hook": "Setiap lapangan golf punya cerita. Inilah cerita kami.",
    "key": "Lebih dari sekadar lapangan golf. Di sinilah tak terhitung banyaknya cerita bertemu.",
    "ost": "INILAH BUKIT DARMO GOLF.",
    "cta": "Temukan kembali Bukit Darmo Golf.",
    "focus": [
      [
        "Pesona Lapangan",
        "Buka dengan gambar udara Bukit Darmo Golf. Susuri fairway, green, dan fasilitas klub, lalu sorot detail yang menjadi ciri khas lapangan."
      ],
      [
        "Tim di Balik Layar",
        "Ikuti tim saat menyiapkan lapangan dan fasilitas sebelum pegolf datang. Hadirkan kembali sosok yang pernah muncul dalam kampanye dan tunjukkan ketelitian mereka saat bekerja."
      ],
      [
        "Serunya Bermain Golf",
        "Sambungkan ayunan latihan di driving range dengan pukulan dari tee, approach, dan putt penentu. Tangkap kepuasan saat pukulan membaik dan serunya bersaing dengan teman."
      ],
      [
        "Momen Kebersamaan",
        "Tetap ikuti para pegolf setelah putt terakhir. Rekam tawa, obrolan dalam perjalanan kembali, dan waktu yang mereka habiskan bersama seusai bermain."
      ],
      [
        "Inilah Bukit Darmo Golf",
        "Rangkai gambar terbaik lapangan, fasilitas, tim, dan pegolf. Tampilkan “INILAH BUKIT DARMO GOLF.” Tutup dengan logo dan slogan “18 HOLES, COUNTLESS STORIES.”"
      ]
    ],
    "visual": [
      "Buka dengan gambar udara dan panorama lapangan yang tenang. Dekatkan kamera ke tangan yang bekerja, ekspresi wajah, dan detail permainan.",
      "Hubungkan cuplikan dari seluruh kampanye lewat kesamaan gerak dan transisi halus. Gunakan perubahan kecepatan dan gerak lambat seperlunya.",
      "Tingkatkan tempo penyuntingan dan intensitas musik menuju penutup yang emosional. Pertahankan suara langkah, ayunan stik, benturan bola, dan suasana lapangan.",
      "Jaga konsistensi warna dan batasi teks di layar. Sampaikan ajakan sebelum logo dan slogan penutup muncul."
    ],
    "safety": [
      "Kelompokkan rekaman sesuai tema kampanye. Pastikan izin penggunaan ulang dan persetujuan peserta.",
      "Pilih momen khas dari setiap tema dan hindari pengulangan gambar yang berlebihan.",
      "Rencanakan pengambilan gambar udara, fasilitas, aktivitas tim, dan pegolf untuk melengkapi bagian yang masih kurang.",
      "Periksa ketepatan informasi bersama tim yang ditampilkan. Patuhi aturan akses dan keselamatan lapangan selama syuting.",
      "Samakan rasio gambar, kualitas visual, dan warna antarklip. Pastikan logo dan slogan penutup terbaca jelas."
    ]
  },
    'Friendly Rivalry, Real Bragging Rights': {
    "storyFocus": "Persaingan seru dan candaan antarteman.",
    "concept": "Saat Teman Jadi Lawan",
    "hook": "Permainan santai berubah serius begitu skor mulai dihitung. Siapa yang bakal unggul?",
    "key": "Persaingan kecil membuat setiap putaran bersama teman semakin seru.",
    "ost": "Teman di Lapangan. Saingan di Kartu Skor.",
    "cta": "Tandai teman yang selalu mengubah permainan santai jadi pertandingan.",
    "focus": [
      [
        "Putaran Santai Bersama Teman",
        "Rekam para sahabat saat tiba, pemanasan, dan bercanda sebelum pukulan pertama."
      ],
      [
        "Tantangan Pun Dimulai",
        "Tangkap momen ketika seorang pemain mengajak temannya beradu skor."
      ],
      [
        "Setiap Pukulan Berarti",
        "Padukan putt penting dengan ekspresi tegang dan godaan teman."
      ],
      [
        "Tawa di Akhir Permainan",
        "Tampilkan skor akhir, selebrasi, dan candaan soal tanding ulang."
      ]
    ],
    "visual": [
      "Beralih dari pemanasan santai ke detail kartu skor saat persaingan memanas.",
      "Pertahankan suara candaan dan beri waktu untuk melihat reaksi kelompok setelah pukulan penting."
    ],
    "safety": [
      "Pastikan aturan skor dan cara menentukan pemenang sebelum syuting.", "Jaga persaingan tetap seru dan alami. Jangan mengarahkan ayunan yang berbahaya atau menekan peserta."
    ]
  },
    'Two Golfers vs. One Pro': {
    "storyFocus": "Kerja sama dua golfer menghadapi keahlian seorang profesional.",
    "concept": "Kerja Sama Tim vs. Keahlian Profesional",
    "hook": "Dua golfer. Satu profesional. Bisakah kerja sama tim membawa kemenangan?",
    "key": "Kerja sama tim bisa memberi pilihan pukulan lebih baik, tetapi hasilnya tetap ditentukan di lapangan.",
    "ost": "2 vs. 1 — Kerja Sama vs. Keahlian",
    "cta": "Siapa yang kamu ajak satu tim untuk melawan pegolf profesional?",
    "focus": [
      [
        "Kenali Para Pemain",
        "Perkenalkan kedua rekan setim dan pegolf profesional yang mereka hadapi."
      ],
      [
        "Kenali Aturan Main",
        "Keduanya memukul lalu memilih posisi bola terbaik. Keduanya memukul lagi dari sana. Sang profesional memainkan bolanya sendiri. Skor terendah menang."
      ],
      [
        "Saat Tim Beraksi",
        "Rekam diskusi tim saat memilih bola, lalu tampilkan respons sang profesional."
      ],
      [
        "Pukulan Penentu Hasil",
        "Tampilkan skor sebelum pukulan penting dan ikuti bola hingga berhenti."
      ],
      [
        "Skor Akhir Pertandingan",
        "Bandingkan total skor dan rekam reaksi kedua pihak."
      ]
    ],
    "visual": [
      "Tandai bola pilihan tim dan tunjukkan posisi pukulan berikutnya.",
      "Perbarui papan skor setelah setiap hole. Selang-selingkan diskusi tim dan reaksi sang profesional."
    ],
    "safety": [
      "Pastikan format scramble, jumlah hole, sistem skor, dan aturan seri.", "Jauhkan kru kamera dari jalur pukulan aktif dan hentikan syuting jika permainan atau kondisi lapangan menjadi tidak aman."
    ]
  },
    'Can You Guess the Distance?': {
    "storyFocus": "Menguji ketepatan dalam memperkirakan jarak.",
    "concept": "Percaya pada Matamu",
    "hook": "Tanpa alat ukur, cukup pakai mata. Berapa jaraknya?",
    "key": "Menaksir jarak membantu pegolf membaca lapangan dan menentukan pukulan.",
    "ost": "Berapa Yard?",
    "cta": "Seberapa dekat tebakanmu dengan jarak sebenarnya? Tulis di komentar!",
    "focus": [
      [
        "Temukan Titik Sasaran",
        "Tunjukkan posisi pemain dan tandai sasaran dari sudut pandang mereka."
      ],
      [
        "Saatnya Menebak Jarak",
        "Rekam tebakan setiap pemain dalam yard."
      ],
      [
        "Sekarang Giliran Kamu",
        "Tahan gambar sasaran selama tiga detik agar penonton bisa menebak."
      ],
      [
        "Ungkap Jarak Sebenarnya",
        "Tampilkan hasil rangefinder dan sorot tebakan terdekat."
      ]
    ],
    "visual": [
      "Pertahankan sudut pandang yang sama dan tampilkan hitung mundur tiga detik sebelum jawaban muncul.",
      "Bandingkan setiap tebakan dengan hasil pengukuran dalam yard."
    ],
    "safety": [
      "Gunakan titik awal dan sasaran yang sama untuk semua pemain. Verifikasi hasil rangefinder dan gunakan yard secara konsisten.", "Rahasiakan jarak sebenarnya sampai semua pemain dan penonton mendapat waktu untuk menebak.", "Pastikan pemain dan kru kamera berada di luar jalur pukulan aktif serta tetap di area permainan yang diizinkan."]
  },
    'Risk It or Play It Safe?': {
    "storyFocus": "Dua strategi berbeda dalam menghadapi satu hole.",
    "concept": "Dua Strategi, Satu Hole",
    "hook": "Hole yang sama, dua jalur berbeda. Kamu akan memilih yang mana?",
    "key": "Pilihan yang tepat dimulai dengan membaca hole, posisi bola, dan pukulan yang mampu kamu lakukan.",
    "ost": "Agresif vs. Main Aman",
    "cta": "Kamu akan mengambil jalur berisiko atau memilih cara yang lebih aman?",
    "focus": [
      [
        "Baca Kondisi Hole",
        "Dari tee, perlihatkan green, rintangan, dan area sasaran untuk masing-masing jalur."
      ],
      [
        "Tentukan Strategi Bermain",
        "Minta satu pegolf menjelaskan peluang memotong tikungan fairway dan lawannya menjelaskan alasan memilih jalur aman meski jarak ke green lebih jauh."
      ],
      [
        "Dua Jalur Berbeda",
        "Ikuti kedua pukulan pertama. Tandai posisi akhir bola, lalu bandingkan jarak dan sudut pukulan menuju green."
      ],
      [
        "Bandingkan Hasil Permainan",
        "Ikuti keduanya sampai bola masuk lubang. Tampilkan skor akhir dan tanyakan bagaimana pukulan pertama memengaruhi sisa permainan."
      ]
    ],
    "visual": [
      "Gambarkan kedua jalur dengan warna berbeda dan beri label pada masing-masing strategi.",
      "Gunakan layar terbagi untuk membandingkan posisi bola setelah pukulan penting.",
      "Perbarui jumlah pukulan tiap pemain setelah setiap pukulan. Tampilkan penalti secara terpisah dan masukkan ke total akhir. Tunjukkan pemenang atau hasil seri."
    ],
    "safety": [
      "Pilih dua pegolf dengan kemampuan seimbang dan satu hole dengan dua jalur yang aman dimainkan. Utamakan par 4 dengan tikungan (dogleg). Sesuaikan grafis dengan bentuk hole sebenarnya.",
      "Mulai dari tee yang sama. Setiap pegolf memainkan bolanya sendiri sampai masuk lubang. Hitung seluruh pukulan dan penalti. Total terendah menang. Jika sama, pertandingan berakhir seri.",
      "Jauhkan pemain dan kru kamera dari jalur pukulan aktif. Jangan meminta pemain mencoba jalur yang mereka anggap tidak aman.",
      "Sajikan hasil sebagai satu contoh. Jangan menyatakan bahwa salah satu strategi selalu menang."
    ]
  },
    'Mystery Club Challenge': {
    "storyFocus": "Menguji kemampuan beradaptasi dengan stik misteri.",
    "concept": "Satu Stik. Tiga Golfer. Dua Kesempatan.",
    "hook": "Tiga pegolf. Satu stik misteri. Siapa yang bisa paling dekat?",
    "key": "Stik yang berbeda dapat mengubah cara setiap pegolf menghadapi pukulan yang sama.",
    "ost": "Satu Stik. Dua Kesempatan. Terdekat Menang.",
    "cta": "Stik apa yang ingin kamu lihat diundi untuk tantangan berikutnya?",
    "focus": [
      [
        "Undi Stik Misteri",
        "Tampilkan hasil undian stik dan reaksi spontan para pemain."
      ],
      [
        "Tentukan Titik Sasaran",
        "Tunjukkan sasaran yang sama dan jelaskan bahwa hanya pukulan terbaik dari dua percobaan yang dihitung."
      ],
      [
        "Percobaan Pertama Setiap Pemain",
        "Tampilkan pukulan pertama setiap golfer dan jarak bola dari sasaran."
      ],
      [
        "Satu Kesempatan Terakhir",
        "Tampilkan penyesuaian setiap pemain pada percobaan kedua."
      ],
      [
        "Pukulan Terdekat Menang",
        "Bandingkan jarak terbaik setiap pemain dan umumkan pemenangnya."
      ]
    ],
    "visual": [
      "Bangun rasa penasaran sebelum undian, lalu sorot reaksi pemain.",
      "Pastikan sasaran terlihat dan tampilkan kedua hasil berdampingan. Sorot hasil terbaik setiap pemain."
    ],
    "safety": ["Gunakan titik awal, sasaran, jenis bola, dan metode pengukuran yang sama untuk semua pemain.","Beri setiap pegolf dua kesempatan dan hitung pukulan yang paling dekat dengan sasaran. Jika hasil seri, setiap pemain yang seri mendapat satu pukulan tambahan dari titik awal yang sama. Pukulan terdekat menang.","Undi stik misteri dari pilihan stik yang aman dan dapat digunakan oleh semua peserta."]
  },
  'A Fresh Look for Your Next Practice': {
    concept: 'Wajah Baru untuk Berlatih',
    hook: 'Driving range kini punya tampilan baru. Apa saja yang berubah?',
    key: 'Lihat lebih dekat pembaruan yang menyambut sesi latihanmu di Bukit Darmo Golf.',
    ost: 'Lihat yang Baru di Driving Range.',
    cta: 'Rencanakan sesi latihan berikutnya di Bukit Darmo Golf.',
    storyFocus: 'Tampilkan pembaruan terverifikasi, lalu suasana driving range saat digunakan.',
    focus: [
      ['Perbandingan yang Jelas', 'Padankan rekaman lama dengan sudut sekarang; lewati perbandingan jika rekaman tidak tersedia.'],
      ['Detail yang Diperbarui', 'Rekam hanya renovasi yang sudah dikonfirmasi, termasuk dinding, area rumput, dan karpet Sultan.'],
      ['Berlatih di Area Baru', 'Tampilkan golfer berlatih secara natural dengan izin dan tanpa mengganggu pengguna lain.'],
      ['Sudut Pandang Keseluruhan', 'Akhiri dengan gambar lebar fasilitas yang diperbarui saat digunakan.'],
    ],
    visual: [
      'Konfirmasikan setiap detail renovasi dan nama bahan dengan Operations sebelum perekaman.',
      'Gunakan sudut kamera yang sama untuk perbandingan sebelum-sesudah jika rekaman lama tersedia; jika tidak, rangkai detail terverifikasi menuju gambar lebar.',
      'Rekam hanya di area yang disetujui dan jaga privasi pengunjung.',
    ],
    safety: [
      'Pastikan cakupan renovasi dan nama bahan dikonfirmasi oleh Operations.',
      'Rekam setelah mendapat izin range, minta persetujuan peserta yang ditampilkan, dan jangan mengganggu pengunjung.',
    ],
  },
  'Your Next Golf Hangout': {
    concept: 'Waktu Seru di Driving Range',
    hook: 'Cari cara seru untuk menghabiskan waktu bersama teman?',
    key: 'Di driving range, latihan bisa menjadi waktu berkualitas bersama.',
    ost: 'Lebih dari Latihan. Waktu Bersama.',
    cta: 'Ajak temanmu berlatih di driving range Bukit Darmo Golf.',
    storyFocus: 'Teman berlatih bersama dan menikmati momen di sela pukulan.',
    focus: [
      ['Berkumpul di Range', 'Tampilkan teman-teman datang dan bersiap sebelum pukulan pertama.'],
      ['Bergantian Mengayun', 'Biarkan tiap orang mencoba dengan santai dan saling menyemangati.'],
      ['Serunya di Sela Latihan', 'Tangkap obrolan, tawa, dan perayaan kecil yang terasa natural.'],
      ['Satu Momen Bersama', 'Akhiri dengan kelompok menikmati momen terakhir setelah berlatih.'],
    ],
    visual: [
      'Jaga interaksi tetap santai dan tangkap momen alami di antara giliran memukul.',
      'Seimbangkan gambar lebar kelompok dengan close-up dukungan dan reaksi mereka.',
      'Tampilkan sesi range sebagai kegiatan sosial yang ramah bagi golfer dengan beragam kemampuan.',
    ],
    safety: [
      'Koordinasikan peserta, waktu perekaman, dan akses bay dengan Golf Operations.',
      'Pastikan semua peserta berada di belakang garis pukul aktif dan tidak mengganggu pengunjung lain.',
    ],
  },
  'Every Golfer Starts Somewhere': {
    concept: 'Semua Berawal dari Ayunan Pertama',
    hook: 'Baru mau mencoba golf? Mulai dari satu ayunan.',
    key: 'Sesi pertama yang ramah membuat golf terasa lebih mudah untuk dicoba.',
    ost: 'Ayunan Pertamamu Dimulai di Sini.',
    cta: 'Kunjungi Bukit Darmo Golf dan coba ayunan pertamamu.',
    storyFocus: 'Sesi latihan pertama yang ramah, dari persiapan sederhana hingga ayunan pertama.',
    focus: [
      ['Kunjungan Pertama', 'Kenalkan pemula dan driving range dengan suasana yang ramah.'],
      ['Persiapan Sederhana', 'Tunjukkan dasar perlengkapan dan satu arahan posisi yang mudah.'],
      ['Ayunan Pertama', 'Rekam percobaan pertama dan satu tips jelas dari instruktur.'],
      ['Langkah Kecil', 'Akhiri dengan kemajuan atau kesenangan yang nyata, tanpa menjanjikan pukulan sempurna.'],
    ],
    visual: [
      'Buat arahan singkat, praktis, dan mudah diikuti pemula.',
      'Tampilkan reaksi yang natural serta bimbingan instruktur tanpa merekayasa hasil sempurna.',
      'Gunakan close-up yang jelas pada persiapan dan gambar lebar untuk menunjukkan suasana range.',
    ],
    safety: [
      'Pastikan instruktur mendampingi dan memeriksa semua arahan golf.',
      'Gunakan bay yang disetujui, ikuti aturan range, dan jaga pengunjung lain tetap aman dari area ayunan.',
    ],
  },
  'Make Every Swing Count': {
    concept: 'Berlatih dengan Rencana yang Jelas',
    hook: 'Sudah punya rencana sebelum mulai memukul?',
    key: 'Target yang jelas dan rutinitas yang bisa diulang membuat latihan lebih terarah.',
    ost: 'Latihan dengan Tujuan.',
    cta: 'Simpan rutinitas ini untuk kunjungan range berikutnya.',
    storyFocus: 'Langkah sederhana untuk sesi latihan yang lebih fokus.',
    focus: [
      ['Mulai dengan Pemanasan', 'Awali dengan ayunan ringan dan persiapan sederhana.'],
      ['Tentukan Target', 'Pilih satu sasaran yang terlihat sebelum memulai rangkaian pukulan.'],
      ['Ulangi Rutinitas', 'Gunakan persiapan yang sama dan fokus pada kontak bola yang baik.'],
      ['Catat Satu Hal', 'Akhiri dengan satu hal yang ingin dibawa ke sesi berikutnya.'],
    ],
    visual: [
      'Beri nomor pada tiap tips dan tampilkan gerakannya sebelum label singkat muncul.',
      'Gunakan satu instruktur untuk memperagakan setiap langkah dengan framing yang konsisten.',
      'Jaga tips tetap praktis tanpa menjanjikan peningkatan skor atau jarak tertentu.',
    ],
    safety: [
      'Minta profesional golf memeriksa setiap tips dan demonstrasi.',
      'Rekam di bay yang disetujui, ikuti aturan range, dan jauhkan perlengkapan serta peserta dari ayunan aktif.',
    ],
  },
  'Every Golf Group Has One': {
    concept: 'Setiap Kelompok Punya Karakternya',
    hook: 'Siapa yang selalu ada di kelompok golfmu?',
    key: 'Beragam karakter membuat sesi bersama di driving range semakin seru.',
    ost: 'Kamu Tipe yang Mana?',
    cta: 'Tag kelompok golfmu dan pilih tipenya.',
    storyFocus: 'Empat karakter ringan yang terasa akrab di setiap kelompok golf.',
    focus: [
      ['Si Perfeksionis', 'Terus merapikan posisi, mengulang ayunan, lalu memeriksa lagi.'],
      ['Si Pengincar Jarak', 'Paling bersemangat saat pukulannya terbang jauh.'],
      ['Si Pelatih', 'Suka berbagi tips setelah memastikan temannya bersedia mendengar.'],
      ['Si Santai', 'Menikmati sesi tanpa menghitung setiap pukulan.'],
      ['Bareng Satu Kelompok', 'Satukan semua karakter dalam penutup yang hangat dan ringan.'],
    ],
    visual: [
      'Jaga humor tetap akrab dan berdasarkan kebiasaan umum, bukan penampilan atau kemampuan seseorang.',
      'Gunakan label karakter singkat, transisi cepat, dan reaksi yang natural.',
      'Akhiri dengan pertanyaan sederhana tentang karakter yang paling dikenal penonton.',
    ],
    safety: [
      'Gunakan peserta yang telah menyetujui perekaman dan pastikan semua adegan dibuat dengan aman.',
      'Rekam hanya di bay yang disetujui; jangan merekayasa ayunan melewati orang atau ke area terbatas.',
    ],
  },
  'Back to the Course': {
    concept: 'Melanjutkan Permainan Setelah Hujan',
    hook: 'Masih ingat rasanya mengayun stik pertama kali setelah hujan?',
    key: 'Fairway yang segar, udara yang lebih sejuk, dan serunya melanjutkan permainan yang sempat tertunda.',
    ost: 'Hujan Reda, Permainan Berlanjut.',
    cta: 'Temukan Kembali Serunya Bermain di Bukit Darmo Golf.',
    focus: [
      ['Sirene, Kembali Berteduh', 'Buka dengan layar gelap dan sirene cuaca singkat. Tampilkan para pegolf kembali dari lapangan menuju tempat berteduh.'],
      ['Hujan Menyapu Fairway', 'Dari tempat berteduh, perlihatkan hujan deras menyapu fairway yang kosong dan air memercik di green saat hujan mulai reda.'],
      ['Lapangan Siap untuk Bermain', 'Tampilkan Golf Operations memeriksa lapangan lalu memberi izin kepada rombongan untuk melanjutkan permainan.'],
      ['Ayunan Pertama Usai Hujan', 'Ikuti pegolf yang sama kembali ke bolanya untuk melakukan ayunan pertama; tutup dengan rombongan melanjutkan permainan.'],
    ],
    visual: [
      'Buka dengan suara hujan di atap dan tatapan antarpemain yang menunggu.',
      'Gunakan suara pukulan pertama sebagai tanda peralihan ke gambar yang lebih cerah dan tempo yang lebih cepat.',
      'Padukan ekspresi para pegolf dari dekat dengan gambar lebar fairway yang sama di BDG.',
    ],
    safety: [
      'Saat alarm cuaca berbunyi, hentikan permainan dan perekaman di area terbuka. Rekam suasana menunggu hanya dari tempat berlindung.',
      'Tampilkan izin resmi dari Golf Operations setelah pemeriksaan. Lanjutkan permainan dan perekaman di lapangan hanya setelah mendapat izin.',
    ],
  },
  'While the Rain Falls': {
    concept: 'Indahnya Bermain Golf di Tengah Gerimis',
    hook: 'Seperti apa Bukit Darmo Golf saat gerimis ringan?',
    key: 'Gerimis mengubah irama permainan.',
    ost: 'Sudut Pandang Berbeda. Kecintaan yang Sama pada Golf.',
    cta: 'Momen apa yang paling kamu sukai di lapangan?',
    focus: [
      ['Gerimis di Payung', 'Buka dengan gambar payung dari dekat. Biarkan suara tetesan pertama terdengar jelas.'],
      ['Langkah di Fairway', 'Ikuti dua pegolf yang berjalan bersama, lalu sorot sepatu mereka saat menyentuh rumput.'],
      ['Bola Bergulir', 'Rekam suara putter menyentuh bola, bola bergulir, lalu jatuh ke dalam lubang.'],
      ['Momen Bersama', 'Tahan gambar saat kedua pegolf tertawa kecil dan suara gerimis kembali terdengar.'],
    ],
    visual: [
      'Awali dengan close-up tetes gerimis di payung dan dedaunan, lalu perlihatkan pegolf bergerak menyusuri fairway.',
      'Tangkap tekstur rumput dan green yang basah dengan cahaya alami dan gerakan kamera yang lembut.',
      'Beralih dari detail dekat ke satu gambar lebar yang memperlihatkan keindahan tenang dan suasana Bukit Darmo Golf.',
      'Biarkan suara gerimis dan suasana lapangan menjadi ambience alami yang halus, mendukung visual.',
    ],
    safety: [
      'Rekam hanya saat gerimis ringan dan Golf Operations telah mengizinkan permainan sekaligus pengambilan gambar.',
      'Segera berhenti dan berlindung jika ada peringatan atau kondisi berbahaya, termasuk petir, angin kencang, atau genangan yang membahayakan.',
    ],
  },
  "Don't Let the Rain Ruin Your Game": {
    concept: 'Kiat dan Strategi Bermain Golf di Lapangan Basah',
    hook: 'Fairway basah, grip licin, dan pukulan sulit diprediksi. Apa yang perlu kamu ubah?',
    key: 'Saat kondisi lapangan berubah, sesuaikan persiapan dan pilihan pukulanmu.',
    ost: 'Bermain Cerdas di Kondisi Basah.',
    cta: 'Simpan Kiat Ini untuk Putaran Berikutnya.',
    focus: [
      ['Siapkan Perlengkapan Utama', 'Sebelum bermain, siapkan handuk cadangan, sarung tangan hujan, payung, dan pelindung tas tahan air. Tunjukkan cara menyimpan tiap barang agar mudah dijangkau.'],
      ['Jaga Grip Tetap Kering', 'Tunjukkan pegolf mengeringkan grip sebelum memukul dan memakai sarung tangan hujan bila diperlukan.'],
      ['Periksa Kestabilan Pijakan', 'Minta pegolf profesional memperagakan posisi yang seimbang dan cara memeriksa pijakan sebelum memukul. Gunakan area latihan yang disetujui dan jangan membuat adegan terpeleset.'],
      ['Sesuaikan Jarak Pukulan', 'Tandai titik jatuh dan titik berhenti bola, lalu minta pegolf profesional menjelaskan pengaruh lie aktual dan jarak gulir di rumput basah terhadap pilihan stik. Batasi penjelasan pada kondisi pukulan yang diperagakan.'],
    ],
    visual: [
      'Beri nomor dan judul singkat saat setiap peragaan dimulai.',
      'Gunakan dua penanda untuk titik jatuh dan titik berhenti bola, lalu tampilkan penjelasan pegolf profesional.',
      'Tutup dengan daftar empat kiat yang mudah dibaca saat penonton menjeda video.',
    ],
    safety: [
      'Minta pegolf profesional memeriksa setiap kiat dan memperagakan pukulan di area latihan yang telah disetujui.',
      'Ikuti arahan Golf Operations. Berhenti saat ada peringatan atau cuaca berbahaya. Jangan merekayasa adegan terpeleset atau ayunan berisiko.',
      'Pastikan pegolf, kru, dan peralatan berada di pijakan yang stabil. Lindungi kamera dan baterai dari air, serta jauhkan kabel dari jalur yang basah dan area ayunan.',
    ],
  },
  'The Hands Behind the Course': {
    concept: 'Tim yang Menjaga Kesiapan Lapangan',
    storyFocus: 'Satu anggota tim perawatan menunjukkan pemeriksaan setelah hujan dan bagaimana tugasnya membantu menjaga kesiapan lapangan.',
    hook: 'Siapa yang memastikan lapangan siap sebelum ayunan pertamamu?',
    key: 'Di balik setiap putaran, ada tim yang memperhatikan setiap detail lapangan.',
    ost: 'Sebelum Ayunan Pertamamu, Mereka Sudah Bekerja.',
    cta: 'Kenali Tim di Balik Setiap Putaranmu.',
    focus: [
      ['Berkenalan dengan Petugas', 'Perkenalkan satu anggota tim perawatan dengan nama dan perannya saat bersiap melakukan pemeriksaan nyata setelah hujan. Tegaskan bahwa ia bagian dari tim perawatan yang lebih luas.'],
      ['Pemeriksaan Pertama', 'Tampilkan pemeriksaan pertama yang benar-benar dilakukan setelah hujan dan kondisi yang diperiksa. Konfirmasikan tugas dan penjelasannya dengan Golf Operations.'],
      ['Detail yang Jarang Terlihat', 'Rekam anggota tim saat melakukan tugas tersebut, lalu gunakan satu kalimat singkat untuk menjelaskan bagaimana pekerjaan itu mendukung kondisi lapangan yang dibutuhkan golfer.'],
      ['Dari Sudut Pandangnya', 'Tampilkan kembali bagian fairway yang sama dalam gambar lebar saat ia beranjak ke lokasi berikutnya.'],
    ],
    visual: [
      'Buka dengan tangan yang sedang bekerja, lalu tampilkan wajah dan nama petugas.',
      'Gunakan satu jawaban wawancara singkat dalam satu kalimat dan padukan dengan gambar pekerjaannya agar cerita muat dalam 30–45 detik.',
      'Jaga agar suara petugas dan peralatannya terdengar jelas. Tutup dengan pemandangan lapangan dari sudut pandangnya.',
    ],
    safety: [
      'Minta izin anggota tim untuk merekam dirinya dan pekerjaannya. Ikuti arahan akses setelah hujan dan jangan mengganggu pekerjaan perawatan yang sedang berlangsung.',
      'Rekam dari jarak aman di sekitar alat bergerak, air, serta permukaan basah atau miring. Pastikan kru dan tim perekaman berpijak stabil.',
      'Tampilkan pekerjaan yang benar-benar dilakukan dan konfirmasikan penjelasannya dengan Golf Operations sebelum publikasi.',
    ],
  },
  'Where Does the Rain Go?': {
    concept: 'Menelusuri Perjalanan Air Hujan',
    hook: 'Saat hujan turun di lapangan golf, ke mana semua air itu mengalir?',
    key: 'Apa yang terjadi di bawah permukaan ikut menentukan bagaimana lapangan di atasnya dirawat.',
    ost: 'Ikuti Perjalanan Air Hujan.',
    cta: 'Bagian mana dari lapangan yang ingin kamu jelajahi berikutnya?',
    focus: [
      ['Saat Hujan Turun', 'Buka dengan tetesan air yang jatuh di satu area rumput yang mudah dikenali di Bukit Darmo Golf.'],
      ['Jalur Masuk Air', 'Ikuti aliran air menuju titik drainase yang ditunjukkan Golf Operations. Perlihatkan letaknya terhadap area rumput tadi.'],
      ['Ikuti Alirannya', 'Telusuri jalur dengan rekaman nyata di titik-titik terverifikasi yang bisa diakses. Gunakan diagram berlabel untuk menghubungkan bagian yang tidak terlihat langsung.'],
      ['Tujuan Akhir Air', 'Tampilkan tujuan yang telah dikonfirmasi. Minta Operations menjelaskan satu cara terverifikasi jalur ini mendukung perawatan lapangan.'],
    ],
    visual: [
      'Bangun alur visual yang jelas dari permukaan lapangan hingga titik tujuan yang telah dikonfirmasi. Gunakan diagram untuk menggambarkan bagian yang tidak dapat direkam langsung.',
      'Cocokkan setiap titik terverifikasi pada diagram dengan penanda nyata di rekaman, lalu beri label pada titik masuk dan tujuan.',
      'Minta anggota tim Operations menjelaskan jalur dan kaitannya dengan perawatan lapangan menggunakan bahasa sederhana. Tutup dengan kembali ke gambar pembuka.',
    ],
    safety: [
      'Konfirmasikan jalur air, tujuan akhir, dan ilustrasi dengan Golf Operations sebelum publikasi.',
      'Rekam hanya dari lokasi yang diizinkan. Jangan memasuki saluran atau area terbatas.',
      'Hindari klaim yang belum terverifikasi tentang kapasitas drainase, waktu pemulihan, atau kapan permainan bisa dilanjutkan.',
    ],
  },
};
