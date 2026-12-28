// Indonesian copy keyed by title, so it remains available when Sheet IDs change.
// Custom briefs can supply an optional translations.id object with the same fields.
const BDG_BRIEF_ID = {
  'Back to the Course': ['Ikuti golfer kembali bermain setelah hujan. Mereka berhenti saat alarm cuaca berbunyi dan kembali setelah tim operasional menyatakan lapangan aman.', 'Tampilkan pengalaman kembali bermain setelah hujan dengan izin tim operasional.'],
  'While the Rain Falls': ['Ikuti golfer berjalan, bermain, dan menikmati lapangan saat hujan ringan.', 'Tampilkan suasana bermain saat hujan ringan dalam kondisi aman.'],
  "Don't Let the Rain Ruin Your Game": ['Bagikan tips menyiapkan perlengkapan dan menyesuaikan permainan dalam kondisi basah.', 'Berikan tips praktis yang telah diperiksa profesional golf.'],
  'The Hands Behind the Course': ['Kenali tim pemeliharaan dan pekerjaan harian mereka dalam merawat lapangan, terutama saat dan setelah hujan.', 'Tampilkan pekerjaan tim yang menjaga kondisi lapangan.'],
  'Where Does the Rain Go?': ['Jelaskan sistem drainase di bawah lapangan dan perannya dalam mengelola air hujan.', 'Perkenalkan sistem drainase dengan penjelasan yang diperiksa tim operasional.'],
  'A Fresh Look for Your Next Practice': ['Perkenalkan fasilitas latihan yang diperbarui, termasuk area rumput dan karpet Sultan. Gunakan perbandingan sebelum dan sesudah jika tersedia.', 'Tampilkan peningkatan fasilitas untuk pengalaman latihan berikutnya.'],
  'Your Next Golf Hangout': ['Tampilkan driving range sebagai tempat teman berlatih, saling menyemangati, dan menghabiskan waktu bersama.', 'Perkenalkan driving range sebagai tempat berkumpul yang ramah.'],
  'Every Golfer Starts Somewhere': ['Ikuti pemula mengenal perlengkapan, mencoba ayunan pertama, dan menikmati golf.', 'Bantu pemula merasa nyaman saat mulai berlatih.'],
  'Make Every Swing Count': ['Bagikan tips latihan seperti pemanasan, memilih target, dan menjaga konsistensi.', 'Bantu golfer berlatih dengan tujuan yang jelas.'],
  'Every Golf Group Has One': ['Buat sketsa ringan tentang berbagai karakter dalam kelompok golf, dari perfeksionis hingga pemain santai.', 'Hadirkan hiburan yang dekat dengan pengalaman golfer.'],
  'Friendly Rivalry, Real Bragging Rights': ['Ikuti persaingan seru antarteman yang berawal dari candaan dan berakhir dengan tawa bersama.', 'Tampilkan hubungan sosial dan persaingan sehat dalam golf.'],
  'Two Golfers vs. One Pro': ['Perlihatkan dua golfer BA menghadapi satu profesional dengan aturan jelas, pukulan penting, dan pemenang akhir.', 'Buat tantangan golf yang menarik dengan hasil yang jelas.'],
  'Can You Guess the Distance?': ['Para pemain menebak jarak sebelum mengukurnya dan membandingkan tebakan terdekat.', 'Ajak penonton belajar memperkirakan jarak sambil bermain.'],
  'Risk It or Play It Safe?': ['Bandingkan dua strategi pada satu hole, dari pilihan berisiko hingga rute aman.', 'Tunjukkan pengaruh strategi terhadap hasil pukulan.'],
  'Mystery Club Challenge': ['Tiga golfer memakai stik misteri yang sama dengan target dan jumlah percobaan yang setara.', 'Uji kemampuan beradaptasi melalui tantangan yang menghibur.'],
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
    overview:['The Rain Story adalah rangkaian konten dalam kampanye Rediscover Bukit Darmo Golf 2027 yang menampilkan berbagai sisi BDG selama musim hujan.','Lima film pendek membahas kembali bermain, golf saat hujan ringan, tips praktis, tim perawatan, dan sistem drainase lapangan.'],
    recommendations:['Rekam lapangan setelah hujan begitu tim operasional memastikan akses aman.','Rekam saat hujan ringan hanya dengan izin dan dalam kondisi bermain yang aman.','Tampilkan pekerjaan pemeliharaan nyata dan konfirmasi detail dengan tim.','Gunakan infrastruktur drainase sebenarnya dan minta tim operasional memeriksa penjelasan.','Jaga konsistensi identitas kampanye di kelima video.'],
    conclusion:['The Rain Story menampilkan lima sisi BDG saat musim hujan, dari kembali bermain hingga sistem di bawah lapangan.','Bersama-sama, cerita ini memberi golfer sudut pandang baru tentang lapangan dan perawatan di balik setiap putaran.'],
    quote:'Hujan adalah bagian dari alam. Cara kita mengelolanya membawa perubahan.'
  },
  morning: {
    overview:['Driving Range Experience memperkenalkan BDG sebagai tempat berlatih, belajar, bersosialisasi, dan menikmati golf.','Lima video pendek membahas fasilitas yang diperbarui, berkumpul dengan teman, pengalaman pemula, tips latihan, dan karakter dalam kelompok golf.'],
    recommendations:['Konfirmasi detail renovasi dan dokumentasi sebelumnya dengan tim operasional.','Koordinasikan perekaman dengan staf range dan hindari mengganggu pengunjung.','Periksa tips bersama instruktur dan ikuti aturan keselamatan range.','Jaga konsistensi identitas dan cerita kampanye.'],
    conclusion:['Driving range menjadi tempat untuk belajar, berkembang, dan menghabiskan waktu bersama.'],
    quote:'Sudut pandang baru. Pengalaman golf yang lebih baik.'
  },
  perfect: {
    overview:['Golf Experience merayakan orang-orang, persaingan sehat, dan momen bersama yang membuat satu putaran berkesan.'],
    recommendations:['Jaga persaingan tetap menyenangkan.','Jelaskan tantangan dengan jelas.','Koordinasikan akses dan keselamatan dengan Golf Operations.'],
    conclusion:['Satu permainan golf membuka banyak kesempatan untuk terhubung.'],
    quote:'Satu permainan. Tak terhitung koneksi.'
  },
  more: {
    overview:['The Things That Make Us Different menjelajahi alam, lokasi, lapangan, momen gaya hidup, dan acara yang membentuk karakter Bukit Darmo Golf.'],
    recommendations:['Verifikasi detail lokasi, lapangan, dan acara dengan tim terkait.','Rekam satwa tanpa mengganggunya.','Koordinasikan akses tamu dan izin perekaman.'],
    conclusion:['Temukan hal yang membuat Bukit Darmo Golf berbeda.'],
    quote:'18 hole. Banyak cara menikmati BDG.'
  },
  green: {
    overview:['The Finale menutup Rediscover Bukit Darmo Golf 2027 dengan merangkum pengalaman, cerita, dan nilai yang membentuk BDG.','Lima video bergerak dari perjalanan seorang golfer menuju daya tarik golf, hubungan antarmanusia, alasan untuk kembali, dan film penutup merek.'],
    recommendations:['Jaga kesinambungan perjalanan golfer dari registrasi hingga makan setelah bermain.','Gunakan presenter dan grafis pixel art yang konsisten untuk Always Another Reason to Play.','Utamakan momen alami dan testimoni golfer.','Kumpulkan cuplikan dari semua tema untuk film penutup.','Verifikasi fasilitas, dapatkan izin peserta, dan koordinasikan dengan Golf Operations.'],
    conclusion:['The Finale merangkum pengalaman, emosi, dan cerita yang membuat Bukit Darmo Golf layak ditemukan kembali.','18 hole, tak terhitung cerita. Setiap pengalaman punya kisah.'],
    quote:'18 hole, tak terhitung cerita.'
  }
};

function campaignCopy(theme, field, language) {
  if (language !== 'id') return theme[field];
  const custom = theme.translations?.id?.[field];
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
  'Back to the Course': {
    concept:'Permainan Berlanjut Setelah Hujan',
    hook:'Hujan sudah reda. Siap bermain lagi?',
    key:'Setelah hujan berlalu, pengalaman bermain yang berbeda dimulai.',
    ost:'Setelah Hujan, Permainan Berlanjut.',
    cta:'Saatnya Kembali Bermain.',
    focus:[
      ['Hujan Telah Reda','Tampilkan perubahan cuaca dan lapangan yang siap diperiksa.'],
      ['Kembali ke Fairway','Golfer tiba, menyiapkan perlengkapan, dan bersiap bermain.'],
      ['Permainan Dimulai Lagi','Tampilkan pukulan awal, approach, dan putting setelah izin resmi.'],
      ['Nikmati Setiap Momen','Golfer menikmati putaran bersama. Tutup dengan pemandangan lapangan.']
    ],
    visual:[
      'Mulai dengan suasana hujan yang tenang, lalu beralih ke permainan yang lebih aktif.',
      'Utamakan aktivitas nyata dengan latar fairway basah dan pepohonan segar.',
      'Gabungkan pengambilan gambar mengikuti gerak, close-up, dan gambar lebar dengan suara alami serta musik yang membangun suasana.'
    ],
    safety:[
      'Hentikan permainan dan perekaman di area terbuka segera saat alarm cuaca berbunyi.',
      'Rekam jeda keselamatan dari tempat berlindung. Lanjutkan setelah tim operasional memeriksa dan mengizinkan penggunaan lapangan.'
    ]
  },
  'While the Rain Falls': {
    concept:'Permainan Berlanjut Setelah Hujan',
    hook:'Apakah kamu tetap bermain golf saat hujan?',
    key:'Hujan ringan dapat menghadirkan suasana dan pengalaman golf yang berkesan.',
    ost:'Ada Momen yang Tetap Nikmat Walau Hujan.',
    cta:'Maukah Kamu Bermain Saat Hujan?',
    focus:[
      ['Berjalan dalam Hujan','Golfer berjalan di fairway dengan payung saat hujan ringan.'],
      ['Ayunan Berlanjut','Golfer bersiap dan memukul dengan latar langit mendung.'],
      ['Setiap Pukulan Berarti','Ambil detail bola, putting, gerak stik, dan tetesan hujan di rumput.'],
      ['Nikmati Momen','Golfer bermain bersama atau beristirahat di golf cart.']
    ],
    visual:['Rekam hujan ringan dengan golfer sebagai fokus.','Gabungkan gambar lebar, tracking, dan close-up.','Gunakan suara hujan alami dan warna hijau sinematik.','Jaga suasana alami dengan tempo santai.'],
    safety:['Lanjutkan hanya dengan izin Golf Operations.','Hentikan permainan dan perekaman saat ada petir, angin kencang, genangan berbahaya, atau kondisi tidak aman.']
  }
};
