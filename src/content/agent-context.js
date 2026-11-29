export default {
  slug: 'panduan-agent-context-untuk-pemula',
  published: true,
  title: 'Jadi Orchestrator, Bukan Tukang Ketik: Panduan Agent Context untuk Pemula',
  description: 'Dari vibe-coding ke orchestrator: menulis konteks project, mengarahkan AI, dan menguji hasilnya. Panduan dari nol, lengkap dengan studi kasus web pelayanan desa.',
  date: '2026-11-29',
  tags: ['AI', 'Agent Context', 'Catatan belajar'],
  cover: {
    src: '/assets/articles/agent-context-workflow.webp',
    alt: 'Diagram workflow: tulis 5 dokumen, kerjakan 1 fitur, lalu uji. Jika sesuai, commit dan update docs sebelum fitur berikutnya. Jika tidak, jelaskan yang salah dan ulangi pengerjaan fitur.',
    caption: 'Putaran kerja orchestrator · 1 kali setup, lalu loop per fitur. Ilustrasi dari artikel Chris.',
    width: 1344,
    height: 516,
    fit: 'contain',
  },
  sections: [
    {
      id: 'kenalan-dulu',
      title: 'Kenalan dulu',
      paragraphs: [
        'Aku Chris, mahasiswa Fasilkom UPN "Veteran" Jawa Timur. Sampai hari ini aku sudah publish lebih dari 20 repository GitHub dan 3 project yang sudah deploy. Salah satunya web pelayanan publik untuk desa tempat aku mengabdi lewat program Abdi Desa.',
        'Yang mungkin bikin kamu kaget: aku nggak menulis satu baris kode pun di project-project itu. Semua kodenya ditulis AI. Tugasku adalah jadi orchestrator: menentukan apa yang dibangun, memberi AI konteks yang benar, lalu memeriksa hasilnya.',
        'Biar jujur dari awal: "nggak nulis kode" bukan berarti "nggak perlu mikir". Aku tetap harus paham apa yang dibangun, membaca hasil kerja AI, menguji, dan memutuskan kapan sesuatu salah. Artikel ini membahas cara kerja itu, langkah demi langkah, supaya kamu bisa mulai dari nol.',
      ],
    },
    {
      id: 'dari-vibe-coding-ke-orchestrator',
      title: 'Dari vibe-coding ke orchestrator',
      paragraphs: [
        'Aku mulai seperti kebanyakan orang: vibe-coding. Ketik "buatin aku web X" ke AI, copy hasilnya, jalankan, kalau error tempel error-nya lagi. Prinsipku waktu itu: bikin dulu, pahami belakangan.',
        'Cara ini enak buat project kecil. Masalahnya muncul begitu project makin besar: AI lupa keputusan kemarin, gaya kode berubah-ubah, dan fitur baru merusak fitur lama.',
        'Dari situ cara kerjaku berevolusi:',
      ],
      blocks: [
        {
          type: 'table',
          caption: 'Evolusi cara kerja dengan AI',
          headers: ['Tahap', 'Cara kerja', 'Kelemahan'],
          rows: [
            ['Vibe-coding', 'Prompt spontan, perbaiki sambil jalan', 'Hasil nggak konsisten, AI sering "lupa"'],
            ['Prompt engineering', 'Prompt disusun rapi: peran, tujuan, batasan, contoh', 'Konteks masih hilang tiap sesi baru'],
            ['Agent Context', 'Konteks ditulis jadi dokumen tetap di repo, dibaca AI setiap kali kerja', 'Butuh waktu di awal untuk menulis dokumen'],
          ],
        },
      ],
    },
    {
      id: 'kenapa-ai-butuh-konteks',
      title: 'Kenapa AI butuh konteks',
      paragraphs: [
        'AI coding agent itu pintar, tapi dia mulai dari nol di setiap sesi. Dia nggak tahu project-mu untuk siapa, warna brand-mu apa, atau kenapa kemarin kamu memilih database tertentu.',
        'Bayangkan kamu menyewa programmer freelance yang sangat jago, tapi ingatannya hilang setiap pagi. Kamu nggak akan menjelaskan ulang semuanya lewat chat tiap hari. Kamu akan menulis satu dokumen briefing yang dia baca setiap mulai kerja.',
        'Itulah ide Agent Context: konteks project ditulis sekali sebagai file di repo, lalu AI selalu membacanya dulu sebelum menulis kode. Hasilnya:',
      ],
      list: [
        'Keputusan nggak berubah-ubah antar sesi',
        'AI nggak mengarang fitur atau desain yang nggak kamu minta',
        'Anggota tim (manusia) juga bisa membaca dokumen yang sama',
      ],
    },
    {
      id: 'empat-dokumen-agent-context',
      title: 'Empat dokumen Agent Context',
      paragraphs: [
        'Aku memakai empat dokumen inti, ditambah satu file aturan untuk AI. Masing-masing menjawab satu pertanyaan:',
      ],
      blocks: [
        {
          type: 'table',
          caption: 'Empat dokumen inti dan satu file aturan',
          headers: ['File', 'Menjawab pertanyaan', 'Isi utama'],
          rows: [
            ['PRD.md', 'Apa yang dibangun dan untuk siapa?', 'Masalah, target pengguna, daftar fitur, prioritas, yang tidak dikerjakan'],
            ['DESIGN.md', 'Seperti apa tampilannya?', 'Warna, font, komponen UI, gaya visual, contoh referensi'],
            ['SPEC.md', 'Bagaimana cara kerjanya secara teknis?', 'Tech stack, skema database, alur data, aturan bisnis'],
            ['STRUCTURE.md', 'Di mana setiap file harus diletakkan?', 'Struktur folder, penamaan file, pembagian modul'],
            ['AGENT.md', 'Bagaimana AI harus bekerja?', 'Aturan wajib, larangan, urutan kerja, kapan harus bertanya'],
          ],
        },
        { type: 'paragraph', text: 'AGENT.md ini yang paling sering diremehkan pemula, padahal dia yang menjaga AI tetap disiplin. Contoh isinya kira-kira begini:' },
        {
          type: 'code',
          label: 'AGENT.md',
          text: '# AGENT.md\n\n## Wajib dibaca sebelum mulai\n- PRD.md, DESIGN.md, SPEC.md, STRUCTURE.md\n\n## Aturan\n- Jangan menambah fitur yang tidak ada di PRD.md\n- Jangan mengambil keputusan desain visual sendiri, tanya dulu\n- Ikuti struktur folder di STRUCTURE.md\n- Kerjakan satu fitur per sesi, lalu jelaskan apa yang diubah\n\n## Commit\n- Pakai format Conventional Commits (feat:, fix:, docs:)',
        },
        { type: 'paragraph', text: 'Nggak harus sempurna di awal. Dokumen ini akan terus kamu revisi seiring project berjalan.' },
      ],
    },
    {
      id: 'studi-kasus-web-pelayanan-desa',
      title: 'Studi kasus: web pelayanan desa',
      paragraphs: [
        'Di program Abdi Desa, aku jadi Tech Lead untuk tim web berisi tiga orang. Tugas kami: membangun web pelayanan publik untuk desa. Begini dokumen-dokumen tadi dipakai di project nyata.',
        'Sebelum satu baris kode pun ditulis, aku memimpin sesi desain bersama tim. Kami membahas siapa saja penggunanya dan apa perannya, tech stack, dan alur persetujuan layanan. Hasil sesi itu langsung dituangkan ke PRD.md, DESIGN.md, dan AGENT.md.',
        'Beberapa keputusan penting yang tercatat:',
      ],
      list: [
        'Tech stack (SPEC): Laravel + Livewire, MySQL, Redis, dan paket-paket Spatie.',
        'Alur persetujuan fleksibel (SPEC): alur approval berbasis data, jadi perangkat desa bisa mengubah urutan persetujuan sendiri tanpa memanggil developer. Jadi web-nya bisa ikut berubah mengikuti kebutuhan desa.',
        'Identitas visual (DESIGN): putih dan navy.',
        'Aturan keras (AGENT): AI wajib bertanya dulu sebelum mengambil keputusan desain visual apa pun.',
        'Alur kerja tim: GitHub Flow dengan Conventional Commits, supaya tiga orang bisa kerja paralel tanpa saling menimpa.',
      ],
      blocks: [
        { type: 'paragraph', text: 'Pelajaran terbesarku di sini: dokumen konteks bukan cuma untuk AI. Anggota tim baru cukup membaca PRD.md dan SPEC.md untuk paham project-nya, tanpa harus aku jelaskan ulang.' },
      ],
    },
    {
      id: 'saat-revisi-datang',
      title: 'Saat revisi datang',
      paragraphs: [
        'Setelah aplikasinya berjalan beberapa hari, aku mempresentasikan web ini dan dapat beberapa penolakan dan revisi. Masalah terbesar ada di alur persuratan: aku melewatkan tahap RT/RW yang seharusnya ada dalam birokrasi desa.',
        'Perbaikan ini menyentuh banyak bagian sekaligus: form, tampilan HP, backend, API, sampai hak akses admin. Kalau aku cuma bilang "tambahin upload dokumen", AI akan menebak sisanya. Jadi prompt-ku aku susun dalam tiga bagian: konteks, tujuan akhir, dan alur yang aku inginkan.',
        'Ini prompt asli yang aku kirim ke AI:',
      ],
      blocks: [
        {
          type: 'image',
          image: {
            src: '/assets/articles/agent-context-prompt.webp',
            alt: 'Screenshot prompt Chris tentang revisi persuratan desa: tahap RT/RW, unggahan KK dan KTP, tampilan HP, hak akses admin, serta keamanan database.',
            caption: 'Prompt asli revisi web pelayanan desa. Isi prompt tersedia sebagai teks di bawah.',
            width: 822,
            height: 614,
          },
        },
        {
          type: 'code',
          label: 'Transkrip prompt asli',
          text: 'Setelah beberapa hari saya jalankan aplikasinya, saya kemarin menjelaskan mengenai website ini dan mendapatkan beberapa penolakan serta revisi yang berasal dari saya. Birokrasi dalam alur persuratan yang saya buat terdapat beberapa miss, yaitu saya melakukan skip atau pelewatan terhadap RT RW yang seharusnya ketika saya melewatinya, ada konsekuensi atau tambahan yang diperlukan untuk mengatasi hal tersebut.\n\nAlurnya adalah ketika pengguna mengisi form, akan ada submission tambahan untuk pelayanan surat yaitu untuk mengumpulkan dokumen KK, KTP, dan Pengantar dari RT RW berupa scan. Kemudian saya ingin bagian "Siapkan dulu" jika berada di HP itu di paling atas, ini nantinya berhubungan dengan website yang akan saya develop tampilannya apakah dinamis atau statis. Apakah saat ini statis atau dinamis?\n\nSesuaikan juga pada backend, API, dan juga bagian admin untuk role-role terkait yang bisa melihat upload dari pengguna. Berkenaan dengan itu juga apakah database saat ini aman? apa case nya ketika data dari database sekarang terekspos? bukankah itu akan jadi hal yang rancu dan rawan dikarenakan publik atau peretas bisa mengetahui data yang terekspos.',
        },
        { type: 'paragraph', text: 'Kalau dibedah, isinya seperti ini:' },
        {
          type: 'table',
          caption: 'Tiga bagian prompt revisi',
          headers: ['Bagian', 'Isi prompt-ku'],
          rows: [
            ['Konteks', 'Web sudah jalan beberapa hari dan sudah dipresentasikan. Ada revisi karena alur persuratan melewatkan tahap RT/RW.'],
            ['Tujuan akhir', 'Alur persuratan mengikuti birokrasi desa yang sebenarnya, termasuk konsekuensi dari tahap RT/RW yang sempat terlewat.'],
            ['Alur yang diinginkan', 'Saat mengisi form, warga mengunggah scan KK, KTP, dan surat pengantar RT/RW. Di HP, bagian "Siapkan dulu" pindah ke paling atas. Backend, API, dan panel admin disesuaikan supaya hanya role terkait yang bisa melihat dokumen unggahan.'],
          ],
        },
        { type: 'paragraph', text: 'Aku juga menambahkan dua pertanyaan, bukan perintah:' },
        {
          type: 'list',
          items: [
            'Apakah tampilan bagian itu saat ini statis atau dinamis? Jawabannya menentukan cara aku mengembangkannya nanti.',
            'Apakah database saat ini aman? Bagaimana kalau datanya terekspos? Dokumen seperti KK dan KTP berbahaya kalau sampai bisa dilihat publik atau peretas.',
          ],
        },
        { type: 'paragraph', text: 'Dari sini aku belajar: tugas orchestrator bukan cuma menyuruh. Aku juga harus berani bertanya hal yang belum aku pahami, apalagi soal keamanan data warga. AI bisa menulis fitur upload dalam beberapa menit. Tapi pertanyaan "siapa yang boleh melihat file ini?" harus datang dari orang yang paham konteksnya.' },
      ],
    },
    {
      id: 'workflow-untuk-pemula',
      title: 'Workflow untuk pemula',
      paragraphs: [
        'Intinya: tulis konteks sekali, lalu kerjakan fitur satu per satu dalam putaran yang sama.',
        'Setup dokumen cuma sekali di awal. Setelah itu, setiap fitur diuji dulu: kalau belum sesuai, kembali ke AI dengan penjelasan yang salah apa; kalau sudah, commit lalu lanjut fitur berikutnya.',
      ],
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            { title: 'Ngobrol dulu, jangan langsung minta kode.', text: 'Ceritakan ide project-mu ke AI chat. Minta dia bertanya balik sampai idenya jelas: untuk siapa, masalahnya apa, fitur apa yang wajib ada.' },
            { title: 'Minta AI menyusun PRD.md.', text: 'Baca hasilnya. Coret fitur yang nggak perlu. Bagian "yang tidak dikerjakan" sama pentingnya dengan daftar fitur.' },
            { title: 'Susun DESIGN.md.', text: 'Tentukan warna, font, dan gaya. Kalau bingung, kumpulkan 2–3 screenshot web yang kamu suka sebagai referensi.' },
            { title: 'Susun SPEC.md dan STRUCTURE.md.', text: 'Minta AI mengusulkan tech stack beserta alasannya. Kalau ada istilah yang belum paham, tanyakan sampai paham. Ini bagian "belajar belakangan" yang nggak boleh di-skip.' },
            { title: 'Tulis AGENT.md.', text: 'Isi aturan main untuk AI, seperti contoh di atas.' },
            { title: 'Taruh semua file di root repo.', text: 'Buka coding agent (misalnya Claude Code) dan minta dia membaca semua dokumen dulu sebelum mengerjakan apa pun.' },
            { title: 'Kerjakan satu fitur per sesi.', text: 'Prompt-nya singkat saja, misalnya "Kerjakan fitur login sesuai PRD.md bagian 3". Konteks lainnya sudah ada di dokumen.' },
            { title: 'Review, jalankan, uji.', text: 'Baca ringkasan perubahan dari AI, jalankan aplikasinya, coba fitur itu sendiri. Kalau salah, jelaskan bedanya hasil dengan yang kamu mau.' },
            { title: 'Commit, lalu update dokumen.', text: 'Kalau ada keputusan baru, tulis di dokumen yang sesuai. Lalu kembali ke langkah 7 untuk fitur berikutnya.' },
          ],
        },
      ],
    },
    {
      id: 'kesalahan-yang-sering-terjadi',
      title: 'Kesalahan yang sering terjadi',
      blocks: [
        {
          type: 'table',
          caption: 'Kesalahan, akibat, dan cara memperbaikinya',
          headers: ['Kesalahan', 'Akibatnya', 'Solusinya'],
          rows: [
            ['Minta satu aplikasi utuh dalam satu prompt', 'Kode berantakan, susah dicari error-nya', 'Pecah jadi fitur kecil, satu per sesi'],
            ['Dokumen ditulis sekali lalu dilupakan', 'AI mengikuti keputusan yang sudah basi', 'Update dokumen setiap ada keputusan baru'],
            ['Langsung terima hasil tanpa dicoba', 'Bug numpuk dan baru ketahuan belakangan', 'Jalankan dan uji setiap fitur sebelum commit'],
            ['Membiarkan AI memilih desain sendiri', 'Tampilan generik dan nggak konsisten', 'Tulis DESIGN.md dan larang AI memutuskan visual sendiri'],
            ['Nggak pakai Git', 'Satu perubahan salah bisa menghapus progres berhari-hari', 'Commit kecil dan sering, supaya gampang balik ke versi sebelumnya'],
            ['Nggak mau paham sama sekali', 'Kamu nggak bisa menilai apakah AI benar atau salah', 'Tanyakan setiap konsep yang muncul sampai kamu bisa menjelaskannya ulang'],
          ],
        },
        { type: 'paragraph', text: 'Baris terakhir itu yang paling penting. Orchestrator yang baik nggak harus bisa menulis kodenya, tapi harus bisa menilai hasilnya.' },
      ],
    },
    {
      id: 'penutup',
      title: 'Penutup',
      paragraphs: [
        'AI sudah bisa menulis kode. Yang masih jarang adalah orang yang bisa mengarahkan AI dengan jelas: tahu apa yang mau dibangun, menuliskannya dengan rapi, dan berani bilang "ini salah".',
        'Kalau kamu baru mulai, coba ini minggu ini: pilih satu ide kecil, tulis PRD.md satu halaman, lalu bangun satu fitur dengan cara di atas. Kamu akan langsung merasakan bedanya dibanding vibe-coding biasa.',
        'Punya pertanyaan atau mau berbagi hasil? Hubungi aku lewat Instagram atau LinkedIn atau lihat project-project-ku di GitHub.',
      ],
    },
  ],
  references: [],
};
