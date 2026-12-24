(function () {
  "use strict";

  var LS_KEY = "portfolio-lang";

  var I18N = {
    /* ============ ŠARED ============ */
    cta: { en: "Get In Touch", id: "Hubungi Saya" },

    /* ============ INDEX ============ */
    "idx.logo": { en: "Portfolio", id: "Portofolio" },
    "idx.status": { en: "Available", id: "Tersedia" },
    "idx.word.home": { en: "HOME", id: "BERANDA" },
    "idx.sub.home": {
      en: "Discover my journey",
      id: "Temukan perjalanan saya",
    },
    "idx.word.about": { en: "ABOUT", id: "TENTANG" },
    "idx.sub.about": {
      en: "Who I am &amp; what I do",
      id: "Siapa saya &amp; apa yang saya kerjakan",
    },
    "idx.word.projects": { en: "PROJECTS", id: "PROYEK" },
    "idx.sub.projects": {
      en: "Featured works &amp; case studies",
      id: "Karya unggulan &amp; studi kasus",
    },
    "idx.word.skills": { en: "SKILLS", id: "KEAHLIAN" },
    "idx.sub.skills": {
      en: "Technologies &amp; expertise",
      id: "Teknologi &amp; keahlian",
    },
    "idx.word.contact": { en: "CONTACT", id: "KONTAK" },
    "idx.sub.contact": { en: "Let's work together", id: "Ayo bekerja sama" },
    "idx.tv.sticky": {
      en: "Focus<br>Build<br>Impact",
      id: "Fokus<br>Bekerja<br>Berdampak",
    },
    "idx.tv.polaroid": { en: "Keep Building", id: "Terus Berkembang" },
    "idx.tv.progress": {
      en: "Progress &gt; Perfection",
      id: "Progres &gt; Kesempurnaan",
    },
    "idx.tv.hint": {
      en: "📺 replace images/tv_profile.jpg with your photo",
      id: "📺 ganti images/tv_profile.jpg dengan foto kamu",
    },
    "idx.bottom.nav": { en: "Navigate the menu", id: "Navigasi menu" },

    /* ============ HOME ============ */
    "home.greeting": { en: "Hello, I'm", id: "Halo, Saya" },
    "home.role.label": { en: "I'm a&nbsp;", id: "Saya seorang&nbsp;" },
    "home.desc": {
      en: 'I design and build <span class="hl">reliable, scalable web applications</span> with a strong focus on backend systems — APIs, databases, and clean server-side logic that powers modern user experiences.',
      id: 'Saya merancang dan membangun <span class="hl">aplikasi web yang andal dan dapat diskalakan</span> dengan fokus pada sistem backend — API, database, dan logika sisi server yang bersih untuk pengalaman pengguna modern.',
    },
    "home.stat.projects": { en: "Projects", id: "Proyek" },
    "home.stat.semester": { en: "Semester", id: "Semester" },
    "home.stat.tech": { en: "Technologies", id: "Teknologi" },
    "home.btn.work": { en: "View My Work", id: "Lihat Karyaku" },
    "home.sticker": {
      en: "Open to Opportunities",
      id: "Terbuka untuk Peluang",
    },
    "home.available": {
      en: "Available for work",
      id: "Tersedia untuk bekerja",
    },

    /* ============ ABOUT ============ */
    "abt.label": { en: "02 — About", id: "02 — Tentang" },
    "abt.title": { en: "WHO<br>I AM.", id: "SIAPA<br>SAYA." },
    "abt.stat.built": { en: "Projects Built", id: "Proyek Dibuat" },
    "abt.stat.semester": { en: "Semester", id: "Semester" },
    "abt.stat.tech": { en: "Technologies", id: "Teknologi" },
    "abt.stat.passion": { en: "Passion %", id: "Semangat %" },
    "abt.story": { en: "My Story", id: "Kisahku" },
    "abt.p1": {
      en: 'I\'m a <span class="hl">semester 5 student at Politeknik IDN Bogor</span> with a deep passion for web development and backend engineering. My journey in programming started with curiosity — I wanted to understand how web apps work under the hood.',
      id: 'Saya seorang <span class="hl">mahasiswa semester 5 di Politeknik IDN Bogor</span> dengan minat mendalam pada pengembangan web dan rekayasa backend. Perjalanan saya di dunia pemrograman dimulai dari rasa penasaran — saya ingin memahami cara kerja aplikasi web secara mendalam.',
    },
    "abt.p2": {
      en: 'Throughout my <span class="hl">academic journey</span>, I\'ve been building personal projects, exploring modern web technologies, and applying them in real-world scenarios. I enjoy crafting structured, efficient applications and constantly improving my backend systems knowledge.',
      id: 'Sepanjang <span class="hl">perjalanan akademis</span> saya, saya terus membangun proyek pribadi, mengeksplorasi teknologi web modern, dan menerapkannya dalam skenario nyata. Saya menikmati merancang aplikasi yang terstruktur dan efisien serta terus meningkatkan pengetahuan sistem backend saya.',
    },
    "abt.p3": {
      en: 'Being a <span class="hl">student developer</span> means constantly learning, experimenting, and growing. Every project sharpens my skills and prepares me for a professional career in tech.',
      id: 'Menjadi <span class="hl">pengembang yang masih berstatus mahasiswa</span> berarti selalu belajar, bereksperimen, dan berkembang. Setiap proyek mengasah keterampilan saya dan mempersiapkan saya untuk karier profesional di bidang teknologi.',
    },
    "abt.what": { en: "What I Do", id: "Apa yang Saya Kerjakan" },
    "abt.w1": {
      en: 'I specialize in building <span class="hl">modern and responsive web applications</span> with a strong emphasis on backend development. I work with APIs, databases, and server-side logic to create applications that are reliable, secure, and scalable.',
      id: 'Saya fokus membangun <span class="hl">aplikasi web modern dan responsif</span> dengan penekanan kuat pada pengembangan backend. Saya bekerja dengan API, database, dan logika sisi server untuk menciptakan aplikasi yang andal, aman, dan dapat diskalakan.',
    },
    "abt.w2": {
      en: 'Alongside backend work, I pay close attention to user experience — ensuring every interface is clean, intuitive, and functional. I bridge the gap between <span class="hl">technical implementation and practical user needs</span>.',
      id: 'Di samping pekerjaan backend, saya sangat memperhatikan pengalaman pengguna — memastikan setiap antarmuka bersih, intuitif, dan fungsional. Saya menjembatani kesenjangan antara <span class="hl">implementasi teknis dan kebutuhan praktis pengguna</span>.',
    },
    "abt.degree": {
      en: "Bachelor of Informatics Engineering",
      id: "Sarjana Teknik Informatika",
    },
    "abt.tl.campus": {
      en: "Building several campus assignment projects",
      id: "Membuat beberapa project tugas kampus",
    },
    "abt.facts": { en: "Quick Facts", id: "Fakta Singkat" },
    "abt.facts.location": { en: "Location", id: "Lokasi" },
    "abt.facts.location.val": { en: "Balikpapan, Indonesia", id: "Balikpapan, Indonesia" },
    "abt.facts.study": { en: "Currently Studying", id: "Sedang Menempuh" },
    "abt.facts.study.val": { en: "Informatics Engineering, S5", id: "Teknik Informatika, S5" },
    "abt.facts.focus": { en: "Main Focus", id: "Fokus Utama" },
    "abt.facts.focus.val": { en: "Backend & Web Apps", id: "Backend & Aplikasi Web" },
    "abt.facts.stack": { en: "Favorite Stack", id: "Stack Favorit" },
    "abt.facts.stack.val": { en: "Laravel · MySQL · Tailwind", id: "Laravel · MySQL · Tailwind" },
    "abt.tools": { en: "Tech I Use", id: "Teknologi yang Saya Gunakan" },
    "abt.tool.laravel": { en: "Laravel", id: "Laravel" },
    "abt.tool.php": { en: "PHP", id: "PHP" },
    "abt.tool.js": { en: "JavaScript", id: "JavaScript" },
    "abt.tool.tailwind": { en: "Tailwind CSS", id: "Tailwind CSS" },
    "abt.tool.mysql": { en: "MySQL", id: "MySQL" },
    "abt.tool.flutter": { en: "Flutter", id: "Flutter" },
    "abt.tool.git": { en: "Git & GitHub", id: "Git & GitHub" },
    "abt.tool.api": { en: "REST APIs", id: "REST API" },

    "abt.tl.bmdiesel": {
      en: "BmDiesel",
      id: "BmDiesel",
    },
    "abt.tl.bmdiesel.desc": {
      en: "Built a service management system for diesel repair workshops with a customer portal, phase tracking, payments, and reports.",
      id: "Membangun sistem manajemen servis untuk bengkel perbaikan mesin diesel dengan portal pelanggan, pelacakan fase, pembayaran, dan laporan.",
    },
    "abt.tl.muslim": {
      en: "Muslim Apps",
      id: "Muslim Apps",
    },
    "abt.tl.muslim.desc": {
      en: "Built a comprehensive Islamic application with Flutter and Laravel, delivering prayer times, Quran readings, and daily duas.",
      id: "Membangun aplikasi Islam komprehensif dengan Flutter dan Laravel, menyediakan jadwal salat, bacaan Al-Qur'an, dan doa harian.",
    },
    "abt.tl.weather": {
      en: "Weather Dashboard",
      id: "Weather Dashboard",
    },
    "abt.tl.weather.desc": {
      en: "Created a real-time weather app with dynamic visualizations, forecasts, and location-based updates using external APIs.",
      id: "Membuat aplikasi cuaca real-time dengan visualisasi dinamis, prakiraan, dan pembaruan berbasis lokasi menggunakan API eksternal.",
    },
    "abt.tl.gb": {
      en: "Penjelajah Hijau",
      id: "Penjelajah Hijau",
    },
    "abt.tl.gb.desc": {
      en: "Built an interactive web-based learning game for elementary IPAS on plant reproduction with adventure maps, games, and quizzes.",
      id: "Membangun game pembelajaran web interaktif untuk IPAS SD tentang perkembangbiakan tumbuhan dengan peta petualangan, game, dan kuis.",
    },
    "abt.tl.aquatrack": {
      en: "AquaTrack",
      id: "AquaTrack",
    },
    "abt.tl.aquatrack.desc": {
      en: "Developed a smart mobile hydration tracking app with Flutter, personalized goals, reminders, and progress analytics.",
      id: "Mengembangkan aplikasi mobile pelacakan hidrasi cerdas dengan Flutter, target personal, pengingat, dan analitik progres.",
    },
    "abt.tl.flowly": {
      en: "Flowly",
      id: "Flowly",
    },
    "abt.tl.flowly.desc": {
      en: "Built an all-in-one productivity dashboard with Laravel combining tasks, projects, calendar, finance, and a focus timer.",
      id: "Membangun dashboard produktivitas all-in-one dengan Laravel menggabungkan tugas, proyek, kalender, keuangan, dan focus timer.",
    },
    "abt.tl.mono": {
      en: "Game Monopoli",
      id: "Game Monopoli",
    },
    "abt.tl.mono.desc": {
      en: "Recreated the classic monopoly board game in the browser with a full economy system, property trading, and multiplayer turns.",
      id: "Membuat ulang game papan monopoli klasik di browser dengan sistem ekonomi lengkap, jual beli properti, dan giliran multiplayer.",
    },
    "abt.tl.yayasan": {
      en: "Yayasan Mufid",
      id: "Yayasan Mufid",
    },
    "abt.tl.yayasan.desc": {
      en: "Developed a website to support the foundation’s needs and improve information accessibility.",
      id: "Mengembangkan website untuk mendukung kebutuhan yayasan dan meningkatkan aksesibilitas informasi.",
    },

    /* ============ PROJECTS ============ */
    "prj.label": { en: "03 — Projects", id: "03 — Proyek" },
    "prj.title": { en: "MY WORK.", id: "KARYAKU." },
    "prj.tag1": { en: "Project 01", id: "Proyek 01" },
    "prj.tag2": { en: "Project 02", id: "Proyek 02" },
    "prj.tag3": { en: "Project 03", id: "Proyek 03" },
    "prj.tag4": { en: "Project 04", id: "Proyek 04" },
    "prj.tag5": { en: "Project 05", id: "Proyek 05" },
    "prj.tag6": { en: "Project 06", id: "Proyek 06" },
    "prj.tag7": { en: "Project 07", id: "Proyek 07" },
    "prj.tag8": { en: "Project 08", id: "Proyek 08" },
    "prj.n2": { en: "02 — Web App", id: "02 — Aplikasi Web" },
    "prj.n3": { en: "03 — Web App", id: "03 — Aplikasi Web" },
    "prj.n4": { en: "04 — Game", id: "04 — Game" },
    "prj.n5": { en: "05 — Web App", id: "05 — Aplikasi Web" },
    "prj.n6": { en: "06 — Mobile App", id: "06 — Aplikasi Mobile" },
    "prj.n7": { en: "07 — Web App", id: "07 — Aplikasi Web" },
    "prj.n8": { en: "08 — Game", id: "08 — Game" },
    "prj.d1": {
      en: "Comprehensive Islamic application offering prayer times, salat times, Quran readings, articles and daily duas.",
      id: "Aplikasi Islam komprehensif dengan jadwal shalat, waktu salat, bacaan Al-Qur'an, artikel, dan doa harian.",
    },
    "prj.d2": {
      en: "Real-time weather app with beautiful visualizations, forecasts, and location-based updates using external APIs.",
      id: "Aplikasi cuaca real-time dengan visualisasi indah, prakiraan cuaca, dan pembaruan berbasis lokasi menggunakan API eksternal.",
    },
    "prj.d3": {
      en: "Service management system for diesel engine repair workshops with a customer portal, phase tracking, payment verification, invoices, and reports.",
      id: "Sistem manajemen servis untuk bengkel perbaikan mesin diesel dengan portal pelanggan, pelacakan fase, verifikasi pembayaran, invoice, dan laporan.",
    },
    "prj.d4": {
      en: "Interactive web-based learning app \"Penjelajah Hijau\" for elementary IPAS on plant reproduction, with an adventure map, mini-games, and quizzes.",
      id: "Aplikasi pembelajaran web interaktif \"Penjelajah Hijau\" untuk IPAS SD tentang perkembangbiakan tumbuhan, dengan peta petualangan, mini-game, dan kuis.",
    },
    "prj.d5": {
      en: "Official website for Yayasan Mufid to present programs and news while improving information accessibility for visitors.",
      id: "Website resmi Yayasan Mufid untuk menampilkan program dan berita sekaligus meningkatkan aksesibilitas informasi bagi pengunjung.",
    },
    "prj.d6": {
      en: "Smart water reminder app that helps you monitor and achieve your daily hydration goals with timely reminders.",
      id: "Aplikasi pengingat minum air cerdas yang membantu memantau dan mencapai target hidrasi harian dengan pengingat tepat waktu.",
    },
    "prj.d7": {
      en: "All-in-one personal productivity dashboard (Laravel 12) with tasks & projects, calendar, finance tracking, and a focus timer.",
      id: "Personal productivity dashboard all-in-one (Laravel 12) dengan task & project, kalender, pencatatan keuangan, dan focus timer.",
    },
    "prj.d8": {
      en: "Monopoly-style board game in the browser where players buy properties, charge rent, and compete to become the richest.",
      id: "Game papan bergaya monopoli di browser di mana pemain membeli properti, memungut sewa, dan bersaing menjadi yang terkaya.",
    },

    /* ============ SKILLS ============ */
    "skl.label": { en: "04 — Skills", id: "04 — Keterampilan" },
    "skl.title": { en: "EXPERTISE.", id: "KEAHLIAN." },
    "skl.adv": { en: "Advanced", id: "Mahir" },
    "skl.int": { en: "Intermediate", id: "Menengah" },
    "skl.cat.backend": {
      en: "Backend &amp; Database",
      id: "Backend &amp; Basis Data",
    },

    /* ============ CONTACT ============ */
    "cnt.label": { en: "05 — Contact", id: "05 — Kontak" },
    "cnt.title": { en: "LET'S<br>TALK.", id: "MARI<br>BERBICARA." },
    "cnt.find": { en: "Find me online", id: "Temukan saya secara online" },
    "cnt.send": { en: "Send Message", id: "Kirim Pesan" },
    "cnt.loc": { en: "Location", id: "Lokasi" },
    "cnt.resp": { en: "Response Time", id: "Waktu Respons" },
    "cnt.respval": {
      en: "Usually within 24 hours",
      id: "Biasanya dalam 24 jam",
    },
    "cnt.label.name": { en: "Your Name", id: "Nama Anda" },
    "cnt.label.email": { en: "Your Email", id: "Email Anda" },
    "cnt.label.subject": { en: "Subject", id: "Subjek" },
    "cnt.label.message": { en: "Message", id: "Pesan" },
    "cnt.ph.subject": {
      en: "Project Collaboration ...",
      id: "Kolaborasi Proyek ...",
    },
    "cnt.ph.message": {
      en: "Tell me about your project or idea...",
      id: "Ceritakan proyek atau ide kamu...",
    },
    "cnt.toast.fill": {
      en: "Please fill in all required fields.",
      id: "Mohon isi semua kolom yang wajib diisi.",
    },
    "cnt.toast.ok": {
      en: "Thank you! Opening WhatsApp...",
      id: "Terima kasih! Membuka WhatsApp...",
    },
    "cnt.sending": { en: "Sending...", id: "Mengirim..." },
    "cnt.subjectDefault": { en: "Portfolio Contact", id: "Kontak Portofolio" },

    /* ============ RESUME ============ */
    "rm.label": { en: "06 — Resume", id: "06 — Curriculum Vitae" },
    "rm.title": { en: "CURRICULUM<br>VITAE.", id: "CURRICULUM<br>VITAE." },
    "rm.role": {
      en: "Web Developer · Backend Engineer",
      id: "Web Developer · Backend Engineer",
    },
    "rm.print": { en: "Print / Save PDF", id: "Cetak / Simpan PDF" },
    "rm.hire": { en: "Hire Me", id: "Hubungi Saya" },
    "rm.profile": { en: "Profile", id: "Profil" },
    "rm.profile.p": {
      en: "Dedicated <span class=\"hl\">web developer</span> and <span class=\"hl\">5th-semester informatics engineering student</span> at Politeknik IDN Bogor. I build reliable, scalable web applications with a strong focus on backend systems — APIs, databases, and clean server-side logic.",
      id: "<span class=\"hl\">Web developer</span> berdedikasi dan <span class=\"hl\">mahasiswa teknik informatika semester 5</span> di Politeknik IDN Bogor. Saya membangun aplikasi web yang andal dan skalabel dengan fokus kuat pada sistem backend — API, basis data, dan logika server yang bersih.",
    },
    "rm.profile.p2": {
      en: "I have shipped <span class=\"hl\">10+ personal and academic projects</span>, from service management systems to learning games and mobile apps, always applying best practices in structure, security, and maintainability.",
      id: "Saya telah menyelesaikan <span class=\"hl\">10+ proyek pribadi dan akademik</span>, mulai dari sistem manajemen layanan hingga game edukasi dan aplikasi mobile, selalu menerapkan praktik terbaik dalam struktur, keamanan, dan kemudahan perawatan.",
    },
    "rm.contact": { en: "Contact", id: "Kontak" },
    "rm.education": { en: "Education", id: "Pendidikan" },
    "rm.edu.school": { en: "Politeknik IDN Bogor", id: "Politeknik IDN Bogor" },
    "rm.edu.major": {
      en: "Bachelor of Informatics Engineering · 5th Semester",
      id: "Sarjana Teknik Informatika · Semester 5",
    },
    "rm.edu.ojk": { en: "SMK (High School)", id: "SMK (Sekolah Menengah Kejuruan)" },
    "rm.edu.ojk.major": {
      en: "Computer and Network Engineering",
      id: "Teknik Komputer dan Jaringan",
    },
    "rm.skills": { en: "Technical Skills", id: "Keahlian Teknis" },
    "rm.experience": { en: "Project Experience", id: "Pengalaman Proyek" },
    "rm.languages": { en: "Languages", id: "Bahasa" },
    "rm.lang.id": { en: "Indonesian — Native", id: "Indonesia — Bahasa Ibu" },
    "rm.lang.en": { en: "English — Professional", id: "Inggris — Profesional" },

    /* ============ PROJECT PAGES (SHARED) ============ */
    "cta": { en: "Get In Touch", id: "Hubungi Saya" },
    "ps.back": { en: "Back to Projects", id: "Kembali ke Proyek" },
    "ps.menu": { en: "Menu", id: "Menu" },
    "ps.contact": { en: "Contact", id: "Kontak" },
    "ps.overview": { en: "Project Overview", id: "Ringkasan Proyek" },
    "ps.features": { en: "Key Features", id: "Fitur Unggulan" },
    "ps.development": { en: "Development Process", id: "Proses Pengembangan" },
    "ps.tech": { en: "Technologies Used", id: "Teknologi yang Digunakan" },
    "ps.gallery": { en: "Project Gallery", id: "Galeri Proyek" },
    "ps.cta": {
      en: "Interested in this Project?",
      id: "Tertarik dengan Proyek Ini?",
    },
    "ps.other": { en: "View Other Projects", id: "Lihat Proyek Lainnya" },


    /* ============ 2026 ADDITIONS ============ */
    "home.latest": { en: "Latest work — 2026", id: "Karya terbaru — 2026" },
    "cnt.toast.email": {
      en: "Please enter a valid email address.",
      id: "Masukkan alamat email yang valid.",
    },
    "abt.workflow": { en: "My Workflow", id: "Alur Kerjaku" },
    "abt.wf.idea": { en: "Idea", id: "Ide" },
    "abt.wf.design": { en: "Design", id: "Desain" },
    "abt.wf.code": { en: "Code", id: "Kode" },
    "abt.wf.test": { en: "Test", id: "Uji" },
    "abt.wf.deploy": { en: "Deploy", id: "Rilis" },
    "abt.wf.iterate": { en: "Iterate", id: "Ulangi" },
    "abt.wf.repeat": { en: "Repeat", id: "Ulang" },
    "prj.intro": {
      en: 'Ten projects so far — web apps, mobile apps, and games. The newest, from 2026: a collaborative <a href="project/robloxgame.html">Roblox game</a> and a 3D <a href="project/hideandseek.html">Hide and Seek</a> in the browser.',
      id: 'Sepuluh proyek sejauh ini — aplikasi web, aplikasi mobile, dan game. Yang terbaru, dari 2026: <a href="project/robloxgame.html">game Roblox</a> kolaborasi dan <a href="project/hideandseek.html">Hide and Seek</a> 3D di browser.',
    },
    "prj.f.all": { en: "All", id: "Semua" },
    "prj.f.web": { en: "Web App", id: "Aplikasi Web" },
    "prj.f.mobile": { en: "Mobile", id: "Mobile" },
    "prj.f.game": { en: "Game", id: "Game" },
    "prj.new": { en: "New · 2026", id: "Baru · 2026" },
    "prj.tag9": { en: "Project 09", id: "Proyek 09" },
    "prj.tag10": { en: "Project 10", id: "Proyek 10" },
    "prj.n9": { en: "09 — Game", id: "09 — Game" },
    "prj.n10": { en: "10 — Game", id: "10 — Game" },
    "prj.d9": {
      en: "Collaborative Roblox game built with a partner: daily quests, global leaderboards, redeem codes, pets, and 3D flashlights with particle effects.",
      id: "Game Roblox kolaborasi bersama partner: quest harian, leaderboard global, kode redeem, pet, dan senter 3D dengan efek partikel.",
    },
    "prj.d10": {
      en: "3D hide-and-seek in the browser: walk the rooms as the seeker, spot chameleons camouflaged into the furniture, and catch them with paint.",
      id: "Petak umpet 3D di browser: kelilingi ruangan sebagai pencari, temukan bunglon yang berkamuflase di perabot, dan tangkap dengan cat.",
    },
    "rm.tl.roblox": { en: "Roblox Game (collaboration)", id: "Game Roblox (kolaborasi)" },
    "rm.tl.roblox.desc": {
      en: "Built gameplay systems for a collaborative Roblox game: daily quests, global leaderboards, redeem codes, and 3D flashlight models with particle effects.",
      id: "Membangun sistem gameplay untuk game Roblox kolaborasi: quest harian, leaderboard global, kode redeem, dan model senter 3D dengan efek partikel.",
    },
    "rm.tl.hide": { en: "Hide and Seek 3D", id: "Hide and Seek 3D" },
    "rm.tl.hide.desc": {
      en: "Built a 3D hide-and-seek game in the browser: first-person seeker, camouflaged chameleons, joystick/WASD controls, and three difficulty levels.",
      id: "Membangun game petak umpet 3D di browser: pencari first-person, bunglon berkamuflase, kontrol joystick/WASD, dan tiga tingkat kesulitan.",
    },
    "rb.ov1": {
      en: '<span class="highlight">Roblox Game</span> is a collaborative game I build together with a partner in Roblox Studio. Players explore worlds, catch creatures with a portal flashlight, train and sell pets, and grow stronger over time.',
      id: '<span class="highlight">Game Roblox</span> adalah game kolaborasi yang saya bangun bersama partner di Roblox Studio. Pemain menjelajahi dunia, menangkap makhluk dengan senter portal, melatih dan menjual pet, lalu makin kuat seiring waktu.',
    },
    "rb.ov2": {
      en: "My work focuses on gameplay systems and game feel: progression loops that bring players back every day, and visual effects that make every catch and upgrade feel rewarding.",
      id: "Fokus saya pada sistem gameplay dan game feel: loop progres yang membuat pemain kembali setiap hari, dan efek visual yang membuat setiap tangkapan dan upgrade terasa memuaskan.",
    },
    "rb.featIntro": {
      en: 'A game built around <span class="highlight">daily progression</span>, <span class="highlight">competition</span>, and <span class="highlight">flashy effects</span>.',
      id: 'Game yang dibangun di atas <span class="highlight">progres harian</span>, <span class="highlight">kompetisi</span>, dan <span class="highlight">efek mencolok</span>.',
    },
    "rb.f1t": { en: "Daily Quests", id: "Quest Harian" },
    "rb.f1d": { en: "Repeatable daily quests that reset every midnight, with a bonus for completing them all.", id: "Quest harian berulang yang reset tiap tengah malam, dengan bonus jika menyelesaikan semuanya." },
    "rb.f2t": { en: "Global Leaderboards", id: "Leaderboard Global" },
    "rb.f2d": { en: "Top 10 players by coins and by catches, shown in an in-game Rank panel.", id: "10 pemain teratas berdasarkan koin dan tangkapan, ditampilkan di panel Rank dalam game." },
    "rb.f3t": { en: "Redeem Codes", id: "Kode Redeem" },
    "rb.f3d": { en: "Redeemable codes that grant coins and gems, easy to add through game configuration.", id: "Kode redeem yang memberi koin dan gem, mudah ditambah lewat konfigurasi game." },
    "rb.f4t": { en: "3D Flashlights", id: "Senter 3D" },
    "rb.f4d": { en: "Twelve flashlight tiers modeled in 3D — the shop and hotbar render the real model you hold.", id: "Dua belas tier senter dimodelkan 3D — shop dan hotbar menampilkan model asli yang kamu pegang." },
    "rb.f5t": { en: "Particle Effects", id: "Efek Partikel" },
    "rb.f5d": { en: "Heavy particle effects on catches, upgrades, and portals for maximum game feel.", id: "Efek partikel maksimal pada tangkapan, upgrade, dan portal untuk game feel terbaik." },
    "rb.f6t": { en: "Pets &amp; Economy", id: "Pet &amp; Ekonomi" },
    "rb.f6d": { en: "Catch, train on treadmills, favorite, and sell pets with a balanced in-game economy.", id: "Tangkap, latih di treadmill, tandai favorit, dan jual pet dengan ekonomi game yang seimbang." },
    "rb.dp1": {
      en: "Development happens in a shared Git repository with versioned code synced into Roblox Studio, so features are reviewed and shipped in small, tested commits.",
      id: "Pengembangan dilakukan di repositori Git bersama dengan kode berversi yang disinkronkan ke Roblox Studio, sehingga fitur ditinjau dan dirilis dalam commit kecil yang teruji.",
    },
    "rb.dp2": {
      en: 'Built with <span class="highlight">Lua</span> in <span class="highlight">Roblox Studio</span>, the game uses modular server systems for quests, leaderboards, inventory, and economy, plus client-side UI and effects.',
      id: 'Dibangun dengan <span class="highlight">Lua</span> di <span class="highlight">Roblox Studio</span>, game ini memakai sistem server modular untuk quest, leaderboard, inventaris, dan ekonomi, plus UI dan efek di sisi klien.',
    },
    "hs.ov1": {
      en: '<span class="highlight">Hide and Seek 3D</span> is a browser game inspired by camouflage hide-and-seek games. You walk through a living room, kitchen, and garden as the seeker, looking for chameleons that blend into the furniture.',
      id: '<span class="highlight">Hide and Seek 3D</span> adalah game browser terinspirasi game petak umpet kamuflase. Kamu berjalan di ruang tamu, dapur, dan taman sebagai pencari, mencari bunglon yang menyatu dengan perabot.',
    },
    "hs.ov2": {
      en: "Spot one, aim carefully, and catch it with a splash of paint. Combos, hints, and a timer keep every round tense — and three difficulty levels change how well the chameleons hide.",
      id: "Temukan satu, bidik dengan hati-hati, dan tangkap dengan cipratan cat. Combo, petunjuk, dan timer membuat tiap ronde menegangkan — dan tiga tingkat kesulitan mengubah seberapa baik bunglon bersembunyi.",
    },
    "hs.featIntro": {
      en: 'A small game about <span class="highlight">looking closely</span>: camouflage, aim, and combo scoring.',
      id: 'Game kecil tentang <span class="highlight">mengamati dengan teliti</span>: kamuflase, bidikan, dan skor combo.',
    },
    "hs.f1t": { en: "First-Person Seeker", id: "Pencari First-Person" },
    "hs.f1d": { en: "Walk the rooms freely and drag to look around, on desktop or phone.", id: "Berjalan bebas di ruangan dan seret untuk melihat sekeliling, di desktop atau HP." },
    "hs.f2t": { en: "Camouflaged Chameleons", id: "Bunglon Berkamuflase" },
    "hs.f2d": { en: "Chameleons take on the colors and patterns of the furniture they hide on.", id: "Bunglon mengambil warna dan pola perabot tempat mereka bersembunyi." },
    "hs.f3t": { en: "Paint Catch", id: "Tangkap dengan Cat" },
    "hs.f3d": { en: "Aim and press Catch to splash paint — precision shots build your combo.", id: "Bidik dan tekan Tangkap untuk menyipratkan cat — tembakan presisi membangun combo." },
    "hs.f4t": { en: "Joystick &amp; WASD", id: "Joystick &amp; WASD" },
    "hs.f4d": { en: "Virtual joystick on mobile, WASD plus mouse on desktop.", id: "Joystick virtual di HP, WASD plus mouse di desktop." },
    "hs.f5t": { en: "Hints &amp; Pause", id: "Petunjuk &amp; Jeda" },
    "hs.f5d": { en: "Stuck? Spend a hint to narrow the search, or pause and breathe.", id: "Buntu? Pakai petunjuk untuk mempersempit pencarian, atau jeda sebentar." },
    "hs.f6t": { en: "Three Difficulties", id: "Tiga Kesulitan" },
    "hs.f6d": { en: "Easy, normal, and hard change chameleon count, camouflage, and time.", id: "Mudah, normal, dan sulit mengubah jumlah bunglon, kamuflase, dan waktu." },
    "hs.dp1": {
      en: "The game started as a simple 2D hide-and-seek, then was rebuilt in 3D so searching a room feels physical — checking behind sofas and under tables matters.",
      id: "Game ini berawal dari petak umpet 2D sederhana, lalu dibangun ulang dalam 3D agar mencari di ruangan terasa fisik — memeriksa belakang sofa dan bawah meja jadi penting.",
    },
    "hs.dp2": {
      en: 'Built with <span class="highlight">JavaScript</span> and <span class="highlight">WebGL 3D</span> in the browser, with touch and keyboard controls, score and combo systems, and responsive layouts for phone and desktop.',
      id: 'Dibangun dengan <span class="highlight">JavaScript</span> dan <span class="highlight">WebGL 3D</span> di browser, dengan kontrol sentuh dan keyboard, sistem skor dan combo, serta layout responsif untuk HP dan desktop.',
    },
    "ft.skip": { en: "Skip to content", id: "Lewati ke konten" },

    /* ============ FOOTER ============ */
    "ft.rights": {
      en: "All rights reserved.",
      id: "Hak cipta dilindungi.",
    },
    "ft.built": {
      en: "Always learning · Always building",
      id: "Terus belajar · Terus berkarya",
    },
    "ft.home": { en: "Home", id: "Beranda" },
    "ft.projects": { en: "Projects", id: "Proyek" },
    "ft.about": { en: "About", id: "Tentang" },
    "ft.skills": { en: "Skills", id: "Keahlian" },
    "ft.resume": { en: "Resume", id: "Resume" },
    "ft.contact": { en: "Contact", id: "Kontak" },

    /* ============ 404 PAGE ============ */
    "n404.home": { en: "Home", id: "Beranda" },
    "n404.contact": { en: "Contact", id: "Kontak" },
    "n404.title": { en: "Page not found", id: "Halaman tidak ditemukan" },
    "n404.desc": {
      en: "The page you are looking for doesn't exist or was moved. Let's get you back on track.",
      id: "Halaman yang Anda cari tidak ada atau telah dipindahkan. Mari kita kembali ke jalur yang benar.",
    },
    "n404.back": { en: "Back to Homepage", id: "Kembali ke Beranda" },
    "n404.projects": { en: "View Projects", id: "Lihat Proyek" },

    /* ============ MUSLIM APPS ============ */
    "ms.ov1": {
      en: '<span class="highlight">Muslim Apps</span> is a comprehensive Islamic application designed to help Muslims worldwide in their daily religious practices. The app provides accurate prayer times, Quran readings with translations, daily duas, and inspiring Islamic articles.',
      id: '<span class="highlight">Muslim Apps</span> adalah aplikasi Islam komprehensif yang dirancang untuk membantu umat Muslim di seluruh dunia dalam ibadah sehari-hari. Aplikasi ini menyediakan jadwal salat yang akurat, bacaan Al-Qur\'an lengkap dengan terjemahan, doa harian, dan artikel Islami yang inspiratif.',
    },
    "ms.ov2": {
      en: "Built with modern technologies, this application offers a seamless user experience with beautiful animations and intuitive navigation. The app supports multiple languages and provides notifications for prayer times based on user's location.",
      id: "Dibangun dengan teknologi modern, aplikasi ini menawarkan pengalaman pengguna yang mulus dengan animasi indah dan navigasi intuitif. Aplikasi mendukung banyak bahasa dan menyediakan notifikasi jadwal salat berdasarkan lokasi pengguna.",
    },
    "ms.featIntro": {
      en: 'Supporting daily worship with features that are <span class="highlight">comprehensive</span>, <span class="highlight">lightweight</span>, and easy to use anytime.',
      id: 'Mendukung ibadah harian dengan fitur yang <span class="highlight">komprehensif</span>, <span class="highlight">ringan</span>, dan mudah digunakan kapan saja.',
    },
    "ms.f1t": {
      en: "Prayer Times &amp; Imsakiyah",
      id: "Jadwal Salat &amp; Imsakiyah",
    },
    "ms.f1d": {
      en: "Accurate prayer times for cities worldwide. Simply enter your city name without enabling GPS.",
      id: "Jadwal salat akurat untuk kota di seluruh dunia. Cukup masukkan nama kota tanpa mengaktifkan GPS.",
    },
    "ms.f2t": { en: "Al-Quran", id: "Al-Qur'an" },
    "ms.f2d": {
      en: "Read complete Quran with translations, tafsir, and clear audio recitations.",
      id: "Baca Al-Qur'an lengkap dengan terjemahan, tafsir, dan bacaan audio yang jelas.",
    },
    "ms.f3t": { en: "Daily Duas", id: "Doa Harian" },
    "ms.f3d": {
      en: "A collection of daily supplications, safety prayers, and essential duas with transliteration and meanings.",
      id: "Kumpulan doa harian, doa keselamatan, dan doa penting dengan transliterasi dan artinya.",
    },
    "ms.f4t": { en: "Dhikr", id: "Dzikir" },
    "ms.f4d": {
      en: "Daily dhikr collections including morning and evening remembrance.",
      id: "Kumpulan dzikir harian termasuk dzikir pagi dan petang.",
    },
    "ms.f5t": { en: "Islamic Articles", id: "Artikel Islami" },
    "ms.f5d": {
      en: "Curated articles, inspiring stories, and light fiqh discussions for daily learning.",
      id: "Artikel pilihan, kisah inspiratif, dan pembahasan fiqih ringan untuk pembelajaran harian.",
    },
    "ms.f6t": { en: "Qibla Direction", id: "Arah Kiblat" },
    "ms.f6d": {
      en: "Accurate Qibla compass to help you find direction of Kaaba from anywhere in world.",
      id: "Kompas kiblat akurat untuk membantu menemukan arah Ka'bah dari mana pun di dunia.",
    },
    "ms.dp1": {
      en: "The development focuses on creating a user-friendly interface that respects Islamic aesthetics while maintaining modern design principles. In-depth research was conducted to ensure accuracy of prayer times and religious content.",
      id: "Pengembangan berfokus pada pembuatan antarmuka yang ramah pengguna dengan tetap menghormati estetika Islami sambil mempertahankan prinsip desain modern. Riset mendalam dilakukan untuk memastikan akurasi jadwal salat dan konten keagamaan.",
    },
    "ms.dp2": {
      en: 'The application was built using <span class="highlight">Laravel</span> for a robust backend, ensuring consistent performance. System optimization was carried out to keep the application responsive and stable under various conditions of use.',
      id: 'Aplikasi dibangun menggunakan <span class="highlight">Laravel</span> untuk backend yang kokoh, memastikan performa yang konsisten. Optimasi sistem dilakukan untuk menjaga aplikasi tetap responsif dan stabil dalam berbagai kondisi penggunaan.',
    },

    /* ============ WEATHER ============ */
    "we.ov1": {
      en: '<span class="highlight">Weather App</span> is a modern, real-time weather application that provides accurate weather forecasts and current conditions for locations worldwide. The app features an intuitive interface with dynamic weather visualizations and comprehensive meteorological data.',
      id: '<span class="highlight">Weather App</span> adalah aplikasi cuaca modern dan real-time yang menyediakan prakiraan cuaca akurat serta kondisi terkini untuk lokasi di seluruh dunia. Aplikasi ini memiliki antarmuka intuitif dengan visualisasi cuaca dinamis dan data meteorologi yang lengkap.',
    },
    "we.ov2": {
      en: "Built with cutting-edge web technologies, this weather application delivers instant weather updates, detailed forecasts, and beautiful weather animations. The app seamlessly integrates with weather APIs to provide reliable data while maintaining exceptional performance and user experience across all devices.",
      id: "Dibangun dengan teknologi web mutakhir, aplikasi cuaca ini memberikan pembaruan cuaca instan, prakiraan mendetail, dan animasi cuaca yang indah. Aplikasi terintegrasi mulus dengan API cuaca untuk menyediakan data andal dengan performa dan pengalaman pengguna yang luar biasa di semua perangkat.",
    },
    "we.featIntro": {
      en: 'A comprehensive weather solution with features that are <span class="highlight">accurate</span>, <span class="highlight">real-time</span>, and designed for daily use.',
      id: 'Solusi cuaca lengkap dengan fitur yang <span class="highlight">akurat</span>, <span class="highlight">real-time</span>, dan dirancang untuk penggunaan sehari-hari.',
    },
    "we.f1t": { en: "Real-Time Weather", id: "Cuaca Real-Time" },
    "we.f1d": {
      en: "Live weather updates with current temperature, humidity, wind speed, and atmospheric conditions for any location.",
      id: "Pembaruan cuaca langsung dengan suhu terkini, kelembapan, kecepatan angin, dan kondisi atmosfer untuk lokasi mana pun.",
    },
    "we.f2t": { en: "7-Day Forecast", id: "Prakiraan 7 Hari" },
    "we.f2d": {
      en: "Detailed weekly weather predictions with daily high/low temperatures, precipitation chances, and weather patterns.",
      id: "Prediksi cuaca mingguan mendetail dengan suhu maksimum/minimum harian, peluang hujan, dan pola cuaca.",
    },
    "we.f3t": { en: "Location Search", id: "Pencarian Lokasi" },
    "we.f3d": {
      en: "Search weather for any city worldwide with automatic geolocation detection and saved favorite locations.",
      id: "Cari cuaca untuk kota mana pun di dunia dengan deteksi geolokasi otomatis dan lokasi favorit yang tersimpan.",
    },
    "we.f4t": { en: "Weather Details", id: "Detail Cuaca" },
    "we.f4d": {
      en: "Comprehensive meteorological data including UV index, visibility, air pressure, and feels-like temperature.",
      id: "Data meteorologi lengkap termasuk indeks UV, visibilitas, tekanan udara, dan suhu terasa.",
    },
    "we.f5t": { en: "Responsive Design", id: "Desain Responsif" },
    "we.f5d": {
      en: "Fully optimized interface that works flawlessly on mobile phones, tablets, and desktop screens.",
      id: "Antarmuka teroptimasi penuh yang bekerja mulus di ponsel, tablet, dan layar desktop.",
    },
    "we.f6t": { en: "Dynamic Themes", id: "Tema Dinamis" },
    "we.f6d": {
      en: "Beautiful weather-based backgrounds and animations that change according to current weather conditions.",
      id: "Latar belakang dan animasi indah berbasis cuaca yang berubah sesuai kondisi cuaca terkini.",
    },
    "we.dp1": {
      en: "The development process focused on creating an intuitive weather application that presents complex meteorological data in an accessible format. Research into weather data visualization and user experience patterns informed the design decisions, ensuring users can quickly understand weather conditions at a glance.",
      id: "Proses pengembangan berfokus pada pembuatan aplikasi cuaca intuitif yang menyajikan data meteorologi kompleks dalam format yang mudah dipahami. Riset tentang visualisasi data cuaca dan pola pengalaman pengguna menjadi pertimbangan desain, memastikan pengguna dapat memahami kondisi cuaca dengan cepat.",
    },
    "we.dp2": {
      en: 'Built using <span class="highlight">HTML5</span>, <span class="highlight">CSS3</span>, and <span class="highlight">JavaScript</span> with integration to reliable weather APIs, the application prioritizes data accuracy and real-time updates. Special attention was given to error handling, loading states, and creating smooth transitions between different weather conditions for an engaging user experience.',
      id: 'Dibangun menggunakan <span class="highlight">HTML5</span>, <span class="highlight">CSS3</span>, dan <span class="highlight">JavaScript</span> dengan integrasi ke API cuaca andal, aplikasi memprioritaskan akurasi data dan pembaruan real-time. Perhatian khusus diberikan pada penanganan error, state loading, dan transisi halus antar kondisi cuaca untuk pengalaman pengguna yang menarik.',
    },

    /* ============ BMDIESEL ============ */
    "bm.ov1": {
      en: '<span class="highlight">BmDiesel</span> is a service management information system for diesel engine repair workshops that transforms manual paper-based record-keeping into a centralized digital platform. Used by admin and workshop staff, it records every service job in full — from unit and engine data, replaced components, estimated and actual costs, to warranty dates — while providing customers with a dedicated portal to monitor the status of their unit in real time.',
      id: '<span class="highlight">BmDiesel</span> adalah sistem informasi manajemen servis untuk bengkel perbaikan mesin diesel yang mengubah pencatatan manual berbasis kertas menjadi platform digital terpusat. Digunakan oleh admin dan staf bengkel, sistem ini mencatat setiap pekerjaan servis secara lengkap — mulai dari data unit dan mesin, komponen yang diganti, biaya estimasi dan aktual, hingga tanggal garansi — sekaligus memberikan portal khusus kepada pelanggan untuk memantau status pengerjaan unit mereka secara langsung.',
    },
    "bm.ov2": {
      en: "The main benefits of the system are transparency and operational efficiency. Customers can see service progress in real time through work phases, receive automatic notifications when their service is finished, and make payments by uploading transfer proof that is verified directly by the admin. For the workshop, all data is stored centrally, invoices can be printed and downloaded as PDF, service reports can be exported, and payments are validated with a clear verification flow — reducing recording errors and speeding up service.",
      id: "Manfaat utama sistem ini adalah transparansi dan efisiensi operasional. Pelanggan dapat melihat perkembangan servis secara real-time melalui fase pengerjaan, menerima notifikasi otomatis saat servis selesai, serta melakukan pembayaran dengan mengunggah bukti transfer yang diverifikasi langsung oleh admin. Bagi pihak bengkel, seluruh data tersimpan terpusat, invoice dapat dicetak dan diunduh dalam format PDF, laporan servis dapat diekspor, dan pembayaran tervalidasi dengan alur verifikasi yang jelas — mengurangi kesalahan pencatatan dan mempercepat pelayanan.",
    },
    "bm.featIntro": {
      en: 'A service management platform with features that are <span class="highlight">complete</span>, <span class="highlight">transparent</span>, and efficient.',
      id: 'Platform manajemen servis dengan fitur yang <span class="highlight">lengkap</span>, <span class="highlight">transparan</span>, dan efisien.',
    },
    "bm.f1t": { en: "Complete Job Service Management", id: "Manajemen Job Servis Lengkap" },
    "bm.f1d": {
      en: "Service recording with more than 30 fields (customer identity, machine/unit specifications, spare parts, estimated & actual costs, PO/receipt numbers, warranty period), complete with edit and delete.",
      id: "Pencatatan servis dengan lebih dari 30 field (identitas pelanggan, spesifikasi mesin/unit, suku cadang, biaya estimasi & aktual, nomor PO/kuitansi, hingga masa garansi), lengkap dengan edit dan penghapusan.",
    },
    "bm.f2t": { en: "Customer Portal", id: "Portal Pelanggan" },
    "bm.f2d": {
      en: "Customers monitor their service list, progress, bills, and photo documentation of their unit through a secure personal dashboard.",
      id: "Pelanggan memantau daftar servis, progres, tagihan, dan dokumentasi foto unit mereka melalui dashboard pribadi yang aman.",
    },
    "bm.f3t": { en: "Work Phase Tracking", id: "Pelacakan Fase Pengerjaan" },
    "bm.f3d": {
      en: "Progress is visualized in 7 phases (Initial Analysis → Disassembly → Cleaning → Waiting for Parts → Assembly → Testing → Completed) with automatic status (Pending / In Progress / Completed).",
      id: "Progres divisualisasikan dalam 7 fase (Analisa Awal → Bongkar → Pembersihan → Menunggu Part → Perakitan → Pengetesan → Selesai) dengan status otomatis (Pending / In Progress / Completed).",
    },
    "bm.f4t": { en: "Payment & Verification", id: "Pembayaran & Verifikasi" },
    "bm.f4d": {
      en: "Payment page with transfer proof upload; admin reviews, approves, or rejects with notes; bill status changes to PAID / PENDING VERIFICATION / UNPAID and the customer gets notified.",
      id: "Halaman pembayaran dengan unggah bukti transfer; admin me-review, menyetujui, atau menolak dengan catatan; status tagihan berubah LUNAS / MENUNGGU VERIFIKASI / BELUM BAYAR dan pelanggan mendapat notifikasi.",
    },
    "bm.f5t": { en: "Invoice & Reports", id: "Invoice & Laporan" },
    "bm.f5d": {
      en: "Print-ready invoices, PDF downloads (dompdf), service reports with period/status filters, and CSV export.",
      id: "Invoice siap cetak, unduhan PDF (dompdf), laporan servis dengan filter periode/status, dan ekspor CSV.",
    },
    "bm.f6t": { en: "Notifications & Security", id: "Notifikasi & Keamanan" },
    "bm.f6d": {
      en: "Database notifications with real-time polling for admin (new jobs, payments) and customers (progress, done, payment accepted/rejected), plus role-based access control (admin/user) and data ownership protection (IDOR).",
      id: "Notifikasi database dengan polling real-time untuk admin (job baru, pembayaran) dan pelanggan (progres, selesai, pembayaran diterima/ditolak), plus kontrol akses berbasis peran (admin/user) dan proteksi kepemilikan data (IDOR).",
    },
    "bm.dp1": {
      en: "The project was developed iteratively using the Laravel 12 framework with an MVC architecture. The first stage was designing the database structure through migrations — covering the users, service_jobs, service_photos, and notifications tables — as a clean, easy-to-develop data foundation. After that, the core features were built step by step: job service management, customer portal, payment flow, then reports and invoices.",
      id: "Proyek dikembangkan secara iteratif menggunakan framework Laravel 12 dengan pola arsitektur MVC. Tahap pertama adalah perancangan struktur database melalui migration — mencakup tabel users, service_jobs, service_photos, dan notifications — sebagai fondasi data yang rapi dan mudah dikembangkan. Setelah itu, fitur inti dibangun secara bertahap: manajemen job servis, portal pelanggan, alur pembayaran, hingga laporan dan invoice.",
    },
    "bm.dp2": {
      en: 'The development started from backend design and data structure, then continued with front-end integration using <span class="highlight">Blade</span>, <span class="highlight">Tailwind CSS</span>, and <span class="highlight">Alpine.js</span> compiled through <span class="highlight">Vite</span>. Each module was functionally tested before adding the next, so the application grows modularly and stays maintainable. The interface is responsive for both desktop and mobile devices, and the application is ready to run in a production environment with a database schema managed through migrations.',
      id: 'Proses pengembangan dimulai dari perancangan backend dan struktur data, dilanjutkan dengan integrasi front-end menggunakan <span class="highlight">Blade</span>, <span class="highlight">Tailwind CSS</span>, dan <span class="highlight">Alpine.js</span> yang dikompilasi melalui <span class="highlight">Vite</span>. Setiap modul diuji fungsinya sebelum ditambahkan modul berikutnya, sehingga aplikasi tumbuh modular dan mudah dipelihara. Antarmuka dirancang responsif untuk memudahkan pengguna baik di desktop maupun perangkat seluler, dan aplikasi siap dijalankan pada lingkungan produksi bersama dengan skema database yang diatur melalui migration.',
    },

    /* ============ GAME BELAJAR ============ */
    "gb.ov1": {
      en: '<span class="highlight">Penjelajah Hijau</span> is an interactive web-based digital learning application designed specifically for elementary school students to understand the IPAS topic of plant reproduction. It packages abstract concepts such as perfect and imperfect flowers, generative reproduction (seeds), and vegetative reproduction (natural & artificial) into a fun visual adventure, complete with a bee character as a guide, a virtual world map, and a badge reward system.',
      id: '<span class="highlight">Penjelajah Hijau</span> adalah aplikasi pembelajaran digital interaktif berbasis web yang dirancang khusus untuk siswa Sekolah Dasar dalam memahami materi IPAS tentang perkembangbiakan tumbuhan. Aplikasi ini mengemas konsep-konsep abstrak seperti bunga sempurna dan tidak sempurna, perkembangbiakan generatif (biji), serta perkembangbiakan vegetatif (alami & buatan) menjadi petualangan visual yang menyenangkan, lengkap dengan karakter lebah sebagai pemandu, peta dunia virtual, dan sistem penghargaan berupa lencana.',
    },
    "gb.ov2": {
      en: "The main goal of this project is to bridge text-heavy lessons into an active learning experience through a game-based learning approach. For students, it boosts interest, motivation, and memory retention because learning happens while playing; for teachers, it provides teaching media aligned with the Learning Outcomes (CP) and Learning Objectives (TP), plus an assessment tool through quizzes and games that can monitor student progress.",
      id: "Tujuan utama proyek ini adalah menjembatani materi pelajaran yang cenderung tekstual menjadi pengalaman belajar aktif melalui pendekatan game-based learning. Manfaatnya bagi siswa adalah meningkatkan minat, motivasi, dan daya ingat terhadap materi karena belajar dilakukan sambil bermain; sementara bagi guru, aplikasi ini menyediakan media ajar yang selaras dengan Capaian Pembelajaran (CP) dan Tujuan Pembelajaran (TP), serta alat evaluasi melalui kuis dan game yang dapat memantau kemajuan peserta didik.",
    },
    "gb.featIntro": {
      en: 'A learning adventure with features that are <span class="highlight">interactive</span>, <span class="highlight">playful</span>, and aligned with the curriculum.',
      id: 'Petualangan belajar dengan fitur yang <span class="highlight">interaktif</span>, <span class="highlight">menyenangkan</span>, dan selaras dengan kurikulum.',
    },
    "gb.f1t": { en: "Student Login & Profile", id: "Sistem Login & Profil Siswa" },
    "gb.f1d": {
      en: "Name and school input saved in localStorage, displayed as the student's personal identity on every page.",
      id: "Input nama dan asal sekolah yang tersimpan di localStorage, ditampilkan sebagai identitas personal di setiap halaman.",
    },
    "gb.f2t": { en: "Interactive Tab Materials", id: "Materi Interaktif Ber-Tab" },
    "gb.f2d": {
      en: "Complete learning content (flower introduction, generative, and vegetative) with tab navigation and responsive plant image cards.",
      id: "Konten pembelajaran lengkap (pengenalan bunga, generatif, dan vegetatif) dengan navigasi tab dan kartu gambar tumbuhan yang responsif.",
    },
    "gb.f3t": { en: "3-Zone Adventure Map", id: "Peta Petualangan 3 Zona" },
    "gb.f3d": {
      en: "A virtual world of 1920×1080 with a panning camera system, locked/unlocked zones, and saved level progress.",
      id: "Dunia virtual berukuran 1920×1080 dengan sistem kamera bergeser, zona terkunci/terbuka, dan progres level yang tersimpan.",
    },
    "gb.f4t": { en: "3 Game Levels with Different Mechanics", id: "3 Level Game Berbeda Mekanik" },
    "gb.f4d": {
      en: 'Level 1 "Root Bridge" (spinning wheel quiz), Level 2 "Totem Statue" (generative vs vegetative drag & drop), Level 3 "Ancient Temple" (assembling flower part labels).',
      id: 'Level 1 "Jembatan Akar" (roda berputar soal), Level 2 "Patung Totem" (drag & drop generatif vs vegetatif), Level 3 "Kuil Kuno" (penyusunan label bagian bunga).',
    },
    "gb.f5t": { en: "Interactive Quiz — 30 Questions", id: "Kuis Interaktif — 30 Soal" },
    "gb.f5d": {
      en: "Multiple choice with a 15-second timer, progress bar, instant feedback, educational facts, and a final score screen.",
      id: "Pilihan ganda dengan timer 15 detik, progress bar, feedback langsung, fakta edukasi, dan layar skor akhir.",
    },
    "gb.f6t": { en: "Guide & Learning Targets", id: "Panduan & Target Belajar" },
    "gb.f6d": {
      en: "A How-to-Play page plus a CP & TP page that maps every mission to specific learning objectives.",
      id: "Halaman Petunjuk cara bermain serta halaman CP & TP yang memetakan setiap misi ke tujuan pembelajaran.",
    },
    "gb.dp1": {
      en: "The project was developed with an iterative, responsive-first approach, starting from the learning flow design (start → login → main menu → material/game/quiz), then UI development, then coding the interactivity, and finally testing across various screen sizes. Each page was built one by one with full visual consistency — a green-yellow nature palette, Fredoka One & Nunito fonts, and bee, cloud, and star-shimmer animation themes — to maintain the application's brand identity.",
      id: "Proyek dikembangkan dengan pendekatan iteratif dan responsif-first, dimulai dari perancangan alur belajar (mulai → login → menu utama → materi/game/kuis), kemudian pembangunan UI, lalu pengkodean interaktivitas, dan terakhir pengujian di berbagai ukuran layar. Setiap halaman dibangun satu per satu dengan konsistensi visual penuh — palet warna hijau-kuning alam, font Fredoka One & Nunito, serta tema animasi lebah, awan, dan kilau bintang — untuk menjaga identitas merek aplikasi.",
    },
    "gb.dp2": {
      en: 'The separation of roles across pages (navigation between HTML files) makes development modular and easy to fix; all image assets (characters, maps, plants) and audio (correct/wrong effects) are stored separately in the <span class="highlight">pictures/</span> and <span class="highlight">videos/</span> folders. Built with <span class="highlight">HTML5</span>, <span class="highlight">Tailwind CSS</span>, and vanilla <span class="highlight">JavaScript</span>, the app uses the <span class="highlight">localStorage API</span> to save student identity and level progress without a server.',
      id: 'Pemisahan peran antar halaman (navigasi antar-file HTML) membuat pengembangan modular dan mudah diperbaiki; seluruh aset gambar (karakter, peta, tumbuhan) dan audio (efek benar/salah) disimpan terpisah di folder <span class="highlight">pictures/</span> dan <span class="highlight">videos/</span>. Dibangun dengan <span class="highlight">HTML5</span>, <span class="highlight">Tailwind CSS</span>, dan <span class="highlight">JavaScript</span> murni, aplikasi ini menggunakan <span class="highlight">localStorage API</span> untuk menyimpan identitas siswa dan progres level tanpa server.',
    },

    /* ============ YAYASAN MUFID ============ */
    "ya.ov1": {
      en: '<span class="highlight">Yayasan Mufid</span> is an official website built to present the foundation\'s profile, programs, and news. It improves information accessibility so visitors can quickly understand what the foundation does and how to get involved.',
      id: '<span class="highlight">Yayasan Mufid</span> adalah website resmi yang dibangun untuk menampilkan profil, program, dan berita yayasan. Website ini meningkatkan aksesibilitas informasi sehingga pengunjung dapat dengan cepat memahami apa yang dikerjakan yayasan dan bagaimana cara terlibat.',
    },
    "ya.ov2": {
      en: "With clean pages for profiles, programs, and updates plus a simple admin interface, the site stays easy to maintain and always up to date.",
      id: "Dengan halaman yang bersih untuk profil, program, dan berita serta antarmuka admin yang sederhana, website tetap mudah dirawat dan selalu terbarui.",
    },
    "ya.featIntro": {
      en: 'A foundation site with features that are <span class="highlight">informative</span>, <span class="highlight">accessible</span>, and easy to manage.',
      id: 'Website yayasan dengan fitur yang <span class="highlight">informatif</span>, <span class="highlight">mudah diakses</span>, dan mudah dikelola.',
    },
    "ya.f1t": { en: "Foundation Profile", id: "Profil Yayasan" },
    "ya.f1d": {
      en: "A clear introduction to the vision, mission, and history of the foundation.",
      id: "Pengenalan yang jelas tentang visi, misi, dan sejarah yayasan.",
    },
    "ya.f2t": { en: "Programs Showcase", id: "Tampilan Program" },
    "ya.f2d": {
      en: "Dedicated pages that explain each program and the impact it creates.",
      id: "Halaman khusus yang menjelaskan setiap program dan dampak yang dihasilkan.",
    },
    "ya.f3t": { en: "News & Articles", id: "Berita & Artikel" },
    "ya.f3d": {
      en: "Publish updates and articles to keep the community informed.",
      id: "Terbitkan berita dan artikel untuk menjaga komunitas tetap terinformasi.",
    },
    "ya.f4t": { en: "Contact & Donation", id: "Kontak & Donasi" },
    "ya.f4d": {
      en: "Make it easy for visitors to reach out or support the foundation.",
      id: "Memudahkan pengunjung menghubungi atau mendukung yayasan.",
    },
    "ya.f5t": { en: "Admin Panel", id: "Panel Admin" },
    "ya.f5d": {
      en: "A simple content management system so staff can update the site easily.",
      id: "Sistem manajemen konten sederhana sehingga staf dapat memperbarui website dengan mudah.",
    },
    "ya.f6t": { en: "Responsive Design", id: "Desain Responsif" },
    "ya.f6d": {
      en: "A mobile-friendly experience that works well for every visitor.",
      id: "Pengalaman ramah perangkat mobile yang nyaman bagi setiap pengunjung.",
    },
    "ya.dp1": {
      en: "The project focused on clear information architecture so visitors can find what they need in just a few clicks. Content was structured around the foundation's real needs.",
      id: "Proyek ini berfokus pada arsitektur informasi yang jelas sehingga pengunjung dapat menemukan apa yang mereka butuhkan hanya dalam beberapa klik. Konten disusun sesuai kebutuhan nyata yayasan.",
    },
    "ya.dp2": {
      en: 'Built with <span class="highlight">HTML</span>, <span class="highlight">CSS</span>, and a lightweight admin interface, the website prioritizes speed, accessibility, and easy maintenance.',
      id: 'Dibangun dengan <span class="highlight">HTML</span>, <span class="highlight">CSS</span>, dan antarmuka admin yang ringan, website ini mengutamakan kecepatan, aksesibilitas, dan kemudahan perawatan.',
    },

    /* ============ AQUATRACK ============ */
    "aq.ov1": {
      en: '<span class="highlight">AquaTrack</span> is a smart mobile hydration tracking application designed to help users maintain optimal water intake and prevent dehydration. The mobile app features an intuitive interface with personalized daily water goals, timely push notifications, and comprehensive hydration statistics to promote healthy drinking habits on-the-go.',
      id: '<span class="highlight">AquaTrack</span> adalah aplikasi pelacakan hidrasi mobile cerdas yang dirancang untuk membantu pengguna menjaga asupan air optimal dan mencegah dehidrasi. Aplikasi ini memiliki antarmuka intuitif dengan target air harian yang dipersonalisasi, notifikasi tepat waktu, dan statistik hidrasi lengkap untuk mendorong kebiasaan minum yang sehat di mana pun.',
    },
    "aq.ov2": {
      en: "Built as a cross-platform mobile application with user wellness in mind, AquaTrack combines beautiful native UI with practical functionality to make staying hydrated effortless and engaging. The app calculates personalized hydration goals based on user profiles, tracks water consumption throughout the day with quick mobile interactions, and provides insightful analytics to help users understand and improve their hydration patterns wherever they are.",
      id: "Dibangun sebagai aplikasi mobile lintas platform dengan fokus pada kesehatan pengguna, AquaTrack menggabungkan UI native yang indah dengan fungsionalitas praktis agar pengingat hidrasi menjadi mudah dan menyenangkan. Aplikasi menghitung target hidrasi berdasarkan profil pengguna, melacak konsumsi air sepanjang hari dengan interaksi mobile yang cepat, serta menyediakan analitik berguna untuk membantu pengguna memahami dan memperbaiki pola hidrasi di mana pun berada.",
    },
    "aq.featIntro": {
      en: 'A comprehensive mobile hydration solution with features that are <span class="highlight">smart</span>, <span class="highlight">personalized</span>, and designed for your health on-the-go.',
      id: 'Solusi hidrasi mobile lengkap dengan fitur yang <span class="highlight">cerdas</span>, <span class="highlight">dipersonalisasi</span>, dan dirancang untuk kesehatan Anda di mana saja.',
    },
    "aq.f1t": { en: "Water Intake Tracking", id: "Pelacakan Asupan Air" },
    "aq.f1d": {
      en: "Easily log your water consumption with quick-tap buttons for different cup sizes and custom amounts throughout the day.",
      id: "Catat konsumsi air dengan mudah melalui tombol cepat untuk berbagai ukuran gelas dan jumlah kustom sepanjang hari.",
    },
    "aq.f2t": { en: "Personalized Goals", id: "Target Personal" },
    "aq.f2d": {
      en: "Customized daily hydration targets calculated based on your weight, activity level, and climate conditions.",
      id: "Target hidrasi harian yang disesuaikan berdasarkan berat badan, tingkat aktivitas, dan kondisi iklim.",
    },
    "aq.f3t": { en: "Smart Reminders", id: "Pengingat Cerdas" },
    "aq.f3d": {
      en: "Intelligent push notification system that reminds you to drink water at optimal intervals based on your schedule and habits.",
      id: "Sistem notifikasi push cerdas yang mengingatkan untuk minum air pada interval optimal sesuai jadwal dan kebiasaan.",
    },
    "aq.f4t": { en: "Progress Analytics", id: "Analitik Progres" },
    "aq.f4d": {
      en: "Visual charts and statistics showing your hydration trends, streaks, and achievements over days, weeks, and months.",
      id: "Grafik dan statistik visual yang menampilkan tren, rekor beruntun, dan pencapaian hidrasi harian, mingguan, dan bulanan.",
    },
    "aq.f5t": { en: "Achievements System", id: "Sistem Pencapaian" },
    "aq.f5d": {
      en: "Unlock badges and milestones as you build consistent hydration habits and reach your wellness goals.",
      id: "Buka lencana dan pencapaian saat membangun kebiasaan hidrasi yang konsisten dan meraih target kesehatan.",
    },
    "aq.f6t": { en: "Native Mobile UI", id: "UI Mobile Native" },
    "aq.f6d": {
      en: "Beautiful, mobile-optimized interface with quick tap actions and real-time progress visualization designed for one-handed use.",
      id: "Antarmuka mobile yang indah dan teroptimasi dengan aksi ketuk cepat serta visualisasi progres real-time untuk penggunaan satu tangan.",
    },
    "aq.dp1": {
      en: "The development process focused on creating a health-focused native mobile application that makes hydration tracking simple and motivating. Research into hydration science, mobile user behavior patterns, and wellness app design informed every decision, ensuring the app effectively supports users in building better drinking habits through their smartphones.",
      id: "Proses pengembangan berfokus pada pembuatan aplikasi mobile native yang fokus pada kesehatan dan membuat pelacakan hidrasi sederhana serta memotivasi. Riset tentang ilmu hidrasi, pola perilaku pengguna mobile, dan desain aplikasi kesehatan menjadi pertimbangan setiap keputusan, memastikan aplikasi efektif mendukung pengguna membangun kebiasaan minum yang lebih baik melalui ponsel mereka.",
    },
    "aq.dp2": {
      en: 'Built using <span class="highlight">Flutter</span> and <span class="highlight">Dart</span> for cross-platform mobile development on iOS and Android, the application prioritizes native performance and beautiful mobile UI. Data persistence is handled through <span class="highlight">SQLite</span> and <span class="highlight">Shared Preferences</span>, while state management utilizes <span class="highlight">Provider</span>. Special attention was given to creating engaging visual progress indicators, smart reminder algorithms using local push notifications, and a gamification system that encourages consistent usage without being intrusive.',
      id: 'Dibangun menggunakan <span class="highlight">Flutter</span> dan <span class="highlight">Dart</span> untuk pengembangan mobile lintas platform di iOS dan Android, aplikasi memprioritaskan performa native dan UI mobile yang indah. Penyimpanan data ditangani melalui <span class="highlight">SQLite</span> dan <span class="highlight">Shared Preferences</span>, sedangkan manajemen state menggunakan <span class="highlight">Provider</span>. Perhatian khusus diberikan pada indikator progres visual yang menarik, algoritma pengingat cerdas menggunakan notifikasi push lokal, serta sistem gamifikasi yang mendorong penggunaan konsisten tanpa terasa mengganggu.',
    },

    /* ============ TIME & TODO ============ */
    "td.ov1": {
      en: '<span class="highlight">Flowly</span> is a personal productivity dashboard on the web (Laravel 12) that unites four main modules in a single platform: <span class="highlight">Task & Project Management</span> (a task list with priorities, schedules, and progress-bar projects), <span class="highlight">Calendar</span> (daily event agenda), <span class="highlight">Finance</span> (transaction recording plus subscription tracking), and <span class="highlight">Focus Timer</span> (pomodoro-style focus sessions linked to tasks).',
      id: '<span class="highlight">Flowly</span> adalah personal productivity dashboard berbasis web (Laravel 12) yang menyatukan empat modul utama dalam satu platform: <span class="highlight">Task & Project Management</span> (daftar tugas dengan prioritas, jadwal, dan proyek berprogress bar), <span class="highlight">Calendar</span> (agenda event harian), <span class="highlight">Finance</span> (pencatatan transaksi + pelacakan langganan), dan <span class="highlight">Focus Timer</span> (sesi fokus ala pomodoro yang terhubung ke tugas).',
    },
    "td.ov2": {
      en: "Its goal is to become a one-stop daily \"command center\", replacing the need to switch between a task manager, calendar, budgeting app, and timer. The main advantage is cross-module data integration: one task can connect to a project plus a focus session; subscriptions that fall due appear alongside monthly expenses; and a summary of everything (today's tasks, late tasks, events, project progress, focus statistics) shows up on the dashboard.",
      id: "Tujuannya menjadi \"command center\" harian satu pintu, menggantikan kebutuhan berpindah antara task manager, kalender, budgeting app, dan timer. Keunggulan utamanya adalah integrasi data lintas modul: satu tugas bisa terhubung ke proyek + sesi fokus; langganan yang jatuh tempo tampil berdampingan dengan pengeluaran bulanan; ringkasan semuanya (tugas hari ini, tugas terlambat, event, progres proyek, statistik fokus) tampil di dashboard.",
    },
    "td.featIntro": {
      en: 'A productivity dashboard with features that are <span class="highlight">integrated</span>, <span class="highlight">modular</span>, and all in one place.',
      id: 'Dashboard produktivitas dengan fitur yang <span class="highlight">terintegrasi</span>, <span class="highlight">modular</span>, dan dalam satu tempat.',
    },
    "td.f1t": { en: "Unified Dashboard", id: "Dashboard Terpadu" },
    "td.f1d": {
      en: "Today's tasks, late tasks, inbox count, today's events, monthly income/expense, subscriptions due within 7 days, active focus session, project progress, and a real-time global search across all modules.",
      id: "Tugas hari ini, tugas terlambat, inbox count, event hari ini, income/expense bulan ini, langganan jatuh tempo 7 hari, sesi fokus aktif, progres proyek, serta global search lintas modul secara real-time.",
    },
    "td.f2t": { en: "Task & Project Management", id: "Task & Project Management" },
    "td.f2d": {
      en: "Task statuses (inbox/todo/in_progress/done), color-coded priorities, due dates, schedules, estimated vs actual time, soft-delete, drag & reorder, and quick capture with natural language date parsing in Indonesian (\"besok jam 5 sore\", \"lusa\", \"minggu depan\").",
      id: "Status tugas (inbox/todo/in_progress/done), prioritas berwarna, due date, jadwal, estimasi vs waktu aktual, soft-delete, drag & reorder, dan quick capture dengan parsing tanggal natural bahasa Indonesia (\"besok jam 5 sore\", \"lusa\", \"minggu depan\").",
    },
    "td.f3t": { en: "Project Progress", id: "Progres Proyek" },
    "td.f3d": {
      en: "Projects with colors, icons, and archive, whose progress is automatically derived from the ratio of completed tasks.",
      id: "Proyek dengan warna, ikon, dan arsip, yang progresnya otomatis dihitung dari rasio tugas selesai.",
    },
    "td.f4t": { en: "Finance & Subscriptions", id: "Finance & Langganan" },
    "td.f4d": {
      en: "Income/expense transactions with categories, payment methods & notes; subscriptions with billing cycles converted to a monthly equivalent plus days-until-bill, weekly reports per category, and a 7-day summary.",
      id: "Transaksi income/expense dengan kategori, metode bayar & catatan; langganan dengan billing cycle yang dikonversi ke setara bulanan + hitungan hari sampai tagihan, laporan mingguan per kategori, dan summary 7 hari.",
    },
    "td.f5t": { en: "Calendar", id: "Kalender" },
    "td.f5d": {
      en: "Event CRUD with start/end times, all-day support, colors, and relations to tasks, exposed through a JSON endpoint for the frontend.",
      id: "CRUD event dengan start/end, all-day, warna, dan relasi ke tugas; tersedia endpoint JSON untuk frontend.",
    },
    "td.f6t": { en: "Focus Timer Linked to Tasks", id: "Focus Timer Terhubung ke Tugas" },
    "td.f6d": {
      en: "Start, pause, cancel, or complete a pomodoro-style focus session tied to a task; when completed, actual minutes are automatically added to that task.",
      id: "Mulai, pause, cancel, atau complete sesi fokus ala pomodoro yang terikat ke tugas; saat selesai, actual minutes otomatis ditambahkan ke tugas tersebut.",
    },
    "td.dp1": {
      en: "The project started with framework & authentication scaffolding using Laravel 12 and Laravel Breeze as the foundation. The schema was developed iteratively — 43 migration files show the gradual process, where each module was built and then enriched (for example, the tasks table started basic, then gained user_id, schedule fields, status & priority, soft-delete, project_id, and sort order). Data isolation is enforced by scoping every query with user_id, protected by auth + verified middleware.",
      id: "Proyek dimulai dengan scaffolding framework & autentikasi menggunakan Laravel 12 dan Laravel Breeze sebagai fondasi. Skema database dikembangkan secara iteratif — 43 file migrasi menunjukkan proses bertahap, di mana setiap modul dibangun lalu diperkaya (contoh: tabel tasks dimulai dari dasar lalu ditambah user_id, schedule fields, status & priority, soft-delete, project_id, sort order). Isolasi data diberlakukan dengan men-scope setiap query dengan user_id, dilindungi middleware auth + verified.",
    },
    "td.dp2": {
      en: 'For testing, <span class="highlight">Pest PHP</span> is used (tests/Feature, tests/Unit) — still the built-in ExampleTest, with no module-specific tests yet. Conventions follow Model binding & Form Request in controllers, <span class="highlight">Blade</span> views, and Laravel Pint style. Setup is automated through a <span class="highlight">composer setup</span> script (install deps + env + migrate + build) and <span class="highlight">composer dev</span> (running the server, queue, and Vite together).',
      id: 'Untuk pengujian digunakan <span class="highlight">Pest PHP</span> (tests/Feature, tests/Unit) — masih berupa ExampleTest bawaan, belum ada test spesifik modul. Konvensi mengikuti Model binding & Form Request pada controller, view <span class="highlight">Blade</span>, dan gaya penulisan Laravel Pint. Setup diotomatiskan melalui script <span class="highlight">composer setup</span> (install deps + env + migrate + build) dan <span class="highlight">composer dev</span> (menjalankan server + queue + vite bersamaan).',
    },

    /* ============ GAME MONOPOLI ============ */
    "mo.ov1": {
      en: '<span class="highlight">Game Monopoli</span> brings the classic monopoly board game to the browser. Players roll dice, move around the board, buy properties, and charge rent as they compete to become the richest player.',
      id: '<span class="highlight">Game Monopoli</span> menghadirkan permainan papan monopoli klasik ke browser. Pemain melempar dadu, bergerak mengelilingi papan, membeli properti, dan memungut sewa saat bersaing menjadi pemain terkaya.',
    },
    "mo.ov2": {
      en: "Recreated with attention to the traditional rules, the game features an animated board, a full economy system, and chance cards that keep every round exciting for friends playing together.",
      id: "Dibuat ulang dengan memperhatikan aturan tradisional, game ini memiliki papan animasi, sistem ekonomi lengkap, dan kartu kesempatan yang membuat setiap ronde seru untuk dimainkan bersama teman.",
    },
    "mo.featIntro": {
      en: 'A board game with features that are <span class="highlight">classic</span>, <span class="highlight">strategic</span>, and playable with friends.',
      id: 'Game papan dengan fitur yang <span class="highlight">klasik</span>, <span class="highlight">strategis</span>, dan dapat dimainkan bersama teman.',
    },
    "mo.f1t": { en: "Turn-Based Multiplayer", id: "Multiplayer Berbasis Giliran" },
    "mo.f1d": {
      en: "Play with friends taking turns on a single device.",
      id: "Bermain dengan teman secara bergiliran dalam satu perangkat.",
    },
    "mo.f2t": { en: "Property Trading", id: "Jual Beli Properti" },
    "mo.f2d": {
      en: "Buy, sell, and rent properties to build your real estate empire.",
      id: "Beli, jual, dan sewakan properti untuk membangun kerajaan properti Anda.",
    },
    "mo.f3t": { en: "Dice & Board", id: "Dadu & Papan" },
    "mo.f3d": {
      en: "Realistic dice rolls and a detailed animated game board.",
      id: "Lemparan dadu realistis dan papan permainan animasi yang detail.",
    },
    "mo.f4t": { en: "Money System", id: "Sistem Uang" },
    "mo.f4d": {
      en: "A full economy with salaries, rent, taxes, and bank money.",
      id: "Ekonomi lengkap dengan gaji, sewa, pajak, dan uang bank.",
    },
    "mo.f5t": { en: "Chance Cards", id: "Kartu Kesempatan" },
    "mo.f5d": {
      en: "Draw chance cards that can change the momentum of the game.",
      id: "Ambil kartu kesempatan yang bisa mengubah arah permainan.",
    },
    "mo.f6t": { en: "Win Condition", id: "Kondisi Menang" },
    "mo.f6d": {
      en: "Classic bankruptcy rule — the last player with money wins.",
      id: "Aturan bangkrut klasik — pemain terakhir yang memiliki uang menjadi pemenang.",
    },
    "mo.dp1": {
      en: "The game recreated the classic monopoly logic with a focus on accurate rules and fun balance. Development prioritized a clean game-state engine so all actions are consistent and fair.",
      id: "Game ini membuat ulang logika monopoli klasik dengan fokus pada aturan yang akurat dan keseimbangan yang seru. Pengembangan mengutamakan engine state permainan yang bersih agar semua aksi konsisten dan adil.",
    },
    "mo.dp2": {
      en: 'Built with <span class="highlight">HTML5</span>, <span class="highlight">CSS3</span>, and vanilla <span class="highlight">JavaScript</span>, the game uses a game-state engine for turn management, ownership, rent calculation, and win detection.',
      id: 'Dibangun dengan <span class="highlight">HTML5</span>, <span class="highlight">CSS3</span>, dan <span class="highlight">JavaScript</span> murni, game ini menggunakan engine state untuk manajemen giliran, kepemilikan, perhitungan sewa, dan deteksi pemenang.',
    },
    /* ============ UI BERSAMA / JASA ============ */
    "ft.services": { en: "Services", id: "Jasa" },
    "ui.theme.dark": { en: "Switch to dark mode", id: "Ganti ke mode gelap" },
    "ui.theme.light": { en: "Switch to light mode", id: "Ganti ke mode terang" },
    "ui.wa": { en: "Chat on WhatsApp", id: "Chat lewat WhatsApp" },
    "ui.top": { en: "Back to top", id: "Kembali ke atas" },
    "ui.share": { en: "Share", id: "Bagikan" },
    "ui.copied": { en: "Link copied", id: "Link tersalin" },
    "ui.prev": { en: "Previous project", id: "Proyek sebelumnya" },
    "ui.next": { en: "Next project", id: "Proyek berikutnya" },
    "ui.crumb.home": { en: "Home", id: "Beranda" },
    "ui.crumb.projects": { en: "Projects", id: "Proyek" },
    "prj.search.ph": { en: "Search projects, tech, keywords...", id: "Cari proyek, teknologi, kata kunci..." },
    "prj.count": { en: "projects shown", id: "proyek tampil" },
    "prj.empty": { en: "No projects match. Try another keyword or filter.", id: "Tidak ada proyek yang cocok. Coba kata kunci atau filter lain." },
    "svc.label": { en: "06 — Services", id: "06 — Jasa" },
    "svc.title": { en: "WEBSITE<br>FOR BUSINESS.", id: "WEBSITE<br>BUAT USAHA." },
    "svc.intro": {
      en: "A one-page website for your business: services or menu with prices, photo gallery, location, opening hours — and a button straight to WhatsApp. Neat on phones, ready for your Instagram bio link.",
      id: "Website satu halaman buat usaha kamu: layanan/menu + harga, galeri foto, lokasi, jam buka — plus tombol langsung ke WhatsApp. Rapi di HP, siap dipasang di link bio Instagram.",
    },
    "svc.avail": { en: "Available for freelance — promo for the first 3 clients", id: "Tersedia untuk freelance — promo 3 klien pertama" },
    "svc.pkg.title": { en: "Packages", id: "Paket Harga" },
    "svc.rb": { en: "k", id: "rb" },
    "svc.jt": { en: "M", id: "jt" },
    "svc.popular": { en: "Most popular", id: "Paling laris" },
    "svc.cta": { en: "Ask via WhatsApp", id: "Tanya via WhatsApp" },
    "svc.p1.time": { en: "Done in 2–3 days", id: "Jadi 2–3 hari" },
    "svc.p1.f1": { en: "1 page: business profile, services/menu + prices", id: "1 halaman: profil usaha, layanan/menu + harga" },
    "svc.p1.f2": { en: "Photo gallery, location/maps, opening hours", id: "Galeri foto, lokasi/maps, jam buka" },
    "svc.p1.f3": { en: "Floating WhatsApp button, neat on phone & desktop", id: "Tombol WhatsApp melayang, rapi di HP & desktop" },
    "svc.p1.f4": { en: "Link ready for Instagram bio & Google Maps", id: "Link siap dipasang di bio Instagram & Google Maps" },
    "svc.p1.f5": { en: "2 revisions, help getting it online", id: "Revisi 2x, dibantu online-kan" },
    "svc.p2.name": { en: "Business", id: "Bisnis" },
    "svc.p2.time": { en: "Done in 3–5 days", id: "Jadi 3–5 hari" },
    "svc.p2.f1": { en: "Everything in Starter", id: "Semua isi paket Starter" },
    "svc.p2.f2": { en: "Fuller catalog of services/products", id: "Katalog layanan/produk lebih lengkap" },
    "svc.p2.f3": { en: "Customer testimonials section", id: "Bagian testimoni pelanggan" },
    "svc.p2.f4": { en: "Basic SEO so Google can find your business", id: "SEO dasar biar usaha muncul di Google" },
    "svc.p2.f5": { en: "3 revisions", id: "Revisi 3x" },
    "svc.p3.time": { en: "Done in 5–7 days", id: "Jadi 5–7 hari" },
    "svc.p3.f1": { en: "Up to 5 pages: Home, About, Services, Gallery, Contact", id: "Sampai 5 halaman: Beranda, Tentang, Layanan, Galeri, Kontak" },
    "svc.p3.f2": { en: "WhatsApp button on every page", id: "Tombol WhatsApp di semua halaman" },
    "svc.p3.f3": { en: "Basic SEO", id: "SEO dasar" },
    "svc.p3.f4": { en: "3 revisions", id: "Revisi 3x" },
    "svc.note": {
      en: "Promo prices are for the first 3 clients. 50% deposit to start, the rest after your website is online. Your own domain is paid separately, registered under your name.",
      id: "Harga promo khusus 3 klien pertama. DP 50% untuk mulai, sisanya setelah website online. Domain sendiri berbayar terpisah, atas nama kamu.",
    },
    "svc.proc.title": { en: "How it works", id: "Cara Kerjanya" },
    "svc.s1.t": { en: "Chat & brief", id: "Chat & brief" },
    "svc.s1.d": { en: "Tell me about your business on WhatsApp. Send your logo (if any), photos, services/menu + prices, address, and opening hours.", id: "Ceritakan usaha kamu lewat WhatsApp. Kirim logo (kalau ada), foto, layanan/menu + harga, alamat, dan jam buka." },
    "svc.s2.t": { en: "50% deposit", id: "DP 50%" },
    "svc.s2.d": { en: "A 50% deposit puts you in the queue and work starts right away.", id: "DP 50% bikin kamu masuk antrean dan pengerjaan langsung mulai." },
    "svc.s3.t": { en: "Build & revise", id: "Dibuat & revisi" },
    "svc.s3.d": { en: "I build the site, you review it, and we revise within your package quota.", id: "Website kubuat, kamu cek hasilnya, lalu kita revisi sesuai jatah paketmu." },
    "svc.s4.t": { en: "Online", id: "Online" },
    "svc.s4.d": { en: "Final payment, then your website goes online — ready to share from your bio and Google Maps.", id: "Pelunasan, lalu website kamu online — siap dibagikan dari bio dan Google Maps." },
    "svc.q1": { en: "I already have Instagram. Why do I need a website?", id: "Sudah punya Instagram, buat apa website?" },
    "svc.a1": { en: "Instagram keeps running — the website complements it. One link in your bio opens your menu, prices, location, and WhatsApp button, and people searching on Google can find your business too.", id: "Instagram tetap jalan, website ini pelengkapnya. Satu link di bio membuka menu, harga, lokasi, dan tombol WhatsApp, dan orang yang cari di Google juga bisa menemukan usaha kamu." },
    "svc.q2": { en: "Is this a monthly subscription?", id: "Ini langganan bulanan?" },
    "svc.a2": { en: "No. The package price is a one-time payment: 50% deposit to start, the rest after the site is online. A custom domain, if you want one, is paid separately under your own name.", id: "Bukan. Harga paket sekali bayar: DP 50% untuk mulai, sisanya setelah website online. Domain sendiri, kalau mau, berbayar terpisah atas nama kamu." },
    "svc.q3": { en: "How long does it take?", id: "Berapa lama pengerjaannya?" },
    "svc.a3": { en: "Starter 2–3 days, Business 3–5 days, Company Profile 5–7 days — counted after your data (photos, menu, prices) is complete.", id: "Starter 2–3 hari, Bisnis 3–5 hari, Company Profile 5–7 hari — dihitung setelah data kamu (foto, menu, harga) lengkap." },
    "svc.q4": { en: "Can I see examples first?", id: "Bisa lihat contohnya dulu?" },
    "svc.a4": { en: "Yes — browse my", id: "Bisa — lihat" },
    "svc.a4.link": { en: "projects", id: "proyek saya" },
    "svc.a4b": { en: ", from business websites to apps and 3D games. Your site will be styled to match your brand.", id: ", dari website usaha sampai aplikasi dan game 3D. Website kamu nanti disesuaikan dengan gaya brand kamu." },
    "svc.final.title": { en: "Ready to put your business online?", id: "Siap bikin usaha kamu online?" },
    "svc.final.cta": { en: "Chat on WhatsApp", id: "Chat di WhatsApp" },
    "cmd.page": { en: "Page", id: "Halaman" },
    "cmd.project": { en: "Project", id: "Proyek" },
    "cmd.action": { en: "Action", id: "Aksi" },
    "cmd.theme": { en: "Toggle dark mode", id: "Ganti mode gelap/terang" },
    "cmd.lang": { en: "Switch language EN/ID", id: "Ganti bahasa EN/ID" },
    "cmd.copyEmail": { en: "Copy email address", id: "Salin alamat email" },
    "cmd.wa": { en: "Chat on WhatsApp", id: "Chat lewat WhatsApp" },
    "cmd.calc": { en: "Price calculator", id: "Kalkulator harga" },
    "cmd.game": { en: "Play mini game: Catch the Star", id: "Main mini-game: Tangkap Bintang" },
    "cmd.ph": { en: "Type a page, project, or action...", id: "Ketik halaman, proyek, atau aksi..." },
    "cmd.empty": { en: "No results", id: "Tidak ada hasil" },
    "cmd.nav": { en: "navigate", id: "navigasi" },
    "cmd.open": { en: "open", id: "buka" },
    "cmd.close": { en: "close", id: "tutup" },
    "cmd.openLabel": { en: "Open command palette (Ctrl+K)", id: "Buka command palette (Ctrl+K)" },
    "game.title": { en: "Catch the Star", id: "Tangkap Bintang" },
    "game.desc": { en: "Click the star as many times as you can in 30 seconds.", id: "Klik bintangnya sebanyak mungkin dalam 30 detik." },
    "game.start": { en: "Start", id: "Mulai" },
    "game.best": { en: "Best", id: "Terbaik" },
    "game.done": { en: "Time! Your score", id: "Waktu habis! Skormu" },
    "game.cta": { en: "Play mini game", id: "Main mini-game" },
    "ct.copyEmail": { en: "Copy email", id: "Salin email" },
    "ct.emailCopied": { en: "Email copied", id: "Email tersalin" },
    "ct.vcard": { en: "Download contact (vCard)", id: "Unduh kontak (vCard)" },
    "prj.f.fav": { en: "Favorites", id: "Favorit" },
    "prj.fav.add": { en: "Save to favorites", id: "Simpan ke favorit" },
    "prj.fav.remove": { en: "Remove from favorites", id: "Hapus dari favorit" },
    "prj.quick": { en: "Quick view", id: "Lihat cepat" },
    "prj.open": { en: "Open project", id: "Buka proyek" },
    "prj.sort.label": { en: "Sort", id: "Urutkan" },
    "prj.sort.default": { en: "Featured", id: "Unggulan" },
    "prj.sort.newest": { en: "Newest", id: "Terbaru" },
    "prj.sort.name": { en: "Name A–Z", id: "Nama A–Z" },
    "prj.view.list": { en: "List view", id: "Tampilan daftar" },
    "prj.view.grid": { en: "Grid view", id: "Tampilan grid" },
    "gh.title": { en: "GitHub, live", id: "GitHub, langsung" },
    "gh.repos": { en: "Public repos", id: "Repo publik" },
    "gh.followers": { en: "Followers", id: "Pengikut" },
    "gh.lang": { en: "Top language", id: "Bahasa terbanyak" },
    "gh.note": { en: "Live from the GitHub API, cached for an hour.", id: "Langsung dari API GitHub, disimpan 1 jam." },
    "gh.fallback": { en: "Live data unavailable right now — see the profile on GitHub.", id: "Data live lagi tidak tersedia — lihat profilnya di GitHub." },
    "calc.title": { en: "Estimate your price", id: "Hitung Estimasi Harga" },
    "calc.intro": { en: "Pick a package and extras — get an instant estimate, then send the summary to WhatsApp.", id: "Pilih paket dan tambahan — estimasi langsung keluar, lalu kirim ringkasannya ke WhatsApp." },
    "calc.type": { en: "Website type", id: "Jenis website" },
    "calc.pages": { en: "Number of pages", id: "Jumlah halaman" },
    "calc.pages.note": { en: "Extra pages beyond the package: +Rp200k each.", id: "Halaman ekstra di luar paket: +Rp200rb per halaman." },
    "calc.addons": { en: "Extras", id: "Tambahan" },
    "calc.a.catalog": { en: "Full product catalog (+Rp300k)", id: "Katalog produk lengkap (+Rp300rb)" },
    "calc.a.booking": { en: "Booking / order form to WhatsApp (+Rp250k)", id: "Form booking/pesan ke WhatsApp (+Rp250rb)" },
    "calc.a.seo": { en: "Extra SEO setup (+Rp200k)", id: "Setup SEO ekstra (+Rp200rb)" },
    "calc.a.copy": { en: "Copywriting help (+Rp150k)", id: "Bantuan copywriting (+Rp150rb)" },
    "calc.total": { en: "Estimate", id: "Estimasi" },
    "calc.dp": { en: "50% deposit", id: "DP 50%" },
    "calc.send": { en: "Send estimate to WhatsApp", id: "Kirim estimasi ke WhatsApp" },
    "calc.note": { en: "Estimate only — final price is confirmed on WhatsApp after a short brief.", id: "Ini estimasi — harga final dikonfirmasi di WhatsApp setelah brief singkat." },
    "calc.flag": { en: "Instant estimate — no sign-up", id: "Estimasi instan — tanpa daftar" },
    "calc.t.starter": { en: "1 page, promo", id: "1 halaman, promo" },
    "calc.t.bisnis": { en: "Catalog + testimonials", id: "Katalog + testimoni" },
    "calc.t.company": { en: "Up to 5 pages", id: "Sampai 5 halaman" },
    "calc.included": { en: "Every package includes: photo gallery, maps/location, contact form, and a floating WhatsApp button.", id: "Semua paket sudah termasuk: galeri foto, maps/lokasi, form kontak, dan tombol WhatsApp melayang." },
    "calc.item.catalog": { en: "Full product/menu catalog", id: "Katalog produk/menu lengkap" },
    "calc.item.cart": { en: "Cart with WhatsApp checkout", id: "Keranjang checkout WhatsApp" },
    "calc.item.booking": { en: "Booking / reservation form", id: "Form booking/reservasi" },
    "calc.item.multilang": { en: "Multi-language (ID/EN)", id: "Multi-bahasa (ID/EN)" },
    "calc.item.copy": { en: "Copywriting help", id: "Bantuan copywriting" },
    "calc.item.logo": { en: "Simple logo", id: "Logo sederhana" },
    "calc.item.seo": { en: "Extra SEO setup", id: "Setup SEO ekstra" },
    "calc.item.maintenance": { en: "Monthly maintenance", id: "Maintenance bulanan" },
    "calc.permonth": { en: "/month", id: "/bulan" },
    "calc.timeline": { en: "Timeline", id: "Timeline" },
    "calc.tl.standard": { en: "Standard", id: "Standar" },
    "calc.tl.express": { en: "Express", id: "Kilat" },
    "calc.days": { en: "days", id: "hari" },
    "calc.included.price": { en: "Included", id: "Termasuk" },
    "calc.business": { en: "Business name (optional)", id: "Nama usaha (opsional)" },
    "calc.business.ph": { en: "e.g. Kedai Kopi Senja", id: "mis. Kedai Kopi Senja" },
    "calc.summary": { en: "Your estimate", id: "Rincian estimasi" },
    "calc.remaining": { en: "Remaining after the site is online", id: "Sisa setelah website online" },
    "calc.cta.home": { en: "Estimate my website price", id: "Hitung harga website saya" },
  };

  var PAGES = {
    en: {
      "index.html": "Nabil — Creative Developer",
      "home.html": "Home — Nabil",
      "about.html": "About — Nabil",
      "projects.html": "Projects — Nabil",
      "skills.html": "Skills — Nabil",
      "contact.html": "Contact — Nabil",
      "resume.html": "Resume — Nabil",
      "services.html": "Services — Nabil",
      "muslimapps.html": "Muslim Apps — Project Detail",
      "weather.html": "Weather App — Project Detail",
      "bmdiesel.html": "BmDiesel — Project Detail",
      "gamepembelajaran.html": "Game Pembelajaran — Project Detail",
      "yayasamufid.html": "Yayasan Mufid — Project Detail",
      "aquatrack.html": "AquaTrack — Project Detail",
      "timeandtodo.html": "Flowly — Project Detail",
      "monopoligame.html": "Game Monopoli — Project Detail",
      "robloxgame.html": "Roblox Game — Project Detail",
      "hideandseek.html": "Hide and Seek 3D — Project Detail",
    },
    id: {
      "index.html": "Nabil — Pengembang Kreatif",
      "home.html": "Beranda — Nabil",
      "about.html": "Tentang — Nabil",
      "projects.html": "Proyek — Nabil",
      "skills.html": "Keterampilan — Nabil",
      "contact.html": "Kontak — Nabil",
      "resume.html": "Curriculum Vitae — Nabil",
      "services.html": "Jasa Website — Nabil",
      "muslimapps.html": "Muslim Apps — Detail Proyek",
      "weather.html": "Aplikasi Cuaca — Detail Proyek",
      "bmdiesel.html": "BmDiesel — Detail Proyek",
      "gamepembelajaran.html": "Game Pembelajaran — Detail Proyek",
      "yayasamufid.html": "Yayasan Mufid — Detail Proyek",
      "aquatrack.html": "AquaTrack — Detail Proyek",
      "timeandtodo.html": "Flowly — Detail Proyek",
      "monopoligame.html": "Game Monopoli — Detail Proyek",
      "robloxgame.html": "Game Roblox — Detail Proyek",
      "hideandseek.html": "Hide and Seek 3D — Detail Proyek",
    },
  };

  var ROLES = {
    en: [
      "Web Developer",
      "Backend Engineer",
      "Laravel Developer",
      "API Builder",
      "Game Developer",
      "Problem Solver",
    ],
    id: [
      "Web Developer",
      "Backend Engineer",
      "Laravel Developer",
      "Pembuat API",
      "Pengembang Game",
      "Pemecah Masalah",
    ],
  };

  var current = (function () {
    try {
      return localStorage.getItem(LS_KEY) === "id" ? "id" : "en";
    } catch (e) {
      return "en";
    }
  })();

  function pageName() {
    var parts = location.pathname.split("/");
    return parts[parts.length - 1] || "index.html";
  }

  function apply() {
    document.documentElement.lang = current;

    var title = PAGES[current][pageName()];
    if (title) document.title = title;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var map = I18N[key];
      if (map && map[current] !== undefined) el.innerHTML = map[current];
    });

    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-ph");
      var map = I18N[key];
      if (map && map[current] !== undefined) el.placeholder = map[current];
    });

    document.dispatchEvent(
      new CustomEvent("langchange", {
        detail: { lang: current, roles: ROLES[current] },
      }),
    );
  }

  function injectToggle() {
    var style = document.createElement("style");
    style.textContent =
      '.lang-toggle{display:inline-flex;align-items:center;gap:0.2rem;padding:0.3rem 0.45rem;border:1px solid rgba(200,162,122,0.4);border-radius:999px;background:rgba(200,162,122,0.08);cursor:pointer;font-family:"Inter",system-ui,sans-serif;font-size:0.64rem;font-weight:700;letter-spacing:0.08em;color:#666;line-height:1;transition:border-color .3s ease,background .3s ease;-webkit-user-select:none;user-select:none}.lang-toggle:hover{border-color:#c8a27a;background:rgba(200,162,122,0.15)}.lang-toggle .lang-btn{padding:0.22rem 0.5rem;border-radius:999px;transition:all .3s ease;color:#666}.lang-toggle .lang-btn.active{background:#7d5f3d;color:#fff}';
    document.head.appendChild(style);

    var buttons = [];

    function render(b) {
      b.innerHTML =
        '<span class="lang-btn' +
        (current === "en" ? " active" : "") +
        '">EN</span>' +
        '<span class="lang-btn' +
        (current === "id" ? " active" : "") +
        '">ID</span>';
    }

    function createButton() {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lang-toggle";
      b.setAttribute("aria-label", "Change language");
      render(b);
      b.addEventListener("click", function () {
        current = current === "en" ? "id" : "en";
        try {
          localStorage.setItem(LS_KEY, current);
        } catch (e) {}
        buttons.forEach(render);
        apply();
      });
      buttons.push(b);
      return b;
    }

    document.querySelectorAll(".top-nav").forEach(function (nav) {
      var links = nav.querySelectorAll(".nav-link");
      var btn = createButton();
      if (links.length > 0 && links[0].parentElement !== nav) {
        links[0].parentElement.appendChild(btn);
      } else {
        nav.appendChild(btn);
      }
    });
  }

  var FOOTER_SKIP = { "index.html": true, "home.html": true };

  function injectFooter() {
    if (FOOTER_SKIP[pageName()]) return;

    var style = document.createElement("style");
    style.textContent =
      '.site-footer{position:relative;z-index:5;margin-top:0;padding:2.2rem 8vw;border-top:1px solid rgba(200,162,122,0.18);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;background:transparent}.site-footer *{font-family:"Inter",system-ui,sans-serif}.site-footer-brand{display:flex;flex-direction:column;gap:0.2rem}.site-footer-name{font-size:0.72rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#111}.site-footer-tag{font-size:0.62rem;letter-spacing:0.06em;color:#666}.site-footer-nav{display:flex;gap:1.6rem;align-items:center}.site-footer-nav a{font-size:0.68rem;font-weight:600;letter-spacing:0.09em;text-transform:uppercase;color:#666;text-decoration:none;transition:color .3s ease}.site-footer-nav a:hover{color:#c8a27a}.site-footer-social{display:flex;gap:0.9rem;align-items:center}.site-footer-social a{width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(0,0,0,0.14);border-radius:50%;color:#666;transition:all .3s ease}.site-footer-social a:hover{border-color:#c8a27a;color:#c8a27a;transform:translateY(-2px)}.site-footer-social svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.site-footer-social svg.wa{fill:currentColor;stroke:none}.site-footer-bottom{width:100%;display:flex;align-items:center;justify-content:space-between;gap:0.6rem;padding-top:1.1rem;border-top:1px solid rgba(0,0,0,0.06);font-size:0.62rem;color:#6f6f6f;letter-spacing:0.05em}@media (max-width:768px){.site-footer{padding:1.6rem 5vw}.site-footer-nav{display:none}.site-footer-social{order:2}.site-footer-bottom{font-size:0.55rem}}';
    document.head.appendChild(style);

    var icons = {
      linkedin: '<svg class="icon" data-icon="linkedin-in" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" focusable="false"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>',
      github: '<svg class="icon" data-icon="github" viewBox="0 0 496 512" fill="currentColor" aria-hidden="true" focusable="false"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"/></svg>',
      wa: '<svg class="icon" data-icon="whatsapp" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" focusable="false"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>',
    };

    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.setAttribute("role", "contentinfo");
    footer.innerHTML =
      '<div class="site-footer-brand">' +
      '<span class="site-footer-name">Muhammad Syafwan Nabil</span>' +
      '<span class="site-footer-tag" data-i18n="ft.built">Always learning · Always building</span>' +
      '</div>' +
      '<nav class="site-footer-nav" aria-label="Footer">' +
      '<a href="home.html" data-i18n="ft.home">Home</a>' +
      '<a href="projects.html" data-i18n="ft.projects">Projects</a>' +
      '<a href="about.html" data-i18n="ft.about">About</a>' +
      '<a href="skills.html" data-i18n="ft.skills">Skills</a>' +
      '<a href="services.html" data-i18n="ft.services">Services</a>' +
      '<a href="resume.html" data-i18n="ft.resume">Resume</a>' +
      '<a href="contact.html" data-i18n="ft.contact">Contact</a>' +
      '</nav>' +
      '<div class="site-footer-social">' +
      '<a href="https://www.linkedin.com/in/muhammad-syafwan-nabil-75a3003a6/" target="_blank" rel="noopener" aria-label="LinkedIn">' +
      icons.linkedin +
      '</a>' +
      '<a href="https://github.com/Shonabil" target="_blank" rel="noopener" aria-label="GitHub">' +
      icons.github +
      '</a>' +
      '<a href="https://wa.me/6281241081143" target="_blank" rel="noopener" aria-label="WhatsApp">' +
      icons.wa +
      '</a>' +
      '</div>' +
      '<div class="site-footer-bottom">' +
      '<span>© ' +
      new Date().getFullYear() +
      ' Muhammad Syafwan Nabil</span>' +
      '<span data-i18n="ft.rights">All rights reserved.</span>' +
      '</div>';

    var base = /\/project\/[^\/]+\.html$/.test(location.pathname) ? "../" : "";
    footer.querySelectorAll(".site-footer-nav a").forEach(function (a) {
      a.href = base + a.getAttribute("href");
    });

    document.body.appendChild(footer);
  }

  function injectSkipLink() {
    var target =
      document.querySelector("main") ||
      document.querySelector(".container") ||
      document.querySelector(".stage") ||
      document.querySelector("h1");
    if (!target) return;
    if (!target.id) target.id = "main-content";
    target.setAttribute("tabindex", "-1");
    var a = document.createElement("a");
    a.className = "skip-link";
    a.href = "#" + target.id;
    a.setAttribute("data-i18n", "ft.skip");
    a.textContent = "Skip to content";
    document.body.insertBefore(a, document.body.firstChild);
  }

  injectFooter();
  injectToggle();
  injectSkipLink();
  apply();

  window.Lang = {
    current: current,
    t: function (key) {
      var map = I18N[key];
      return map ? map[current] : key;
    },
    set: function (lang) {
      current = lang === "id" ? "id" : "en";
      try {
        localStorage.setItem(LS_KEY, current);
      } catch (e) {}
      apply();
      document.querySelectorAll(".lang-btn").forEach(function (el) {
        el.classList.toggle(
          "active",
          el.textContent === (current === "en" ? "EN" : "ID"),
        );
      });
    },
  };
})();
