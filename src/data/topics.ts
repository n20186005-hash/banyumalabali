// Pusat data topik SEO untuk panduan Banyumala.
// 12 halaman prioritas (fase 2 laporan) dimuat penuh; sisanya menyusul setelah verifikasi.
// Pedoman konten: tidak ada harga/jam/aturan yang dibuat-buat; semua klaim akses, biaya,
// dan keselamatan air ditandai perlu diverifikasi ke pengelola. Nama serupa bukan bukti tiket/jalur sama.

import { EN_CONTENT } from './topics.en.ts';

export type TopicGroup = 'inti' | 'akses' | 'sekitar' | 'kuliner' | 'rute' | 'menginap';

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicSection {
  heading: string;
  body: string[];
}

export interface TopicContent {
  kicker: string;
  h1: string;
  lead: string;
  sections: TopicSection[];
  faq: TopicFaq[];
  related: string[];
}

export interface Topic {
  slug: string; // jalur penuh tanpa garis miring awal/akhir, mis. 'akses/dari-ubud'
  group: TopicGroup;
  title: string;
  description: string;
  updated: string;
  content: TopicContent;
}

export const GROUP_LABELS: Record<TopicGroup, string> = {
  inti: 'Kunjungan',
  akses: 'Akses',
  sekitar: 'Sekitar Banyumala',
  kuliner: 'Kuliner',
  rute: 'Rute',
  menginap: 'Menginap',
};

export const GROUP_LABELS_EN: Record<TopicGroup, string> = {
  inti: 'Visiting',
  akses: 'Getting there',
  sekitar: 'Near Banyumala',
  kuliner: 'Food',
  rute: 'Routes',
  menginap: 'Where to stay',
};

export const TOPICS: Topic[] = [
  {
    slug: 'tiket-jam-buka',
    group: 'inti',
    title: 'Harga Tiket & Jam Buka Banyumala | Panduan Wanagiri',
    description:
      'Jam buka, tiket masuk, parkir dan cara bayar Air Terjun Banyumala Wanagiri. Angka terkini belum diverifikasi; panduan ini menyatakan apa yang perlu ditanyakan ke pengelola.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kunjungan',
      h1: 'Harga Tiket & Jam Buka Banyumala',
      lead: 'Banyumala tidak menjual tiket di situs ini. Halaman ini merangkum snapshot pihak ketiga dan menjelaskan apa yang harus Anda konfirmasi sendiri sebelum berangkat, karena tarif dan jam dapat berubah.',
      sections: [
        {
          heading: 'Jam buka dari daftar pihak ketiga',
          body: [
            'Google Maps yang dibaca 19 Oktober 2026 mencantumkan Air Terjun Banyumala setiap hari pukul 08.00–18.00. Ini snapshot daftar pihak ketiga, bukan jaminan akses, dan bukan batas masuk terakhir.',
            'Konfirmasikan jam masuk, waktu naik kembali, area yang dibuka, serta penutupan kepada pengelola di lokasi. Tidak ada akses malam yang kami jamin.',
          ],
        },
        {
          heading: 'Tiket masuk: belum kami verifikasi',
          body: [
            'Nominal dan cakupan tiket terkini belum kami verifikasi. Publikasi Dinas Pariwisata Buleleng (2022) dan panduan perjalanan pihak ketiga (2026) mencantumkan angka yang berbeda, sehingga kami tidak menetapkan satu harga.',
            'Tanyakan kategori pengunjung, area yang tercakup tiket, dan hubungannya dengan parkir atau layanan lain secara terpisah. Jangan menggunakan tarif blog lama atau menganggap satu tiket berlaku untuk objek wisata lain.',
          ],
        },
        {
          heading: 'Parkir dan biaya lain',
          body: [
            'Ketersediaan, lokasi, dan tarif parkir motor maupun mobil belum kami verifikasi. Periksa sendiri sebelum berangkat dan siapkan uang tunai jika parkir dikelola warga setempat.',
          ],
        },
        {
          heading: 'Cara pembayaran',
          body: [
            'Kami tidak menjamin metode pembayaran tertentu (tunai, QRIS, atau kartu). Konfirmasikan di lokasi dan siapkan tunai sebagai cadangan.',
          ],
        },
        {
          heading: 'Kapan memverifikasi',
          body: [
            'Cek ulang jam dan tarif dekat hari keberangkatan, karena pengelolaan desa dapat menyesuaikan aturan. Halaman ini diperbarui ' +
              '29 Oktober 2026' +
              '; tanggal diperbarui bukan jaminan harga hari ini.',
          ],
        },
      ],
      faq: [
        {
          q: 'Berapa jam buka Banyumala?',
          a: 'Snapshot Google Maps 19 Oktober 2026 mencantumkan Senin–Minggu 08.00–18.00. Ini keterangan daftar pihak ketiga, bukan jaminan akses atau batas masuk terakhir. Konfirmasikan jam masuk, waktu naik kembali, dan penutupan kepada pengelola.',
        },
        {
          q: 'Berapa harga tiket terbaru?',
          a: 'Kami belum memverifikasi nominal terkini. Publikasi pemerintah (2022) dan panduan pihak ketiga (2026) berbeda, sehingga jangan menganggap satu angka final. Tanyakan kategori pengunjung dan area yang dicakup tiket kepada pengelola.',
        },
        {
          q: 'Apakah tiket berlaku untuk air terjun lain?',
          a: 'Tidak kami jamin. Nama yang mirip atau kedekatan di peta tidak membuktikan tiket gabungan. Periksa alamat, pintu masuk, dan tiket setiap tempat secara terpisah.',
        },
        {
          q: 'Bolehkah kendaraan parkir di lokasi?',
          a: 'Ketersediaan dan tarif parkir belum kami verifikasi. Konfirmasikan sebelum berangkat; siapkan tunai dan jangan parkir pada jalur yang mengganggu warga atau lalu lintas.',
        },
        {
          q: 'Apakah ada diskon anak atau lansia?',
          a: 'Kami tidak menetapkan kategori tarif. Tanyakan kategori pengunjung langsung kepada pengelola saat kedatangan.',
        },
      ],
      related: ['jalur-trekking', 'berenang-keamanan', 'akses/parkir', 'musim-hujan'],
    },
  },
  {
    slug: 'jalur-trekking',
    group: 'inti',
    title: 'Jalur Trekking Banyumala | Anak Tangga & Persiapan',
    description:
      'Jalur dari pintu masuk ke Air Terjun Banyumala: anak tangga, kemiringan, permukaan, dan kemampuan naik kembali. Panduan tidak menetapkan jarak atau durasi pasti.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kunjungan',
      h1: 'Jalur Trekking ke Banyumala',
      lead: 'Turun ke air terjun lebih mudah daripada naik kembali. Halaman ini membantu Anda menilai jalur sebelum turun, tanpa menetapkan jarak atau waktu tempuh yang kami jamin.',
      sections: [
        {
          heading: 'Dari pintu masuk ke air terjun',
          body: [
            'Kami tidak menetapkan jarak atau durasi berjalan yang pasti. Periksa jalur yang diizinkan, anak tangga, kemiringan, kondisi permukaan, dan kemampuan naik kembali sebelum memutuskan untuk turun.',
            'Peta tidak membuktikan jalur pejalan kaki, fasilitas, atau akses kendaraan. Konfirmasikan pintu masuk yang diizinkan sebelum berangkat.',
          ],
        },
        {
          heading: 'Anak tangga dan permukaan',
          body: [
            'Sebagian ruas berupa anak tangga dan tanah; beberapa bagian dapat licin saat basah. Gunakan alas kaki dengan cengkeraman baik dan hindari jalur saat hujan lebat.',
            'Kondisi aktual berubah karena cuaca dan pemeliharaan desa. Jangan menyimpulkan keadaan hari ini dari foto atau promosi lama.',
          ],
        },
        {
          heading: 'Kemampuan naik kembali',
          body: [
            'Naik kembali umumnya lebih berat dari turun, terutama setelah berenang atau bagi yang jarang berjalan menurun. Nilai kebugaran dan waktu tersedia sebelum turun.',
          ],
        },
        {
          heading: 'Persiapan',
          body: [
            'Bawa air minum, pakaian ganti, dan alas kaki sesuai. Jangan meninggalkan sampah. Hormati kebun, air, dan kegiatan warga di sepanjang jalur.',
          ],
        },
      ],
      faq: [
        {
          q: 'Berapa lama jalan kaki ke air terjun?',
          a: 'Kami tidak menetapkan jarak atau durasi pasti. Periksa jalur, tangga, kemiringan, permukaan, dan kemampuan naik kembali sebelum memutuskan untuk turun.',
        },
        {
          q: 'Apakah ada jalur khusus kursi roda?',
          a: 'Google Maps 19 Oktober 2026 mencantumkan tidak tersedia pintu masuk yang dapat diakses kursi roda; ini keterangan daftar pihak ketiga, bukan audit seluruh rute. Tidak ada rute bebas hambatan yang kami jamin.',
        },
        {
          q: 'Apakah aman untuk anak?',
          a: 'Anak dapat turun dengan pengawasan ketat, tetapi tangga licin dan kedalaman kolam tidak kami jamin. Baca halaman berenang dan bawa-anak sebelum membawa anak.',
        },
        {
          q: 'Bagaimana kalau hujan?',
          a: 'Jalur lebih licin dan naik kembali lebih berat saat hujan. Baca halaman musim hujan sebelum memutuskan berangkat.',
        },
      ],
      related: ['tiket-jam-buka', 'berenang-keamanan', 'musim-hujan', 'akses/lokasi-pintu-masuk'],
    },
  },
  {
    slug: 'berenang-keamanan',
    group: 'inti',
    title: 'Berenang di Banyumala | Keamanan Kolam & Arus',
    description:
      'Apakah kolam Banyumala aman untuk berenang? Panduan ini tidak menjamin izin, kedalaman, arus, atau keselamatan air dari foto lama. Baca kapan harus menghindari kolam.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kunjungan',
      h1: 'Berenang & Keamanan di Banyumala',
      lead: 'Foto kolam yang tampak tenang bukan bukti kedalaman, arus, atau izin berenang hari ini. Halaman ini menjelaskan batasan informasi kami dan tanda bahaya yang harus Anda patuhi.',
      sections: [
        {
          heading: 'Kolam dan arus',
          body: [
            'Panduan ini tidak menjamin izin masuk air, kedalaman, arus, atau keselamatan berenang. Debit air berubah dengan cuaca dan musim; kolam yang tenang di foto lama tidak mewakili kondisi hari ini.',
            'Tanyakan aturan serta penutupan kepada petugas. Patuhi pembatasan yang ditandakan di lokasi.',
          ],
        },
        {
          heading: 'Batuan dan kedalaman',
          body: [
            'Dasar dan kedalaman kolam tidak kami jamin. Batuan licin, aliran utama di tengah, dan aliran kecil di sisi dapat berubah. Jangan menyimpulkan keamanan dari promosi lama.',
          ],
        },
        {
          heading: 'Kapan tidak boleh berenang',
          body: [
            'Hindari kolam saat hujan lebat, debit tinggi, atau terdapat tanda penutupan. Arus meningkat pesat setelah hujan di hulu. Utamakan keselamatan daripada foto.',
          ],
        },
        {
          heading: 'Anak dan pengawasan',
          body: [
            'Jika membawa anak, pengawasan langsung dan tidak boleh tergantikan. Kedalaman tidak dijamin dangkal di tepi mana pun.',
          ],
        },
      ],
      faq: [
        {
          q: 'Apakah kolam aman untuk berenang?',
          a: 'Kami tidak menjamin izin, kedalaman, arus, atau keselamatan berenang. Foto dan deskripsi promosi lama bukan bukti kondisi hari ini. Tanyakan aturan kepada petugas dan patuhi penutupan.',
        },
        {
          q: 'Bolehkah anak berenang?',
          a: 'Hanya dengan pengawasan langsung. Kedalaman tidak dijamin dangkal di tepi mana pun, dan batuan dapat licin.',
        },
        {
          q: 'Kapan kolam ditutup?',
          a: 'Kami tidak menetapkan jadwal penutupan kolam. Hindari kolam saat hujan lebat, debit tinggi, atau terdapat tanda penutupan dari pengelola.',
        },
        {
          q: 'Apa yang harus dibawa?',
          a: 'Pakaian ganti, handuk, dan alas kaki dengan cengkeraman baik. Jangan tinggalkan sampah di sekitar kolam.',
        },
      ],
      related: ['tiket-jam-buka', 'jalur-trekking', 'musim-hujan'],
    },
  },
  {
    slug: 'musim-hujan',
    group: 'inti',
    title: 'Banyumala Saat Musim Hujan | Jalur & Pembatalan',
    description:
      'Kondisi jalur, debit air, dan kapan membatalkan trekking ke Banyumala saat musim hujan. Jangan paksakan kunjungan bila cuaca dan jalur tidak mendukung.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kunjungan',
      h1: 'Banyumala Saat Musim Hujan',
      lead: 'Musim hujan membuat lanskap lebih hijau, tetapi jalur licin dan arus kolam meningkat. Halaman ini membantu Anda memutuskan kapan sebaiknya menunda kunjungan.',
      sections: [
        {
          heading: 'Kondisi jalur saat hujan',
          body: [
            'Anak tangga dan tanah menjadi licin saat basah. Naik kembali lebih berat dan lebih lambat. Gunakan alas kaki dengan cengkeraman baik dan hindari jalur saat hujan lebat.',
          ],
        },
        {
          heading: 'Debit air dan arus',
          body: [
            'Debit air meningkat pesat setelah hujan di hulu. Kolam yang tenang di foto lama tidak mewakili arus saat hujan. Berenang saat debit tinggi sangat berisiko.',
          ],
        },
        {
          heading: 'Kapan membatalkan',
          body: [
            'Tunda atau batalkan jika terjadi hujan lebat, peringatan banjir setempat, atau tanda penutupan dari pengelola. Keselamatan lebih penting daripada jadwal.',
          ],
        },
        {
          heading: 'Persiapan hujan',
          body: [
            'Bawa jas hujan, pakaian ganti, dan hindari membawa barang yang rusak oleh air. Periksa prakiraan cuaca Wanagiri sebelum berangkat.',
          ],
        },
      ],
      faq: [
        {
          q: 'Bolehkah berkunjung saat hujan?',
          a: 'Hanya saat hujan ringan dan jalur masih dapat dilalui dengan hati-hati. Hindari saat hujan lebat karena jalur licin dan arus kolam meningkat.',
        },
        {
          q: 'Kapan harus membatalkan?',
          a: 'Tunda jika hujan lebat, ada peringatan banjir setempat, atau pengelola menutup akses. Jangan paksakan kunjungan saat cuaca dan jalur tidak mendukung.',
        },
        {
          q: 'Apa risiko utama?',
          a: 'Jalur licin saat turun dan naik, serta arus kolam yang meningkat pesat setelah hujan di hulu.',
        },
      ],
      related: ['berenang-keamanan', 'jalur-trekking', 'waktu-terbaik', 'tiket-jam-buka'],
    },
  },
  {
    slug: 'waktu-terbaik',
    group: 'inti',
    title: 'Waktu Terbaik Berkunjung ke Banyumala | Cahaya & Keramaian',
    description:
      'Kapan Banyumala paling sepi, cahaya foto terbaik, dan musim yang nyaman untuk trekking. Reservasi cukup waktu untuk akses, jalur, dan kolam.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kunjungan',
      h1: 'Waktu Terbaik Berkunjung ke Banyumala',
      lead: 'Tidak ada satu jawaban untuk semua pengunjung. Halaman ini membandingkan cahaya, keramaian, musim, dan durasi agar Anda dapat merencanakan kedatangan.',
      sections: [
        {
          heading: 'Cahaya dan foto',
          body: [
            'Pagi umumnya memberi cahaya lebih lembut dan kerumunan lebih sedikit. Siang terang untuk kolam, sementara sore memberikan warna berbeda di lembah.',
            'Wanagiri Hidden Hill di dekatnya lebih baik untuk foto danau pada pagi atau sore; gabungkan bila ingin dua jenis foto dalam sehari.',
          ],
        },
        {
          heading: 'Keramaian',
          body: [
            'Hari kerja cenderung lebih sepi daripada akhir pekan dan hari libur nasional. Kedatangan lebih awal membantu menghindari antrean di jalur sempit.',
          ],
        },
        {
          heading: 'Musim',
          body: [
            'Musim kemarau membuat jalur lebih mudah, tetapi lanskap lebih kering. Musim hujan lebih hijau namun lebih berisiko; baca halaman musim hujan sebelum memutuskan.',
          ],
        },
        {
          heading: 'Durasi kunjungan',
          body: [
            'Reservasi waktu cukup untuk akses dari penginapan, trekking pulang-pergi, dan kolam. Jangan menumpuk terlalu banyak tujuan lain dalam satu hari jika Anda mulai dari selatan Bali.',
          ],
        },
      ],
      faq: [
        {
          q: 'Kapan paling sepi?',
          a: 'Hari kerja dan kedatangan pagi lebih sepi daripada akhir pekan serta hari libur nasional.',
        },
        {
          q: 'Kapan foto terbaik?',
          a: 'Pagi untuk cahaya lembut dan kerumunan sedikit; sore untuk warna lembah. Wanagiri Hidden Hill lebih baik untuk danau pada pagi atau sore.',
        },
        {
          q: 'Berapa lama di sana?',
          a: 'Cukup untuk akses, trekking pulang-pergi, dan kolam. Waktu pasti tergantung kebugaran dan jarak dari penginapan; kami tidak menetapkan durasi.',
        },
        {
          q: 'Musim apa yang nyaman?',
          a: 'Musim kemarau lebih mudah untuk jalur. Musim hujan lebih hijau namun lebih berisiko; baca halaman musim hujan.',
        },
      ],
      related: ['musim-hujan', 'jalur-trekking', 'sekitar/wanagiri-hidden-hill'],
    },
  },
  {
    slug: 'akses/lokasi-pintu-masuk',
    group: 'akses',
    title: 'Lokasi & Pintu Masuk Banyumala | Wanagiri, Buleleng',
    description:
      'Titik Google Maps Banyumala, alamat Wanagiri Sukasada Buleleng Bali, dan mengapa peta tidak membuktikan akses kendaraan atau jalur kaki.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Akses',
      h1: 'Lokasi & Pintu Masuk Banyumala',
      lead: 'Banyumala berada di Dusun Wanagiri, Kecamatan Sukasada, Kabupaten Buleleng, Bali. Halaman ini menjelaskan batasan penanda peta agar Anda tidak salah jalan.',
      sections: [
        {
          heading: 'Titik Google Maps',
          body: [
            'Google Maps yang dibaca 19 Oktober 2026 menempatkan lokasi pada -8.2171873, 115.1016811, wilayah Wanagiri, Sukasada, Buleleng, Bali 81161.',
            'Buka peta untuk orientasi: https://maps.app.goo.gl/ebynQyXCmcM4QXn8A',
          ],
        },
        {
          heading: 'Pintu masuk yang sebenarnya',
          body: [
            'Titik peta bukan bukti akses kendaraan, jalur pejalan kaki, atau fasilitas. Konfirmasikan pintu masuk yang diizinkan kepada pengelola sebelum berangkat.',
          ],
        },
        {
          heading: 'Hindari salah jalan',
          body: [
            'Nama air terjun di Wanagiri dan sekitarnya mirip. Kedekatan di peta tidak membuktikan jalur penghubung. Periksa alamat dan pintu masuk setiap tempat secara terpisah.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana persisnya Air Terjun Banyumala?',
          a: 'Di Desa Wanagiri, Kecamatan Sukasada, Kabupaten Buleleng, Bali 81161. Titik peta -8.2171873, 115.1016811 untuk orientasi; konfirmasikan pintu masuk yang diizinkan.',
        },
        {
          q: 'Apakah Google Maps akurat?',
          a: 'Peta membantu orientasi, tetapi titik tidak membuktikan akses kendaraan, jalur kaki, atau fasilitas. Konfirmasikan di lokasi.',
        },
        {
          q: 'Bedanya dengan air terjun lain?',
          a: 'Nama mirip tidak berarti tempat atau tiket sama. Periksa alamat dan pintu masuk masing-masing.',
        },
      ],
      related: ['akses/parkir', 'akses/dari-ubud', 'akses/dari-munduk', 'jalur-trekking'],
    },
  },
  {
    slug: 'akses/parkir',
    group: 'akses',
    title: 'Jalan Masuk & Parkir Banyumala | Kondisi Ruas Terakhir',
    description:
      'Ruas terakhir menuju Banyumala, parkir motor dan mobil, serta jalan kaki dari parkir ke pintu masuk. Kami tidak menjamin kondisi jalan atau tarif parkir.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Akses',
      h1: 'Jalan Masuk & Parkir Banyumala',
      lead: 'Wanagiri adalah kawasan pegunungan; ruas terakhir dan tempat parkir dapat berubah. Halaman ini merangkum apa yang perlu dikonfirmasi, bukan jaminan kondisi.',
      sections: [
        {
          heading: 'Ruas terakhir',
          body: [
            'Kami tidak menjamin kondisi jalan, ketersediaan parkir, atau waktu tempuh. Konfirmasikan rute, kondisi ruas, dan titik turun dengan penyedia transportasi yang Anda pilih.',
          ],
        },
        {
          heading: 'Parkir motor dan mobil',
          body: [
            'Ketersediaan, lokasi, dan tarif parkir belum kami verifikasi. Tanyakan kepada pengelola; siapkan tunai bila parkir dikelola warga.',
          ],
        },
        {
          heading: 'Setelah parkir',
          body: [
            'Dari parkir, Anda masih perlu berjalan ke pintu masuk lalu menuruni jalur ke air terjun. Baca halaman jalur trekking untuk memperkirakan beban naik kembali.',
          ],
        },
        {
          heading: 'Jangan menghalangi warga',
          body: [
            'Jangan berhenti atau parkir pada jalur yang mengganggu warga maupun lalu lintas. Ikuti arahan setempat untuk parkir.',
          ],
        },
      ],
      faq: [
        {
          q: 'Apakah mobil bisa masuk?',
          a: 'Ketersediaan dan lokasi parkir mobil belum kami verifikasi. Konfirmasikan kepada pengelola; ruas terakhir bergantung kondisi setempat.',
        },
        {
          q: 'Berapa tarif parkir?',
          a: 'Kami tidak menetapkan tarif. Tanyakan di lokasi dan siapkan tunai.',
        },
        {
          q: 'Sejauh apa parkir ke pintu masuk?',
          a: 'Kami tidak menetapkan jarak atau durasi. Dari parkir Anda masih berjalan ke pintu masuk lalu menuruni jalur; baca halaman jalur trekking.',
        },
      ],
      related: ['akses/lokasi-pintu-masuk', 'tiket-jam-buka', 'jalur-trekking', 'akses/dari-ubud'],
    },
  },
  {
    slug: 'akses/dari-ubud',
    group: 'akses',
    title: 'Ubud ke Banyumala | Rute, Transportasi & Pulang',
    description:
      'Cara ke Banyumala dari Ubud: rute umum melalui Bedugul, pilihan sopir pribadi atau sepeda motor, dan mengapa ini perjalanan khusus sehari utara.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Akses',
      h1: 'Dari Ubud ke Banyumala',
      lead: 'Ubud berada di selatan Bali; Banyumala di dataran tinggi utara dekat Wanagiri. Ini perjalanan khusus, bukan singgahan singkat. Rencanakan rute, transportasi, dan kepulangan.',
      sections: [
        {
          heading: 'Rute umum',
          body: [
            'Rute umum menyeberangi Bali Utara melalui arah Bedugul dan mendaki ke kawasan Wanagiri. Jalan bergunung; kami tidak menetapkan jarak atau durasi tempuh karena kondisi lalu lintas dan cuaca bervariasi.',
            'Banyumala bukan objek wisata yang bisa dijangkau sepintas dari Ubud. Siapkan setengah hari atau lebih hanya untuk pergi-pulang ditambah kunjungan.',
          ],
        },
        {
          heading: 'Pilihan transportasi',
          body: [
            'Sopir pribadi menyederhanakan jalur pegunungan dan kepulangan. Sepeda motor memberi fleksibilitas tetapi menuntut pengalaman jalan bergunung dan cuaca. Kami tidak menjamin jadwal, layanan aplikasi, atau ketersediaan angkutan umum.',
            'Pertimbangkan siapa yang mengemudikan pulang, karena trekking pulang-pergi membuat Anda lelah.',
          ],
        },
        {
          heading: 'Ruas terakhir dan trekking',
          body: [
            'Setelah tiba, Anda masih menghadapi ruas terakhir, parkir, dan jalur menuruni bukit ke air terjun. Baca halaman lokasi pintu masuk, parkir, dan jalur trekking.',
          ],
        },
        {
          heading: 'Gabungan dengan Handara dan danau',
          body: [
            'Banyumala dapat digabung dengan Wanagiri Hidden Hill, Handara Gate, atau danau Buyan dan Tamblingan di hari yang sama bila waktu cukup. Periksa alamat dan rute masing-masing secara terpisah.',
          ],
        },
        {
          heading: 'Pulang',
          body: [
            'Atur kepulangan sebelum berangkat. Mencari angkutan di lokasi setelah lelah dapat sulit; sopir pribadi atau sepeda motor sendiri lebih andal untuk kembali ke Ubud.',
          ],
        },
      ],
      faq: [
        {
          q: 'Berapa lama dari Ubud?',
          a: 'Kami tidak menetapkan durasi pasti karena jalan bergunung dan cuaca bervariasi. Siapkan perjalanan khusus, bukan singgahan singkat.',
        },
        {
          q: 'Transportasi apa yang cocok?',
          a: 'Sopir pribadi menyederhanakan jalur dan pulang; sepeda motor memberi fleksibilitas namun menuntut pengalaman jalan bergunung. Kami tidak menjamin angkutan umum.',
        },
        {
          q: 'Bisa hari yang sama?',
          a: 'Ya, dengan perencanaan waktu yang cukup untuk pergi-pulang dan trekking. Gabungkan dengan Wanagiri Hidden Hill bila ingin foto danau.',
        },
      ],
      related: ['akses/lokasi-pintu-masuk', 'akses/parkir', 'akses/dari-munduk', 'sekitar/wanagiri-hidden-hill'],
    },
  },
  {
    slug: 'akses/dari-munduk',
    group: 'akses',
    title: 'Munduk ke Banyumala | Rute Datara Tinggi & Gabungan',
    description:
      'Jarak Munduk ke Banyumala cukup dekat di dataran tinggi utara. Rute, menginap di Munduk, dan menggabungkan air terjun Munduk dalam satu hari.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Akses',
      h1: 'Dari Munduk ke Banyumala',
      lead: 'Munduk dan Wanagiri berada di dataran tinggi utara Bali, lebih dekat ke Banyumala daripada Ubud atau Sanur. Halaman ini membantu menyusun rute dari basis Mengwi utara ini.',
      sections: [
        {
          heading: 'Rute Munduk ke Wanagiri',
          body: [
            'Munduk dan Wanagiri berdekatan di kawasan pegunungan utara. Kami tidak menetapkan jarak atau durasi pasti; konfirmasikan rute dan kondisi jalan dengan penyedia transportasi.',
          ],
        },
        {
          heading: 'Menginap di Munduk',
          body: [
            'Menginap di Munduk membuat Banyumala lebih mudah dijangkau keesokan pagi dan mengurangi lelah mengemudi jauh. Ini basis yang baik sebelum melanjutkan ke Bedugul atau danau.',
          ],
        },
        {
          heading: 'Gabungan air terjun Munduk',
          body: [
            'Banyumala dapat digabung dengan air terjun Munduk dan sekitarnya, tetapi setiap tempat punya alamat, pintu masuk, tiket, dan jalur sendiri. Periksa secara terpisah; nama mirip tidak berarti tiket sama.',
          ],
        },
        {
          heading: 'Pulang',
          body: [
            'Bila menginap di Munduk, kepulangan lebih singkat. Atur waktu agar trekking pulang-pergi Banyumala selesai sebelum gelap.',
          ],
        },
      ],
      faq: [
        {
          q: 'Berapa jauh Munduk ke Banyumala?',
          a: 'Keduanya di dataran tinggi utara dan lebih dekat daripada dari selatan Bali, tetapi kami tidak menetapkan jarak pasti. Konfirmasikan rute setempat.',
        },
        {
          q: 'Bisa satu hari?',
          a: 'Ya, apalagi bila Anda menginap di Munduk. Gabungkan dengan air terjun Munduk bila waktu cukup, dengan mengecek tiket dan pintu masing-masing.',
        },
        {
          q: 'Transportasi dari Munduk?',
          a: 'Sepeda motor atau sopir pribadi umum di kawasan ini. Kami tidak menjamin angkutan umum; konfirmasikan sebelum berangkat.',
        },
      ],
      related: ['akses/lokasi-pintu-masuk', 'akses/parkir', 'akses/dari-ubud', 'sekitar/banyuwana-amertha-vs-banyumala'],
    },
  },
  {
    slug: 'sekitar/banyuwana-amertha-vs-banyumala',
    group: 'sekitar',
    title: 'Banyuwana Amertha vs Banyumala | Perbedaan & Gabungan',
    description:
      'Beda lanskap, beban trekking, dan tiket antara Banyuwana Amertha dan Banyumala. Apakah keduanya bisa dikunjungi dalam satu hari?',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Sekitar Banyumala',
      h1: 'Banyuwana Amertha vs Banyumala',
      lead: 'Keduanya berada di kawasan Wanagiri–Munduk dan sering dibandingkan. Halaman ini membedakan lanskap, beban trekking, dan aturan agar Anda tidak menganggapnya satu tiket.',
      sections: [
        {
          heading: 'Perbedaan lanskap',
          body: [
            'Banyuwana Amertha dikenal sebagai jalur dengan beberapa aliran air di sepanjang trek, sementara Banyumala memiliki aliran utama di tengah dan aliran lebih kecil di sisi. Penampakan lembah tidak menjamin bagian yang boleh diakses hari ini.',
          ],
        },
        {
          heading: 'Beban trekking',
          body: [
            'Setiap tempat punya jalur, anak tangga, dan kemiringan sendiri. Kami tidak membandingkan durasi pasti; periksa masing-masing sebelum memutuskan.',
          ],
        },
        {
          heading: 'Gabungan sehari',
          body: [
            'Keduanya dapat dikunjungi dalam satu hari bila waktu dan fisik cukup, tetapi alamat, pintu masuk, tiket, dan transportasi harus diperiksa terpisah. Nama mirip tidak membuktikan tiket gabungan.',
          ],
        },
        {
          heading: 'Tiket dan akses',
          body: [
            'Jangan menganggap satu tiket berlaku untuk keduanya. Tanyakan kategori dan cakupan tiket masing-masing kepada pengelola.',
          ],
        },
      ],
      faq: [
        {
          q: 'Mana yang lebih mudah?',
          a: 'Kami tidak menetapkan perbandingan pasti; setiap tempat punya jalur dan kemiringan sendiri. Periksa masing-masing sebelum memutuskan.',
        },
        {
          q: 'Bisa satu hari?',
          a: 'Ya, bila waktu dan fisik cukup. Periksa alamat, pintu masuk, tiket, dan transportasi masing-masing secara terpisah.',
        },
        {
          q: 'Apakah tiketnya sama?',
          a: 'Tidak kami jamin. Nama mirip tidak berarti tiket sama; tanyakan cakupan tiket kepada pengelola.',
        },
      ],
      related: ['akses/lokasi-pintu-masuk', 'waktu-terbaik', 'sekitar/wanagiri-hidden-hill', 'akses/dari-munduk'],
    },
  },
  {
    slug: 'sekitar/wanagiri-hidden-hill',
    group: 'sekitar',
    title: 'Wanagiri Hidden Hill | Pemandangan Dua Danau',
    description:
      'Wanagiri Hidden Hill sebagai titik pandang dan foto danau Buyan–Tamblingan. Hubungannya dengan Banyumala dan cara menggabungkan dalam satu hari.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Sekitar Banyumala',
      h1: 'Wanagiri Hidden Hill',
      lead: 'Wanagiri Hidden Hill adalah titik pandang danau Buyan serta Tamblingan, sering dijadikan singgahan foto di kawasan Wanagiri. Halaman ini menghubungkannya dengan kunjungan Banyumala.',
      sections: [
        {
          heading: 'Apa itu Wanagiri Hidden Hill',
          body: [
            'Ini titik pandang dan foto di dataran tinggi Wanagiri, menghadap danau Buyan dan Tamblingan. Bukan air terjun; fokusnya adalah lanskap danau dan pegunungan.',
          ],
        },
        {
          heading: 'Hubungan dengan Banyumala',
          body: [
            'Keduanya berada di kawasan Wanagiri, tetapi jalur dan pintu masuk berbeda. Kami tidak menetapkan jarak atau durasi; konfirmasikan rute berkendara antar keduanya sebelum menyatukan dalam rencana.',
            'Jangan menganggap Hidden Hill dapat dicapai berjalan kaki dari kolam Banyumala. Gunakan kendaraan dan verifikasi rute.',
          ],
        },
        {
          heading: 'Foto dan danau',
          body: [
            'Pagi dan sore memberikan cahaya lebih baik untuk danau. Bila ingin dua jenis foto dalam sehari, gabungkan Hidden Hill dengan Banyumala: danau di pagi/sore, air terjun di waktu lain.',
          ],
        },
        {
          heading: 'Gabungan kunjungan',
          body: [
            'Banyumala dan Hidden Hill dapat dikunjungi bersama bila waktu cukup. Periksa jam, tiket, dan rute masing-masing secara terpisah.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana Wanagiri Hidden Hill?',
          a: 'Di kawasan Wanagiri, Buleleng, sebagai titik pandang danau Buyan dan Tamblingan. Konfirmasikan rute berkendara karena pintu masuk berbeda dari Banyumala.',
        },
        {
          q: 'Berapa jauh dari Banyumala?',
          a: 'Keduanya di Wanagiri, tetapi kami tidak menetapkan jarak atau durasi. Verifikasi rute berkendara; jangan anggap dapat dicapai berjalan kaki.',
        },
        {
          q: 'Bisa satu hari?',
          a: 'Ya, bila waktu cukup. Gabungkan foto danau di pagi/sore dengan kunjungan air terjun di waktu lain.',
        },
      ],
      related: ['sekitar/banyuwana-amertha-vs-banyumala', 'akses/dari-munduk', 'waktu-terbaik'],
    },
  },
  {
    slug: 'kuliner/dekat-pintu-masuk',
    group: 'kuliner',
    title: 'Tempat Makan Dekat Banyumala | Setelah Trekking',
    description:
      'Pilihan makan dekat pintu masuk Banyumala: Palm Resto Bali, Warung Makan Neriki. Wanagiri pegunungan — verifikasi rute berkendara, bukan jalan kaki.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kuliner',
      h1: 'Tempat Makan Dekat Banyumala',
      lead: 'Setelah trekking, wisatawan biasanya mencari makan dan minum. Wanagiri adalah kawasan pegunungan; jangan menganggap warung dapat dicapai berjalan kaki dari kolam. Verifikasi rute berkendara.',
      sections: [
        {
          heading: 'Catatan penting',
          body: [
            'Jarak di peta tidak sama dengan waktu berkendara di jalan pegunungan. Kami tidak menetapkan jarak atau durasi ke restoran mana pun. Verifikasi rute dan waktu tempuh dari parkir Banyumala sebelum pergi makan.',
            'Jangan menggambarkan restoran di lereng sebagai "beberapa menit jalan kaki" kecuali rute benar-benar telah diverifikasi.',
          ],
        },
        {
          heading: 'Pilihan di sekitar Wanagiri',
          body: [
            'Palm Resto Bali dan Warung Makan Neriki sering disebut sebagai pilihan di kawasan Wanagiri. Kami menyebutkannya sebagai titik awal pencarian, bukan rekomendasi terverifikasi. Konfirmasikan lokasi, jam buka, dan menu di lokasi.',
            'Green Kopi Restaurant dan Warung Kopi Bukit Hexon tercantum dalam direktori resmi Visit North Bali; keduanya dapat dijadikan pilihan bila rute Anda melewati arah danau.',
          ],
        },
        {
          heading: 'Kapan makan',
          body: [
            'Makan setelah trekking atau sebagai istirahat sebelum kembali. Bawa air minum sendiri; jangan bergantung pada satu warung di lokasi air terjun.',
          ],
        },
        {
          heading: 'Verifikasi',
          body: [
            'Jam buka, harga, dan kebutuhan reservasi dapat berubah. Konfirmasikan sebelum berangkat, terutama di luar akhir pekan.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana makan terdekat?',
          a: 'Palm Resto Bali dan Warung Makan Neriki sering disebut di kawasan Wanagiri. Kami menyebutkannya sebagai titik awal, bukan rekomendasi terverifikasi; konfirmasikan lokasi dan jam buka.',
        },
        {
          q: 'Apakah bisa jalan kaki?',
          a: 'Wanagiri pegunungan; jangan anggap warung dapat dicapai berjalan kaki dari kolam. Verifikasi rute berkendara dari parkir Banyumala.',
        },
        {
          q: 'Jam buka?',
          a: 'Kami tidak menetapkan jam buka. Konfirmasikan di lokasi, terutama di luar akhir pekan dan hari libur.',
        },
      ],
      related: ['akses/parkir', 'sekitar/wanagiri-hidden-hill', 'waktu-terbaik'],
    },
  },
  {
    slug: 'fasilitas',
    group: 'inti',
    title: 'Fasilitas Banyumala | Toilet, Tempat Ganti & Istirahat',
    description:
      'Fasilitas di kawasan Banyumala: toilet, tempat ganti, tempat duduk, air minum, sinyal, dan pembayaran. Ketersediaan belum diverifikasi; periksa sebelum bergantung padanya.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kunjungan',
      h1: 'Fasilitas Banyumala',
      lead: 'Setelah turun ke air terjun, wisatawan biasanya butuh toilet, tempat ganti, dan tempat istirahat. Fasilitas di kawasan pegunungan Wanagiri sederhana; halaman ini merangkum apa yang perlu diverifikasi sendiri.',
      sections: [
        {
          heading: 'Toilet dan tempat ganti',
          body: [
            'Ketersediaan, lokasi, dan kondisi toilet serta tempat ganti belum kami verifikasi. Jangan menganggap selalu tersedia di dekat kolam. Periksa sebelum turun dan siapkan pakaian ganti di ransel.',
          ],
        },
        {
          heading: 'Tempat duduk dan istirahat',
          body: [
            'Area istirahat umumnya terbatas pada titik naik-turun jalur. Jangan mengharapkan bangku atau saung di setiap sudut; bawa alas duduk ringan bila perlu.',
          ],
        },
        {
          heading: 'Air minum dan makanan',
          body: [
            'Kami tidak menjamin ketersediaan air minum atau warung di lokasi air terjun. Bawa air minum sendiri; jangan bergantung pada satu warung di kawasan. Pilihan makan ada di sekitar Wanagiri (lihat halaman kuliner).',
          ],
        },
        {
          heading: 'Sinyal, listrik, dan pembayaran',
          body: [
            'Sinyal seluler di lembah pegunungan tidak stabil. Kami tidak menjamin metode pembayaran tertentu; siapkan tunai dan unduh peta secara luring sebelum berangkat.',
          ],
        },
        {
          heading: 'Verifikasi di lokasi',
          body: [
            'Periksa kebutuhan pribadi (toilet, air, parkir) sendiri sebelum berangkat. Fasilitas desa dapat berubah; halaman ini bukan jaminan ketersediaan hari ini.',
          ],
        },
      ],
      faq: [
        {
          q: 'Apakah ada toilet di Banyumala?',
          a: 'Ketersediaan dan kondisi toilet belum kami verifikasi. Periksa di lokasi dan siapkan pakaian ganti; jangan menganggap selalu tersedia di dekat kolam.',
        },
        {
          q: 'Apakah ada tempat ganti?',
          a: 'Kami tidak menjamin ada ruang ganti khusus. Bawa pakaian ganti dan siapkan di ransel sebelum menuruni jalur.',
        },
        {
          q: 'Apakah sinyal seluler kuat?',
          a: 'Sinyal di lembah pegunungan tidak stabil. Unduh peta luring dan siapkan tunai; jangan bergantung pada pembayaran digital.',
        },
        {
          q: 'Di mana membeli air minum?',
          a: 'Kami tidak menjamin warung di lokasi air terjun. Bawa air minum sendiri; pilihan makan/minum ada di sekitar Wanagiri.',
        },
      ],
      related: ['akses/parkir', 'jalur-trekking', 'tiket-jam-buka', 'bawa-anak'],
    },
  },
  {
    slug: 'bawa-anak',
    group: 'inti',
    title: 'Banyumala dengan Anak-anak | Tips Aman Trekking & Berenang',
    description:
      'Bawa anak ke Banyumala: persiapan, beban jalur, aturan berenang, dan penjadwalan istirahat. Panduan tidak menetapkan usia aman atau kedalaman kolam.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kunjungan',
      h1: 'Banyumala dengan Anak-anak',
      lead: 'Keluarga sering menjadikan Banyumala tujuan mendekat ke alam. Halaman ini membantu menilai beban jalur dan air sebelum membawa anak, tanpa menetapkan batas usia atau kedalaman yang kami jamin.',
      sections: [
        {
          heading: 'Persiapan sebelum turun',
          body: [
            'Bawa air minum cukup, pakaian ganti, camilan, dan alas kaki dengan cengkeraman baik. Anak tangga dan tanah licin saat basah; jangan membawa anak di bawah pengawasan ketat.',
          ],
        },
        {
          heading: 'Beban jalur untuk anak',
          body: [
            'Naik kembali lebih berat dari turun, terutama setelah berenang. Nilai kebugaran dan waktu; istirahatlah sesering perlu. Kami tidak menetapkan jarak atau durasi yang pasti (lihat halaman jalur trekking).',
          ],
        },
        {
          heading: 'Berenang dengan anak',
          body: [
            'Kedalaman kolam tidak kami jamin dangkal di tepi mana pun. Pengawasan langsung orang dewasa wajib; patuhi penutupan yang ditandakan pengelola. Jangan menyimpulkan keamanan dari foto lama.',
          ],
        },
        {
          heading: 'Penjadwalan istirahat',
          body: [
            'Pilih kedatangan pagi agar tidak terburu-buru, dan sisakan waktu untuk makan di sekitar Wanagiri setelah trekking. Jangan menumpuk terlalu banyak tujuan lain dalam satu hari.',
          ],
        },
      ],
      faq: [
        {
          q: 'Apakah Banyumala aman untuk anak?',
          a: 'Dengan pengawasan ketat bisa, tetapi tangga licin dan kedalaman kolam tidak dijamin. Baca halaman jalur dan berenang sebelum membawa anak.',
        },
        {
          q: 'Usia berapa yang boleh turun?',
          a: 'Kami tidak menetapkan batas usia. Nilai kebugaran anak dan kemampuan naik kembali; istirahatlah sesering perlu.',
        },
        {
          q: 'Apakah ada kolam khusus anak?',
          a: 'Kedalaman tidak kami jamin dangkal di tepi. Pengawasan langsung mutlak; patuhi aturan pengelola.',
        },
        {
          q: 'Berapa lama waktu yang cukup?',
          a: 'Cukup untuk akses, trekking pulang-pergi, kolam, dan makan. Jangan menumpuk tujuan lain bila membawa anak.',
        },
      ],
      related: ['jalur-trekking', 'berenang-keamanan', 'fasilitas', 'waktu-terbaik'],
    },
  },
  {
    slug: 'aksesibilitas',
    group: 'inti',
    title: 'Aksesibilitas Banyumala | Kursi Roda & Lansia',
    description:
      'Aksesibilitas Banyumala bagi kursi roda, lansia, dan pengunjung dengan mobilitas terbatas. Jalur menurun berbatu; kami tidak menjamin rute bebas hambatan.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kunjungan',
      h1: 'Aksesibilitas Banyumala',
      lead: 'Banyumala membutuhkan jalur menurun ke lembah, sehingga bukan tujuan ramah kursi roda secara umum. Halaman ini merangkum batasan yang harus diverifikasi sesuai kebutuhan mobilitas.',
      sections: [
        {
          heading: 'Kursi roda dan jalur datar',
          body: [
            'Kami tidak menjamin rute bebas hambatan. Google Maps pada 19 Oktober 2026 mencantumkan tidak tersedia pintu masuk yang dapat diakses kursi roda; ini keterangan daftar pihak ketiga, bukan audit seluruh rute. Mintalah konfirmasi sesuai kebutuhan sebelum bepergian.',
          ],
        },
        {
          heading: 'Lansia dan mobilitas terbatas',
          body: [
            'Anak tangga, kemiringan, dan permukaan licin saat hujan membuat naik kembali sulit. Pertimbangkan kemampuan fisik dan waktu sebelum memutuskan turun.',
          ],
        },
        {
          heading: 'Bantuan dan pengantar',
          body: [
            'Kami tidak menyediakan layanan bantuan. Tanyakan pengelola tentang kondisi terkini dan bantuan yang memungkinkan di lokasi.',
          ],
        },
        {
          heading: 'Verifikasi kebutuhan',
          body: [
            'Jangan menganggap satu pengalaman cukup mewakili semua pengunjung. Konfirmasikan akses, parkir, dan bantuan yang tersedia sebelum berangkat.',
          ],
        },
      ],
      faq: [
        {
          q: 'Apakah Banyumala bisa diakses kursi roda?',
          a: 'Tidak kami jamin. Daftar pihak ketiga mencantumkan tidak tersedia akses kursi roda; minta konfirmasi sesuai kebutuhan sebelum bepergian.',
        },
        {
          q: 'Apakah cocok untuk lansia?',
          a: 'Tergantung kemampuan fisik. Jalur menurun dan naik kembali cukup berat; pertimbangkan sebelum memutuskan turun.',
        },
        {
          q: 'Apakah ada bantuan pengantar?',
          a: 'Kami tidak menyediakan layanan bantuan. Tanyakan pengelola di lokasi.',
        },
      ],
      related: ['akses/parkir', 'jalur-trekking', 'fasilitas', 'akses/lokasi-pintu-masuk'],
    },
  },
  {
    slug: 'pengelolaan-desa',
    group: 'inti',
    title: 'Sejarah & Pengelolaan Banyumala | Kelola Desa',
    description:
      'Sejarah singkat Banyumala: pembukaan wisata sekitar 2015 dan pengelolaan oleh masyarakat desa Wanagiri. Konteks, bukan jaminan fasilitas atau akses hari ini.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kunjungan',
      h1: 'Sejarah & Pengelolaan Banyumala',
      lead: 'Banyumala dikelola dalam kerangka wisata desa Wanagiri. Halaman ini merangkum konteks sejarah dan pengelolaan dari publikasi pemerintah daerah, bukan panduan akses hari ini.',
      sections: [
        {
          heading: 'Pembukaan wisata',
          body: [
            'Publikasi Dinas Pariwisata Buleleng mencatat kawasan ini mulai dibuka untuk wisatawan sekitar 2015. Angka tahun merujuk pada dokumen pemerintah daerah; jangan menyimpulkan fasilitas atau aturan hari ini darinya.',
          ],
        },
        {
          heading: 'Pengelolaan masyarakat desa',
          body: [
            'Pengelolaan dilakukan dengan partisipasi masyarakat setempat, termasuk retribusi dan pemeliharaan jalur. Ini menjelaskan mengapa tiket dan jam perlu dikonfirmasi ke pengelola, bukan dianggap tetap.',
          ],
        },
        {
          heading: 'Konservasi dan etika',
          body: [
            'Air dan kebun desa merupakan sumber bagi warga. Hormati jalur, air, dan kegiatan masyarakat; jangan meninggalkan sampah dan patuhi arahan lokal.',
          ],
        },
        {
          heading: 'Konfirmasi sebelum berkunjung',
          body: [
            'Untuk tiket, jam, dan aturan terkini, tanyakan pengelola di lokasi. Dokumen historis hanya memberi konteks pengelolaan, bukan jaminan kondisi saat ini.',
          ],
        },
      ],
      faq: [
        {
          q: 'Sejak kapan Banyumala dibuka untuk wisata?',
          a: 'Publikasi pemerintah daerah mencatat sekitar 2015. Ini konteks historis, bukan jaminan fasilitas hari ini.',
        },
        {
          q: 'Siapa yang mengelola Banyumala?',
          a: 'Dikelola dengan partisipasi masyarakat desa Wanagiri, termasuk retribusi dan pemeliharaan jalur. Tiket dan jam konfirmasi ke pengelola.',
        },
        {
          q: 'Apakah ada kontak resmi?',
          a: 'Kami tidak mencantumkan nomor pengelola. Konfirmasikan tiket, jam, dan aturan di lokasi saat kedatangan.',
        },
      ],
      related: ['tiket-jam-buka', 'akses/lokasi-pintu-masuk', 'fasilitas', 'waktu-terbaik'],
    },
  },
  {
    slug: 'akses/dari-canggu-seminyak',
    group: 'akses',
    title: 'Canggu & Seminyak ke Banyumala | Rute & Transportasi',
    description:
      'Dari Canggu dan Seminyak ke Banyumala: rute utara melewati Bedugul, pilihan transportasi, dan mengapa ini perjalanan khusus sehari dari selatan Bali.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Akses',
      h1: 'Canggu & Seminyak ke Banyumala',
      lead: 'Canggu dan Seminyak berada di selatan Bali; Banyumala di dataran tinggi utara. Ini perjalanan khusus yang membutuhkan waktu tempuh panjang dan perencanaan pulang.',
      sections: [
        {
          heading: 'Rute umum',
          body: [
            'Rute umum menyeberangi Bali Utara melalui arah Bedugul dan mendaki ke Wanagiri. Jalan bergunung; kami tidak menetapkan jarak atau durasi karena lalu lintas dan cuaca bervariasi. Siapkan setengah hari atau lebih hanya untuk pergi-pulang.',
          ],
        },
        {
          heading: 'Pilihan transportasi',
          body: [
            'Sopir pribadi menyederhanakan jalur pegunungan dan kepulangan yang lelah. Sepeda motor memberi fleksibilitas namun menuntut pengalaman jalan bergunung. Kami tidak menjamin angkutan umum atau aplikasi.',
          ],
        },
        {
          heading: 'Ruas terakhir dan trekking',
          body: [
            'Setelah tiba, Anda masih menghadapi ruas terakhir, parkir, dan jalur menuruni bukit. Baca halaman lokasi pintu masuk, parkir, dan jalur trekking.',
          ],
        },
        {
          heading: 'Gabungan Bedugul dan danau',
          body: [
            'Banyumala dapat digabung dengan Handara Gate, Danau Buyan, atau Danau Tamblingan bila waktu cukup. Periksa alamat dan rute masing-masing secara terpisah.',
          ],
        },
        {
          heading: 'Pulang',
          body: [
            'Atur kepulangan sebelum berangkat. Mengemudi jalan pegunungan saat lelah berisiko; sopir pribadi atau sepeda motor sendiri lebih andal untuk kembali ke selatan.',
          ],
        },
      ],
      faq: [
        {
          q: 'Berapa lama dari Canggu/Seminyak?',
          a: 'Kami tidak menetapkan durasi pasti karena jalan bergunung dan cuaca bervariasi. Siapkan perjalanan khusus, bukan singgahan singkat.',
        },
        {
          q: 'Transportasi apa yang cocok?',
          a: 'Sopir pribadi menyederhanakan jalur dan pulang; sepeda motor memberi fleksibilitas namun menuntut pengalaman jalan bergunung.',
        },
        {
          q: 'Bisa satu hari?',
          a: 'Ya, dengan perencanaan waktu yang cukup untuk pergi-pulang dan trekking. Gabungkan dengan Bedugul bila ingin.',
        },
      ],
      related: ['akses/dari-ubud', 'akses/lokasi-pintu-masuk', 'akses/parkir', 'waktu-terbaik'],
    },
  },
  {
    slug: 'akses/dari-sanur',
    group: 'akses',
    title: 'Sanur ke Banyumala | Rute & Perjalanan Sehari',
    description:
      'Dari Sanur ke Banyumala: rute utara, transportasi, dan apakah perjalanan pulang-pergi dalam satu hari masuk akal. Kami tidak menetapkan durasi pasti.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Akses',
      h1: 'Sanur ke Banyumala',
      lead: 'Sanur berada di tenggara Bali, lebih jauh dari Banyumala dibanding Ubud. Halaman ini membantu menyusun rute dan menilai apakah pulang-pergi sehari masuk akal.',
      sections: [
        {
          heading: 'Rute umum',
          body: [
            'Rute umum melintasi Bali Utara menuju Wanagiri. Kami tidak menetapkan jarak atau durasi; jalan bergunung dan cuaca memengaruhi waktu tempuh. Siapkan perjalanan khusus.',
          ],
        },
        {
          heading: 'Pilihan transportasi',
          body: [
            'Sopir pribadi paling lazim untuk jarak jauh ini. Sepeda motor menuntut pengalaman jalan bergunung dan stamina. Kami tidak menjamin angkutan umum.',
          ],
        },
        {
          heading: 'Perjalanan sehari?',
          body: [
            'Mungkin bila waktu cukup, tetapi pergi-pulang panjang menyisakan waktu terbatas di air terjun. Pertimbangkan menginap di Munduk atau Bedugul bila ingin lebih santai.',
          ],
        },
        {
          heading: 'Pulang',
          body: [
            'Atur kepulangan sebelum berangkat, terutama bila menyusuri jalan pegunungan saat sore. Sopir pribadi lebih andal untuk kembali ke Sanur.',
          ],
        },
      ],
      faq: [
        {
          q: 'Berapa lama dari Sanur?',
          a: 'Kami tidak menetapkan durasi pasti. Jalan bergunung dan cuaca bervariasi; siapkan perjalanan khusus.',
        },
        {
          q: 'Bisa pulang-pergi sehari?',
          a: 'Mungkin bila waktu cukup, namun pergi-pulang panjang menyisakan waktu terbatas di air terjun. Menginap di utara lebih santai.',
        },
        {
          q: 'Transportasi apa?',
          a: 'Sopir pribadi paling lazim; sepeda motor menuntut pengalaman dan stamina. Kami tidak menjamin angkutan umum.',
        },
      ],
      related: ['akses/dari-ubud', 'akses/dari-canggu-seminyak', 'waktu-terbaik', 'menginap/munduk-vs-bedugul'],
    },
  },
  {
    slug: 'akses/dari-bedugul',
    group: 'akses',
    title: 'Bedugul ke Banyumala | Rute & Gabungan Danau',
    description:
      'Dari Bedugul ke Banyumala: jarak relatif dekat di dataran tinggi Bali Utara, rute, dan menggabungkan danau serta Handara Gate dalam satu hari.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Akses',
      h1: 'Bedugul ke Banyumala',
      lead: 'Bedugul dan Wanagiri bertetangga di dataran tinggi utara. Dari Bedugul, Banyumala lebih dekat daripada dari selatan Bali, sehingga mudah digabung dengan danau dan gerbang foto.',
      sections: [
        {
          heading: 'Rute Bedugul ke Wanagiri',
          body: [
            'Keduanya di dataran tinggi utara dan lebih dekat daripada dari selatan Bali, tetapi kami tidak menetapkan jarak atau durasi pasti. Konfirmasikan rute dan kondisi jalan dengan penyedia transportasi.',
          ],
        },
        {
          heading: 'Gabungan danau dan Handara',
          body: [
            'Dari Bedugul, Anda dapat menyambung ke Danau Buyan, Danau Tamblingan, dan Handara Gate sebelum atau sesudah Banyumala. Periksa alamat dan rute masing-masing secara terpisah.',
          ],
        },
        {
          heading: 'Menginap di Bedugul',
          body: [
            'Menginap di Bedugul membuat Banyumala mudah dijangkau dan mengurangi lelah mengemudi jauh. Bandingkan dengan Munduk pada halaman menginap.',
          ],
        },
        {
          heading: 'Pulang',
          body: [
            'Bila bermalam di Bedugul, kepulangan lebih singkat. Atur waktu agar trekking pulang-pergi selesai sebelum gelap.',
          ],
        },
      ],
      faq: [
        {
          q: 'Berapa jauh Bedugul ke Banyumala?',
          a: 'Keduanya di dataran tinggi utara dan lebih dekat daripada dari selatan, tetapi kami tidak menetapkan jarak pasti. Konfirmasikan rute setempat.',
        },
        {
          q: 'Bisa gabung danau?',
          a: 'Ya, Danau Buyan, Tamblingan, dan Handara Gate dapat disambung. Periksa alamat dan rute masing-masing.',
        },
        {
          q: 'Transportasi dari Bedugul?',
          a: 'Sopir pribadi atau sepeda motor umum di kawasan ini. Kami tidak menjamin angkutan umum.',
        },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/danau-buyan', 'sekitar/handara-gate', 'akses/dari-munduk'],
    },
  },
  {
    slug: 'akses/dari-lovina-singaraja',
    group: 'akses',
    title: 'Lovina & Singaraja ke Banyumala | Rute Utara',
    description:
      'Dari Lovina dan Singaraja ke Banyumala: jarak dekat di Bali Utara, rute, dan menggabungkan air terjun dalam satu hari.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Akses',
      h1: 'Lovina & Singaraja ke Banyumala',
      lead: 'Lovina dan Singaraja berada di pesisir dan dataran utara Bali, lebih dekat ke Wanagiri daripada daerah selatan. Halaman ini membantu menyusun rute dari utara.',
      sections: [
        {
          heading: 'Rute dari utara',
          body: [
            'Dari Singaraja/Lovina, rute menuju Wanagiri melalui jalan utara pegunungan. Kami tidak menetapkan jarak atau durasi pasti; konfirmasikan dengan penyedia transportasi.',
          ],
        },
        {
          heading: 'Gabungan air terjun',
          body: [
            'Dari utara, Banyumala mudah digabung dengan Air Terjun Munduk atau Banyuwana Amertha. Periksa alamat, pintu masuk, dan tiket masing-masing secara terpisah.',
          ],
        },
        {
          heading: 'Menginap di utara',
          body: [
            'Menginap di Lovina, Singaraja, atau Munduk membuat Banyumala mudah dijangkau keesokan pagi tanpa mengemudi jauh.',
          ],
        },
        {
          heading: 'Pulang',
          body: [
            'Kepulangan dari utara lebih singkat. Atur waktu agar trekking selesai sebelum gelap.',
          ],
        },
      ],
      faq: [
        {
          q: 'Berapa jauh Lovina/Singaraja ke Banyumala?',
          a: 'Lebih dekat daripada dari selatan Bali, tetapi kami tidak menetapkan jarak pasti. Konfirmasikan rute setempat.',
        },
        {
          q: 'Bisa satu hari?',
          a: 'Ya, apalagi bila menginap di utara. Gabungkan dengan Munduk bila waktu cukup.',
        },
        {
          q: 'Transportasi?',
          a: 'Sopir pribadi atau sepeda motor umum di utara. Kami tidak menjamin angkutan umum.',
        },
      ],
      related: ['akses/lokasi-pintu-masuk', 'akses/dari-munduk', 'waktu-terbaik', 'sekitar/air-terjun-munduk'],
    },
  },
  {
    slug: 'akses/sopir-vs-motor',
    group: 'akses',
    title: 'Sopir Pribadi vs Sepeda Motor | Ke Banyumala',
    description:
      'Membandingkan menyewa sopir pribadi dan sepeda motor menuju Banyumala: kenyamanan, biaya, risiko jalan pegunungan, dan cocok untuk siapa.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Akses',
      h1: 'Sopir Pribadi vs Sepeda Motor',
      lead: 'Cara ke Banyumala dari daerah selatan biasanya lewat jalan pegunungan. Halaman ini membandingkan dua opsi umum tanpa menetapkan tarif sewa.',
      sections: [
        {
          heading: 'Kapan memilih sopir pribadi',
          body: [
            'Sopir pribadi menyederhanakan rute bergunung, menunggu di lokasi, dan mengembalikan Anda saat lelah. Cocok untuk kelompok, keluarga, atau yang tidak ingin menyetir sendiri.',
          ],
        },
        {
          heading: 'Kapan memilih sepeda motor',
          body: [
            'Sepeda motor memberi fleksibilitas dan biaya lebih ringan, tetapi menuntut pengalaman jalan bergunung, cuaca, dan stamina untuk naik-turun. Tidak cocok bila hujan lebat.',
          ],
        },
        {
          heading: 'Risiko jalan pegunungan',
          body: [
            'Jalur berliku, kabut, dan hujan meningkatkan risiko. Pertimbangkan cuaca dan kondisi fisik; jangan memaksakan sepeda motor bila tidak yakin.',
          ],
        },
        {
          heading: 'Biaya dan verifikasi',
          body: [
            'Kami tidak menetapkan tarif sewa sopir atau motor. Bandingkan beberapa penyedia, konfirmasikan status asuransi dan BBM, serta sepakati waktu tunggu sebelum menyetujui.',
          ],
        },
      ],
      faq: [
        {
          q: 'Mana yang lebih baik ke Banyumala?',
          a: 'Tergantung situasi. Sopir nyaman untuk kelompok/keluarga; motor fleksibel dan lebih murah tetapi menuntut pengalaman jalan bergunung.',
        },
        {
          q: 'Berapa biaya sewa?',
          a: 'Kami tidak menetapkan tarif. Bandingkan penyedia dan konfirmasikan asuransi, BBM, serta waktu tunggu.',
        },
        {
          q: 'Apakah motor aman?',
          a: 'Aman bila Anda berpengalaman jalan bergunung dan cuaca mendukung. Hindari saat hujan lebat atau kabut.',
        },
      ],
      related: ['akses/dari-ubud', 'akses/dari-munduk', 'akses/lokasi-pintu-masuk', 'musim-hujan'],
    },
  },
  {
    slug: 'sekitar/pucak-manik',
    group: 'sekitar',
    title: 'Pucak Manik Waterfall | Air Terjun Wanagiri Lain',
    description:
      'Pucak Manik Waterfall sebagai pilihan air terjun lain di Wanagiri: hubungannya dengan Banyumala, trekking, dan menggabungkan keduanya.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Sekitar Banyumala',
      h1: 'Pucak Manik Waterfall',
      lead: 'Pucak Manik adalah air terjun lain di kawasan Wanagiri. Halaman ini membantunya membedakan dari Banyumala dan menilai apakah layak digabung.',
      sections: [
        {
          heading: 'Apa itu Pucak Manik',
          body: [
            'Ini air terjun di kawasan Wanagiri, berbeda lokasi dan jalur dari Banyumala. Nama mirip atau kedekatan peta tidak membuktikan tiket atau jalur sama.',
          ],
        },
        {
          heading: 'Hubungan dengan Banyumala',
          body: [
            'Keduanya di Wanagiri, tetapi pintu masuk, jalur, dan tiket berbeda. Kami tidak menetapkan jarak atau durasi antar keduanya; verifikasi rute berkendara sebelum menyatukan.',
          ],
        },
        {
          heading: 'Trekking dan persiapan',
          body: [
            'Setiap air terjun punya jalur sendiri. Periksa kondisi, kemiringan, dan kemampuan naik kembali sebelum memutuskan turun.',
          ],
        },
        {
          heading: 'Gabungan',
          body: [
            'Bila waktu cukup, Pucak Manik dapat digabung dengan Banyumala, tetapi alamat, pintu masuk, tiket, dan transportasi harus diperiksa terpisah.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana Pucak Manik?',
          a: 'Di kawasan Wanagiri, Buleleng. Konfirmasikan rute berkendara karena pintu masuk berbeda dari Banyumala.',
        },
        {
          q: 'Berapa jauh dari Banyumala?',
          a: 'Keduanya di Wanagiri, tetapi kami tidak menetapkan jarak pasti. Verifikasi rute berkendara.',
        },
        {
          q: 'Apakah tiketnya sama?',
          a: 'Tidak kami jamin. Nama mirip tidak berarti tiket sama; tanyakan cakupan tiket kepada pengelola.',
        },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/banyuwana-amertha-vs-banyumala', 'waktu-terbaik', 'jalur-trekking'],
    },
  },
  {
    slug: 'sekitar/danau-buyan',
    group: 'sekitar',
    title: 'Danau Buyan | Wisata Danau Wanagiri',
    description:
      'Danau Buyan dekat Banyumala: lokasi, aktivitas alam, dan menggabungkannya dengan Danau Tamblingan serta Wanagiri Hidden Hill.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Sekitar Banyumala',
      h1: 'Danau Buyan',
      lead: 'Danau Buyan adalah danau pegunungan di kawasan Wanagiri, sering dipasangkan dengan Danau Tamblingan. Halaman ini menghubungkannya dengan kunjungan Banyumala.',
      sections: [
        {
          heading: 'Apa itu Danau Buyan',
          body: [
            'Ini danau pegunungan dengan pemandangan alam dan jalur tepi danau. Bukan air terjun; fokusnya danau, hutan, dan udara pegunungan.',
          ],
        },
        {
          heading: 'Dari Banyumala',
          body: [
            'Keduanya di Wanagiri, tetapi kami tidak menetapkan jarak atau durasi berkendara. Verifikasi rute; jangan anggap dapat dicapai berjalan kaki dari kolam.',
          ],
        },
        {
          heading: 'Aktivitas',
          body: [
            'Aktivitas umum berupa menikmati danau, berfoto di tepi, dan menyambung ke Danau Tamblingan. Kami tidak menjamin sewa perahu atau fasilitas tertentu; konfirmasikan di lokasi.',
          ],
        },
        {
          heading: 'Gabungan',
          body: [
            'Banyumala dapat digabung dengan Danau Buyan dan Wanagiri Hidden Hill dalam satu hari bila waktu cukup. Periksa jam dan rute masing-masing.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana Danau Buyan?',
          a: 'Di kawasan Wanagiri, Buleleng, sebagai danau pegunungan. Konfirmasikan rute berkendara karena pintu masuk berbeda dari Banyumala.',
        },
        {
          q: 'Berapa jauh dari Banyumala?',
          a: 'Keduanya di Wanagiri, tetapi kami tidak menetapkan jarak pasti. Verifikasi rute berkendara.',
        },
        {
          q: 'Apa aktivitas di sana?',
          a: 'Menikmati danau, foto tepi, dan menyambung ke Tamblingan. Kami tidak menjamin sewa perahu; konfirmasikan di lokasi.',
        },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/danau-tamblingan', 'sekitar/wanagiri-hidden-hill', 'kuliner/kafe-danau-buyan'],
    },
  },
  {
    slug: 'sekitar/danau-tamblingan',
    group: 'sekitar',
    title: 'Danau Tamblingan | Hutan & Danau Wanagiri',
    description:
      'Danau Tamblingan dekat Banyumala: danau, hutan, dan pengalaman alam. Hubungannya dengan Danau Buyan dan cara menggabungkan keduanya.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Sekitar Banyumala',
      h1: 'Danau Tamblingan',
      lead: 'Danau Tamblingan dikenal dengan suasana hutan dan danau yang tenang. Halaman ini menghubungkannya dengan kunjungan Banyumala dan Danau Buyan.',
      sections: [
        {
          heading: 'Apa itu Danau Tamblingan',
          body: [
            'Ini danau dikelilingi hutan pegunungan, dengan nuansa lebih sepi daripada Buyan. Bukan air terjun; fokusnya danau, hutan, dan alam.',
          ],
        },
        {
          heading: 'Dari Banyumala',
          body: [
            'Keduanya di Wanagiri, tetapi kami tidak menetapkan jarak atau durasi berkendara. Verifikasi rute; jangan anggap dapat dicapai berjalan kaki.',
          ],
        },
        {
          heading: 'Aktivitas',
          body: [
            'Aktivitas umum berupa menikmati danau, berjalan di tepi hutan, dan berfoto. Kami tidak menjamin sewa perahu atau fasilitas tertentu; konfirmasikan di lokasi.',
          ],
        },
        {
          heading: 'Gabungan dengan Buyan',
          body: [
            'Tamblingan sering dipasangkan dengan Danau Buyan. Periksa alamat, rute, dan tiket (bila ada) masing-masing sebelum menyatukan dalam rencana.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana Danau Tamblingan?',
          a: 'Di kawasan Wanagiri, Buleleng, dikelilingi hutan danau. Konfirmasikan rute berkendara karena pintu masuk berbeda dari Banyumala.',
        },
        {
          q: 'Apa aktivitas di sana?',
          a: 'Menikmati danau, jalan tepi hutan, dan foto. Kami tidak menjamin sewa perahu; konfirmasikan di lokasi.',
        },
        {
          q: 'Apakah berdekatan dengan Buyan?',
          a: 'Keduanya di Wanagiri dan sering dipasangkan, tetapi kami tidak menetapkan jarak pasti. Verifikasi rute berkendara.',
        },
      ],
      related: ['sekitar/danau-buyan', 'akses/lokasi-pintu-masuk', 'sekitar/ulun-danu-beratan', 'rute/dua-danau'],
    },
  },
  {
    slug: 'sekitar/handara-gate',
    group: 'sekitar',
    title: 'Handara Gate | Gerbang Foto Bedugul',
    description:
      'Handara Iconic Gate sebagai titik foto di jalur Bedugul: lokasi, jam, dan cara menggabungkannya dengan Banyumala serta danau.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Sekitar Banyumala',
      h1: 'Handara Iconic Gate',
      lead: 'Handara Gate adalah gerbang foto ikonik di jalur menuju Bedugul. Halaman ini menghubungkannya dengan kunjungan Banyumala sebagai bagian rute utara.',
      sections: [
        {
          heading: 'Apa itu Handara Gate',
          body: [
            'Ini gerbang bergaya yang sering dijadikan latar foto di tepi jalan menuju Bedugul. Bukan air terjun; fokusnya fotografi dan singgahan singkat.',
          ],
        },
        {
          heading: 'Dari Banyumala',
          body: [
            'Handara berada di arah Bedugul, berbeda titik dari Banyumala. Kami tidak menetapkan jarak atau durasi; verifikasi rute berkendara sebelum menyatukan.',
          ],
        },
        {
          heading: 'Jam dan tiket foto',
          body: [
            'Ketersediaan, jam, dan tarif foto belum kami verifikasi. Konfirmasikan di lokasi; jangan menganggap selalu terbuka atau gratis.',
          ],
        },
        {
          heading: 'Gabungan Bedugul',
          body: [
            'Handara dapat digabung dengan Danau Buyan, Tamblingan, atau Ulun Danu Beratan dalam satu hari utara. Periksa rute masing-masing.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana Handara Gate?',
          a: 'Di jalur menuju Bedugul, berbeda titik dari Banyumala. Konfirmasikan rute berkendara.',
        },
        {
          q: 'Berapa jauh dari Banyumala?',
          a: 'Kami tidak menetapkan jarak pasti. Verifikasi rute berkendara; jangan anggap dapat dicapai berjalan kaki.',
        },
        {
          q: 'Apakah ada tiket foto?',
          a: 'Ketersediaan dan tarif foto belum kami verifikasi. Konfirmasikan di lokasi.',
        },
      ],
      related: ['akses/lokasi-pintu-masuk', 'sekitar/danau-buyan', 'rute/bedugul', 'waktu-terbaik'],
    },
  },
  {
    slug: 'sekitar/ulun-danu-beratan',
    group: 'sekitar',
    title: 'Pura Ulun Danu Beratan | Danau Beratan',
    description:
      'Pura Ulun Danu Beratan di Danau Beratan: lokasi, busana, dan cara menggabungkannya dengan Banyumala serta Bedugul dalam satu hari.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Sekitar Banyumala',
      h1: 'Pura Ulun Danu Beratan',
      lead: 'Ulun Danu Beratan adalah pura di tepi Danau Beratan, salah satu tempat ibadah dan foto paling dikenal di Bali Utara. Halaman ini menghubungkannya dengan kunjungan Banyumala.',
      sections: [
        {
          heading: 'Apa itu Ulun Danu Beratan',
          body: [
            'Ini pura danau (situs bududaya) di tepi Danau Beratan, berbeda dari air terjun Banyumala. Fokusnya budaya, foto danau, dan kunjungan singkat.',
          ],
        },
        {
          heading: 'Dari Banyumala',
          body: [
            'Ulun Danu berada di Danau Beratan, lebih ke arah Bedugul. Kami tidak menetapkan jarak atau durasi; verifikasi rute berkendara sebelum menyatukan.',
          ],
        },
        {
          heading: 'Busana dan etika',
          body: [
            'Sebagai tempat ibadah, ikuti aturan busana setempat (selendang/sarung bila diperlukan) dan hormati area suci. Konfirmasikan aturan di lokasi.',
          ],
        },
        {
          heading: 'Gabungan Bedugul',
          body: [
            'Ulun Danu mudah digabung dengan Handara Gate dan danau Wanagiri dalam satu hari utara. Periksa jam, tiket, dan rute masing-masing.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana Pura Ulun Danu Beratan?',
          a: 'Di tepi Danau Beratan, arah Bedugul, berbeda titik dari Banyumala. Konfirmasikan rute berkendara.',
        },
        {
          q: 'Berapa jauh dari Banyumala?',
          a: 'Kami tidak menetapkan jarak pasti. Verifikasi rute berkendara.',
        },
        {
          q: 'Apakah ada aturan busana?',
          a: 'Ya, sebagai tempat ibadah ikuti aturan busana setempat dan hormati area suci. Konfirmasikan di lokasi.',
        },
      ],
      related: ['sekitar/danau-buyan', 'sekitar/danau-tamblingan', 'rute/bedugul', 'akses/dari-bedugul'],
    },
  },
  {
    slug: 'sekitar/air-terjun-munduk',
    group: 'sekitar',
    title: 'Air Terjun Munduk | Air Terjun Utara Lain',
    description:
      'Air Terjun Munduk sebagai pilihan air terjun utara lain: perbedaan dengan Banyumala, trekking, dan menggabungkan keduanya dalam satu hari.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Sekitar Banyumala',
      h1: 'Air Terjun Munduk',
      lead: 'Air Terjun Munduk berada di kawasan Munduk, utara Bali, sering dibandingkan dengan Banyumala. Halaman ini membedakan keduanya dan menilai gabungan.',
      sections: [
        {
          heading: 'Apa itu Air Terjun Munduk',
          body: [
            'Ini air terjun di kawasan Munduk, berbeda lokasi dan jalur dari Banyumala. Nama "air terjun" tidak berarti tempat atau tiket sama.',
          ],
        },
        {
          heading: 'Beda dengan Banyumala',
          body: [
            'Setiap air terjun punya alamat, pintu masuk, tiket, dan jalur sendiri. Kami tidak membandingkan durasi pasti; periksa masing-masing sebelum memutuskan.',
          ],
        },
        {
          heading: 'Trekking dan persiapan',
          body: [
            'Jalur Munduk memiliki karakter sendiri. Periksa kondisi, kemiringan, dan kemampuan naik kembali sebelum turun.',
          ],
        },
        {
          heading: 'Gabungan',
          body: [
            'Dari Munduk, Banyumala dapat digabung bila waktu cukup, tetapi alamat, pintu masuk, tiket, dan transportasi harus diperiksa terpisah. Lihat halaman dua air terjun.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana Air Terjun Munduk?',
          a: 'Di kawasan Munduk, utara Bali, berbeda titik dari Banyumala. Konfirmasikan rute berkendara.',
        },
        {
          q: 'Beda tiket dengan Banyumala?',
          a: 'Ya, tiket terpisah. Nama "air terjun" tidak berarti sama; tanyakan cakupan masing-masing.',
        },
        {
          q: 'Bisa satu hari dengan Banyumala?',
          a: 'Ya bila waktu cukup, terutama bila menginap di Munduk. Periksa alamat dan rute masing-masing.',
        },
      ],
      related: ['sekitar/banyuwana-amertha-vs-banyumala', 'akses/dari-munduk', 'rute/dua-air-terjun', 'waktu-terbaik'],
    },
  },
  {
    slug: 'kuliner/warung-wanagiri',
    group: 'kuliner',
    title: 'Warung Makan di Wanagiri | Pilihan Lunch',
    description:
      'Warung makan di Wanagiri untuk setelah trekking Banyumala: pilian, waktu makan, dan mengapa rute berkendara harus diverifikasi bukan dianggap jalan kaki.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kuliner',
      h1: 'Warung Makan di Wanagiri',
      lead: 'Setelah trekking, warung lokal di Wanagiri cocok untuk makan siang atau istirahat. Kawasan ini pegunungan; jangan menganggap warung dapat dicapai berjalan kaki dari kolam.',
      sections: [
        {
          heading: 'Catatan penting',
          body: [
            'Jarak di peta tidak sama dengan waktu berkendara di jalan pegunungan. Kami tidak menetapkan jarak atau durasi ke warung mana pun. Verifikasi rute dan waktu tempuh dari parkir Banyumala sebelum pergi makan.',
          ],
        },
        {
          heading: 'Pilihan di Wanagiri',
          body: [
            'Warung Makan Neriki dan warung lain sering disebut sebagai pilihan setempat. Kami menyebutkannya sebagai titik awal pencarian, bukan rekomendasi terverifikasi. Konfirmasikan lokasi, jam buka, dan menu di lokasi.',
          ],
        },
        {
          heading: 'Kapan makan',
          body: [
            'Warung lokal cocok untuk makan siang setelah trekking atau sebagai istirahat sebelum melanjutkan ke danau. Bawa air minum sendiri; jangan bergantung pada satu warung di lokasi air terjun.',
          ],
        },
        {
          heading: 'Verifikasi',
          body: [
            'Jam buka, harga, dan ketersediaan menu dapat berubah. Konfirmasikan sebelum berangkat, terutama di luar akhir pekan.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana warung di Wanagiri?',
          a: 'Warung Makan Neriki dan warung lain disebut sebagai pilihan setempat. Kami menyebutkannya sebagai titik awal, bukan rekomendasi terverifikasi; konfirmasikan lokasi dan jam buka.',
        },
        {
          q: 'Apakah bisa jalan kaki?',
          a: 'Wanagiri pegunungan; jangan anggap warung dapat dicapai berjalan kaki dari kolam. Verifikasi rute berkendara dari parkir Banyumala.',
        },
        {
          q: 'Jam buka?',
          a: 'Kami tidak menetapkan jam buka. Konfirmasikan di lokasi, terutama di luar akhir pekan.',
        },
      ],
      related: ['kuliner/dekat-pintu-masuk', 'akses/lokasi-pintu-masuk', 'sekitar/wanagiri-hidden-hill', 'kuliner/kafe-danau-buyan'],
    },
  },
  {
    slug: 'kuliner/kafe-danau-buyan',
    group: 'kuliner',
    title: 'Kafe Pemandangan Danau Buyan | Wanagiri',
    description:
      'Kafe dengan pemandangan danau di sekitar Wanagiri: pilihan, waktu singgah, dan mengapa rute berkendara harus diverifikasi.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kuliner',
      h1: 'Kafe Pemandangan Danau',
      lead: 'Kawasan Wanagiri punya kafe dengan pemandangan danau Buyan atau Tamblingan, cocok untuk singgah foto dan minum setelah trekking. Jangan menganggap dapat dicapai berjalan kaki dari kolam.',
      sections: [
        {
          heading: 'Catatan penting',
          body: [
            'Kafe danau berada di titik berbeda dari kolam Banyumala. Kami tidak menetapkan jarak atau durasi. Verifikasi rute berkendara dari parkir Banyumala sebelum pergi.',
          ],
        },
        {
          heading: 'Pilihan kafe',
          body: [
            'Warung Kopi Bukit Hexon dan kafe danau lain tercantum dalam direktori resmi Visit North Bali. Kami menyebutkannya sebagai titik awal, bukan rekomendasi terverifikasi; konfirmasikan lokasi, jam buka, dan pemandangan di lokasi.',
          ],
        },
        {
          heading: 'Kapan singgah',
          body: [
            'Kafe danau cocok untuk istirahat pagi atau sore setelah trekking, terutama bila menggabungkan danau dalam rute. Bawa air minum sendiri.',
          ],
        },
        {
          heading: 'Verifikasi',
          body: [
            'Jam buka, harga, dan ketersediaan tempat duduk dapat berubah. Konfirmasikan sebelum berangkat.',
          ],
        },
      ],
      faq: [
        {
          q: 'Di mana kafe danau di Wanagiri?',
          a: 'Warung Kopi Bukit Hexon dan kafe lain tercantum di direktori resmi Visit North Bali. Kami menyebutkannya sebagai titik awal, bukan rekomendasi terverifikasi.',
        },
        {
          q: 'Apakah bisa jalan kaki?',
          a: 'Tidak; kafe danau di titik berbeda dari kolam. Verifikasi rute berkendara dari parkir Banyumala.',
        },
        {
          q: 'Jam buka?',
          a: 'Kami tidak menetapkan jam buka. Konfirmasikan di lokasi.',
        },
      ],
      related: ['sekitar/danau-buyan', 'kuliner/warung-wanagiri', 'sekitar/wanagiri-hidden-hill', 'kuliner/kebun-kopi-wanagiri'],
    },
  },
  {
    slug: 'kuliner/kebun-kopi-wanagiri',
    group: 'kuliner',
    title: 'Wisata Kopi Wanagiri | Kebun & Pencicipan',
    description:
      'Wisata kopi di Wanagiri: budidaya kopi, tur atau pencicipan, dan pembelian kopi setempat. Rute dari Banyumala harus diverifikasi.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Kuliner',
      h1: 'Wisata Kopi Wanagiri',
      lead: 'Wanagiri dikenal dengan budidaya kopi dan kegiatan agrowisata. Halaman ini merangkum apa yang bisa diharapkan, tanpa menjamin tur atau harga tertentu.',
      sections: [
        {
          heading: 'Budidaya kopi',
          body: [
            'Kawasan Wanagiri termasuk dalam kegiatan pertanian dan ekowisata kopi di Buleleng. Ini konteks budaya, bukan jaminan fasilitas tur hari ini.',
          ],
        },
        {
          heading: 'Tur dan pencicipan',
          body: [
            'Beberapa kebun menawarkan tur atau pencicipan kopi; ketersediaan dan biaya belum kami verifikasi. Konfirmasikan di lokasi sebelum mengandalkan tur tertentu.',
          ],
        },
        {
          heading: 'Dari Banyumala',
          body: [
            'Kebun kopi berada di titik berbeda dari kolam. Kami tidak menetapkan jarak atau durasi; verifikasi rute berkendara dari parkir Banyumala.',
          ],
        },
        {
          heading: 'Pembelian kopi',
          body: [
            'Membeli kopi setempat dapat menjadi oleh-oleh, tetapi harga dan ketersediaan bervariasi. Konfirmasikan di lokasi.',
          ],
        },
      ],
      faq: [
        {
          q: 'Apakah ada tur kebun kopi?',
          a: 'Beberapa kebun menawarkannya, tetapi ketersediaan dan biaya belum kami verifikasi. Konfirmasikan di lokasi.',
        },
        {
          q: 'Di mana kebun kopi Wanagiri?',
          a: 'Di kawasan Wanagiri, berbeda titik dari kolam Banyumala. Verifikasi rute berkendara.',
        },
        {
          q: 'Boleh beli kopi?',
          a: 'Ya, sebagai oleh-oleh, tetapi harga dan ketersediaan bervariasi. Konfirmasikan di lokasi.',
        },
      ],
      related: ['kuliner/warung-wanagiri', 'akses/lokasi-pintu-masuk', 'sekitar/wanagiri-hidden-hill', 'kuliner/kafe-danau-buyan'],
    },
  },
  {
    slug: 'menginap/munduk-vs-bedugul',
    group: 'menginap',
    title: 'Menginap di Munduk atau Bedugul? | Untuk Banyumala',
    description:
      'Memilih menginap di Munduk atau Bedugul bila merencanakan Banyumala: dampak ke rute, waktu tempuh, dan fasilitas. Tidak menetapkan jarak pasti.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Menginap',
      h1: 'Menginap di Munduk atau Bedugul?',
      lead: 'Banyumala lebih mudah dijangkau bila Anda menginap di dataran tinggi utara. Halaman ini membandingkan dua basis agar Anda bisa merencanakan rute dan kepulangan.',
      sections: [
        {
          heading: 'Dampak ke rute',
          body: [
            'Menginap di utara mengurangi waktu tempuh panjang dari selatan Bali. Munduk dan Bedugul sama-sama di dataran tinggi; kami tidak menetapkan jarak atau durasi ke Banyumala. Konfirmasikan rute masing-masing.',
          ],
        },
        {
          heading: 'Munduk',
          body: [
            'Munduk dekat dengan air terjun utara lain (termasuk Munduk). Cocok bila Anda ingin menggabungkan beberapa air terjun. Fasilitas umumnya penginapan kecil dan alam.',
          ],
        },
        {
          heading: 'Bedugul',
          body: [
            'Bedugul lebih lengkap fasilitas dan dekat danau serta Ulun Danu. Cocok bila Anda ingin menggabungkan danau dan gerbang foto dalam satu hari.',
          ],
        },
        {
          heading: 'Keputusan',
          body: [
            'Pilih Munduk bila fokus air terjun; pilih Bedugul bila fokus danau dan budaya. Keduanya membuat Banyumala mudah dijangkau keesokan pagi.',
          ],
        },
      ],
      faq: [
        {
          q: 'Mana lebih dekat ke Banyumala?',
          a: 'Keduanya di dataran tinggi utara dan lebih dekat daripada selatan, tetapi kami tidak menetapkan jarak pasti. Konfirmasikan rute masing-masing.',
        },
        {
          q: 'Mana lebih lengkap fasilitas?',
          a: 'Bedugul umumnya lebih lengkap dan dekat danau/Ulun Danu; Munduk lebih tenang dan dekat air terjun utara.',
        },
        {
          q: 'Apakah menginap membantu?',
          a: 'Ya, mengurangi waktu tempuh panjang dari selatan dan membuat Banyumala mudah dijangkau keesokan pagi.',
        },
      ],
      related: ['akses/dari-munduk', 'akses/dari-bedugul', 'waktu-terbaik', 'sekitar/danau-buyan'],
    },
  },
  {
    slug: 'rute/setengah-hari',
    group: 'rute',
    title: 'Banyumala & Wanagiri Setengah Hari | Rencana',
    description:
      'Rencana setengah hari Banyumala plus Wanagiri Hidden Hill: urutan, waktu, dan makan. Panduan tidak menetapkan durasi pasti untuk tiap ruas.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Rute',
      h1: 'Banyumala & Wanagiri Setengah Hari',
      lead: 'Bila waktu terbatas, Banyumala dapat dipadukan dengan Wanagiri Hidden Hill dalam setengah hari. Halaman ini memberi urutan masuk akal, bukan jadwal menit demi menit.',
      sections: [
        {
          heading: 'Gagasan setengah hari',
          body: [
            'Fokus pada dua hal: turun ke air terjun, lalu singgah foto danau di Wanagiri Hidden Hill. Jangan menumpuk danau lain bila waktu sempit.',
          ],
        },
        {
          heading: 'Urutan yang masuk akal',
          body: [
            'Datang pagi ke Banyumala, selesaikan trekking dan kolam, lalu lanjut ke Wanagiri Hidden Hill sebelum siang. Urutan ini menghindari jalur basah di siang yang panas.',
          ],
        },
        {
          heading: 'Waktu',
          body: [
            'Kami tidak menetapkan durasi pasti per ruas karena jalan pegunungan dan cuaca bervariasi. Reservasi waktu cukup untuk akses, trekking pulang-pergi, kolam, dan foto.',
          ],
        },
        {
          heading: 'Makan',
          body: [
            'Makan setelah trekking di sekitar Wanagiri (lihat halaman kuliner). Bawa air minum sendiri; jangan bergantung pada satu warung di lokasi air terjun.',
          ],
        },
      ],
      faq: [
        {
          q: 'Cukup setengah hari?',
          a: 'Ya untuk Banyumala + Wanagiri Hidden Hill. Reservasi waktu cukup untuk akses, trekking, kolam, dan foto.',
        },
        {
          q: 'Urutan terbaik?',
          a: 'Pagi ke Banyumala lalu Wanagiri Hidden Hill sebelum siang, agar jalur tidak basah dan foto dapat cahaya baik.',
        },
        {
          q: 'Perlu makan di mana?',
          a: 'Makan setelah trekking di sekitar Wanagiri. Bawa air minum sendiri.',
        },
      ],
      related: ['waktu-terbaik', 'sekitar/wanagiri-hidden-hill', 'kuliner/dekat-pintu-masuk', 'akses/lokasi-pintu-masuk'],
    },
  },
  {
    slug: 'rute/dua-air-terjun',
    group: 'rute',
    title: 'Dua Air Terjun dalam Sehari | Banyumala + Banyuwana',
    description:
      'Rencana dua air terjun: Banyumala dan Banyuwana Amertha dalam satu hari. Tiket terpisah, urutan, dan waktu. Tidak menetapkan durasi pasti.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Rute',
      h1: 'Dua Air Terjun dalam Sehari',
      lead: 'Banyumala dan Banyuwana Amertha berada di kawasan Wanagiri dan sering digabung. Halaman ini membantu menyusun urutan tanpa menganggap satu tiket.',
      sections: [
        {
          heading: 'Banyumala + Banyuwana Amertha',
          body: [
            'Keduanya di Wanagiri dan dapat dikunjungi bersama. Namun alamat, pintu masuk, jalur, dan tiket berbeda; periksa masing-masing sebelum menyatukan.',
          ],
        },
        {
          heading: 'Urutan',
          body: [
            'Mulai dari satu air terjun di pagi, selesaikan trekking, lalu lanjut ke yang lain sebelum siang. Sesuaikan dengan kondisi fisik dan cuaca.',
          ],
        },
        {
          heading: 'Tiket terpisah',
          body: [
            'Jangan menganggap satu tiket berlaku untuk keduanya. Tanyakan cakupan tiket masing-masing kepada pengelola.',
          ],
        },
        {
          heading: 'Waktu',
          body: [
            'Kami tidak menetapkan durasi pasti per ruas. Reservasi waktu cukup untuk dua trekking pulang-pergi ditambah perjalanan antar lokasi.',
          ],
        },
      ],
      faq: [
        {
          q: 'Bisa dua air terjun sehari?',
          a: 'Ya, Banyumala dan Banyuwana Amertha dapat digabung bila waktu dan fisik cukup. Periksa alamat dan tiket masing-masing.',
        },
        {
          q: 'Urutan terbaik?',
          a: 'Pagi ke satu air terjun lalu lanjut ke lainnya sebelum siang, sesuai cuaca dan fisik.',
        },
        {
          q: 'Apakah satu tiket?',
          a: 'Tidak kami jamin. Tiket terpisah; tanyakan cakupan masing-masing.',
        },
      ],
      related: ['sekitar/banyuwana-amertha-vs-banyumala', 'akses/lokasi-pintu-masuk', 'rute/setengah-hari', 'bawa-anak'],
    },
  },
  {
    slug: 'rute/dua-danau',
    group: 'rute',
    title: 'Banyumala & Dua Danau | Buyan + Tamblingan',
    description:
      'Rencana Banyumala plus Danau Buyan dan Tamblingan: urutan, waktu, dan mengapa rute berkendara harus diverifikasi.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Rute',
      h1: 'Banyumala & Dua Danau',
      lead: 'Banyumala dapat dipadukan dengan danau Wanagiri (Buyan dan Tamblingan) dalam satu hari utara. Halaman ini memberi urutan masuk akal.',
      sections: [
        {
          heading: 'Banyumala + dua danau',
          body: [
            'Gabungan ini cocok bila Anda ingin air terjun sekaligus danau. Ketiga titik berbeda; alamat, rute, dan (bila ada) tiket harus diperiksa terpisah.',
          ],
        },
        {
          heading: 'Urutan',
          body: [
            'Pagi ke Banyumala (trekking), lalu menyambung ke Danau Buyan dan Tamblingan. Sesuaikan dengan waktu dan cuaca; jangan menumpuk terlalu banyak.',
          ],
        },
        {
          heading: 'Waktu',
          body: [
            'Kami tidak menetapkan durasi pasti per ruas. Reservasi waktu cukup untuk trekking dan perjalanan antar danau di jalan pegunungan.',
          ],
        },
        {
          heading: 'Rute berkendara',
          body: [
            'Jangan menganggap danau dapat dicapai berjalan kaki dari kolam. Verifikasi rute berkendara antar titik sebelum berangkat.',
          ],
        },
      ],
      faq: [
        {
          q: 'Bisa tiga (air terjun + dua danau)?',
          a: 'Ya bila waktu cukup, terutama bila menginap di utara. Periksa alamat dan rute masing-masing.',
        },
        {
          q: 'Urutan terbaik?',
          a: 'Pagi ke Banyumala lalu Danau Buyan dan Tamblingan, sesuai cuaca dan waktu.',
        },
        {
          q: 'Jalan kaki antar danau?',
          a: 'Tidak; verifikasi rute berkendara antar titik.',
        },
      ],
      related: ['sekitar/danau-buyan', 'sekitar/danau-tamblingan', 'rute/setengah-hari', 'akses/dari-munduk'],
    },
  },
  {
    slug: 'rute/bedugul',
    group: 'rute',
    title: 'Banyumala, Handara & Ulun Danu | Rute Bedugul',
    description:
      'Rencana utara: Banyumala + Handara Gate + Ulun Danu Beratan. Urutan, waktu, dan etika berpakaian di pura.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Rute',
      h1: 'Banyumala, Handara & Ulun Danu',
      lead: 'Gabungan ini menghubungkan air terjun, gerbang foto, dan pura danau dalam satu hari ke arah Bedugul. Halaman ini memberi urutan masuk akal.',
      sections: [
        {
          heading: 'Gabungan Bedugul',
          body: [
            'Banyumala, Handara Gate, dan Ulun Danu Beratan dapat disambung bila waktu cukup. Ketiga titik berbeda; alamat, rute, dan tiket harus diperiksa terpisah.',
          ],
        },
        {
          heading: 'Urutan',
          body: [
            'Pagi ke Banyumala (trekking), lalu Handara Gate untuk foto, lalu Ulun Danu Beratan. Sesuaikan dengan jam dan cuaca masing-masing.',
          ],
        },
        {
          heading: 'Etika di pura',
          body: [
            'Ulun Danu adalah tempat ibadah; ikuti aturan busana setempat dan hormati area suci. Konfirmasikan aturan di lokasi.',
          ],
        },
        {
          heading: 'Waktu',
          body: [
            'Kami tidak menetapkan durasi pasti per ruas. Reservasi waktu cukup untuk trekking dan perjalanan antar titik di jalan pegunungan.',
          ],
        },
      ],
      faq: [
        {
          q: 'Bisa satu hari?',
          a: 'Ya bila waktu cukup, terutama bila menginap di Bedugul atau Munduk. Periksa alamat dan rute masing-masing.',
        },
        {
          q: 'Urutan terbaik?',
          a: 'Pagi ke Banyumala, lalu Handara Gate, lalu Ulun Danu Beratan.',
        },
        {
          q: 'Aturan busana di Ulun Danu?',
          a: 'Ikuti aturan busana setempat sebagai tempat ibadah; hormati area suci. Konfirmasikan di lokasi.',
        },
      ],
      related: ['sekitar/handara-gate', 'sekitar/ulun-danu-beratan', 'rute/dua-danau', 'akses/dari-bedugul'],
    },
  },
  {
    slug: 'rute/sehari-dari-ubud',
    group: 'rute',
    title: 'Banyumala Day Trip dari Ubud | Jadwal',
    description:
      'Rencana sehari penuh dari Ubud ke Banyumala: jadwal kasar, urutan, makan, dan pengembalian. Tidak menetapkan durasi pasti per ruas.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Rute',
      h1: 'Banyumala Day Trip dari Ubud',
      lead: 'Dari Ubud, Banyumala membutuhkan perjalanan khusus sehari penuh. Halaman ini membedakan dari halaman akses (transportasi) dengan fokus pada penyusunan hari.',
      sections: [
        {
          heading: 'Jadwal kasar',
          body: [
            'Berangkat pagi dari Ubud, tiba Wanagiri, selesaikan trekking dan kolam, lalu makan di sekitar Wanagiri, dan kembali ke Ubud. Kami tidak menetapkan menit demi menit.',
          ],
        },
        {
          heading: 'Urutan',
          body: [
            'Datang pagi agar trekking selesai sebelum siang yang panas dan jalur basah. Sisakan waktu untuk makan dan istirahat sebelum kembali ke selatan.',
          ],
        },
        {
          heading: 'Makan',
          body: [
            'Makan setelah trekking di sekitar Wanagiri (lihat halaman kuliner). Bawa air minum sendiri.',
          ],
        },
        {
          heading: 'Pengembalian',
          body: [
            'Atur kepulangan sebelum berangkat; mengemudi jalan pegunungan saat lelah berisiko. Sopir pribadi lebih andal untuk kembali ke Ubud.',
          ],
        },
      ],
      faq: [
        {
          q: 'Cukup sehari dari Ubud?',
          a: 'Ya bila waktu dikelola baik, tetapi pergi-pulang panjang. Berangkat pagi dan reservasi waktu untuk trekking serta pulang.',
        },
        {
          q: 'Jadwal terbaik?',
          a: 'Pagi berangkat, trekking selesai sebelum siang, makan, lalu kembali ke Ubud.',
        },
        {
          q: 'Perlu sopir?',
          a: 'Sopir pribadi menyederhanakan jalur pegunungan dan pulang yang lelah. Lihat halaman sopir vs motor.',
        },
      ],
      related: ['akses/dari-ubud', 'rute/setengah-hari', 'rute/bedugul', 'kuliner/dekat-pintu-masuk'],
    },
  },
  {
    slug: 'rute/alternatif-saat-hujan',
    group: 'rute',
    title: 'Alternatif Wisata Saat Hujan | Banyumala',
    description:
      'Bila hujan membuat trekking Banyumala tidak aman: kapan membatalkan, alternatif di utara Bali, dan persiapan. Tidak mengganti penilaian cuaca resmi.',
    updated: '29 Oktober 2026',
    content: {
      kicker: 'Rute',
      h1: 'Alternatif Wisata Saat Hujan',
      lead: 'Saat hujan lebat, trekking ke kolam Banyumala berisiko. Halaman ini membantu menyiapkan rencana cadangan di utara Bali, bukan mengganti peringatan cuaca resmi.',
      sections: [
        {
          heading: 'Kapan membatalkan',
          body: [
            'Tunda atau batalkan trekking bila hujan lebat, ada peringatan banjir setempat, atau pengelola menutup akses. Keselamatan lebih penting daripada jadwal. Lihat halaman musim hujan.',
          ],
        },
        {
          heading: 'Alternatif di utara',
          body: [
            'Bila hujan, pertimbangkan tempat dengan lebih sedikit jalur menurun: Ulun Danu Beratan (pura danau dengan area lebih terbuka), atau kafe danau untuk istirahat. Verifikasi kondisi masing-masing.',
          ],
        },
        {
          heading: 'Persiapan',
          body: [
            'Periksa prakiraan cuaca Wanagiri sebelum berangkat, bawa jas hujan, dan jangan memaksakan trekking saat cuaca tidak mendukung.',
          ],
        },
        {
          heading: 'Jangan mengganti peringatan resmi',
          body: [
            'Halaman ini hanya memberi opsi perencanaan. Ikuti arahan pengelola dan otoritas setempat bila ada penutupan atau peringatan.',
          ],
        },
      ],
      faq: [
        {
          q: 'Kalau hujan, ke mana?',
          a: 'Pertimbangkan Ulun Danu Beratan atau kafe danau dengan jalur lebih terbuka. Verifikasi kondisi masing-masing.',
        },
        {
          q: 'Boleh tetap ke Banyumala saat hujan?',
          a: 'Hanya saat hujan ringan dan jalur masih dapat dilalui. Hindari saat hujan lebat karena jalur licin dan arus kolam meningkat.',
        },
        {
          q: 'Apakah ini pengganti peringatan cuaca?',
          a: 'Bukan. Ikuti arahan pengelola dan otoritas setempat bila ada penutupan.',
        },
      ],
      related: ['musim-hujan', 'berenang-keamanan', 'sekitar/ulun-danu-beratan', 'akses/dari-munduk'],
    },
  },
];

export const topicMap: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.slug, t]));

export function getTopic(slug: string, locale: 'id' | 'en' = 'id'): Topic | undefined {
  const base = topicMap[slug];
  if (!base) return undefined;
  if (locale === 'en' && EN_CONTENT[slug]) {
    const e = EN_CONTENT[slug];
    return { ...base, title: e.title, description: e.description, updated: e.updated ?? base.updated, content: e.content };
  }
  return base;
}

export function topicExists(slug: string): boolean {
  return slug in topicMap;
}

export function topicsByGroup(group: TopicGroup): Topic[] {
  return TOPICS.filter((t) => t.group === group);
}
