// Indonesian copy keyed by title, so it remains available when Sheet IDs change.
// Custom briefs can supply an optional translations.id object with the same fields.
const BDG_BRIEF_ID = {
  'Back to the Course': ['Ikuti kondisi lapangan dari hujan yang reda, pemeriksaan Golf Operations, hingga izin resmi sebelum golfer kembali bermain.', 'Tampilkan tahapan nyata dari pemeriksaan pascahujan sampai lapangan dinyatakan aman untuk bermain.'],
  'While the Rain Falls': ['Tampilkan pengalaman golfer di lapangan saat hujan ringan yang disetujui dan kondisi dipastikan aman oleh Golf Operations.', 'Tampilkan suasana bermain saat hujan ringan tanpa memberi kesan bahwa bermain saat cuaca berbahaya diperbolehkan.'],
  "Don't Let the Rain Ruin Your Game": ['Seorang profesional golf menunjukkan persiapan di kondisi basah: menjaga grip tetap kering, melindungi perlengkapan, memeriksa pijakan, dan menyesuaikan ekspektasi. Tips berlaku hanya saat Operations menyatakan kondisi aman.', 'Ajarkan persiapan perlengkapan dan penyesuaian bermain yang praktis untuk kondisi basah yang telah disetujui.'],
  'The Hands Behind the Course': ['Ikuti seorang anggota tim perawatan saat melakukan pemeriksaan dan pekerjaan nyata setelah hujan, lalu jelaskan perannya dalam menjaga kondisi lapangan.', 'Kenalkan staf dan tugas nyata yang dilakukan tim selama atau setelah hujan.'],
  'Where Does the Rain Go?': ['Telusuri jalur air hujan melalui infrastruktur drainase lapangan yang sebenarnya. Minta Operations menjelaskan fungsi dan batas sistem secara akurat.', 'Jelaskan jalur drainase yang nyata dan perannya dalam mengelola air hujan berdasarkan informasi terverifikasi.'],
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
    overview:['The Rain Story adalah rangkaian konten dalam kampanye Rediscover Bukit Darmo Golf 2027 yang menampilkan berbagai sisi BDG selama musim hujan.','Lima film pendek membahas pengalaman bermain saat hujan ringan yang disetujui, panduan praktis, tim perawatan, sistem drainase, serta kembali bermain setelah Golf Operations memberi izin.'],
    flowIntro:'Urutan yang disarankan dimulai dari pengalaman bermain saat hujan ringan yang telah disetujui, lalu panduan praktis, tim perawatan, sistem drainase, dan ditutup dengan kembali bermain setelah Golf Operations memberi izin. Setiap film menawarkan sudut pandang berbeda; semua kegiatan bermain dan perekaman tetap harus disetujui Operations dan berlangsung dalam kondisi aman.',
    recommendations:['Rekam aktivitas saat atau setelah hujan hanya dengan izin Operations; segera hentikan permainan dan perekaman di area terbuka saat alarm berbunyi atau kondisi tidak aman.','Lanjutkan perekaman golf setelah hujan hanya setelah Operations memeriksa dan resmi menyatakan lapangan aman.','Tampilkan pekerjaan perawatan yang benar-benar dilakukan dan konfirmasikan detailnya dengan tim.','Gunakan infrastruktur drainase yang nyata dan dapat diakses; minta Operations memeriksa penjelasan, jalur, atau ilustrasi.','Jaga konsistensi identitas kampanye di kelima video.'],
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
    concept:'Kembali Bermain dengan Aman Setelah Hujan',
    hook:'Hujan sudah reda—apakah lapangan sudah dinyatakan aman?',
    key:'Permainan baru berlanjut setelah Golf Operations memastikan lapangan aman.',
    ost:'Setelah Hujan. Setelah Izin Resmi.',
    cta:'Setelah Operations memberi izin, saatnya kembali bermain.',
    focus:[
      ['Hujan Mulai Reda','Tampilkan perubahan cuaca dari tempat berlindung; jangan merekam di area terbuka saat peringatan aktif.'],
      ['Operations Memeriksa Lapangan','Rekam pemeriksaan pascahujan yang benar-benar dilakukan serta kondisi lapangan.'],
      ['Izin Resmi','Tampilkan persetujuan bermain hanya setelah Operations menyelesaikan pemeriksaan.'],
      ['Nikmati Setiap Momen','Golfer menikmati putaran bersama. Tutup dengan pemandangan lapangan.']
    ],
    visual:[
      'Bangun urutan visual yang jelas dari suasana hujan di tempat aman menuju pemeriksaan, izin, lalu permainan.',
      'Utamakan aktivitas Operations dan momen golfer yang nyata; jangan merekayasa pemeriksaan atau izin.',
      'Gabungkan gambar lebar, tracking, dan detail dengan suara lapangan alami; naikkan musik secara halus setelah izin diberikan.'
    ],
    safety:[
      'Hentikan permainan dan perekaman di area terbuka segera saat alarm cuaca berbunyi, lalu menuju tempat berlindung.',
      'Lanjutkan pengambilan gambar golf hanya setelah Operations memeriksa dan resmi menyatakan lapangan aman. Hujan yang berhenti saja bukan tanda aman.'
    ]
  },
  'While the Rain Falls': {
    concept:'Pengalaman Golf dalam Hujan Ringan yang Aman',
    hook:'Seperti apa rasanya bermain saat hujan ringan dan kondisi aman?',
    key:'Hujan ringan dapat mengubah suasana; keputusan bermain tetap bergantung pada izin Operations dan kondisi aman.',
    ost:'Suasana Berbeda. Hanya Saat Kondisi Aman.',
    cta:'Lihat sisi berbeda lapangan saat kondisi memungkinkan.',
    focus:[
      ['Lapangan dalam Hujan Ringan','Bangun suasana dari lokasi yang aman dan telah disetujui.'],
      ['Pengalaman Golfer','Tampilkan golfer berjalan dan bersiap dengan perlengkapan hujan yang sesuai.'],
      ['Satu Pukulan dalam Momen','Rekam sedikit aktivitas golf nyata hanya saat Operations mengizinkan permainan.'],
      ['Putaran Bersama','Tutup dengan momen santai atau jeda bersama di tempat berlindung.']
    ],
    visual:['Rekam hujan ringan atau gerimis hanya setelah Golf Operations menyetujui kondisi; golfer tetap menjadi fokus.','Gunakan gambar lebar, tracking, dan close-up tanpa merekayasa permainan yang tidak aman.','Pertahankan suara hujan dan suasana lapangan yang alami dengan tempo santai.'],
    safety:['Rekam hanya dengan persetujuan Golf Operations; hentikan segera jika kondisi berubah atau ada peringatan.','Jangan bermain atau merekam saat ada petir, badai, angin kencang, genangan berbahaya, atau kondisi tidak aman.']
  },
  "Don't Let the Rain Ruin Your Game": {
    concept:'Bersiap Menghadapi Kondisi Basah dengan Bertanggung Jawab',
    hook:'Hujan mengubah pukulan sebelum kamu mengayun. Apa yang perlu disesuaikan?',
    key:'Persiapan membantu golfer beradaptasi, tetapi keselamatan menentukan apakah permainan berlanjut.',
    ost:'Bersiap untuk Kondisi Basah. Bermain Hanya Saat Aman.',
    cta:'Gunakan tips ini untuk putaran berikutnya yang aman.',
    focus:[['Jaga Grip Tetap Kering','Tunjukkan handuk dan sarung tangan hujan, termasuk kapan harus mengeringkan atau menggantinya.'],['Lindungi Perlengkapan','Tampilkan payung, handuk, dan pelindung stik atau tas yang tahan air.'],['Sesuaikan dengan Turf Basah','Minta profesional golf menjelaskan pijakan dan pilihan stik tanpa mendorong pukulan berisiko.'],['Periksa Kondisi Dahulu','Ingatkan penonton untuk mengikuti arahan Operations dan berhenti saat kondisi tidak aman.']],
    visual:['Gunakan profesional golf untuk demonstrasi singkat dan teks layar yang jelas.','Padukan detail perlengkapan dengan contoh teknik yang aman dan terkendali.','Buat setiap tips ringkas dan pisahkan panduan keselamatan dari klaim performa.'],
    safety:['Minta profesional golf memeriksa semua tips perlengkapan dan permainan.','Demonstrasikan hanya dalam kondisi aman yang disetujui; jangan menyarankan bermain saat ada alarm, petir, atau cuaca berbahaya.']
  },
  'The Hands Behind the Course': {
    concept:'Orang dan Pekerjaan di Balik Perawatan Lapangan',
    hook:'Saat hujan berhenti, siapa yang memeriksa lapangan?',
    key:'Di balik setiap putaran ada orang-orang yang merawat lapangan.',
    ost:'Orang di Balik Setiap Putaran.',
    cta:'Kenali tim di balik lapangan.',
    focus:[['Kenali Anggota Tim','Perkenalkan staf nyata dan perannya dalam merawat lapangan.'],['Pemeriksaan Setelah Hujan','Tampilkan hanya pemeriksaan yang benar-benar dilakukan tim.'],['Perawatan dalam Aksi','Rekam pekerjaan nyata dan penjelasan singkat dengan kata-kata staf sendiri.'],['Dampaknya bagi Lapangan','Tutup dengan konteks terverifikasi tentang peran tim dan visual lapangan.']],
    visual:['Bangun cerita singkat tentang satu anggota tim, bukan sekadar montase pekerjaan umum.','Gunakan audio wawancara alami, aktivitas nyata, serta gambar lebar, medium, dan detail.','Pasangkan penjelasan dengan pekerjaan yang dibahas; jaga gaya dokumenter tetap hormat dan membumi.'],
    safety:['Tampilkan hanya pekerjaan yang benar-benar dilakukan tim dan telah disetujui untuk direkam.','Periksa penjelasan tentang inspeksi, kondisi lapangan, atau drainase bersama Operations sebelum publikasi.']
  },
  'Where Does the Rain Go?': {
    concept:'Ke Mana Air Hujan Mengalir?',
    hook:'Pernah bertanya ke mana air hujan mengalir?',
    key:'Infrastruktur drainase yang terverifikasi membantu mengalirkan air; fungsi dan batasnya perlu dijelaskan secara akurat.',
    ost:'Teknologi yang Tidak Selalu Terlihat.',
    cta:'Kenali sistem drainase di Bukit Darmo Golf.',
    focus:[['Hujan di Lapangan','Buka dengan pemandangan hujan atau kondisi lapangan setelah hujan dari lokasi yang aman.'],['Telusuri Jalurnya','Tampilkan saluran, inlet, atau outlet nyata yang dapat diakses dan telah diverifikasi Operations.'],['Ikuti Aliran Air','Rekam aliran air yang nyata atau gunakan ilustrasi akurat dengan label yang jelas.'],['Fungsi Sistem','Minta Operations menjelaskan peran dan batas sistem; hindari klaim kapasitas atau waktu pemulihan.']],
    visual:['Padukan rekaman infrastruktur sebenarnya dengan ilustrasi teknis sederhana yang akurat.','Jadikan jalur drainase fokus utama dan gunakan narasi dokumenter yang mudah dipahami.','Gabungkan gambar lebar, detail, dan visual penjelas yang sudah diverifikasi.'],
    safety:['Operations harus memeriksa semua informasi sistem sebelum pengambilan gambar dan publikasi.','Ilustrasi harus menggambarkan infrastruktur BDG yang sebenarnya secara akurat.','Jangan memasuki saluran atau area terbatas, dan jangan membuat klaim yang belum diverifikasi tentang kapasitas drainase atau waktu pemulihan.']
  }
};
