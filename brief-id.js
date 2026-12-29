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
  "Two Golfers vs. One Pro": ["Dua golfer bermain sebagai tim dalam format scramble melawan satu pegolf profesional. Ikuti keputusan, pukulan terbaik, dan skor akhir untuk melihat apakah kerja sama tim mampu mengungguli keahlian individu.","Bangun ketegangan lewat adu strategi tim melawan keahlian pegolf profesional."],
  "Can You Guess the Distance?": ["Ajak golfer dan penonton menaksir jarak ke sasaran sebelum mengungkap hasil pengukuran dengan rangefinder.","Ajak penonton ikut menebak sambil menguji kejelian golfer dalam memperkirakan jarak."],
  "Risk It or Play It Safe?": ["Dua golfer memainkan hole yang sama dengan strategi berbeda. Satu memilih jalur agresif untuk mencari keunggulan, sementara yang lain memilih jalur yang lebih aman. Ikuti keputusan mereka dan bandingkan hasilnya.","Tunjukkan bagaimana pilihan strategi di lapangan memengaruhi hasil permainan pada satu hole."],
  "Mystery Club Challenge": ["Tiga golfer mengundi satu stik untuk digunakan bergantian. Setiap pemain mendapat dua kesempatan untuk memukul bola sedekat mungkin ke sasaran yang sama. Pukulan terdekat menang.","Tampilkan kreativitas, kemampuan beradaptasi, dan hasil tak terduga lewat tantangan golf yang seru."],
  'Little Wonders of Bukit Darmo Golf': ['Tampilkan pepohonan, burung, tupai, air, dan momen kecil kehidupan alam di sekitar lapangan.', 'Perkenalkan keindahan alam di sekitar BDG.'],
  'More to Explore Around BDG': ['Tunjukkan lokasi BDG yang mudah dijangkau serta hubungan dengan destinasi dan fasilitas di sekitarnya.', 'Soroti lokasi dan pengalaman yang tersedia di sekitar BDG.'],
  'Discover the Full Course Experience': ['Jelajahi permukaan lapangan, karakter setiap hole, fasilitas, dan tantangan satu putaran penuh.', 'Perkenalkan beragam pengalaman di lapangan.'],
  'Picture-Perfect Moments': ['Panduan singkat menuju pemandangan dan spot foto menarik untuk menangkap gaya serta momen golf.', 'Tampilkan lokasi dan momen yang layak diabadikan.'],
  'Your Golf Event Starts Here': ['Tunjukkan bagaimana turnamen dan acara golf mempertemukan orang dalam pengalaman bersama di BDG.', 'Perkenalkan BDG sebagai tempat acara golf.'],
  'A Day at Bukit Darmo Golf': ['Ikuti perjalanan tamu dari registrasi dan persiapan hingga bermain, bersantai, dan menikmati hidangan.', 'Tampilkan pengalaman lengkap tamu di BDG.'],
  'Always Another Reason to Play': ['Jelajahi kepuasan dari pukulan yang baik, tantangan baru, perkembangan, dan pengalaman yang membuat golfer kembali.', 'Tunjukkan alasan golfer terus menikmati permainan.'],
  "It's Never Just a Game": ['Ceritakan persahabatan, tantangan pribadi, dan momen bermakna yang tumbuh melalui golf.', 'Tampilkan nilai sosial dan emosional di balik golf.'],
  'What Brings You Back?': ['Kumpulkan testimoni jujur dari golfer tentang alasan mereka kembali, disertai visual yang sesuai dengan cerita mereka.', 'Kenali hal yang dihargai golfer dari pengalaman langsung mereka.'],
  'This Is Bukit Darmo Golf': ['Rangkum lapangan, fasilitas, tim, permainan, dan hubungan antargolfer melalui cuplikan terbaik kampanye.', 'Tutup kampanye dengan film yang merangkum identitas BDG.'],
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
    period: 'MAR – MEI', periodFull: 'Maret – Mei 2027',
    desc: 'Dari kehidupan alam hingga acara golf, kenali lima sisi khas Bukit Darmo Golf.',
    tagline: 'Temukan keunikan Bukit Darmo Golf.',
    flowIntro: 'Lima video mengajak penonton mengenal alam, kawasan sekitar, karakter lapangan, lokasi foto, dan acara golf di BDG.',
    overview:['Apa yang membuat Bukit Darmo Golf berbeda? Ikuti perjalanan dari pepohonan di tepi fairway ke kawasan Surabaya Barat, lalu kembali ke lapangan untuk melihat tantangan tiap hole, sudut foto, dan keseruan acara golf.'],
    recommendations:['Verifikasi detail lokasi, lapangan, dan acara dengan tim terkait.','Rekam satwa tanpa mengganggunya.','Koordinasikan akses tamu dan izin perekaman.'],
    conclusion:['Temukan hal yang membuat Bukit Darmo Golf berbeda.'],
    quote:'18 hole. Banyak cara menikmati BDG.'
  },
  green: {
    period: 'MEI – JUN', periodFull: 'Mei – Juni 2027',
    desc: 'Setiap kunjungan menyimpan cerita dan alasan untuk kembali.',
    tagline: 'Setiap pengalaman punya cerita. Setiap pemain punya alasan untuk kembali.',
    flowIntro: 'Lima video penutup berawal dari satu hari bersama pegolf, lalu mengungkap daya tarik permainan, persahabatan, dan alasan pemain kembali sebelum seluruh cerita bertemu di film terakhir.',
    overview:['The Finale menutup Rediscover Bukit Darmo Golf 2027 dengan merangkum pengalaman, cerita, dan nilai yang membentuk BDG.','Lima video bergerak dari perjalanan seorang golfer menuju daya tarik golf, hubungan antarmanusia, alasan untuk kembali, dan film penutup kampanye.'],
    recommendations:['Jaga kesinambungan perjalanan golfer dari registrasi hingga makan setelah bermain.','Gunakan presenter dan grafis pixel art yang konsisten untuk Always Another Reason to Play.','Utamakan momen alami dan testimoni golfer.','Kumpulkan cuplikan dari semua tema untuk film penutup.','Verifikasi fasilitas, dapatkan izin peserta, dan koordinasikan dengan Golf Operations.'],
    conclusion:['The Finale merangkum pengalaman, emosi, dan cerita yang membuat Bukit Darmo Golf layak ditemukan kembali.','18 hole, tak terhitung cerita. Setiap pengalaman punya kisah.'],
    quote:'18 hole, tak terhitung cerita. Setiap pengalaman memberi kita alasan untuk kembali.'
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
    storyFocus: "Alam di sela permainan",
    concept: "Mengenal satwa dan pepohonan di lapangan",
    hook: "Siapa lagi yang betah di Bukit Darmo Golf selain para pegolf?",
    key: "Di sela permainan, ada kehidupan kecil yang sering luput dari perhatian.",
    ost: "Keajaiban Kecil di Bukit Darmo Golf",
    cta: "Saat bermain nanti, coba perhatikan kehidupan di sekitar fairway.",
    focus: [
      ["Hijau di Sekitar Kita","Buka dengan hamparan rumput dan tajuk pohon di tepi fairway."],
      ["Tupai di Pepohonan","Rekam dari jauh saat tupai berpindah dahan."],
      ["Burung di Lapangan","Ikuti gerak burung yang hinggap atau terbang di atas lapangan."],
      ["Kehidupan di Air","Jika terlihat, rekam ikan atau satwa air dari tepi kolam."],
      ["Detail yang Terlewat","Tutup dengan gerak daun atau riak air di antara dua pukulan."],
    ],
    visual: [
      "Amati dengan sabar. Gunakan lensa panjang untuk merekam detail dari jauh.",
    ],
    safety: [
      "Jangan mengusik atau memberi makan satwa. Pastikan nama spesies sebelum mencantumkannya.",
    ],
  },
  "More to Explore Around BDG": {
    storyFocus: "Dari lapangan ke destinasi sekitar",
    concept: "Bermain golf di tengah Surabaya Barat",
    hook: "Setelah main golf, mau lanjut ke mana?",
    key: "Lokasi BDG memudahkan pemain menyusun agenda sebelum dan sesudah bermain.",
    ost: "Satu Kawasan, Banyak Pilihan",
    cta: "Jelajahi kawasan sekitar Bukit Darmo Golf setelah bermain.",
    focus: [
      ["Menuju Bukit Darmo Golf","Tunjukkan akses masuk dari jalan utama dengan penanda yang mudah dikenali."],
      ["Singgah Setelah Bermain","Perlihatkan perjalanan dari klub menuju pusat perbelanjaan terdekat."],
      ["Pilihan di Sekitar","Tampilkan tempat yang bisa dikunjungi bersama teman setelah bermain."],
      ["Tenang di Tengah Kota","Akhiri dengan pemandangan fairway berlatar gedung kota."],
    ],
    visual: [
      "Hubungkan suasana kota dan lapangan dengan perpindahan gambar yang memperjelas lokasi.",
    ],
    safety: [
      "Periksa nama tempat, rute, dan klaim waktu tempuh sebelum tayang.",
    ],
  },
  "Discover the Full Course Experience": {
    storyFocus: "Karakter hole dan pilihan pukulan",
    concept: "Menjelajahi lapangan dan fasilitas pendukung",
    hook: "Apa yang membuat dua hole di lapangan yang sama terasa berbeda?",
    key: "Setiap hole memberi pemain pilihan pukulan yang berbeda.",
    ost: "18 Hole, Beragam Cara Bermain",
    cta: "Temukan tantangan di setiap hole Bukit Darmo Golf.",
    focus: [
      ["Dari Fairway ke Green","Perlihatkan perbedaan tekstur rumput di fairway dan green."],
      ["Karakter Setiap Hole","Bandingkan bentuk dan rintangan di dua hole yang berbeda."],
      ["Fasilitas Pendukung Permainan","Rekam fasilitas yang dipakai pegolf selama satu putaran."],
      ["Memilih Jalur Pukulan","Ikuti pemain saat menentukan sasaran dan melakukan pukulan."],
      ["Menuntaskan Satu Putaran","Tutup dengan putt terakhir dan reaksi pemain."],
    ],
    visual: [
      "Padukan gambar lebar lapangan dengan detail permukaan, fasilitas, dan keputusan pemain.",
    ],
    safety: [
      "Pastikan fasilitas yang ditampilkan tersedia dan koordinasikan pengambilan gambar dengan Golf Operations.",
    ],
  },
  "Picture-Perfect Moments": {
    storyFocus: "Sudut foto dan momen spontan",
    concept: "Menemukan sudut foto menarik di Bukit Darmo Golf",
    hook: "Dari mana kamu akan memotret fairway ini?",
    key: "Sudut yang tepat bisa mengabadikan suasana bermain bersama teman.",
    ost: "Momen yang Layak Diabadikan",
    cta: "Bagikan foto favoritmu dari Bukit Darmo Golf.",
    focus: [
      ["Bentang Hijau Fairway","Ambil gambar lebar yang memperlihatkan garis fairway dan latar belakangnya."],
      ["Sudut Khas Lapangan","Tunjukkan penanda lokasi yang membuat foto langsung dikenali."],
      ["Gaya di Lapangan","Rekam detail pakaian dan gerak alami pemain."],
      ["Mencari Sudut Terbaik","Perlihatkan posisi kamera, lalu tampilkan hasil fotonya."],
      ["Momen Bersama Teman","Tutup dengan tawa spontan di sela permainan."],
    ],
    visual: [
      "Selang-selingkan komposisi yang tertata dan momen spontan. Perlihatkan hasil foto dari tiap sudut.",
    ],
    safety: [
      "Pastikan lokasi boleh digunakan dan minta izin tamu yang wajahnya terlihat.",
    ],
  },
  "Your Golf Event Starts Here": {
    storyFocus: "Dari golf bersama hingga turnamen",
    concept: "Menggelar acara golf di Bukit Darmo Golf",
    hook: "Mau mengajak teman main bareng atau mengadakan turnamen kantor?",
    key: "Setiap kelompok punya cara sendiri untuk menikmati hari di lapangan.",
    ost: "Golf Bersama, Turnamen, dan Acara Perusahaan",
    cta: "Rencanakan acara golfmu bersama tim Bukit Darmo Golf.",
    focus: [
      ["Berkumpul di Klub","Ikuti kedatangan dan registrasi satu kelompok pemain."],
      ["Turnamen Pun Dimulai","Rekam pukulan pembuka dan dukungan peserta lain."],
      ["Ciri Khas Acara","Sorot detail kegiatan yang disiapkan khusus untuk kelompok tersebut."],
      ["Setelah Pukulan Terakhir","Tampilkan obrolan dan perayaan bersama setelah bermain."],
      ["Rencanakan Acara Berikutnya","Tutup dengan gambar lokasi dan ajakan menghubungi tim klub."],
    ],
    visual: [
      "Ikuti satu kelompok dari kedatangan hingga acara selesai agar alurnya mudah diikuti.",
    ],
    safety: [
      "Konfirmasikan pilihan acara, ketersediaan tempat, dan rincian layanan kepada klub sebelum tayang.",
    ],
  },
  "A Day at Bukit Darmo Golf": {
    storyFocus: "Sehari bersama seorang pegolf",
    concept: "Dari registrasi hingga makan bersama",
    hook: "Apa pengalaman bermain golf dimulai dan berakhir di lapangan saja?",
    key: "Ada banyak momen yang dinantikan pemain sebelum pukulan pertama dan setelah hole terakhir.",
    ost: "Sehari di Bukit Darmo Golf",
    cta: "Nikmati satu hari penuh di Bukit Darmo Golf.",
    focus: [
      ["Tiba di Klub","Ikuti seorang pegolf saat datang, menyapa staf, dan melakukan registrasi."],
      ["Bersiap Sebelum Bermain","Rekam persiapan peralatan, penggunaan loker jika tersedia, dan pemanasan."],
      ["Saatnya Turun ke Lapangan","Ikuti persiapan kereta golf, pukulan pertama, permainan di fairway, dan putt bersama rekan bermain."],
      ["Selepas Hole Terakhir","Hubungkan momen terakhir di green dengan perjalanan kembali ke clubhouse."],
      ["Bersantai Sambil Bersantap","Tutup dengan suasana restoran, hidangan, dan obrolan setelah bermain."],
    ],
    visual: [
      "Ikuti orang yang sama sepanjang hari agar perjalanan terasa utuh.",
      "Sambungkan gerak pemain antaradegan. Gunakan gerak lambat seperlunya pada ayunan dan detail hidangan.",
      "Padukan gambar lebar dan detail dengan suara asli clubhouse, lapangan, dan restoran.",
    ],
    safety: [
      "Konfirmasikan akses ke resepsionis, loker, area pemanasan, lapangan, kereta golf, dan restoran.",
      "Atur adegan registrasi dan makan bersama staf. Pastikan layanan yang ditampilkan tersedia.",
      "Jaga kesinambungan adegan, minta izin peserta, dan ikuti arahan Golf Operations.",
    ],
  },
  "Always Another Reason to Play": {
    storyFocus: "Alasan untuk terus bermain",
    concept: "Mengapa golf selalu membuat kita ingin kembali",
    hook: "Kalau selalu ada yang perlu dipelajari, kenapa kita justru ingin main lagi?",
    key: "Selalu ada pukulan baru untuk dicoba dan kemajuan kecil untuk dirayakan.",
    ost: "Selalu Ada Alasan untuk Bermain Lagi",
    cta: "Apa yang membuatmu ingin main lagi?",
    focus: [
      ["Pukulan yang Memuaskan","Ikuti persiapan, ayunan, hasil pukulan, dan reaksi pemain. Tambahkan grafis pencapaian."],
      ["Tantangan Baru Menanti","Perlihatkan posisi bola yang sulit atau putt yang meleset. Munculkan grafis level baru."],
      ["Kemajuan Kecil Terasa","Bandingkan dua percobaan saat latihan dan tunjukkan kemajuan lewat indikator sederhana."],
      ["Lebih dari Skor","Biarkan grafis menghilang saat pemain menikmati pemandangan dan kebersamaan."],
    ],
    visual: [
      "Padukan sapaan pembawa acara ke kamera dengan permainan nyata dan grafis piksel yang konsisten.",
      "Gunakan efek suara singkat dan grafis pencapaian hanya pada momen penting.",
      "Kurangi grafis menjelang akhir agar suara lapangan dan interaksi pemain lebih terasa.",
    ],
    safety: [
      "Rekam pembawa acara dengan gaya percakapan dan pisahkan rekaman suara bila perlu.",
      "Siapkan grafis piksel sebelum produksi dan pastikan pemain tetap menjadi fokus.",
      "Rekam keberhasilan, kegagalan, latihan, dan reaksi dengan izin peserta sesuai arahan Golf Operations.",
    ],
  },
  "It's Never Just a Game": {
    storyFocus: "Arti golf bagi pemain",
    concept: "Cerita pribadi di balik permainan golf",
    hook: "Apa yang kamu ingat dari satu putaran setelah lupa skornya?",
    key: "Golf memberi kita waktu bersama teman dan kesempatan untuk belajar tentang diri sendiri.",
    ost: "Lebih dari Sekadar Permainan",
    cta: "Temukan arti golf bagimu di Bukit Darmo Golf.",
    focus: [
      ["Bertemu di Lapangan","Tangkap sapaan, obrolan, dan tawa antarpemain saat mereka tiba."],
      ["Saat Permainan Menguji","Ikuti respons pemain setelah pukulan meleset atau saat menghadapi pilihan sulit."],
      ["Belajar dari Pukulan","Perlihatkan pemain mencoba lagi hingga menemukan kemajuan kecil."],
      ["Kenangan di Luar Skor","Tutup dengan percakapan santai dan pemandangan yang mereka nikmati bersama."],
    ],
    visual: [
      "Gunakan gaya dokumenter yang akrab dengan ekspresi spontan.",
      "Bangun cerita dari pertemuan, tantangan, dan perkembangan pribadi menuju akhir yang hangat.",
      "Padukan detail ekspresi dan gambar lebar dengan suara lapangan serta musik lembut.",
    ],
    safety: [
      "Pilih pemain dengan latar berbeda yang nyaman berinteraksi.",
      "Koordinasikan akses lapangan, area putting, dan area latihan. Hindari mengarahkan reaksi berlebihan.",
      "Minta persetujuan semua peserta dan ikuti arahan Golf Operations.",
    ],
  },
  "What Brings You Back?": {
    storyFocus: "Alasan pegolf kembali ke BDG",
    concept: "Cerita langsung dari pegolf yang rutin datang",
    hook: "Apa yang membuatmu kembali ke Bukit Darmo Golf?",
    key: "Setiap pegolf punya alasan sendiri untuk kembali.",
    ost: "Apa yang Membuatmu Kembali?",
    cta: "Ceritakan alasanmu kembali ke Bukit Darmo Golf.",
    focus: [
      ["Kenali Para Pegolf","Perkenalkan empat atau lima pemain saat mereka tiba dan bersiap."],
      ["Alasan Mereka Kembali","Minta tiap pemain menyebut satu atau dua alasan khusus, dari kondisi lapangan hingga pertemanan."],
      ["Cerita dalam Gambar","Pasangkan setiap jawaban dengan lokasi, fasilitas, atau interaksi yang disebut."],
      ["Beragam Alasan untuk Kembali","Rangkai jawaban yang berbeda dan tutup dengan para pegolf menikmati permainan."],
    ],
    visual: [
      "Pilih latar wawancara yang menarik dan ambil gambar dari dada ke atas.",
      "Pertahankan jawaban singkat dan spesifik. Sertakan nama pembicara serta gambar pendukung.",
      "Jaga suara narasumber tetap jelas di atas musik.",
    ],
    safety: [
      "Siapkan empat atau lima pemain rutin dari latar berbeda. Gunakan pertanyaan terbuka tanpa jawaban tertulis.",
      "Verifikasi pernyataan tentang kondisi lapangan, fasilitas, dan layanan.",
      "Minta izin narasumber serta atur waktu dan lokasi bersama Golf Operations.",
    ],
  },
  "This Is Bukit Darmo Golf": {
    storyFocus: "Kisah penutup seluruh kampanye",
    concept: "Merayakan wajah Bukit Darmo Golf",
    hook: "Setiap lapangan golf punya cerita. Inilah cerita kami.",
    key: "Di Bukit Darmo Golf, cerita para pemain dan orang-orang yang merawat lapangan bertemu.",
    ost: "Inilah Bukit Darmo Golf",
    cta: "Temukan kembali Bukit Darmo Golf.",
    focus: [
      ["Wajah Bukit Darmo Golf","Buka dengan bentang lapangan dan detail alam yang khas."],
      ["Orang di Baliknya","Tampilkan tim yang merawat lapangan dan menyambut pemain."],
      ["Permainan di Lapangan","Rangkai pukulan, tantangan, dan reaksi pemain dari berbagai tema."],
      ["Cerita di Luar Skor","Perlihatkan persahabatan dan momen bersama setelah permainan."],
      ["Inilah Bukit Darmo Golf","Satukan momen pilihan sebelum menampilkan logo dan slogan penutup."],
    ],
    visual: [
      "Susun cuplikan dari seluruh tema menjadi satu cerita.",
      "Hubungkan tempat, staf, permainan, dan persahabatan lewat gerakan yang berkesinambungan.",
      "Beri ruang untuk suara lapangan dan tahan gambar penutup agar slogan terbaca.",
    ],
    safety: [
      "Kumpulkan cuplikan dari semua tema dan pastikan izin penggunaannya. Tambahkan gambar udara atau lapangan bila perlu.",
      "Hindari pengulangan gambar dan pastikan logo serta slogan terbaca.",
      "Verifikasi detail dengan tim terkait, minta izin peserta, dan patuhi arahan keselamatan Golf Operations.",
    ],
  },
    'Friendly Rivalry, Real Bragging Rights': {
    "storyFocus": "Persaingan seru dan candaan antarteman.",
    "concept": "Saat Teman Jadi Lawan",
    "hook": "Awalnya semua akrab. Begitu skor mulai dihitung, siapa yang paling serius?",
    "key": "Sedikit persaingan membuat setiap putaran bersama teman makin berkesan.",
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
      "Koordinasikan peserta dan pengambilan gambar dengan Golf Operations."
    ]
  },
    'Two Golfers vs. One Pro': {
    "storyFocus": "Kerja sama dua golfer menghadapi keahlian seorang profesional.",
    "concept": "Kerja Sama Tim vs. Keahlian Profesional",
    "hook": "Dua golfer. Satu profesional. Bisakah kerja sama tim membawa kemenangan?",
    "key": "Kadang, keunggulan terbesar datang dari rekan setim.",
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
      "Konfirmasikan format scramble, jumlah hole, penghitungan skor, aturan seri, dan posisi kamera dengan Golf Operations sebelum syuting."
    ]
  },
    'Can You Guess the Distance?': {
    "storyFocus": "Menguji ketepatan dalam memperkirakan jarak.",
    "concept": "Percaya pada Matamu",
    "hook": "Tanpa alat ukur, cukup pakai mata. Berapa jaraknya?",
    "key": "Menaksir jarak adalah bagian dari membaca kondisi lapangan.",
    "ost": "Berapa Yard?",
    "cta": "Selisih berapa yard dari tebakanmu? Tulis di komentar!",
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
      "Gunakan titik awal dan sasaran yang sama untuk semua pemain. Periksa hasil ukur dan gunakan yard sepanjang video.",
      "Rahasiakan hasil pengukuran sampai semua selesai menebak. Ikuti aturan lapangan."
    ]
  },
    'Risk It or Play It Safe?': {
    "storyFocus": "Dua strategi berbeda dalam menghadapi satu hole.",
    "concept": "Dua Strategi, Satu Hole",
    "hook": "Hole yang sama, dua strategi berbeda. Siapa yang mencatat skor lebih baik?",
    "key": "Pilihan pukulan terbaik bergantung pada kemampuanmu, posisi bola, dan tantangan di depan.",
    "ost": "Agresif vs. Main Aman",
    "cta": "Strategi mana yang kamu pilih untuk hole ini?",
    "focus": [
      [
        "Baca Kondisi Hole",
        "Tampilkan sasaran, rintangan, dan kedua jalur dari posisi awal."
      ],
      [
        "Tentukan Strategi Bermain",
        "Minta setiap golfer menjelaskan keuntungan dan risiko jalur pilihannya."
      ],
      [
        "Dua Jalur Berbeda",
        "Ikuti kedua pukulan dan tandai posisi akhir setiap bola."
      ],
      [
        "Bandingkan Hasil Permainan",
        "Bandingkan skor dan tanyakan bagaimana keputusan awal memengaruhi pukulan berikutnya."
      ]
    ],
    "visual": [
      "Gambarkan kedua jalur dengan warna berbeda dan beri label pada masing-masing strategi.",
      "Gunakan layar terbagi untuk membandingkan posisi bola setelah pukulan penting."
    ],
    "safety": [
      "Konfirmasikan hole, jalur permainan, dan posisi kamera dengan Golf Operations.",
      "Sajikan hasil sebagai satu contoh. Hindari menyimpulkan bahwa satu strategi selalu unggul."
    ]
  },
    'Mystery Club Challenge': {
    "storyFocus": "Menguji kemampuan beradaptasi dengan stik misteri.",
    "concept": "Satu Stik. Tiga Golfer. Dua Kesempatan.",
    "hook": "Tiga golfer. Satu stik misteri. Siapa yang paling dekat dengan sasaran?",
    "key": "Tantangan tak terduga memancing kreativitas di lapangan.",
    "ost": "Satu Stik. Dua Kesempatan. Terdekat Menang.",
    "cta": "Stik apa yang harus kami masukkan ke tantangan berikutnya?",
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
    "safety": [
      "Konfirmasikan pilihan stik dan sasaran dengan Golf Operations sebelum syuting.",
      "Gunakan metode pengukuran yang sama untuk setiap percobaan dan sepakati aturan penentu pemenang jika hasilnya seri sebelum bermain."
    ]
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
