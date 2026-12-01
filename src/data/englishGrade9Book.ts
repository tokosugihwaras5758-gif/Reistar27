export interface GenericStructureItem {
  part: string;
  description: string;
}

export interface VocabularyItem {
  word: string;
  meaning: string;
}

export interface ReadingExample {
  id: string;
  title: string;
  context: string;
  paragraph: string;
  translation: string;
  structureNotes: string;
  vocabulary: VocabularyItem[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ChapterAccent = 'blue' | 'yellow' | 'denim';

export interface ChapterData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  accent: ChapterAccent;
  illustration: string;
  illustrationAlt: string;
  definition: string;
  socialFunction: string;
  tenseFocus: string;
  genericStructure: GenericStructureItem[];
  languageFeatures: string[];
  examTips: string[];
  examples: ReadingExample[];
  quiz: QuizQuestion;
}

export const BOOK_COVER_IMAGE = '/src/assets/images/cover_soft_denim_book_1796114426893.jpg';
export const ILLUS_STORIES = '/src/assets/images/illus_soft_stories_1796114428169.jpg';
export const ILLUS_SCIENCE = '/src/assets/images/illus_soft_science_1796114428126.jpg';
export const ILLUS_PUBLIC = '/src/assets/images/illus_soft_public_1796114428921.jpg';

export const CHAPTERS: ChapterData[] = [
  {
    id: 'recount-text',
    number: '01',
    title: 'Recount Text',
    subtitle: 'Teks Pengalaman Pribadi & Peristiwa Lampau',
    category: 'Teks Cerita Nyata',
    accent: 'blue',
    illustration: ILLUS_STORIES,
    illustrationAlt: 'Ilustrasi jurnal perjalanan dan kenangan masa lalu',
    definition:
      'Recount text adalah jenis teks yang menceritakan kembali pengalaman pribadi, perjalanan, atau peristiwa nyata yang telah terjadi di masa lampau secara berurutan (kronologis).',
    socialFunction:
      'Menceritakan kembali kejadian atau pengalaman masa lalu untuk memberi informasi atau menghibur pembaca (to retell past events or personal experiences).',
    tenseFocus: 'Simple Past Tense (V2 / was / were)',
    genericStructure: [
      {
        part: 'Orientation',
        description: 'Pengenalan tokoh, waktu, dan tempat peristiwa terjadi (who, when, where).',
      },
      {
        part: 'Events (Series of Events)',
        description: 'Rangkaian kejadian yang diceritakan secara runtut sesuai urutan waktu terjadinya.',
      },
      {
        part: 'Re-orientation',
        description: 'Kesimpulan atau kesan pribadi penulis setelah mengalami peristiwa tersebut (opsional).',
      },
    ],
    languageFeatures: [
      'Menggunakan Simple Past Tense (went, visited, enjoyed, saw, felt).',
      'Menggunakan kata penghubung urutan waktu (first, then, after that, finally).',
      'Menggunakan keterangan waktu lampau (yesterday, last week, two days ago).',
      'Menggunakan Action Verbs (kata kerja aksi) dan fokus pada partisipan tertentu (I, my family, we).',
    ],
    examTips: [
      'Perhatikan kata kerja bentuk ke-2 (Verb 2) dan keterangan waktu lampau sebagai ciri utama.',
      'Jika soal menanyakan tujuan teks (purpose), pilih jawaban berawalan "To retell past experiences...".',
      'Jangan tertukar dengan Narrative Text: Recount tidak wajib memiliki konflik/masalah dramatis.',
    ],
    examples: [
      {
        id: 'recount-1',
        title: 'A Memorable Trip to Yogyakarta',
        context: 'Pengalaman Liburan Sekolah',
        paragraph:
          'Last holiday, my classmates and I went to Yogyakarta by train for a three-day study tour. On the first morning, we visited Taman Sari Water Castle and listened carefully to our guide explaining its royal history. After lunch, we walked along Malioboro Street, took many photos together, and bought colorful batik souvenirs for our families. Before returning home on the third day, we watched the sunset near Parangtritis Beach while sharing warm roasted corn. Although everyone felt exhausted on the ride back, that journey became one of the happiest memories of my junior high school years.',
        translation:
          'Liburan lalu, teman-teman sekelasku dan saya pergi ke Yogyakarta naik kereta api untuk wisata edukasi selama tiga hari. Pada pagi pertama, kami mengunjungi Istana Air Taman Sari dan menyimak penjelasan pemandu tentang sejarah kerajaannya. Setelah makan siang, kami berjalan di sepanjang Jalan Malioboro, berfoto bersama, dan membeli suvenir batik warna-warni untuk keluarga. Sebelum pulang pada hari ketiga, kami menikmati matahari terbenam di dekat Pantai Parangtritis sambil berbagi jagung bakar hangat. Meskipun semua merasa lelah dalam perjalanan pulang, perjalanan itu menjadi salah satu kenangan terbahagia di masa SMP.',
        structureNotes:
          'Orientation pada kalimat ke-1 (Last holiday, my classmates and I, Yogyakarta); Events pada kalimat ke-2 sampai ke-4 secara kronologis; Re-orientation pada kalimat penutup tentang kesan penulis.',
        vocabulary: [
          { word: 'exhausted', meaning: 'sangat lelah' },
          { word: 'memorable', meaning: 'berkesan' },
          { word: 'souvenirs', meaning: 'oleh-oleh / cenderamata' },
        ],
      },
      {
        id: 'recount-2',
        title: 'Winning the District Science Olympiad',
        context: 'Pengalaman Lomba Akademik',
        paragraph:
          'Two months ago, I participated in the District Science Olympiad held at SMA Harapan Bangsa. When I entered the exam hall, my hands felt cold because over eighty top students from different schools were competing for only three medals. During the ninety-minute test, I focused on solving the physics and biology problems carefully and double-checked every calculation before submitting my sheet. Three hours later, the committee announced my name as the second-place winner on the main stage. Receiving that silver medal taught me that consistent daily practice always pays off.',
        translation:
          'Dua bulan lalu, saya mengikuti Olimpiade Sains Tingkat Kabupaten yang diadakan di SMA Harapan Bangsa. Saat memasuki ruang ujian, tangan saya terasa dingin karena lebih dari delapan puluh siswa terbaik dari berbagai sekolah memperebutkan hanya tiga medali. Selama ujian sembilan puluh menit, saya fokus mengerjakan soal fisika dan biologi dengan teliti serta memeriksa ulang setiap hitungan sebelum mengumpulkan lembar jawaban. Tiga jam kemudian, panitia mengumumkan nama saya sebagai juara kedua di panggung utama. Menerima medali perak itu mengajarkan saya bahwa latihan rutin setiap hari selalu membuahkan hasil.',
        structureNotes:
          'Ditandai Simple Past Tense (participated, entered, felt, announced, taught) dan penanda waktu lampau (Two months ago, Three hours later).',
        vocabulary: [
          { word: 'participated', meaning: 'berpartisipasi' },
          { word: 'competing', meaning: 'bersaing' },
          { word: 'pays off', meaning: 'membuahkan hasil' },
        ],
      },
      {
        id: 'recount-3',
        title: 'A Sudden Rain During Scouting Camp',
        context: 'Pengalaman Berkemah',
        paragraph:
          'Last Saturday night, our scout troop set up tents in a green valley near Mount Bromo. Everything ran smoothly until heavy rain poured down suddenly at midnight and strong winds shook our canvas roofs. Quickly, our scout leader instructed us to move our sleeping bags into the wooden shelter near the campsite while older students secured the tent ropes. Inside the warm shelter, we drank hot ginger tea and sang cheerful campfire songs together until the storm stopped at dawn. That unexpected night made our teamwork stronger than ever before.',
        translation:
          'Sabtu malam lalu, regu pramuka kami mendirikan tenda di lembah hijau dekat Gunung Bromo. Semuanya berjalan lancar hingga hujan deras turun tiba-tiba pada tengah malam dan angin kencang mengguncang atap tenda kami. Dengan sigap, pembina pramuka mengarahkan kami memindahkan kantong tidur ke pondok kayu dekat perkemahan sementara kakak kelas mengamankan tali tenda. Di dalam pondok yang hangat, kami minum teh jahe hangat dan menyanyikan lagu api unggun dengan gembira hingga badai reda saat fajar. Malam tak terduga itu membuat kerja sama tim kami lebih kuat dari sebelumnya.',
        structureNotes:
          'Alur runtut dari awal berkemah, kejadian hujan badai di tengah malam, tindakan penyelamatan, hingga refleksi penulis di akhir paragraf.',
        vocabulary: [
          { word: 'poured down', meaning: 'mengguyur deras' },
          { word: 'shelter', meaning: 'tempat berteduh / pondok' },
          { word: 'unexpected', meaning: 'tak terduga' },
        ],
      },
    ],
    quiz: {
      question: 'Apa tujuan utama (social function) dari Recount Text?',
      options: [
        'Menghibur pembaca dengan kisah fiksi penuh imajinasi',
        'Menceritakan kembali pengalaman atau peristiwa nyata di masa lampau',
        'Menjelaskan langkah-langkah membuat sesuatu secara berurutan',
        'Menggambarkan objek penelitian secara ilmiah dan umum',
      ],
      correctIndex: 1,
      explanation: 'Recount Text bertujuan menceritakan kembali peristiwa nyata yang sudah berlalu (to retell past events).',
    },
  },
  {
    id: 'report-text',
    number: '02',
    title: 'Report Text',
    subtitle: 'Teks Laporan Informasi Ilmiah & Fakta Umum',
    category: 'Teks Informasi Faktual',
    accent: 'denim',
    illustration: ILLUS_SCIENCE,
    illustrationAlt: 'Ilustrasi pengamatan ilmiah, kaca pembesar, daun, dan burung hantu',
    definition:
      'Report text adalah teks yang menyajikan informasi faktual mengenai suatu objek, hewan, tumbuhan, fenomena alam, atau teknologi secara umum berdasarkan hasil pengamatan ilmiah.',
    socialFunction:
      'Menyampaikan informasi atau menggambarkan suatu hal apa adanya secara umum dan ilmiah (to describe the way things are in general based on observation).',
    tenseFocus: 'Simple Present Tense (V1 / is / are)',
    genericStructure: [
      {
        part: 'General Classification',
        description: 'Pernyataan pembuka yang mengklasifikasikan atau mendefinisikan subjek secara umum (jenis, nama ilmiah, atau kategori).',
      },
      {
        part: 'Description',
        description: 'Penjabaran ciri-ciri fisik, bagian tubuh, habitat, perilaku, kebiasaan, fungsi, atau manfaat subjek secara faktual.',
      },
    ],
    languageFeatures: [
      'Menggunakan Simple Present Tense karena menyatakan fakta umum yang selalu benar.',
      'Membahas objek secara umum/kelompok (Cats, Owls, Mangroves), bukan satu objek spesifik milik pribadi.',
      'Menggunakan istilah ilmiah atau teknis (habitat, nocturnal, photosynthesis, reptile).',
      'Menggunakan Relating Verbs (is, are, has, have, belong to) untuk mendefinisikan ciri.',
    ],
    examTips: [
      'Bedakan dengan Descriptive Text: Report membahas spesies/kelompok umum ("Komodo dragons are..."), sedangkan Descriptive membahas satu benda khusus ("My cat, Milo, is...").',
      'Kalimat pertama hampir selalu berupa definisi ilmiah atau pengelompokan kategori.',
      'Carilah kata kerja bentuk pertama (Present Tense) dan istilah biologi/teknologi.',
    ],
    examples: [
      {
        id: 'report-1',
        title: 'The Komodo Dragon',
        context: 'Laporan Fauna Indonesia',
        paragraph:
          'The Komodo dragon (Varanus komodoensis) is the largest living species of lizard in the world, native to several eastern Indonesian islands such as Komodo, Rinca, and Flores. An adult Komodo dragon typically grows up to three meters in length and weighs around seventy kilograms, covered in rough, armored gray-brown scales. These powerful reptiles are carnivores that hunt deer, wild pigs, and water buffalo by ambushing prey along forest trails and using their sharp serrated teeth and venomous saliva. Because their natural habitat is limited and threatened by human activity, Komodo dragons are strictly protected under Indonesian conservation laws.',
        translation:
          'Komodo (Varanus komodoensis) merupakan spesies kadal terbesar yang masih hidup di dunia, berasal dari beberapa pulau di Indonesia timur seperti Komodo, Rinca, dan Flores. Komodo dewasa umumnya tumbuh hingga panjang tiga meter dan berbobot sekitar tujuh puluh kilogram, berbalut sisik abu-abu kecokelatan yang kasar dan keras. Reptil tangguh ini adalah karnivora yang memburu rusa, babi hutan, dan kerbau air dengan menyergap mangsa di jalur hutan menggunakan gigi tajam bergerigi dan air liur berbisa. Karena habitat alaminya terbatas dan terancam aktivitas manusia, komodo dilindungi secara ketat oleh hukum konservasi Indonesia.',
        structureNotes:
          'Kalimat 1 adalah General Classification (definisi dan nama ilmiah); kalimat 2–4 adalah Description (ukuran tubuh, makanan, cara berburu, dan status konservasi).',
        vocabulary: [
          { word: 'native to', meaning: 'berasal asli dari' },
          { word: 'ambushing', meaning: 'menyergap' },
          { word: 'conservation', meaning: 'pelestarian / konservasi' },
        ],
      },
      {
        id: 'report-2',
        title: 'Mangrove Forests',
        context: 'Laporan Ekosistem Alam',
        paragraph:
          'Mangrove forests are unique coastal ecosystems consisting of salt-tolerant trees and shrubs that thrive in tropical intertidal zones where rivers meet the sea. Their tangled stilt roots rise above muddy water to absorb oxygen while anchoring the plants firmly against strong ocean waves and tidal currents. Ecologically, mangroves serve as natural coastal barriers that prevent beach erosion and reduce the impact of tropical storms on nearby villages. In addition, their submerged root networks provide safe nurseries for young fish, crabs, and shrimp, supporting both marine biodiversity and local fishing communities.',
        translation:
          'Hutan bakau (mangrove) adalah ekosistem pesisir unik yang terdiri dari pepohonan dan semak tahan garam yang tumbuh subur di zona pasang surut tropis tempat sungai bertemu laut. Akar tunjangnya yang saling terkait menjulang di atas air berlumpur untuk menyerap oksigen sekaligus menopang tanaman dari ombak besar dan arus pasang. Secara ekologis, bakau berfungsi sebagai benteng pesisir alami yang mencegah abrasi pantai dan meredam dampak badai tropis bagi desa sekitar. Selain itu, jaringan akarnya yang terendam menjadi tempat berlindung yang aman bagi ikan muda, kepiting, dan udang, sehingga mendukung keanekaragaman hayati laut serta nelayan lokal.',
        structureNotes:
          'Menggunakan istilah teknis ekosistem (intertidal zones, biodiversity, erosion) dan Simple Present Tense (are, thrive, serve, provide).',
        vocabulary: [
          { word: 'salt-tolerant', meaning: 'tahan terhadap kadar garam' },
          { word: 'erosion', meaning: 'pengikisan / abrasi' },
          { word: 'nurseries', meaning: 'tempat pembesaran / pengasuhan' },
        ],
      },
      {
        id: 'report-3',
        title: 'Solar Panels',
        context: 'Laporan Teknologi Energi Terbarukan',
        paragraph:
          'Solar panels are clean energy devices designed to capture sunlight and convert it directly into usable electricity through photovoltaic cells. Each panel contains thin layers of silicon semiconductors that release electrons whenever particles of sunlight strike their surface, creating a steady flow of electric current. Unlike fossil-fuel generators, solar panels operate silently without producing greenhouse gases or harmful air pollutants during power generation. Today, homeowners, schools, and remote villages install solar panels on rooftops to lower monthly electricity bills and promote sustainable living.',
        translation:
          'Panel surya adalah perangkat energi bersih yang dirancang untuk menangkap sinar matahari dan mengubahnya langsung menjadi listrik siap pakai melalui sel fotovoltaik. Setiap panel berisi lapisan tipis semikonduktor silikon yang melepaskan elektron ketika partikel cahaya matahari mengenai permukaannya, menciptakan aliran arus listrik yang stabil. Tidak seperti generator berbahan bakar fosil, panel surya bekerja senyap tanpa menghasilkan gas rumah kaca maupun polutan udara berbahaya saat membangkitkan listrik. Kini, pemilik rumah, sekolah, dan desa terpencil memasang panel surya di atap untuk menurunkan tagihan listrik bulanan sekaligus mendukung gaya hidup berkelanjutan.',
        structureNotes:
          'General Classification mendefinisikan fungsi solar panels; Description menguraikan cara kerja sel silikon, keunggulan dibanding bahan bakar fosil, dan penerapannya.',
        vocabulary: [
          { word: 'convert', meaning: 'mengubah' },
          { word: 'steady flow', meaning: 'aliran yang stabil' },
          { word: 'sustainable', meaning: 'berkelanjutan' },
        ],
      },
    ],
    quiz: {
      question: 'Manakah ciri utama yang membedakan Report Text dengan Descriptive Text?',
      options: [
        'Report Text memakai Past Tense sedangkan Descriptive memakai Future Tense',
        'Report Text membahas objek secara umum/ilmiah, bukan satu objek spesifik milik pribadi',
        'Report Text berisi dialog tokoh sedangkan Descriptive tidak',
        'Report Text selalu berbentuk puisi pendek',
      ],
      correctIndex: 1,
      explanation: 'Report Text menggambarkan kategori/spesies secara general berdasarkan observasi ilmiah.',
    },
  },
  {
    id: 'announcement',
    number: '03',
    title: 'Announcement',
    subtitle: 'Teks Pengumuman Resmi di Sekolah & Publik',
    category: 'Teks Fungsional Pendek',
    accent: 'yellow',
    illustration: ILLUS_PUBLIC,
    illustrationAlt: 'Ilustrasi megafon, papan pengumuman sekolah, dan informasi publik',
    definition:
      'Announcement adalah pernyataan tertulis atau lisan yang disampaikan secara resmi kepada khalayak umum atau kelompok tertentu mengenai suatu acara, aturan baru, jadwal, atau informasi penting.',
    socialFunction:
      'Memberikan informasi resmi mengenai suatu kegiatan, kejadian, atau perubahan jadwal kepada pembaca atau pendengar (to inform readers/public about an official event or information).',
    tenseFocus: 'Simple Present Tense & Simple Future Tense (will / be going to)',
    genericStructure: [
      {
        part: 'Title / Opening (Heading)',
        description: 'Judul atau kata pembuka seperti "ANNOUNCEMENT" serta sasaran pembaca (To: All Grade 9 Students).',
      },
      {
        part: 'Content (Body)',
        description: 'Inti informasi mencakup jenis acara, hari/tanggal, waktu, tempat, serta persyaratan atau instruksi yang harus dilakukan.',
      },
      {
        part: 'Closing / Sender',
        description: 'Informasi kontak penanggung jawab, ucapan terima kasih, dan nama pengirim/panitia resmi.',
      },
    ],
    languageFeatures: [
      'Menggunakan Simple Present Tense dan Simple Future Tense ("The competition will be held on...").',
      'Bahasa singkat, padat, jelas, dan komunikatif (formal atau semi-formal).',
      'Sering menggunakan kalimat pasif (Passive Voice) seperti "is invited", "will be held", "must be submitted".',
      'Mencantumkan detail 5W+1H secara lengkap (What, Who, When, Where, How).',
    ],
    examTips: [
      'Saat mengerjakan soal Announcement, langsung cek detail waktu (day/date/time), tempat (venue), dan contact person.',
      'Perhatikan kata kerja modal seperti "must", "should", atau "will" untuk memahami kewajiban peserta.',
      'Soal sering menanyakan sasaran pengumuman ("Who is the announcement addressed to?").',
    ],
    examples: [
      {
        id: 'ann-1',
        title: 'Annual English Speech Contest',
        context: 'Pengumuman Lomba Sekolah',
        paragraph:
          'Attention to all Grade 9 students of SMP Nusantara: our school English Club will proudly host the Annual English Speech Contest on Saturday, November 14, 2026, from 08:30 AM to 12:00 PM in the Main Auditorium. Each class is required to send at least two representatives to deliver a five-minute speech on the theme "Youth Voices for a Greener Future." Interested participants must register their names and submit their speech outlines to Ms. Nadia in the Language Lab no later than Wednesday, November 11. Attractive trophies, certificates, and bookstore vouchers await the top three winners, so prepare your best performance now!',
        translation:
          'Perhatian untuk seluruh siswa kelas 9 SMP Nusantara: Klub Bahasa Inggris sekolah kita akan menyelenggarakan Lomba Pidato Bahasa Inggris Tahunan pada hari Sabtu, 14 November 2026, pukul 08.30 hingga 12.00 WIB di Auditorium Utama. Setiap kelas diwajibkan mengirim minimal dua perwakilan untuk menyampaikan pidato berdurasi lima menit bertema "Youth Voices for a Greener Future". Peserta yang berminat wajib mendaftarkan nama dan menyerahkan kerangka pidato kepada Ibu Nadia di Laboratorium Bahasa paling lambat Rabu, 11 November. Trofi menarik, sertifikat, dan voucer toko buku menanti tiga pemenang terbaik!',
        structureNotes:
          'Memuat sasaran pembaca (Grade 9 students), acara & jadwal lengkap (Saturday, Nov 14, 08:30 AM, Main Auditorium), instruksi pendaftaran, serta pengirim/penanggung jawab (Ms. Nadia).',
        vocabulary: [
          { word: 'representatives', meaning: 'perwakilan' },
          { word: 'outlines', meaning: 'kerangka / garis besar' },
          { word: 'no later than', meaning: 'paling lambat' },
        ],
      },
      {
        id: 'ann-2',
        title: 'School Library Maintenance Notice',
        context: 'Pengumuman Perubahan Layanan',
        paragraph:
          'We would like to inform all students and teachers that the school library will be temporarily closed for annual book inventory and roof maintenance from Monday, October 5, to Wednesday, October 7, 2026. During these three days, students will not be able to borrow books or use the indoor reading tables. However, any books due for return within that period will automatically receive a three-day extension without late fines, and digital e-books remain accessible through the school portal. The library will reopen with normal operating hours on Thursday morning at 07:00 AM; thank you for your understanding.',
        translation:
          'Kami menginformasikan kepada seluruh siswa dan guru bahwa perpustakaan sekolah akan ditutup sementara untuk inventarisasi buku tahunan dan perbaikan atap mulai Senin, 5 Oktober hingga Rabu, 7 Oktober 2026. Selama tiga hari tersebut, siswa belum dapat meminjam buku atau menggunakan meja baca di dalam ruangan. Namun, buku yang jatuh tempo pengembalian pada periode itu otomatis mendapat perpanjangan tiga hari tanpa denda keterlambatan, dan buku digital tetap dapat diakses melalui portal sekolah. Perpustakaan akan dibuka kembali dengan jam operasional normal pada Kamis pagi pukul 07.00 WIB; terima kasih atas pengertiannya.',
        structureNotes:
          'Menggunakan Simple Future Tense ("will be temporarily closed", "will automatically receive", "will reopen") dan menyampaikan solusi alternatif secara jelas.',
        vocabulary: [
          { word: 'temporarily', meaning: 'sementara waktu' },
          { word: 'due for return', meaning: 'jatuh tempo pengembalian' },
          { word: 'extension', meaning: 'perpanjangan waktu' },
        ],
      },
      {
        id: 'ann-3',
        title: 'Saturday Clean-Up & Tree Planting Day',
        context: 'Pengumuman Kegiatan Sosial Sekolah',
        paragraph:
          'To celebrate World Environment Day, the Student Council invites all seventh, eighth, and ninth graders to join our School Clean-Up and Tree Planting Day this Friday, June 5, starting right after the morning flag ceremony at 07:30 AM. Every student should wear sports attire, bring reusable drinking bottles, and carry gardening gloves if available at home. Each homeroom team will plant five jasmine saplings around the schoolyard and sort recyclable plastic waste into the designated blue and yellow bins. For further details or tool requests, please contact Putra from Class 9B at the Student Council room before Thursday afternoon.',
        translation:
          'Untuk memperingati Hari Lingkungan Hidup Sedunia, OSIS mengundang seluruh siswa kelas tujuh, delapan, dan sembilan mengikuti kegiatan Kerja Bakti dan Tanam Pohon pada hari Jumat, 5 Juni ini, mulai tepat setelah apel pagi pukul 07.30 WIB. Setiap siswa diharapkan mengenakan pakaian olahraga, membawa botol minum isi ulang, dan membawa sarung tangan berkebun jika ada di rumah. Setiap kelas akan menanam lima bibit melati di sekitar halaman sekolah serta memilah sampah plastik daur ulang ke tempat sampah biru dan kuning yang tersedia. Untuk informasi lebih lanjut atau peminjaman alat, silakan hubungi Putra dari kelas 9B di ruang OSIS sebelum Kamis sore.',
        structureNotes:
          'Struktur lengkap: tujuan acara, audiens yang diundang, waktu pelaksanaan, perlengkapan yang harus dibawa, serta kontak narahubung (Putra, Class 9B).',
        vocabulary: [
          { word: 'sports attire', meaning: 'seragam / pakaian olahraga' },
          { word: 'saplings', meaning: 'bibit pohon muda' },
          { word: 'designated', meaning: 'yang telah ditentukan' },
        ],
      },
    ],
    quiz: {
      question: 'Unsur waktu apa yang paling dominan dipakai dalam Announcement untuk acara mendatang?',
      options: [
        'Past Continuous Tense',
        'Simple Future Tense (will) dan Simple Present Tense',
        'Past Perfect Tense',
        'Present Perfect Continuous Tense',
      ],
      correctIndex: 1,
      explanation: 'Karena menginformasikan acara atau kebijakan yang akan berlaku, Announcement menggunakan Simple Future (will) dan Simple Present.',
    },
  },
  {
    id: 'narrative-text',
    number: '04',
    title: 'Narrative Text',
    subtitle: 'Teks Cerita Imajinatif, Dongeng, Fabel & Legenda',
    category: 'Teks Cerita Fiksi',
    accent: 'blue',
    illustration: ILLUS_STORIES,
    illustrationAlt: 'Ilustrasi kastil dongeng dan petualangan imajinatif',
    definition:
      'Narrative text adalah teks cerita imajinatif (fiksi) seperti dongeng (fairy tale), cerita rakyat (folktale), fabel (fable), atau legenda yang memuat konflik dan penyelesaian serta mengandung pesan moral.',
    socialFunction:
      'Menghibur pembaca melalui kisah menarik serta menyampaikan nilai moral atau pelajaran hidup (to amuse/entertain the readers and teach a moral value).',
    tenseFocus: 'Simple Past Tense, Past Continuous, & Direct Speech',
    genericStructure: [
      {
        part: 'Orientation',
        description: 'Pengenalan tokoh, latar tempat, dan waktu cerita ("Once upon a time...").',
      },
      {
        part: 'Complication',
        description: 'Munculnya konflik atau permasalahan utama yang memuncak hingga klimaks cerita.',
      },
      {
        part: 'Resolution',
        description: 'Penyelesaian masalah atau jalan keluar dari konflik (berakhir bahagia atau sedih).',
      },
      {
        part: 'Re-orientation / Coda',
        description: 'Pesan moral atau perubahan sikap tokoh di akhir cerita (opsional).',
      },
    ],
    languageFeatures: [
      'Menggunakan Simple Past Tense (lived, walked, discovered, begged, promised).',
      'Menggunakan Adverb of Time khas dongeng (Once upon a time, Long ago, One day).',
      'Terdapat Time Conjunctions (when, suddenly, meanwhile, finally) dan Direct Speech (kalimat langsung bertanda kutip).',
      'Menggunakan kata kerja mental/perasaan (felt, thought, wondered, regretted) dan kata sifat deskriptif.',
    ],
    examTips: [
      'Soal Narrative paling sering menanyakan "Moral Value" (pesan moral) dan karakter tokoh ("What was the giant like?").',
      'Identifikasi titik masalah (Complication) untuk memahami inti alur cerita.',
      'Pahami rujukan kata ganti (pronoun reference) seperti "he", "they", atau "it" yang menunjuk tokoh sebelumnya.',
    ],
    examples: [
      {
        id: 'narrative-1',
        title: 'The Clever Mouse Deer and the Crocodiles',
        context: 'Fabel Nusantara (Cerita Hewan)',
        paragraph:
          'One hot afternoon, Kancil the mouse deer wanted to cross a wide river to reach an orchard full of sweet mangoes on the opposite bank, but hungry crocodiles blocked the water. Thinking quickly, Kancil stepped onto a flat rock and shouted that the Forest King had ordered him to count every crocodile for a grand feast. Flattered by the invitation, the greedy crocodiles lined up neatly from bank to bank so Kancil could tally them easily. Kancil cheerfully hopped across their scaly backs while counting aloud, "One, two, three!" until he leaped safely onto the mango shore. Laughing softly, he thanked the fooled crocodiles, reminding us that sharp wit can defeat sheer strength.',
        translation:
          'Suatu siang yang panas, Kancil ingin menyeberangi sungai lebar untuk mencapai kebun mangga manis di seberang, tetapi buaya-buaya lapar menghalangi aliran air. Berpikir cepat, Kancil naik ke batu datar dan berseru bahwa Raja Hutan memerintahkannya menghitung semua buaya untuk pesta besar. Tersanjung oleh undangan itu, para buaya serakah berbaris rapi dari tepi ke tepi agar Kancil mudah menghitungnya. Kancil dengan riang melompati punggung mereka sambil menghitung lantang, "Satu, dua, tiga!" hingga melompat aman ke tepi kebun mangga. Sambil tertawa pelan, ia berterima kasih kepada buaya yang tertipu, mengingatkan bahwa kecerdikan dapat mengalahkan kekuatan fisik.',
        structureNotes:
          'Orientation (Kancil ingin menyeberang); Complication (dihadang buaya lapar); Resolution (menipu buaya agar berbaris menjadi jembatan); Coda (kecerdikan mengalahkan kekuatan).',
        vocabulary: [
          { word: 'orchard', meaning: 'kebun buah' },
          { word: 'flattered', meaning: 'tersanjung' },
          { word: 'sheer wit', meaning: 'kecerdikan murni' },
        ],
      },
      {
        id: 'narrative-2',
        title: 'The Origin of Lake Toba',
        context: 'Legenda Rakyat Sumatera Utara',
        paragraph:
          'Long ago in North Sumatra, a kind farmer named Toba caught a magical golden fish that transformed into a graceful woman, whom he married on one strict condition: he must never reveal her fish origin to anyone. Years later, they had an energetic son named Samosir, who accidentally ate his father\'s lunch while delivering it to the rice field one afternoon. Furious and exhausted, Toba lost his temper and shouted, "You behave just like the son of a fish!" Shocked by the broken promise, his wife wept deeply as dark clouds gathered and relentless rain flooded the entire valley into a vast lake. Today, the island at the center of Lake Toba stands as a timeless reminder to control our anger and keep our promises.',
        translation:
          'Dahulu kala di Sumatera Utara, seorang petani baik hati bernama Toba menangkap ikan emas ajaib yang berubah menjadi wanita anggun, lalu menikahinya dengan satu syarat tegas: ia tidak boleh mengungkap asal-usul ikannya kepada siapa pun. Bertahun-tahun kemudian, mereka memiliki putra lincah bernama Samosir yang suatu siang tidak sengaja memakan bekal ayahnya saat mengantar ke sawah. Marah dan lelah, Toba kehilangan kendali lalu berteriak, "Kau bertingkah persis seperti anak ikan!" Terkejut karena janji dilanggar, istrinya menangis pilu sementara awan gelap berkumpul dan hujan deras menenggelamkan seluruh lembah menjadi danau luas. Kini, pulau di tengah Danau Toba berdiri sebagai pengingat abadi untuk menahan amarah dan menepati janji.',
        structureNotes:
          'Mengandung kalimat langsung ("You behave just like the son of a fish!"), klimaks saat janji dilanggar, serta pesan moral di bagian coda.',
        vocabulary: [
          { word: 'reveal', meaning: 'mengungkapkan' },
          { word: 'lost his temper', meaning: 'kehilangan kesabaran / marah' },
          { word: 'relentless', meaning: 'tiada henti' },
        ],
      },
      {
        id: 'narrative-3',
        title: 'The Golden Starfruit Tree',
        context: 'Cerita Rakyat Asia Tenggara',
        paragraph:
          'Once there lived two brothers who inherited opposite fortunes: the greedy elder brother seized the fertile land, while the humble younger brother received only a single starfruit tree. Whenever a giant raven visited to eat the ripe golden fruit, the younger brother warmly welcomed it and was rewarded with a pouch filled with gold coins from a distant island. Jealous of his sibling\'s sudden wealth, the elder brother traded his mansion for the tree and stitched an enormous sack to carry far more gold when the raven arrived. However, the overloaded sack weighed down the raven mid-flight over the ocean, causing the greedy man to plunge into the waves below. Thus, kindness brings lasting blessings, whereas greed leads only to downfall.',
        translation:
          'Dahulu hiduplah dua bersaudara dengan nasib bertolak belakang: si kakak yang serakah mengambil lahan subur, sedangkan si adik yang rendah hati hanya menerima sebatang pohon belimbing. Setiap kali burung gagak raksasa datang memakan buah keemasan yang matang, si adik menyambutnya hangat dan diberi hadiah sekantong koin emas dari pulau jauh. Iri melihat kekayaan adiknya, si kakak menukar rumah mewahnya dengan pohon itu dan menjahit karung raksasa untuk membawa lebih banyak emas. Namun, karung yang terlalu berat membuat gagak kewalahan di tengah lautan hingga pria serakah itu jatuh ke gelombang laut. Maka, kebaikan membawa berkah abadi, sedangkan keserakahan berujung kehancuran.',
        structureNotes:
          'Menunjukkan pertentangan karakter (greedy vs humble), puncak konflik akibat keserakahan, dan coda berupa hikmah cerita.',
        vocabulary: [
          { word: 'inherited', meaning: 'mewarisi' },
          { word: 'enormous', meaning: 'sangat besar' },
          { word: 'downfall', meaning: 'kejatuhan / kehancuran' },
        ],
      },
    ],
    quiz: {
      question: 'Bagian Narrative Text yang berisi munculnya masalah hingga titik puncak konflik disebut...',
      options: ['Orientation', 'Complication', 'Resolution', 'Identification'],
      correctIndex: 1,
      explanation: 'Complication adalah bagian munculnya konflik yang memicu klimaks dalam cerita.',
    },
  },
  {
    id: 'procedure-text',
    number: '05',
    title: 'Procedure Text',
    subtitle: 'Teks Petunjuk Membuat Sesuatu & Mengoperasikan Alat',
    category: 'Teks Instruksional',
    accent: 'denim',
    illustration: ILLUS_SCIENCE,
    illustrationAlt: 'Ilustrasi kartu langkah bernomor dan panduan sistematis',
    definition:
      'Procedure text adalah teks yang menjelaskan langkah-langkah berurutan untuk membuat sesuatu (resep makanan, kerajinan) atau mengoperasikan suatu alat secara tepat dan aman.',
    socialFunction:
      'Memberikan panduan cara membuat atau melakukan sesuatu melalui urutan langkah yang jelas (to explain how to make or operate something step by step).',
    tenseFocus: 'Simple Present Tense & Imperative Sentences (Kalimat Perintah)',
    genericStructure: [
      {
        part: 'Goal / Aim',
        description: 'Tujuan kegiatan yang biasanya tertulis pada judul teks ("How to Make...", "How to Operate...").',
      },
      {
        part: 'Ingredients / Materials / Tools',
        description: 'Daftar bahan atau peralatan beserta takaran yang dibutuhkan sebelum memulai (opsional pada manual alat sederhana).',
      },
      {
        part: 'Steps / Methods',
        description: 'Urutan langkah kerja dari awal hingga selesai secara sistematis dan tidak boleh tertukar.',
      },
    ],
    languageFeatures: [
      'Menggunakan Imperative Verbs / Action Verbs di awal kalimat (Boil, Cut, Pour, Mix, Plug in, Press).',
      'Menggunakan Connectives of Sequence / Temporal Conjunctions (First, Second, Next, After that, Finally).',
      'Menggunakan Adverb of Manner dan durasi/ukuran (slowly, carefully, for five minutes, two tablespoons).',
      'Menggunakan Simple Present Tense.',
    ],
    examTips: [
      'Perhatikan kata kerja perintah tanpa subjek (Verb 1) seperti "Stir well", "Turn off", "Slice thinly".',
      'Soal sering menanyakan sinonim kata kerja memasak/teknis (misal: "chop" = cut into small pieces, "blend" = mix).',
      'Pahami urutan langkah ("What should we do after boiling the water?").',
    ],
    examples: [
      {
        id: 'proc-1',
        title: 'How to Make Refreshing Iced Lemon Tea',
        context: 'Resep Minuman Sederhana',
        paragraph:
          'To make a glass of refreshing iced lemon tea, prepare one black tea bag, two hundred milliliters of hot water, half a fresh lemon, two teaspoons of honey, and a handful of ice cubes. First, steep the tea bag in a mug of hot water for three minutes until the liquid turns rich amber, then remove the bag carefully. Next, stir in the honey while the tea is still warm so it dissolves completely without leaving granules at the bottom. After letting the tea cool slightly, squeeze fresh lemon juice into the glass and drop in two thin lemon slices for extra aroma. Finally, fill the glass with ice cubes, give it a gentle stir, and serve immediately.',
        translation:
          'Untuk membuat segelas es teh lemon segar, siapkan satu kantong teh hitam, dua ratus mililiter air panas, setengah buah lemon segar, dua sendok teh madu, dan segenggam es batu. Pertama, celupkan kantong teh dalam cangkir air panas selama tiga menit hingga berwarna cokelat keemasan pekat, lalu angkat kantongnya perlahan. Selanjutnya, aduk madu selagi teh masih hangat agar larut sempurna tanpa menyisakan endapan. Setelah teh agak dingin, peras air lemon segar ke dalam gelas dan masukkan dua iris tipis lemon untuk aroma ekstra. Terakhir, isi gelas dengan es batu, aduk perlahan, dan sajikan segera.',
        structureNotes:
          'Kalimat 1 memuat Goal & Ingredients; kalimat 2–5 memuat Steps berurutan dengan penanda First, Next, After, Finally serta Imperative Verbs (steep, stir, squeeze, fill).',
        vocabulary: [
          { word: 'steep', meaning: 'menyeduh / merendam' },
          { word: 'dissolves', meaning: 'larut' },
          { word: 'squeeze', meaning: 'memeras' },
        ],
      },
      {
        id: 'proc-2',
        title: 'How to Use an Electric Rice Cooker Safely',
        context: 'Panduan Mengoperasikan Alat (Manual)',
        paragraph:
          'To cook fluffy rice safely with an electric rice cooker, first measure two cups of uncooked rice using the plastic measuring cup and rinse the grains in a separate bowl until the water looks mostly clear. Next, transfer the rinsed rice into the inner cooking pot and add clean water up to the "2" level mark printed inside the wall. Before placing the inner pot into the cooker body, wipe the outer bottom dry with a clean towel to protect the heating plate. Close the lid firmly until it clicks, plug the power cord into a wall socket, and press down the "Cook" switch. Once the indicator light shifts to "Warm," wait ten minutes before fluffing the rice with a plastic paddle.',
        translation:
          'Untuk menanak nasi pulen dengan aman menggunakan penanak nasi listrik, pertama takar dua cangkir beras menggunakan gelas takar plastik dan bilas beras di wadah terpisah hingga airnya tampak cukup bening. Selanjutnya, pindahkan beras yang sudah dibilas ke panci dalam dan tambahkan air bersih sampai garis angka "2" di dinding panci. Sebelum memasukkan panci ke bodi penanak nasi, lap bagian luar bawahnya hingga kering dengan kain bersih guna melindungi pelat pemanas. Tutup rapat hingga berbunyi klik, colokkan kabel ke stopkontak, lalu tekan tuas "Cook". Setelah lampu indikator berpindah ke "Warm", tunggu sepuluh menit sebelum mengaduk nasi dengan sendok plastik.',
        structureNotes:
          'Menampilkan Action Verbs teknis (measure, rinse, transfer, wipe, plug, press) serta langkah pengamanan alat sebelum menyalakan listrik.',
        vocabulary: [
          { word: 'rinse', meaning: 'membilas' },
          { word: 'wipe dry', meaning: 'mengelap hingga kering' },
          { word: 'heating plate', meaning: 'pelat pemanas' },
        ],
      },
      {
        id: 'proc-3',
        title: 'How to Make a Mini Desk Organizer from a Tin Can',
        context: 'Kerajinan Daur Ulang (DIY Craft)',
        paragraph:
          'You can turn an empty food tin can into a neat desk organizer using colorful paper, scissors, white craft glue, and a piece of ribbon. Begin by washing the empty tin thoroughly with soap and drying it completely so no sharp edges or sticky residue remain. Next, measure the height and circumference of the can with a ruler, then cut a matching rectangle from sturdy patterned wrapping paper. Apply glue evenly across the back of the paper and wrap it tightly around the metal surface, smoothing away any air bubbles with your fingers. To finish, glue a strip of woven ribbon along the top rim for decoration and arrange your pens and rulers neatly inside.',
        translation:
          'Kamu dapat mengubah kaleng makanan bekas menjadi wadah alat tulis rapi menggunakan kertas warna, gunting, lem putih, dan sehelai pita. Mulailah dengan mencuci kaleng kosong hingga bersih memakai sabun lalu keringkan sepenuhnya agar tidak ada sisa lengket maupun bagian tajam. Selanjutnya, ukur tinggi dan keliling kaleng dengan penggaris, lalu potong kertas kado bermotif sesuai ukuran tersebut. Oleskan lem secara merata di bagian belakang kertas dan balutkan erat ke permukaan kaleng sambil meratakan gelembung udara dengan jari. Terakhir, rekatkan pita tenun di tepi atas sebagai hiasan dan tata pena serta penggarismu dengan rapi di dalamnya.',
        structureNotes:
          'Menggabungkan daftar alat & bahan di kalimat awal dengan instruksi langkah demi langkah yang jelas dan terukur.',
        vocabulary: [
          { word: 'circumference', meaning: 'keliling lingkaran' },
          { word: 'residue', meaning: 'sisa kotoran' },
          { word: 'rim', meaning: 'tepian / pinggiran atas' },
        ],
      },
    ],
    quiz: {
      question: 'Kalimat "Slice the onions thinly and fry them for two minutes" menggunakan bentuk kalimat...',
      options: [
        'Interrogative sentence (kalimat tanya)',
        'Imperative sentence (kalimat perintah)',
        'Exclamatory sentence (kalimat seru)',
        'Negative past sentence',
      ],
      correctIndex: 1,
      explanation: 'Kata kerja "Slice" dan "fry" di awal kalimat merupakan Imperative Verbs (kalimat perintah) khas Procedure Text.',
    },
  },
  {
    id: 'advertisement',
    number: '06',
    title: 'Advertisement',
    subtitle: 'Teks Iklan Promosi Produk, Jasa & Acara',
    category: 'Teks Persuasif Komersial',
    accent: 'yellow',
    illustration: ILLUS_PUBLIC,
    illustrationAlt: 'Ilustrasi iklan produk minuman dan promosi kreatif',
    definition:
      'Advertisement adalah teks atau media promosi persuasif yang dirancang untuk menarik perhatian publik agar membeli suatu produk, menggunakan jasa, atau menghadiri suatu acara.',
    socialFunction:
      'Membujuk dan meyakinkan calon pembeli atau pembaca untuk menggunakan produk atau layanan yang ditawarkan (to persuade/promote a product, service, or event).',
    tenseFocus: 'Simple Present Tense & Imperative / Persuasive Sentences',
    genericStructure: [
      {
        part: 'Headline / Name of Product',
        description: 'Nama merek, produk, atau slogan utama yang langsung mencuri perhatian pembaca.',
      },
      {
        part: 'Body / Persuasive Details',
        description: 'Keunggulan produk, promo diskon, harga spesial, fitur unggulan, dan manfaat bagi konsumen.',
      },
      {
        part: 'Call to Action & Contact',
        description: 'Ajakan langsung bertindak ("Order now!", "Visit us!") disertai alamat toko, situs web, atau nomor kontak.',
      },
    ],
    languageFeatures: [
      'Menggunakan kata sifat persuasif (delicious, affordable, eco-friendly, reliable, 100% natural).',
      'Menggunakan kalimat ajakan/perintah (Grab yours today!, Don\'t miss out!, Enroll now!).',
      'Menonjolkan penawaran khusus (30% off, Free delivery, Limited time offer).',
      'Bahasa singkat, memikat, mudah diingat, dan ditujukan langsung kepada pembaca ("you", "your").',
    ],
    examTips: [
      'Identifikasi jenis barang/jasa yang ditawarkan serta sasaran pembelinya.',
      'Perhatikan syarat diskon atau batas waktu promo ("valid until...", "only this weekend").',
      'Pertanyaan umum ujian: "What is being advertised?" dan "What benefit do customers get?".',
    ],
    examples: [
      {
        id: 'adv-1',
        title: 'FreshGlow Cold-Pressed Orange Juice',
        context: 'Iklan Produk Minuman Sehat',
        paragraph:
          'Start every bright morning with FreshGlow Cold-Pressed Orange Juice, crafted from sun-ripened local oranges with zero added sugar and no artificial preservatives! Each chilled 350 ml bottle packs a full day\'s dose of natural Vitamin C to boost your immunity and keep you energized through busy school days. Enjoy our special Back-to-School bundle this week: buy three bottles for only Rp45,000 and get a reusable insulated sleeve absolutely free. Grab yours today at FreshMart supermarkets or order directly via WhatsApp at 0812-555-0192 for instant same-day delivery!',
        translation:
          'Awali setiap pagi cerah dengan FreshGlow Cold-Pressed Orange Juice, diracik dari jeruk lokal matang sempurna tanpa tambahan gula dan tanpa pengawet buatan! Setiap botol dingin 350 ml mengandung kebutuhan Vitamin C alami harian untuk menjaga daya tahan tubuh dan membuatmu berenergi sepanjang hari sekolah yang padat. Nikmati paket spesial Kembali ke Sekolah minggu ini: beli tiga botol hanya Rp45.000 dan dapatkan sarung botol termal gratis. Dapatkan sekarang di supermarket FreshMart atau pesan langsung lewat WhatsApp 0812-555-0192 untuk pengiriman di hari yang sama!',
        structureNotes:
          'Memuat nama produk (FreshGlow), keunggulan (zero added sugar, natural Vitamin C), promo harga (buy 3 for Rp45,000), serta Call to Action (Grab yours today! + nomor kontak).',
        vocabulary: [
          { word: 'preservatives', meaning: 'bahan pengawet' },
          { word: 'immunity', meaning: 'daya tahan tubuh' },
          { word: 'reusable', meaning: 'dapat dipakai ulang' },
        ],
      },
      {
        id: 'adv-2',
        title: 'SmartStudy Grade 9 English Bootcamp',
        context: 'Iklan Jasa Kursus / Bimbingan Belajar',
        paragraph:
          'Want to master Grade 9 English and boost your final exam scores without stress? Join SmartStudy Online English Bootcamp, an interactive eight-week program featuring certified tutors, bite-sized video lessons, and weekly live speaking clubs designed specifically for junior high students. Early-bird students who enroll before October 30 receive a 25% tuition discount plus a complete digital workbook at no extra cost. Study anytime from your laptop or phone with flexible evening schedules, and visit www.smartstudy.id today to claim your free trial class!',
        translation:
          'Ingin menguasai Bahasa Inggris kelas 9 dan mendongkrak nilai ujian akhir tanpa stres? Bergabunglah dengan SmartStudy Online English Bootcamp, program interaktif delapan minggu bersama pengajar bersertifikat, video belajar ringkas, dan klub bicara mingguan khusus siswa SMP. Siswa pendaftar awal sebelum 30 Oktober berhak atas diskon biaya 25% plus buku kerja digital lengkap tanpa biaya tambahan. Belajar kapan saja lewat laptop atau ponsel dengan jadwal sore fleksibel, dan kunjungi www.smartstudy.id hari ini untuk mengklaim kelas percobaan gratis!',
        structureNotes:
          'Menggunakan kalimat tanya pembuka yang menarik perhatian, deskripsi manfaat program, promo early-bird 25%, dan ajakan mengunjungi situs web.',
        vocabulary: [
          { word: 'certified', meaning: 'bersertifikat' },
          { word: 'early-bird', meaning: 'pendaftar lebih awal' },
          { word: 'tuition', meaning: 'biaya kursus / sekolah' },
        ],
      },
      {
        id: 'adv-3',
        title: 'EcoRide Light Folding Bicycle',
        context: 'Iklan Produk Perlengkapan Olahraga',
        paragraph:
          'Beat morning traffic and stay fit with the all-new EcoRide Light Folding Bicycle—weighing just ten kilograms with an aircraft-grade aluminum frame that folds neatly in fifteen seconds! Equipped with smooth seven-speed gears, puncture-resistant tires, and bright front LED lights, EcoRide glides effortlessly from neighborhood streets onto commuter trains. Visit Nusantara Bike Expo at City Hall Plaza this weekend to enjoy an introductory 20% discount, a free safety helmet, and a two-year frame warranty. Test-ride the EcoRide today and transform your daily commute into a joyful adventure!',
        translation:
          'Atasi kemacetan pagi dan tetap bugar dengan sepeda lipat terbaru EcoRide Light—berbobot hanya sepuluh kilogram dengan rangka aluminium ringan berstandar dirgantara yang dapat dilipat rapi dalam lima belas detik! Dilengkapi tujuh percepatan yang halus, ban anti-bocor, dan lampu depan LED terang, EcoRide melaju ringan dari jalan perumahan hingga masuk ke kereta komuter. Kunjungi Nusantara Bike Expo di City Hall Plaza akhir pekan ini untuk menikmati diskon perkenalan 20%, helm keselamatan gratis, dan garansi rangka dua tahun. Uji coba EcoRide hari ini dan ubah perjalanan harianmu menjadi petualangan menyenangkan!',
        structureNotes:
          'Menonjolkan spesifikasi unggulan (ten kilograms, 15 seconds fold), penawaran bonus (helm & garansi), serta ajakan langsung (Test-ride today!).',
        vocabulary: [
          { word: 'puncture-resistant', meaning: 'tahan bocor / tusukan' },
          { word: 'warranty', meaning: 'garansi' },
          { word: 'commute', meaning: 'perjalanan rutin harian' },
        ],
      },
    ],
    quiz: {
      question: 'Kalimat "Grab yours today and get 20% off!" berfungsi sebagai...',
      options: [
        'Complication dalam cerita',
        'Call to Action dan informasi promo dalam iklan',
        'General classification ilmiah',
        'Larangan keras bagi konsumen',
      ],
      correctIndex: 1,
      explanation: 'Iklan menggunakan kalimat persuasif (Call to Action) dan informasi potongan harga untuk mendorong pembeli bertindak.',
    },
  },
  {
    id: 'label',
    number: '07',
    title: 'Label',
    subtitle: 'Informasi Kemasan Makanan, Minuman & Obat',
    category: 'Teks Fungsional Kemasan',
    accent: 'blue',
    illustration: ILLUS_PUBLIC,
    illustrationAlt: 'Ilustrasi botol minuman dengan label nutrisi dan informasi produk',
    definition:
      'Label adalah teks informasi terperinci yang ditempel atau dicetak pada kemasan produk (makanan, minuman, obat, atau kosmetik) mengenai komposisi, kandungan gizi, dosis, serta tanggal kedaluwarsa.',
    socialFunction:
      'Memberikan informasi rinci kepada konsumen agar dapat memilih dan menggunakan produk secara aman serta tepat guna (to give detailed information about a product so consumers can use it safely and wisely).',
    tenseFocus: 'Simple Present Tense & Imperative (Petunjuk Pemakaian)',
    genericStructure: [
      {
        part: 'Name & Brand of Product',
        description: 'Nama merek dan jenis produk (misal: NutriKids Vitamin C Syrup).',
      },
      {
        part: 'Description & Net Weight',
        description: 'Deskripsi singkat produk serta berat/volume bersih (Net Weight: 250 g / 100 ml).',
      },
      {
        part: 'Ingredients & Nutrition Facts',
        description: 'Daftar komposisi bahan penyusun dan tabel nilai gizi per takaran saji.',
      },
      {
        part: 'Directions, Storage & Expiration Date',
        description: 'Aturan pakai/dosis, cara penyimpanan, serta tanggal baik digunakan sebelum (Best Before / Exp. Date).',
      },
    ],
    languageFeatures: [
      'Menggunakan frasa kata benda (noun phrases) yang ringkas dan padat fakta ("100% pure honey", "Sugar-free formula").',
      'Menggunakan kalimat perintah untuk petunjuk penggunaan dan penyimpanan ("Shake well before use", "Store in a cool, dry place").',
      'Memuat angka satuan metrik dan takaran (mg, ml, kcal, % Daily Value, teaspoon).',
      'Terdapat peringatan alergen atau efek samping ("Contains nuts", "Keep out of reach of children").',
    ],
    examTips: [
      'Ujian kelas 9 sangat sering menanyakan informasi spesifik dari tabel label: "How much sugar is in one serving?" atau "How should we store the medicine?".',
      'Pahami perbedaan "Best Before" (kualitas terbaik sebelum tanggal tertentu) dan "Expired Date" (batas aman konsumsi).',
      'Perhatikan satuan takaran: apakah angka gizi berlaku per 1 sajian (per serving) atau seluruh kemasan.',
    ],
    examples: [
      {
        id: 'label-1',
        title: 'NutriKids Vitamin C + Zinc Syrup (Drug Label)',
        context: 'Label Obat / Suplemen Anak',
        paragraph:
          'NutriKids Vitamin C + Zinc Syrup (120 ml, Natural Berry Flavor) is a daily dietary supplement formulated to help maintain immune health for children aged 4 to 12 years. Each 5 ml measuring teaspoon contains 100 mg of Vitamin C, 5 mg of Zinc Sulfate, purified water, and natural strawberry extract without synthetic dyes. Shake the bottle well before use and give one teaspoon once daily after a meal, or follow a doctor\'s advice. Store tightly capped in a cool, dry place below 25°C away from direct sunlight, keep out of reach of children, and do not consume after the expiration date of August 2027.',
        translation:
          'NutriKids Sirup Vitamin C + Zinc (120 ml, Rasa Beri Alami) adalah suplemen harian yang diformulasikan untuk membantu menjaga kesehatan daya tahan tubuh anak usia 4 hingga 12 tahun. Setiap sendok takar 5 ml mengandung 100 mg Vitamin C, 5 mg Zinc Sulfate, air murni, dan ekstrak stroberi alami tanpa pewarna sintetis. Kocok botol terlebih dahulu sebelum digunakan dan berikan satu sendok teh sekali sehari setelah makan, atau ikuti anjuran dokter. Simpan dalam keadaan tertutup rapat di tempat sejuk dan kering di bawah suhu 25°C jauh dari sinar matahari langsung, jauhkan dari jangkauan anak-anak, dan jangan dikonsumsi setelah tanggal kedaluwarsa Agustus 2027.',
        structureNotes:
          'Mencakup merek & isi bersih (120 ml), kegunaan, komposisi per dosis (5 ml), aturan pakai (once daily after a meal), penyimpanan (<25°C), peringatan, dan tanggal kedaluwarsa.',
        vocabulary: [
          { word: 'dietary supplement', meaning: 'suplemen makanan / gizi' },
          { word: 'synthetic dyes', meaning: 'pewarna buatan' },
          { word: 'tightly capped', meaning: 'tertutup rapat' },
        ],
      },
      {
        id: 'label-2',
        title: 'CrispyOat Honey Granola (Food Label)',
        context: 'Label Kemasan Makanan',
        paragraph:
          'CrispyOat Honey Granola (Net Weight: 300 g) is a crunchy roasted breakfast cereal made from rolled whole oats (62%), wildflower honey, toasted almonds, pumpkin seeds, and sun-dried raisins. One 50-gram serving provides 210 kilocalories, 6 grams of protein, 5 grams of dietary fiber, and only 7 grams of total sugars with zero trans fat. Allergen Warning: this product contains tree nuts (almonds) and is processed in a facility that also handles milk and wheat. For maximum crispness, reseal the zip pouch tightly after opening and consume before Best Before: December 18, 2026.',
        translation:
          'CrispyOat Honey Granola (Berat Bersih: 300 g) adalah sereal sarapan panggang renyah yang terbuat dari gandum utuh pipih (62%), madu bunga liar, kacang almon panggang, biji labu, dan kismis kering matahari. Satu porsi saji 50 gram menyediakan 210 kilokalori, 6 gram protein, 5 gram serat pangan, dan hanya 7 gram gula total dengan nol lemak trans. Peringatan Alergen: produk ini mengandung kacang pohon (almon) dan diproses di fasilitas yang juga mengolah susu serta gandum. Untuk kerenyahan maksimal, tutup rapat kembali kemasan klip setelah dibuka dan konsumsi sebelum Baik Digunakan Sebelum: 18 Desember 2026.',
        structureNotes:
          'Menampilkan Net Weight (300 g), persentase bahan utama, Nutrition Facts per 50 g serving, Allergen Warning, serta petunjuk penyimpanan.',
        vocabulary: [
          { word: 'dietary fiber', meaning: 'serat pangan' },
          { word: 'allergen warning', meaning: 'peringatan pemicu alergi' },
          { word: 'reseal', meaning: 'menutup rapat kembali' },
        ],
      },
      {
        id: 'label-3',
        title: 'HerbalFresh Eucalyptus Relief Balm (Topical Label)',
        context: 'Label Produk Perawatan Luar',
        paragraph:
          'HerbalFresh Eucalyptus Relief Balm (Net Wt. 30 g) offers gentle soothing warmth for minor muscle aches, insect bites, and stuffy noses during travel. Active ingredients include 12% eucalyptus oil, 6% natural menthol, camphor, and organic beeswax base—for external use only. Apply a thin layer onto the affected area up to three times a day, avoiding open wounds, eyes, and sensitive mucous membranes. Keep the jar lid closed tightly at room temperature and discontinue use immediately if skin redness or irritation appears.',
        translation:
          'HerbalFresh Balsem Pereda Kayu Putih (Berat Bersih 30 g) memberikan kehangatan lembut yang menenangkan untuk pegal otot ringan, gigitan serangga, dan hidung tersumbat saat bepergian. Bahan aktif meliputi 12% minyak kayu putih, 6% mentol alami, kamper, serta dasar lilin lebah organik—hanya untuk pemakaian luar. Oleskan lapisan tipis pada area yang membutuhkan hingga tiga kali sehari, hindari luka terbuka, mata, dan selaput lendir sensitif. Tutup rapat wadah pada suhu ruang dan hentikan pemakaian segera bila muncul kemerahan atau iritasi kulit.',
        structureNotes:
          'Memuat peringatan krusial ("for external use only", "avoiding open wounds") yang sering ditanyakan pada soal reading comprehension kelas 9.',
        vocabulary: [
          { word: 'external use only', meaning: 'hanya untuk pemakaian luar' },
          { word: 'minor muscle aches', meaning: 'nyeri otot ringan' },
          { word: 'discontinue use', meaning: 'hentikan pemakaian' },
        ],
      },
    ],
    quiz: {
      question: 'Jika label obat mencantumkan "Keep out of reach of children", apa maksud kalimat tersebut?',
      options: [
        'Obat ini khusus dibuat untuk anak-anak di bawah 5 tahun',
        'Simpan obat di tempat yang tidak mudah dijangkau anak-anak',
        'Minum obat bersama anak-anak setiap pagi',
        'Berikan obat dua kali lipat untuk anak',
      ],
      correctIndex: 1,
      explanation: '"Keep out of reach of children" adalah peringatan keselamatan agar produk disimpan jauh dari jangkauan anak-anak.',
    },
  },
  {
    id: 'notice',
    number: '08',
    title: 'Notice',
    subtitle: 'Teks Peringatan, Larangan & Imbauan Singkat',
    category: 'Teks Rambu & Keselamatan',
    accent: 'denim',
    illustration: ILLUS_PUBLIC,
    illustrationAlt: 'Ilustrasi rambu petunjuk arah dan tanda peringatan di ruang publik',
    definition:
      'Notice (termasuk Caution dan Warning) adalah pemberitahuan singkat berbentuk tulisan atau tanda di tempat umum yang berisi instruksi, imbauan, larangan, atau peringatan bahaya agar orang mematuhi aturan tertentu.',
    socialFunction:
      'Memberikan arahan, peringatan, atau larangan singkat demi ketertiban dan keselamatan pembaca di suatu lokasi (to warn, instruct, or prohibit people in a specific area).',
    tenseFocus: 'Simple Present Tense, Imperative & Prohibition (Don\'t / Must Not)',
    genericStructure: [
      {
        part: 'Signal Word / Attention Header',
        description: 'Kata penarik perhatian sesuai tingkat kepentingannya: NOTICE (pemberitahuan), CAUTION (hati-hati), atau WARNING/DANGER (bahaya).',
      },
      {
        part: 'Core Message / Rule',
        description: 'Pesan singkat inti berupa instruksi atau larangan yang langsung dapat dipahami dalam hitungan detik.',
      },
      {
        part: 'Reason / Consequence (Opsional)',
        description: 'Alasan singkat atau risiko apabila aturan dilanggar (misal: "to avoid slipping", "for everyone\'s safety").',
      },
    ],
    languageFeatures: [
      'Menggunakan kalimat perintah singkat (Keep Quiet, Watch Your Step, Wear Safety Goggles).',
      'Menggunakan kalimat larangan: "Do not + V1", "No + V-ing" (No Smoking, No Littering), atau "Must not".',
      'Sering disertai simbol atau ikon visual agar mudah dipahami pembaca dari segala usia.',
      'Bahasa lugas, tegas, dan hemat kata.',
    ],
    examTips: [
      'Bedakan tingkat ketegasan: Notice (informasi/aturan umum), Caution (hati-hati potensi cedera ringan), Warning/Danger (bahaya serius).',
      'Jika soal menanyakan "Where do you usually find this notice?", cocokkan kata kunci lokasi (misal: "Silence please" -> Library/Hospital).',
      'Perhatikan bentuk "No + V-ing" atau "Do not..." yang maknanya setara dengan "Visitors are prohibited from...".',
    ],
    examples: [
      {
        id: 'notice-1',
        title: 'Caution: Wet Floor — Slippery Surface',
        context: 'Peringatan Keselamatan di Koridor Sekolah / Mal',
        paragraph:
          'CAUTION: Wet floor ahead due to routine morning mopping along the second-floor science corridor! Please walk slowly, hold the handrail when approaching the stairs, and avoid running or carrying heavy stacks of books across this damp tiled area until the yellow floor signs are removed by the cleaning staff. Ignoring this warning could cause dangerous slips or falls, so please use the dry side walkway near the art room if you are in a hurry.',
        translation:
          'PERHATIAN: Lantai basah di depan karena pembersihan rutin pagi hari di koridor IPA lantai dua! Harap berjalan perlahan, pegang pegangan tangga saat mendekati anak tangga, dan hindari berlari atau membawa tumpukan buku berat melintasi area ubin lembap ini hingga rambu kuning disingkirkan oleh petugas kebersihan. Mengabaikan peringatan ini dapat menyebabkan terpeleset atau jatuh berbahaya, jadi silakan gunakan jalur samping yang kering di dekat ruang seni bila sedang terburu-buru.',
        structureNotes:
          'Diawali kata sinyal CAUTION, berisi instruksi konkret (walk slowly, hold handrail), larangan (avoid running), dan alasan keselamatan.',
        vocabulary: [
          { word: 'damp', meaning: 'lembap / masih basah' },
          { word: 'handrail', meaning: 'pegangan tangga' },
          { word: 'slippery', meaning: 'licin' },
        ],
      },
      {
        id: 'notice-2',
        title: 'Notice: Quiet Study Zone',
        context: 'Imbauan Ketertiban di Perpustakaan',
        paragraph:
          'NOTICE: You are now entering the Quiet Study Zone of the Central Public Library, reserved strictly for silent reading and individual research. All visitors must switch their mobile phones to silent mode, refrain from making voice or video calls, and keep whispered conversations as brief as possible. Food and open beverage cups are strictly prohibited near computer terminals and reference bookshelves to prevent accidental spills. Thank you for helping preserve a peaceful, focused atmosphere for everyone.',
        translation:
          'PEMBERITAHUAN: Anda kini memasuki Zona Belajar Tenang Perpustakaan Umum Pusat, yang dikhususkan secara ketat untuk membaca senyap dan riset individu. Seluruh pengunjung wajib mengubah ponsel ke mode senyap, tidak melakukan panggilan suara maupun video, serta menjaga percakapan berbisik sesingkat mungkin. Makanan dan gelas minuman terbuka dilarang keras di dekat terminal komputer dan rak buku referensi untuk mencegah tumpahan tidak disengaja. Terima kasih telah membantu menjaga suasana tenang dan fokus bagi semua orang.',
        structureNotes:
          'Menggunakan kata kunci kewajiban ("must switch") dan larangan tegas ("strictly prohibited") khas rambu tata tertib perpustakaan.',
        vocabulary: [
          { word: 'refrain from', meaning: 'menahan diri / menghindari melakukan' },
          { word: 'prohibited', meaning: 'dilarang' },
          { word: 'spills', meaning: 'tumpahan' },
        ],
      },
      {
        id: 'notice-3',
        title: 'Warning: Do Not Feed the Zoo Animals',
        context: 'Peringatan Larangan di Kebun Binatang',
        paragraph:
          'WARNING: Do not feed the animals, throw food scraps, or reach your hands across the safety barriers anywhere inside the wildlife park! Human snacks, sweets, and plastic wrappers can cause severe digestive illness or fatal choking in monkeys, deer, and exotic birds that follow strict veterinary diets. Please keep cameras and personal items securely strapped while leaning near enclosures, and immediately alert a park ranger if any object drops inside. Respecting this boundary protects both your safety and the health of our beloved wildlife.',
        translation:
          'PERINGATAN: Dilarang memberi makan satwa, melempar sisa makanan, atau menjulurkan tangan melewati pagar pengaman di seluruh area taman satwa! Camilan manusia, permen, dan bungkus plastik dapat menyebabkan gangguan pencernaan berat atau tersedak fatal pada monyet, rusa, serta burung eksotis yang menjalani pola makan ketat dokter hewan. Harap jaga tali kamera dan barang pribadi tetap aman saat bersandar di dekat kandang, dan segera lapor petugas taman bila ada benda terjatuh ke dalam. Mematuhi batas ini melindungi keselamatan Anda sekaligus kesehatan satwa tercinta.',
        structureNotes:
          'Diawali kata WARNING dengan larangan ("Do not feed..."), penjelasan bahaya medis pada satwa, serta tindakan yang harus dilakukan jika terjadi insiden.',
        vocabulary: [
          { word: 'safety barriers', meaning: 'pagar pembatas keamanan' },
          { word: 'digestive illness', meaning: 'gangguan pencernaan' },
          { word: 'enclosures', meaning: 'kandang / area satwa' },
        ],
      },
    ],
    quiz: {
      question: 'Jika tertulis "WARNING: High Voltage — Keep Out", apa arti frasa "Keep Out"?',
      options: [
        'Segera masuk ke dalam ruangan',
        'Dilarang masuk / tetaplah berada di luar area',
        'Matikan seluruh lampu sebelum pergi',
        'Buka pintu perlahan dengan kunci cadangan',
      ],
      correctIndex: 1,
      explanation: '"Keep Out" adalah peringatan singkat yang berarti dilarang masuk demi menghindari bahaya.',
    },
  },
];
