import type { Content } from "@/lib/services"
import { checkLabel } from "@/lib/site"

/** Isi layanan dalam bahasa Indonesia. Versi Inggrisnya di `services.en.ts`, ubah keduanya bersamaan. */
export const id: Content = {
  services: {
    "fiber-optic": {
      name: "Fiber optic",
      brand: "PrimeSpeed",
      place: "Kantor dengan banyak pengguna",
      tagline: "Untuk kantor dengan pemakaian tinggi",
      title: "Internet fiber untuk pemakaian tinggi",
      intro:
        "Fiber Optic PrimeSpeed memberi kapasitas besar dan jeda rendah untuk kantor dengan banyak pengguna. Sinyalnya tidak terganggu cuaca atau peralatan listrik.",
      about: {
        title: "Apa itu fiber optic?",
        text: "Fiber optic adalah jaringan yang mengirim data sebagai cahaya lewat serat kaca tipis. Dibanding kabel tembaga, serat kaca membawa lebih banyak data dan sinyalnya tetap kuat di jarak jauh.",
      },
      fits: [
        "Kantor pusat dan gedung dengan banyak pengguna",
        "Rapat video, aplikasi cloud, dan telepon internet",
        "Kirim data besar antar cabang",
      ],
      benefits: [
        {
          title: "Kapasitas besar",
          text: "Banyak orang bisa memakai koneksi yang sama secara bersamaan.",
        },
        {
          title: "Jeda paling rendah",
          text: "Suara dan gambar saat rapat video terasa lebih langsung.",
        },
        {
          title: "Mudah ditambah",
          text: "Kecepatan bisa dinaikkan seiring kebutuhan, umumnya tanpa menarik kabel baru.",
        },
        {
          title: "Disesuaikan dengan kantor Anda",
          text: "Kapasitas dan pengaturannya mengikuti jumlah pengguna dan aplikasi yang dipakai.",
        },
        {
          title: "Lebih hemat energi",
          text: "Mengirim data lewat cahaya butuh daya lebih kecil daripada lewat kabel tembaga.",
        },
      ],
      prepare: [
        "Izin pengelola gedung untuk menarik kabel",
        "Tempat untuk perangkat dan sumber listrik",
      ],
      faq: [
        {
          q: "Bagaimana kalau gedung kami belum terjangkau kabel?",
          a: "Kirim alamatnya dulu supaya kami bisa mengecek. Kalau kabel belum sampai, wireless atau V-SAT bisa jadi jalur pengganti.",
        },
        {
          q: "Apakah koneksi fiber otomatis aman?",
          a: "Serat optik sulit disadap, tetapi keamanan data tetap bergantung pada enkripsi dan pengaturan jaringan. Untuk itu ada layanan keamanan jaringan kami, SecureNet Solutions.",
        },
      ],
      request: {
        button: checkLabel.id,
        title: "Cek fiber optic di lokasi Anda",
        text: "Beri tahu kami alamat atau nama daerahnya. Kami cek dulu apakah fiber optic cocok di sana, lalu kirim pilihan paket dan biayanya.",
      },
      missing: ["pilihan kecepatan", "jaminan layanan (SLA)", "lama pemasangan"],
    },
    "wireless": {
      name: "Wireless",
      brand: "WavesConnect Pro",
      place: "Cabang yang belum terjangkau kabel",
      tagline: "Nirkabel, tanpa tarik kabel ke gedung",
      title: "Internet tanpa kabel sampai ke gedung Anda",
      intro:
        "WavesConnect Pro menyambungkan kantor tanpa galian atau tarikan kabel di jalan. Bisa jadi koneksi utama, bisa juga jalur cadangan.",
      about: {
        title: "Apa itu internet wireless?",
        text: "Internet wireless mengirim data lewat gelombang radio, tanpa kabel ke gedung Anda. Antena di atap atau tiang menerima sinyal dari pemancar terdekat, lalu koneksinya dibagikan ke dalam gedung.",
      },
      fits: [
        "Cabang yang belum terjangkau fiber",
        "Kantor sementara dan lokasi proyek",
        "Jalur cadangan saat kabel utama putus",
      ],
      benefits: [
        {
          title: "Pemasangan ringkas",
          text: "Pekerjaan utamanya ada di titik antena, bukan di sepanjang jalan.",
        },
        {
          title: "Mudah dipindah",
          text: "Perangkat bisa dibawa saat kantor atau proyek berpindah lokasi.",
        },
        {
          title: "Cocok sebagai cadangan",
          text: "Jalurnya terpisah dari kabel, jadi tidak ikut putus saat kabel terganggu.",
        },
        {
          title: "Cepat untuk kerja harian",
          text: "Cukup untuk rapat video, aplikasi cloud, dan unduhan besar. Kecepatannya mengikuti paket dan jarak ke pemancar.",
        },
        {
          title: "Bebas bergerak di area kantor",
          text: "Digabung dengan Wi-Fi, tim tetap tersambung di dalam ruangan dan di area luar yang terjangkau sinyal.",
        },
        {
          title: "Mudah diperluas",
          text: "Perangkat dan titik baru bisa ditambah saat kantor berkembang.",
        },
        {
          title: "Data dilindungi",
          text: "Koneksi memakai protokol keamanan untuk melindungi data yang lewat.",
        },
        {
          title: "Dukungan 24/7",
          text: "Tim kami bisa dihubungi kapan saja saat ada gangguan.",
        },
      ],
      prepare: [
        "Titik pasang antena di atap atau tiang",
        "Pandangan ke pemancar tanpa halangan gedung atau pohon",
      ],
      faq: [
        {
          q: "Apakah hujan memengaruhi koneksi?",
          a: "Hujan lebat bisa menurunkan kualitas sinyal. Besarnya bergantung pada jarak dan frekuensi yang dipakai, jadi kami cek dulu saat survei.",
        },
        {
          q: "Apa bedanya dengan Wi-Fi?",
          a: "Wi-Fi membagi koneksi di dalam gedung. Layanan wireless kami membawa koneksi internetnya sampai ke gedung.",
        },
      ],
      request: {
        button: checkLabel.id,
        title: "Cek wireless di lokasi Anda",
        text: "Beri tahu kami alamat atau nama daerahnya. Kami cek dulu apakah wireless cocok di sana, lalu kirim pilihan paket dan biayanya.",
      },
      missing: ["pilihan kecepatan", "jangkauan dari pemancar", "jaminan layanan (SLA)"],
    },
    "v-sat": {
      name: "V-SAT",
      brand: "GlobalLink",
      place: "Lokasi terpencil tanpa jaringan darat",
      tagline: "Satelit untuk lokasi terpencil",
      title: "Internet satelit untuk lokasi terpencil",
      intro:
        "V-SAT GlobalLink menyediakan koneksi tanpa kabel dan tanpa menara di sekitar. Bisa untuk satu lokasi atau banyak titik yang berjauhan.",
      about: {
        title: "Apa itu V-SAT?",
        text: "V-SAT adalah koneksi lewat satelit. Antena parabola kecil di lokasi Anda mengirim dan menerima data langsung dari satelit di orbit, untuk internet, pengiriman data, dan layanan telekomunikasi lain.",
      },
      fits: [
        "Tambang, perkebunan, dan proyek di daerah terpencil",
        "Cabang di pulau atau daerah tanpa jaringan darat",
        "Jalur cadangan yang terpisah dari jaringan darat",
      ],
      benefits: [
        {
          title: "Tidak bergantung jaringan darat",
          text: "Cukup listrik dan langit terbuka di lokasi pemasangan.",
        },
        {
          title: "Satu cara untuk banyak titik",
          text: "Lokasi yang berjauhan bisa memakai perangkat dan pengaturan yang sama.",
        },
        {
          title: "Titik baru mudah ditambah",
          text: "Setiap lokasi baru hanya perlu antenanya sendiri.",
        },
        {
          title: "Data terenkripsi",
          text: "Data dienkripsi saat dikirim, supaya tidak mudah dibaca pihak lain.",
        },
        {
          title: "Dukungan teknis 24/7",
          text: "Tim teknis kami bisa dihubungi kapan saja, termasuk untuk lokasi yang jauh dari kota.",
        },
      ],
      prepare: [
        "Ruang terbuka yang menghadap langit tanpa halangan",
        "Dudukan antena yang kokoh dan sumber listrik",
      ],
      faq: [
        {
          q: "Apakah V-SAT cocok untuk rapat video?",
          a: "Bisa, tetapi ada jeda yang lebih terasa dibanding fiber karena sinyal menempuh jarak ke satelit. Untuk email, aplikasi kantor, dan pemantauan lokasi, jeda ini jarang jadi masalah.",
        },
        {
          q: "Bagaimana saat hujan lebat?",
          a: "Sinyal bisa melemah sementara saat hujan sangat lebat, lalu pulih setelah hujan reda.",
        },
      ],
      request: {
        button: checkLabel.id,
        title: "Cek V-SAT di lokasi Anda",
        text: "Beri tahu kami alamat atau nama daerahnya. Kami cek dulu apakah V-SAT cocok di sana, lalu kirim pilihan paket dan biayanya.",
      },
      missing: ["satelit yang dipakai", "pilihan kecepatan", "jaminan layanan (SLA)"],
    },
    "smartconnect": {
      name: "Perangkat jaringan",
      brand: "SmartConnect Devices",
      tagline: "Router dan perangkat pintar untuk kantor",
      title: "Router dan perangkat pintar untuk kantor",
      intro:
        "Koneksi yang baik tetap terasa lambat kalau perangkat di dalam kantor tidak sesuai. SmartConnect Devices melengkapi jaringan Anda dari router sampai perangkat IoT.",
      fits: [
        "Kantor baru yang belum punya perangkat jaringan",
        "Gedung dengan sinyal Wi-Fi yang tidak merata",
        "Pemantauan ruangan, mesin, atau aset dari jauh",
      ],
      benefits: [
        {
          title: "Sesuai dengan koneksinya",
          text: "Perangkat dipilih menurut kecepatan dan jumlah pengguna.",
        },
        {
          title: "Satu pihak yang dihubungi",
          text: "Koneksi dan perangkat ditangani bersama, jadi masalah lebih cepat dilacak.",
        },
      ],
      prepare: ["Denah ruangan dan perkiraan jumlah pengguna", "Daftar perangkat yang sudah ada"],
      faq: [
        {
          q: "Apakah perangkat lama masih bisa dipakai?",
          a: "Sering kali bisa. Kirim merek dan tipenya, lalu kami bantu cek apakah masih memadai.",
        },
      ],
      request: {
        button: "Minta saran perangkat",
        title: "Ceritakan jaringan di kantor Anda",
        text: "Cukup gambaran ruangan, jumlah pengguna, dan perangkat yang sudah ada. Kami cek dulu apa yang masih memadai, lalu kirim pilihan perangkat dan biayanya.",
        need: {
          topic: "minta saran perangkat jaringan",
          label: "Kondisi jaringan Anda sekarang",
          placeholder: "Contoh: 2 lantai, 40 orang, Wi-Fi lemah di lantai atas",
        },
      },
      missing: ["daftar merek dan tipe perangkat", "garansi", "pilihan beli atau sewa"],
    },
    "securenet": {
      name: "Keamanan jaringan",
      brand: "SecureNet Solutions",
      tagline: "Mengatur siapa yang boleh masuk ke jaringan",
      title: "Atur siapa yang boleh masuk ke jaringan Anda",
      intro:
        "Setiap koneksi ke internet membuka jalan masuk. SecureNet Solutions membantu mengatur siapa dan apa saja yang boleh lewat.",
      fits: [
        "Kantor yang menyimpan data pelanggan",
        "Perusahaan dengan beberapa cabang yang saling terhubung",
        "Tim yang bekerja dari luar kantor",
      ],
      benefits: [
        {
          title: "Akses yang jelas",
          text: "Pengguna dan perangkat hanya bisa membuka yang mereka perlukan.",
        },
        {
          title: "Menyatu dengan koneksi",
          text: "Pengamanan disiapkan bersama jaringan, bukan ditambal belakangan.",
        },
      ],
      prepare: ["Gambaran aplikasi dan data yang perlu dilindungi", "Daftar cabang dan pengguna jarak jauh"],
      faq: [
        {
          q: "Apakah ini menjamin kami bebas serangan?",
          a: "Tidak ada layanan yang bisa menjamin itu. Tujuannya memperkecil celah dan mempercepat penanganan saat ada masalah.",
        },
      ],
      request: {
        button: "Minta saran keamanan",
        title: "Ceritakan yang perlu Anda lindungi",
        text: "Cukup gambaran aplikasi, data, dan jumlah cabang Anda. Kami pelajari dulu, lalu kirim pilihan pengamanan dan biayanya.",
        need: {
          topic: "minta saran keamanan jaringan",
          label: "Aplikasi dan data yang perlu dilindungi",
          placeholder: "Contoh: data pelanggan, 3 cabang, 10 orang bekerja dari rumah",
        },
      },
      missing: ["fitur yang termasuk", "cara pemantauan", "waktu penanganan"],
    },
  },
  groups: ["Koneksi internet", "Perangkat dan keamanan"],
  comparison: [
    {
      label: "Paling cocok untuk",
      values: [
        "Kantor pusat dan gedung dengan banyak pengguna",
        "Cabang yang belum terjangkau kabel, atau jalur cadangan",
        "Tambang, kebun, pulau, dan proyek terpencil",
      ],
    },
    {
      label: "Jalur sinyal",
      values: [
        "Kabel serat optik sampai ke gedung",
        "Radio dari pemancar terdekat",
        "Antena parabola ke satelit",
      ],
    },
    {
      label: "Jeda koneksi",
      values: ["Paling rendah", "Rendah", "Lebih tinggi karena jarak ke satelit"],
    },
    {
      label: "Saat hujan lebat",
      values: ["Tidak terpengaruh", "Bisa menurun", "Bisa melemah sementara"],
    },
    {
      label: "Yang perlu disiapkan",
      values: [
        "Izin menarik kabel ke gedung",
        "Titik antena tanpa halangan",
        "Ruang terbuka menghadap langit",
      ],
    },
  ],
}
