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
  'Friendly Rivalry, Real Bragging Rights': ['Candaan berubah jadi persaingan saat para sahabat mulai membandingkan skor. Siapa yang berhak membanggakan kemenangannya sampai putaran berikutnya?', 'Tampilkan keakraban dan serunya bersaing saat bermain golf bersama teman.'],
  'Two Golfers vs. One Pro': ['Dua golfer bekerja sama menghadapi satu pegolf profesional. Ikuti pukulan penting dan perubahan skor hingga penentuan pemenang di hole terakhir.', 'Sajikan tantangan seru dengan hasil akhir yang jelas.'],
  'Can You Guess the Distance?': ['Para pemain menebak jarak ke sasaran. Ajak penonton ikut menebak sebelum jarak sebenarnya dan tebakan terdekat diumumkan.', 'Ajak penonton menguji pengetahuan golf dengan ikut menebak jarak.'],
  'Risk It or Play It Safe?': ['Satu golfer berani mengambil risiko, sementara lawannya memilih jalur aman. Ikuti pukulan keduanya dan bandingkan skor mereka di akhir hole.', 'Tunjukkan bagaimana strategi bermain memengaruhi hasil tantangan.'],
  'Mystery Club Challenge': ['Tiga golfer bergantian memakai satu stik hasil undian. Dengan sasaran dan jumlah kesempatan yang sama, siapa yang paling cepat beradaptasi?', 'Uji kemampuan beradaptasi melalui tantangan yang menghibur.'],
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
  'Friendly Rivalry, Real Bragging Rights': {
    storyFocus: 'Persaingan seru dan candaan antarteman.',
    concept: 'Persaingan Seru Antarteman di Lapangan Golf',
    hook: 'Teman satu grup masih kompak sampai kartu skor keluar. Siapa yang langsung serius?',
    key: 'Teman di lapangan, saingan di papan skor.',
    ost: 'Teman di Lapangan. Saingan di Papan Skor.',
    cta: 'Ajak teman-teman golfmu bermain di Bukit Darmo Golf.',
    focus: [
      ['Berkumpul di Lapangan', 'Rekam para sahabat saat tiba dan melakukan pemanasan.'],
      ['Persaingan Pun Dimulai', 'Tampilkan awal pertandingan persahabatan mereka.'],
      ['Candaan di Sela Permainan', 'Tangkap candaan dan reaksi spontan antarpemain.'],
      ['Skor Akhir, Tawa Bersama', 'Ungkap hasil akhir dan tutup dengan tawa bersama.'],
    ],
    visual: [
      'Jaga agar persaingan terasa akrab, seru, dan alami.',
      'Seimbangkan adegan bermain golf dengan reaksi pemain dan momen kebersamaan.',
    ],
    safety: ['Koordinasikan peserta dan proses pengambilan gambar dengan Golf Operations.'],
  },
  'Two Golfers vs. One Pro': {
    storyFocus: 'Kerja sama dua golfer menghadapi keahlian seorang profesional.',
    concept: 'Bisakah Dua Golfer Mengalahkan Seorang Profesional?',
    hook: 'Kalau bermain sebagai tim, bisakah dua golfer mengalahkan seorang profesional?',
    key: 'Kerja sama tim diuji saat menghadapi keahlian seorang pegolf profesional.',
    ost: 'Dua Golfer vs. Satu Profesional. Siapa yang Menang?',
    cta: 'Siapa jagoanmu?',
    focus: [
      ['Kenali Para Pemain', 'Perkenalkan kedua pihak dan jelaskan aturan mainnya.'],
      ['Tantangan Pun Dimulai', 'Tampilkan pukulan pembuka dari kedua pihak.'],
      ['Kerja Sama vs. Keahlian', 'Sorot pukulan penting yang memperlihatkan kerja sama tim dan keahlian sang profesional.'],
      ['Hole Penentu Kemenangan', 'Rekam momen penentu di hole terakhir.'],
      ['Siapa yang Menang?', 'Umumkan pemenang dan tampilkan reaksi para pemain.'],
    ],
    visual: [
      'Jelaskan aturan tantangan sejak awal.',
      'Selang-selingkan adegan permainan, reaksi, dan perubahan skor.',
    ],
    safety: ['Konfirmasikan peserta, aturan, dan keamanan permainan dengan Golf Operations.'],
  },
  'Can You Guess the Distance?': {
    storyFocus: 'Menguji ketepatan dalam memperkirakan jarak.',
    concept: 'Seberapa Tepat Tebakan Jarakmu?',
    hook: 'Seberapa jeli kamu menaksir jarak di lapangan golf?',
    key: 'Ketepatan menaksir jarak bergantung pada kejelian mengamati lapangan dan pemahaman tentang golf.',
    ost: 'Berapa Jaraknya dalam Yard?',
    cta: 'Berapa tebakanmu? Tulis di kolom komentar!',
    focus: [
      ['Tantangan Pun Dimulai', 'Tunjukkan sasaran dan jelaskan aturan mainnya.'],
      ['Saatnya Menebak Jarak', 'Rekam tebakan jarak dari setiap pemain.'],
      ['Berapa Jarak Sebenarnya?', 'Tampilkan hasil pengukuran jarak dalam yard.'],
      ['Siapa yang Paling Dekat?', 'Bandingkan tebakan dan rayakan hasilnya bersama.'],
    ],
    visual: [
      'Pastikan sasaran dan hasil pengukuran mudah dikenali.',
      'Tampilkan reaksi singkat dan angka yang jelas di layar.',
    ],
    safety: ['Periksa hasil pengukuran jarak dan ikuti aturan di driving range atau lapangan.'],
  },
  'Risk It or Play It Safe?': {
    storyFocus: 'Dua strategi berbeda dalam menghadapi satu hole.',
    concept: 'Menimbang Risiko dan Peluang',
    hook: 'Kamu pilih ambil risiko atau main aman?',
    key: 'Setiap pukulan mengharuskan pemain menimbang risiko dan peluang.',
    ost: 'Ambil Risiko atau Main Aman?',
    cta: 'Kalau kamu, berani ambil risiko atau pilih main aman?',
    focus: [
      ['Dua Strategi, Satu Hole', 'Perkenalkan dua jalur yang bisa dipilih pemain.'],
      ['Saatnya Menentukan Pilihan', 'Tampilkan jalur yang dipilih masing-masing pemain.'],
      ['Hasil dari Setiap Pukulan', 'Ikuti pukulan kedua pemain dan tunjukkan posisi akhir bolanya.'],
      ['Membandingkan Hasil Akhir', 'Bandingkan skor dan tampilkan reaksi kedua pemain.'],
    ],
    visual: [
      'Jelaskan setiap strategi sebelum pemain memukul bola.',
      'Sunting bergantian antara keputusan pemain, pukulan, dan hasilnya.',
    ],
    safety: ['Konfirmasikan pengaturan tantangan dan keamanan permainan dengan Golf Operations.'],
  },
  'Mystery Club Challenge': {
    storyFocus: 'Menguji kemampuan beradaptasi dengan stik misteri.',
    concept: 'Saat Stik Ditentukan Undian',
    hook: 'Bagaimana kalau kamu harus bermain dengan stik yang dipilihkan untukmu?',
    key: 'Tantangannya ada pada kemampuan beradaptasi dengan stik yang didapat.',
    ost: 'Satu Stik. Tanpa Pilihan.',
    cta: 'Kalau boleh memilih, stik apa yang kamu pilih?',
    focus: [
      ['Mengungkap Stik Misteri', 'Tampilkan stik yang terpilih lewat undian.'],
      ['Satu Stik untuk Semua', 'Jelaskan aturan dan tunjukkan stik yang akan dipakai bergantian.'],
      ['Giliran Pukulan Pertama', 'Rekam percobaan pertama setiap golfer.'],
      ['Satu Kesempatan Lagi', 'Tampilkan percobaan kedua para pemain.'],
      ['Siapa yang Paling Adaptif?', 'Umumkan pemenang tantangan.'],
    ],
    visual: [
      'Bangun rasa penasaran sebelum mengungkap stik pilihan.',
      'Tampilkan aturan dan sasaran dengan jelas di layar.',
    ],
    safety: ['Minta Golf Operations menyetujui stik, sasaran, dan aturan tantangan.'],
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
