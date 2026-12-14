/* ============================================================
   DATA BLOG SI POCI BERTASBIH
   ------------------------------------------------------------
   Cara menulis:
   1. Salin satu objek di bawah, tempel di paling atas daftar.
   2. Ganti id (huruf kecil, tanpa spasi), title, date, dan isinya.
   3. Simpan. Halaman blog akan otomatis memperbarui.

   Jenis konten (type):
   - "tips"  : artikel tips, punya body panjang
   - "micro" : catatan singkat, 1-3 paragraf
   - "video" : video pendek 30-60 detik (letakkan file di asset/video/)
   ============================================================ */

window.POCI_POSTS = [
  /* ---------------- TIPS ---------------- */
  {
    id: 'tes-hiv-tanpa-takut',
    type: 'tips',
    title: 'Tes HIV tanpa rasa takut: apa yang sebenarnya terjadi di ruang konseling',
    excerpt: 'Banyak orang menunda tes karena membayangkan hasil terburuk. Padahal prosesnya singkat, rahasia, dan selalu didampingi konselor.',
    date: '2026-12-12',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Tes HIV', 'Konseling'],
    cover: 'a',
    featured: true,
    body: `
      <p>Rasa takut sebelum tes HIV itu wajar. Yang perlu diketahui: tes HIV bukan ujian moral, melainkan pemeriksaan kesehatan biasa — sama seperti cek tekanan darah atau gula darah. Hasilnya rahasia, dan kamu tidak akan dihakimi.</p>

      <h2>Sebelum tes: sesi konseling singkat</h2>
      <p>Konselor akan menjelaskan apa itu HIV, bagaimana penularannya, dan mengapa tes ini penting untukmu. Kamu juga bisa bertanya apa saja, termasuk hal yang terasa memalukan. Tidak ada pertanyaan yang dianggap bodoh.</p>
      <p>Tujuan sesi ini bukan menilai perilaku, tetapi membantumu memahami risiko dan memutuskan dengan sadar.</p>

      <h2>Saat tes: hanya butuh beberapa menit</h2>
      <p>Tes cepat (rapid test) menggunakan sedikit sampel darah dari ujung jari. Hasil umumnya bisa dibaca dalam 15–30 menit. Prosedurnya sederhana dan tidak menyakitkan seperti yang dibayangkan banyak orang.</p>

      <h2>Setelah tes: hasil dan langkah berikutnya</h2>
      <ul>
        <li><strong>Non-reaktif:</strong> kamu akan mendapat penjelasan tentang cara menjaga diri dan kapan sebaiknya tes ulang bila ada risiko baru.</li>
        <li><strong>Reaktif:</strong> perlu pemeriksaan lanjutan untuk memastikan. Bila terkonfirmasi, kamu akan dirujuk ke layanan pengobatan ARV dan didampingi.</li>
        <li><strong>Selalu ada pendampingan:</strong> kamu tidak diminta menghadapi hasilnya sendirian.</li>
      </ul>

      <blockquote>Makin cepat diketahui, makin cepat ditangani. Dan dengan terapi yang teratur, orang dengan HIV bisa hidup sehat dan produktif.</blockquote>

      <h2>Yang perlu diingat tentang kerahasiaan</h2>
      <p>Hasil tes adalah informasi pribadi. Petugas kesehatan terikat kewajiban menjaga kerahasiaan. Di layanan kami, status tidak pernah dibagikan ke keluarga, sekolah, atau tempat kerja tanpa persetujuanmu.</p>

      <p>Kalau masih ragu, datang saja dulu untuk bertanya. Tidak ada kewajiban langsung melakukan tes di kunjungan pertama.</p>
    `
  },
  {
    id: 'patuh-arv-tanpa-putus',
    type: 'tips',
    title: 'Patuh terapi ARV: kebiasaan kecil yang menjaga virus tetap tak terdeteksi',
    excerpt: 'ARV bekerja paling baik saat diminum rutin. Ini empat kebiasaan sederhana yang membantu agar terapi tidak terputus.',
    date: '2026-12-05',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Terapi', 'ODHIV'],
    cover: 'd',
    body: `
      <p>Obat antiretroviral (ARV) menekan jumlah virus di dalam tubuh. Ketika diminum teratur, jumlah virus bisa turun sampai tidak terdeteksi. Pada kondisi itu, HIV tidak menular melalui hubungan seksual — inilah yang dikenal sebagai <strong>U=U (Undetectable = Untransmittable)</strong>.</p>

      <p>Masalahnya, kepatuhan minum obat mudah terganggu oleh rutinitas, rasa bosan, atau efek samping. Beberapa kebiasaan berikut bisa membantu.</p>

      <h2>1. Tempelkan pada rutinitas yang sudah ada</h2>
      <p>Minum obat setelah menyikat gigi pagi, misalnya, lebih mudah diingat daripada mengandalkan ingatan semata. Kebiasaan baru paling kuat ketika menempel pada kebiasaan lama.</p>

      <h2>2. Siapkan dosis cadangan</h2>
      <p>Simpan satu dosis tambahan di tas atau di tempat kerja. Ini mengurangi risiko melewatkan obat saat sedang di luar rumah atau pulang terlambat.</p>

      <h2>3. Catat dan pasang pengingat</h2>
      <p>Alarm ponsel, kalender, atau buku catatan kecil semuanya bisa dipakai. Yang penting: catatan jujur, bukan catatan yang “bagus”. Kalau terlewat, catat apa adanya agar bisa didiskusikan dengan pendamping.</p>

      <h2>4. Jangan berhenti sendiri</h2>
      <p>Efek samping atau jadwal yang terasa berat adalah hal biasa. Sampaikan kepada petugas atau pendamping — biasanya ada penyesuaian yang bisa dilakukan. Menghentikan obat tanpa arahan bisa membuat virus kembali aktif dan memicu resistensi.</p>

      <blockquote>Terapi bukan lomba sempurna. Yang penting adalah konsisten, jujur saat terlewat, dan segera kembali ke jalur.</blockquote>

      <p>Punya pertanyaan tentang terapi? Hubungi pendamping di Puskesmas Masbagik Baru. Percakapanmu kami jaga.</p>
    `
  },
  {
    id: 'bicara-hiv-dengan-remaja',
    type: 'tips',
    title: 'Membuka percakapan HIV dengan remaja tanpa menakut-nakuti',
    excerpt: 'Remaja butuh informasi yang jujur, bukan ceramah. Beberapa cara memulai percakapan yang terasa aman bagi mereka.',
    date: '2026-11-28',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Remaja', 'Edukasi'],
    cover: 'b',
    body: `
      <p>Banyak orang tua dan guru menunda membahas HIV karena khawatir salah bicara. Padahal remaja justru sedang mencari jawaban, dan jika tidak mendapatkannya dari orang dewasa yang dipercaya, mereka akan mencarinya di tempat lain — belum tentu akurat.</p>

      <h2>Mulai dari pertanyaan, bukan ceramah</h2>
      <p>Coba bertanya: “Apa yang kamu dengar tentang HIV di sekolah?” atau “Menurutmu, kenapa orang takut tes HIV?” Jawaban mereka memberi petunjuk tentang apa yang sudah dipahami dan apa yang masih keliru.</p>

      <h2>Gunakan bahasa sehari-hari</h2>
      <p>Istilah medis bisa membuat percakapan terasa seperti pelajaran. Sebut saja apa adanya dengan bahasa yang sopan dan jelas. Jika tidak tahu jawabannya, katakan tidak tahu dan cari bersama.</p>

      <h2>Pisahkan penyakit dari penilaian moral</h2>
      <p>HIV adalah kondisi kesehatan, bukan tanda “orang baik” atau “orang buruk”. Kalimat seperti “jangan sampai kamu kena” terdengar seperti ancaman. Lebih baik: “Kita semua bisa mengambil langkah untuk menjaga kesehatan.”</p>

      <h2>Tekankan tes dan privasi</h2>
      <ul>
        <li>Tes HIV tersedia di Puskesmas dan hasilnya rahasia.</li>
        <li>Tidak perlu merasa sudah berbuat salah untuk memeriksa kesehatan.</li>
        <li>Bila butuh teman bicara, mereka bisa datang ke layanan tanpa dihakimi.</li>
      </ul>

      <blockquote>Remaja lebih cenderung bertanya ketika merasa aman, bukan ketika merasa diancam.</blockquote>

      <p>Butuh materi edukasi untuk sekolah atau organisasi kepemudaan? Tim kami bisa diundang untuk sesi “Ngobrol Bareng Poci”.</p>
    `
  },

  /* ---------------- MICRO BLOG ---------------- */
  {
    id: 'hiv-tidak-menular-lewat',
    type: 'micro',
    title: 'HIV tidak menular lewat…',
    excerpt: 'Jabat tangan? Tidak. Berbagi makanan? Tidak. Berenang bersama? Tidak.',
    date: '2026-12-11',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Mitos', 'Stigma'],
    body: `
      <p>HIV tidak menular lewat jabat tangan, pelukan, berbagi makanan dan alat makan, toilet bersama, kolam renang, atau gigitan nyamuk.</p>
      <p>Yang perlu diwaspadai adalah hubungan seks tanpa pengaman, penggunaan alat suntik bergantian, transfusi darah yang tidak terskrining, serta penularan dari ibu ke anak selama kehamilan, persalinan, atau menyusui.</p>
      <p>Menjauhi orang dengan HIV tidak melindungimu. Informasi yang benar dan tes yang rahasia — itu yang melindungi.</p>
    `
  },
  {
    id: 'uu-satu-paragraf',
    type: 'micro',
    title: 'U=U, dijelaskan dalam satu paragraf',
    excerpt: 'Undetectable = Untransmittable. Virus yang tak terdeteksi tidak menular secara seksual.',
    date: '2026-12-08',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Terapi', 'U=U'],
    body: `
      <p>Ketika terapi ARV dijalankan teratur dan jumlah virus dalam tubuh turun hingga tidak terdeteksi, HIV tidak dapat menular melalui hubungan seksual. Kondisi ini disebut U=U: <em>Undetectable = Untransmittable</em>. Karena itu, terapi bukan hanya melindungi diri sendiri, tetapi juga pasangan. Kabar baiknya: U=U bisa dicapai oleh siapa saja yang konsisten berobat dan memeriksa viral load secara berkala.</p>
    `
  },
  {
    id: 'satu-pertanyaan-hari-ini',
    type: 'micro',
    title: 'Satu pertanyaan untuk hari ini',
    excerpt: 'Kapan terakhir kali kamu memeriksa kesehatanmu — bukan karena sakit, tapi karena peduli?',
    date: '2026-12-02',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Refleksi', 'Tes HIV'],
    body: `
      <p>Kesehatan reproduksi dan status HIV sering kita abaikan karena merasa “tidak mungkin”. Padahal banyak orang hidup dengan HIV tanpa gejala selama bertahun-tahun.</p>
      <p>Memeriksa bukan tanda curiga pada diri sendiri. Itu bentuk tanggung jawab yang tenang. Layanan tes di Puskesmas terbuka, rahasia, dan tanpa penghakiman.</p>
    `
  },

  /* ---------------- VIDEO PENDEK (30-60 detik) ---------------- */
  {
    id: 'video-apa-itu-uu',
    type: 'video',
    title: 'Apa itu U=U?',
    excerpt: 'Penjelasan singkat mengapa virus yang tak terdeteksi tidak menular secara seksual.',
    date: '2026-12-09',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Terapi', 'U=U'],
    cover: 'd',
    duration: 45,
    body: `
      <p>U=U adalah singkatan dari <strong>Undetectable = Untransmittable</strong>. Ketika terapi ARV dijalankan teratur dan jumlah virus dalam tubuh turun sampai tidak terdeteksi, HIV tidak menular melalui hubungan seksual.</p>
      <ul>
        <li>Virus yang tak terdeteksi bukan berarti hilang sepenuhnya dari tubuh.</li>
        <li>Status ini dicapai lewat kepatuhan minum obat dan pemeriksaan viral load berkala.</li>
        <li>U=U mengurangi kekhawatiran menularkan HIV ke pasangan.</li>
      </ul>
      <p>Karena itu, terapi bukan hanya soal kesehatan diri sendiri — ia juga bentuk perlindungan bagi orang yang kita cintai.</p>
    `,
    src: 'asset/video/apa-itu-uu.mp4'
  },
  {
    id: 'video-pakai-kondom',
    type: 'video',
    title: 'Cara memakai kondom dengan benar',
    excerpt: 'Langkah sederhana yang sering terlewat — dan membuat perlindungan jadi tidak optimal.',
    date: '2026-12-04',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Pencegahan'],
    cover: 'b',
    duration: 58,
    body: `
      <p>Perlindungan yang optimal bergantung pada detail. Beberapa langkah yang sering terlewat:</p>
      <ul>
        <li>Periksa tanggal kedaluwarsa dan pastikan kemasan masih utuh.</li>
        <li>Buka kemasan dengan hati-hati, jangan memakai gigi atau kuku.</li>
        <li>Pencet ujung kondom untuk membuang udara sebelum dipasang.</li>
        <li>Gunakan pelumas berbahan dasar air, bukan minyak atau body lotion.</li>
        <li>Pegang pangkal kondom saat melepas, lalu buang — jangan dipakai ulang.</li>
      </ul>
      <p>Kondom juga satu-satunya cara yang melindungi dari HIV sekaligus infeksi menular seksual lainnya dan kehamilan yang tidak direncanakan.</p>
    `,
    src: 'asset/video/pakai-kondom.mp4'
  },
  {
    id: 'video-privasi',
    type: 'video',
    title: 'Menjaga privasi status HIV',
    excerpt: 'Siapa yang berhak tahu, dan bagaimana menjaga informasi pribadi tetap aman.',
    date: '2026-11-30',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Privasi', 'Hak'],
    cover: 'a',
    duration: 38,
    body: `
      <p>Status HIV adalah informasi pribadi yang dilindungi. Beberapa hal yang perlu diingat:</p>
      <ul>
        <li>Hasil tes hanya boleh dibuka oleh petugas yang berwenang menangani layanan.</li>
        <li>Kamu berhak menentukan siapa yang perlu tahu — termasuk keluarga sendiri.</li>
        <li>Layanan kesehatan tidak boleh membuka status tanpa persetujuanmu.</li>
      </ul>
      <p>Bila ada pihak yang membocorkan status tanpa izin, kamu berhak meminta bantuan pendampingan dan perlindungan hukum.</p>
    `,
    src: 'asset/video/jaga-privasi.mp4'
  },
  {
    id: 'video-stigma-poci',
    type: 'video',
    title: 'Ngobrol bareng Poci: stigma di sekitar kita',
    excerpt: 'Percakapan singkat tentang kalimat-kalimat yang tanpa sadar melukai orang dengan HIV.',
    date: '2026-11-25',
    author: 'Tim VCT Masbagik Baru',
    tags: ['Stigma', 'Komunitas'],
    cover: 'e',
    duration: 60,
    body: `
      <p>Stigma sering muncul dalam kalimat sehari-hari: “jangan dekat-dekat”, “itu kan penyakit orang…”, atau lelucon yang terasa lucu bagi sebagian orang. Dalam video ini, tim POCI membahas bagaimana kalimat sederhana bisa membuat orang dengan HIV menjauh dari layanan.</p>
      <p>Ngobrol Bareng Poci adalah ruang diskusi santai — seperti minum teh bersama — untuk membongkar mitos tanpa rasa takut.</p>
    `,
    src: 'asset/video/stigma-poci.mp4'
  }
];
