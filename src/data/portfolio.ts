import type { Lang } from "@/context/LanguageContext";

export interface NavItem {
  id: string;
  label: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: string;
  status: string;
  statusType: "learning" | "daily" | "exploring";
  description: string;
  accent: string;
}

export interface ExperienceItem {
  id: string;
  type: "work" | "organization";
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface CourseItem {
  id: string;
  title: string;
  track: "math" | "data" | "design";
  trackLabel: string;
  description: string;
}

export interface LabConceptItem {
  id: string;
  badge: string;
  title: string;
  tools: string[];
  context: string;
  outcome: string;
  metricLabel: string;
  metricValue: string;
}

export interface EducationItem {
  institution: string;
  period: string;
  program: string;
  details: string;
}

export interface PortfolioContent {
  nav: {
    brandRole: string;
    links: NavItem[];
  };
  hero: {
    statusBadge: string;
    greeting: string;
    name: string;
    roleHeadline: string;
    aboutTitle: string;
    aboutBody: string[];
    location: string;
    scheduleBadge: string;
    cvSectionLabel: string;
    downloadCvEn: string;
    downloadCvId: string;
    downloadPortfolioPdf: string;
    downloadPortfolioLoading: string;
    kpis: { value: string; label: string; sub: string }[];
  };
  toolkit: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tools: ToolItem[];
    codeSectionTitle: string;
    codeSectionSubtitle: string;
    tabs: {
      id: "python" | "sql" | "bi";
      label: string;
      filename: string;
      caption: string;
      code?: string;
    }[];
    softAndAdminTitle: string;
    adminSkills: string[];
    personalSkills: string[];
  };
  howIWork: {
    eyebrow: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    profiles: {
      framework: string;
      value: string;
      detail: string;
    }[];
    pillars: {
      id: string;
      title: string;
      description: string;
    }[];
    bigFiveTitle: string;
    bigFive: {
      id: string;
      label: string;
      score: number;
      level: string;
      note: string;
    }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    balanceBannerTitle: string;
    balanceBannerBody: string;
    workLabel: string;
    orgLabel: string;
    items: ExperienceItem[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewProjectCta: string;
  };
  academic: {
    eyebrow: string;
    title: string;
    subtitle: string;
    courseworkHeading: string;
    filterLabels: {
      all: string;
      math: string;
      data: string;
      design: string;
    };
    courses: CourseItem[];
    labHeading: string;
    labSubtitle: string;
    labConcepts: LabConceptItem[];
  };
  education: {
    eyebrow: string;
    title: string;
    items: EducationItem[];
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    availabilityNote: string;
    buttons: {
      emailLabel: string;
      linkedinLabel: string;
      instagramLabel: string;
      githubLabel: string;
    };
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}

export const CONTACT_LINKS = {
  email: "alexshandy03@gmail.com",
  mailto: "mailto:alexshandy03@gmail.com",
  instagram:
    "https://www.instagram.com/rigitashan/?utm_source=ig_web_button_share_sheet",
  linkedin: "https://www.linkedin.com/in/alexandra-brigita-shandy/",
  github: "https://github.com/alexshandy03/Portofolio.git",
};

export const CV_FILES = {
  en: "/cv/CV-Alexandra-Brigita-Shandy-EN.pdf",
  id: "/cv/CV-Alexandra-Brigita-Shandy-ID.pdf",
};

export const PORTFOLIO_DATA: Record<Lang, PortfolioContent> = {
  id: {
    nav: {
      brandRole: "Portofolio Data Science",
      links: [
        { id: "about", label: "About Me" },
        { id: "how-i-work", label: "How I Work" },
        { id: "projects", label: "Proyek" },
        { id: "experience", label: "Experience" },
        { id: "contact", label: "Contact" },
      ],
    },
    hero: {
      statusBadge: "Terbuka untuk Magang & Kolaborasi Data",
      greeting: "Halo, saya",
      name: "Alexandra Brigita Shandy",
      roleHeadline:
        "Mahasiswi Data Science Semester 1 · Staf Laboratorium & Lingkungan Hidup · Intern SGA",
      aboutTitle: "Tentang Saya",
      aboutBody: [
        "Saya adalah mahasiswi semester pertama Program Studi Data Science di Cakrawala University yang juga berkarier di operasional pendidikan. Siang hari saya bekerja sebagai Staf Lingkungan Hidup dan Laboran di SMA; malam hari saya kuliah Data Science — ritme yang melatih saya berpikir cepat, beradaptasi, dan tetap rapi dalam eksekusi.",
        "Dengan lebih dari tiga tahun mengelola inventaris laboratorium, memfasilitasi praktikum, menyusun LPJ, serta menjadi PIC Lomba Stand Up Comedy di Cakrawala Arena, saya menggabungkan rasa ingin tahu analitis dengan komunikasi yang aktif. Kini saya membangun fondasi kuat di Python, MySQL, Power BI, dan Tableau untuk mengubah observasi lapangan menjadi keputusan berbasis data.",
      ],
      location: "Bekasi, Jawa Barat, Indonesia",
      scheduleBadge: "Kerja Siang · Kuliah Malam",
      cvSectionLabel: "Unduh CV (Format ATS PDF)",
      downloadCvEn: "Download CV (English)",
      downloadCvId: "Unduh CV (Indonesia)",
      downloadPortfolioPdf: "Unduh Portfolio (PDF)",
      downloadPortfolioLoading: "Mengunduh…",
      kpis: [
        {
          value: "3+ Tahun",
          label: "Operasional & Lab",
          sub: "Yayasan Wacana Bhakti (2023–Sekarang)",
        },
        {
          value: "Semester 1",
          label: "Sains Data",
          sub: "Cakrawala University (Kelas Malam)",
        },
        {
          value: "PIC Lomba",
          label: "Intern SGA",
          sub: "Stand Up Comedy · Cakrawala Arena",
        },
      ],
    },
    toolkit: {
      eyebrow: "Data Science Stack & Skills",
      title: "Perangkat Data Science & Fondasi Operasional",
      subtitle:
        "Menggabungkan keterampilan analitik data yang sedang dipelajari di bangku kuliah dengan pengalaman nyata pengelolaan data inventaris dan pelaporan harian.",
      tools: [
        {
          id: "python",
          name: "Python",
          category: "Programming & Logic",
          status: "Sedang Dipelajari",
          statusType: "learning",
          description:
            "Mempelajari logika algoritma, struktur data dasar, dan fondasi pemrograman untuk analisis data.",
          accent: "from-emerald-600 to-teal-700",
        },
        {
          id: "mysql",
          name: "MySQL / SQL",
          category: "Relational Database",
          status: "Sedang Dipelajari",
          statusType: "learning",
          description:
            "Belajar perancangan tabel, query SELECT, pengelompokan data, dan pencatatan inventaris terstruktur.",
          accent: "from-green-700 to-emerald-800",
        },
        {
          id: "powerbi",
          name: "Power BI",
          category: "Business Intelligence",
          status: "Sedang Dipelajari",
          statusType: "learning",
          description:
            "Mempelajari pembuatan dashboard interaktif, visualisasi KPI, dan pelaporan data yang mudah dibaca.",
          accent: "from-teal-600 to-emerald-700",
        },
        {
          id: "tableau",
          name: "Tableau",
          category: "Data Visualization",
          status: "Eksplorasi Visual",
          statusType: "exploring",
          description:
            "Mengeksplorasi teknik visual storytelling untuk mendukung mata kuliah Data Visualization.",
          accent: "from-emerald-700 to-green-900",
        },
        {
          id: "excel",
          name: "Microsoft Excel",
          category: "Spreadsheet & Reporting",
          status: "Digunakan Harian (3+ Thn)",
          statusType: "daily",
          description:
            "Digunakan sehari-hari untuk pencatatan inventaris laboratorium, stok alat/bahan, dan rekap LPJ.",
          accent: "from-green-600 to-emerald-700",
        },
        {
          id: "sheets",
          name: "Google Sheets",
          category: "Collaborative Tracking",
          status: "Digunakan Harian",
          statusType: "daily",
          description:
            "Menyusun matriks lomba, rundown Cakrawala Arena, dan pelacakan kebutuhan operasional tim secara kolaboratif.",
          accent: "from-emerald-500 to-green-700",
        },
      ],
      codeSectionTitle: "Simulasi Analitik Data Laboratorium & Kepanitiaan",
      codeSectionSubtitle:
        "Bagaimana pengalaman operasional harian saya diterjemahkan ke dalam pola pikir Python, MySQL, dan dashboard BI.",
      tabs: [
        {
          id: "python",
          label: "Python",
          filename: "lab_inventory_check.py",
          caption:
            "Contoh logika Python sederhana untuk memeriksa ketersediaan alat praktikum sebelum kelas dimulai.",
          code: `# Simulasi pengecekan kesiapan alat praktikum laboratorium
inventory = [
    {"item": "Mikroskop Siswa", "available": 18, "needed": 15},
    {"item": "Gelas Beaker 250ml", "available": 24, "needed": 24},
    {"item": "Pipet Tetes", "available": 10, "needed": 16},
]

restock_list = [
    row["item"] for row in inventory if row["available"] < row["needed"]
]
print("Perlu pengadaan / LPJ:", restock_list)`,
        },
        {
          id: "sql",
          label: "MySQL",
          filename: "lab_lpj_query.sql",
          caption:
            "Contoh query MySQL untuk memantau kategori alat laboratorium yang membutuhkan pemeliharaan atau pengadaan.",
          code: `-- Query inventaris laboratorium untuk persiapan praktikum & LPJ
SELECT
    kategori_alat,
    COUNT(id_alat) AS total_unit,
    SUM(CASE WHEN status = 'Siap Pakai' THEN 1 ELSE 0 END) AS unit_siap,
    SUM(CASE WHEN status = 'Perlu Pengadaan' THEN 1 ELSE 0 END) AS butuh_lpj
FROM inventaris_laboratorium
GROUP BY kategori_alat
ORDER BY butuh_lpj DESC;`,
        },
        {
          id: "bi",
          label: "Power BI & Tableau",
          filename: "dashboard_metrics_preview",
          caption:
            "Pratinjau metrik visual ala Power BI / Tableau yang memadukan kesiapan praktikum dan milestone kepanitiaan.",
        },
      ],
      softAndAdminTitle: "Kompetensi Administrasi, Operasional & Personal",
      adminSkills: [
        "Pengelolaan Inventaris Lab",
        "Penyusunan Laporan Pertanggungjawaban (LPJ)",
        "Persiapan Peralatan Praktikum",
        "Administrasi & Dokumentasi",
        "Koordinasi Lintas Divisi & Rundown",
      ],
      personalSkills: [
        "Manajemen Waktu (Kerja & Kuliah)",
        "Ketelitian & Tanggung Jawab",
        "Komunikasi Peserta & Tim",
        "Kerja Sama Tim",
        "Kemampuan Beradaptasi",
      ],
    },
    howIWork: {
      eyebrow: "Cara Saya Bekerja",
      title: "How I Work",
      subtitle:
        "Gaya kerja saya dibentuk oleh profil ENTP-A dan minat RIASEC Investigative–Social: analitis, komunikatif, dan senang menguji gagasan hingga menjadi solusi yang bisa dijalankan.",
      paragraphs: [
        "Sebagai ENTP-A (Ahli Debat), saya nyaman mempertanyakan asumsi, menghubungkan ide yang tampak terpisah, dan membawa diskusi menuju opsi yang lebih tajam. Di ruang data maupun operasional, saya tidak berhenti pada “sudah biasa dilakukan” — saya ingin tahu mengapa pola itu muncul dan bagaimana cara memperbaikinya.",
        "Hasil RIASEC saya menempatkan Investigative dan Social sebagai skor tertinggi. Artinya saya senang meneliti, mengurai masalah kompleks, dan sekaligus bekerja dengan orang: menjelaskan temuan, memfasilitasi praktikum, serta mengoordinasikan tim event agar semua pihak bergerak searah.",
        "Extraversion yang tinggi membuat saya energik dalam kolaborasi dan presentasi gagasan, sementara skor Conscientiousness yang seimbang membantu saya tetap terstruktur saat menyusun inventaris, LPJ, dan rencana kerja. Kombinasi ini yang saya bawa ke perjalanan Data Science: rasa ingin tahu yang aktif, komunikasi yang jelas, dan eksekusi yang bisa dipertanggungjawabkan.",
      ],
      profiles: [
        {
          framework: "MBTI",
          value: "ENTP-A · Ahli Debat",
          detail:
            "Cepat melihat peluang, senang menguji ide, dan membawa energi ke diskusi solusi.",
        },
        {
          framework: "RIASEC",
          value: "Investigative + Social",
          detail:
            "Analitis & penasaran (16) berpadu dengan orientasi orang & kolaborasi (16).",
        },
      ],
      pillars: [
        {
          id: "probe",
          title: "Uji Gagasan, Cari Pola",
          description:
            "Saya mulai dari pertanyaan tajam: data apa yang hilang, asumsi mana yang lemah, dan sinyal apa yang bisa diukur.",
        },
        {
          id: "connect",
          title: "Hubungkan Orang & Insight",
          description:
            "Temuan baru berharga jika bisa dijelaskan. Saya menerjemahkan observasi lab, event, dan data menjadi bahasa yang dipahami tim.",
        },
        {
          id: "build",
          title: "Ubah Ide Jadi Sistem",
          description:
            "Dari brainstorming ke checklist, query, dashboard, atau rundown — saya mendorong ide sampai punya bentuk operasional.",
        },
        {
          id: "adapt",
          title: "Adaptif, Tetap Bertanggung Jawab",
          description:
            "Jadwal kerja–kuliah yang padat melatih saya bergerak cepat tanpa mengorbankan ketelitian dokumentasi dan follow-up.",
        },
      ],
      bigFiveTitle: "Big Five · Snapshot Kerja Saya",
      bigFive: [
        {
          id: "o",
          label: "Keterbukaan",
          score: 51,
          level: "Rata-rata",
          note: "Terbuka pada ide baru tanpa kehilangan fokus praktis.",
        },
        {
          id: "c",
          label: "Kehati-hatian",
          score: 51,
          level: "Rata-rata",
          note: "Cukup terstruktur untuk inventaris, LPJ, dan tenggat.",
        },
        {
          id: "e",
          label: "Ekstraversi",
          score: 66,
          level: "Tinggi",
          note: "Energi tinggi untuk koordinasi, presentasi, dan diskusi.",
        },
        {
          id: "a",
          label: "Keramahan",
          score: 49,
          level: "Rata-rata",
          note: "Kolaboratif, tetap tegas saat menantang ide yang lemah.",
        },
        {
          id: "n",
          label: "Neurotisisme",
          score: 43,
          level: "Rata-rata",
          note: "Stabil cukup untuk menanggung tekanan kerja + kuliah.",
        },
      ],
    },
    experience: {
      eyebrow: "Pengalaman Kerja & Organisasi",
      title: "Jejak Pengalaman Nyata",
      subtitle:
        "Setiap kartu di bawah ini merangkum tanggung jawab nyata saya baik di dunia kerja profesional maupun organisasi mahasiswa.",
      balanceBannerTitle: "Disiplin Mahasiswi Profesional (Siang Bekerja · Malam Kuliah)",
      balanceBannerBody:
        "Menjalani peran penuh sebagai staf operasional di sekolah pada siang hari sambil menyelesaikan perkuliahan Data Science dan kepanitiaan SGA pada malam hari melatih ketahanan, manajemen waktu, dan ketelitian saya dalam mengeksekusi target.",
      workLabel: "Pengalaman Kerja",
      orgLabel: "Pengalaman Organisasi",
      items: [
        {
          id: "laboran",
          type: "work",
          organization: "Yayasan Wacana Bhakti (SMA)",
          role: "Laboran (Staf Laboratorium)",
          period: "September 2023 – Sekarang",
          location: "Institusi Pendidikan Menengah Atas",
          summary:
            "Memastikan kesiapan fasilitas, peralatan, bahan praktikum, serta tertib administrasi dan inventaris laboratorium sekolah.",
          highlights: [
            "Menyiapkan peralatan dan bahan praktikum agar siswa dapat mengikuti kegiatan praktikum dengan baik.",
            "Melakukan pencatatan, pengelolaan inventaris, serta memantau ketersediaan alat secara berkala.",
            "Membantu guru dalam persiapan teknis dan pelaksanaan kegiatan praktikum di kelas.",
            "Membersihkan dan melakukan pemeliharaan rutin terhadap peralatan serta ruang laboratorium.",
            "Menyusun laporan pertanggungjawaban (LPJ) pembelian alat dan bahan praktikum.",
          ],
          tags: ["Inventaris Data", "LPJ & Administrasi", "Fasilitasi Praktikum", "Ketelitian"],
        },
        {
          id: "lingkungan",
          type: "work",
          organization: "Yayasan Wacana Bhakti (SMA)",
          role: "Staf Lingkungan Hidup",
          period: "September 2023 – Sekarang",
          location: "Institusi Pendidikan Menengah Atas",
          summary:
            "Menjaga kebersihan, kerapian, dan kenyamanan lingkungan sekolah serta mendukung kelancaran kegiatan institusional.",
          highlights: [
            "Menjaga kebersihan dan kerapian area institusi sesuai dengan area tanggung jawab harian.",
            "Melaksanakan kegiatan kebersihan rutin secara konsisten (menyapu, mengepel, dan pengelolaan sampah).",
            "Berpartisipasi aktif dalam kepanitiaan berbagai kegiatan institusi untuk persiapan dan pelaksanaan acara.",
          ],
          tags: ["Operasional Harian", "Kedisiplinan", "Kepanitiaan Sekolah", "Kerja Tim"],
        },
        {
          id: "sga-cakrawala",
          type: "organization",
          organization: "Student Government Association (SGA) · Cakrawala University",
          role: "Intern SGA — PIC Lomba Stand Up Comedy (Cakrawala Arena)",
          period: "2026 – Sekarang",
          location: "Cakrawala University",
          summary:
            "Dipercaya menjadi Person in Charge (PIC) untuk memastikan kompetisi Stand Up Comedy dalam ajang Cakrawala Arena berjalan tertib dan sukses.",
          highlights: [
            "Merancang konsep acara serta menyusun panduan teknis (juknis) lomba Stand Up Comedy.",
            "Membuat matriks lomba dan rundown terperinci untuk mengatur alur waktu kompetisi.",
            "Berkoordinasi intensif dengan divisi lain guna memenuhi seluruh kebutuhan teknis dan operasional lomba.",
            "Meneruskan informasi, aturan, dan pembaruan jadwal secara jelas kepada para peserta.",
          ],
          tags: ["Event PIC", "Matriks & Rundown", "Koordinasi Divisi", "Komunikasi Peserta"],
        },
      ],
    },
    projectsSection: {
      eyebrow: "Proyek Data Analytics",
      title: "Studi Kasus dari Kelas ke Insight",
      subtitle:
        "Empat deliverable kuliah yang menerapkan statistik, visualisasi, algoritma, dan machine learning ke pertanyaan bisnis nyata.",
      viewProjectCta: "Lihat proyek",
    },
    academic: {
      eyebrow: "Akademik & Learning Lab",
      title: "Fondasi Mata Kuliah Semester 1 & Konsep Terapan",
      subtitle:
        "Meskipun masih berada di semester awal dan terus membangun proyek, mata kuliah berikut membentuk pola pikir analitis, matematis, dan visualisasi data saya.",
      courseworkHeading: "Mata Kuliah Semester 1 — Cakrawala University",
      filterLabels: {
        all: "Semua (8)",
        math: "Matematika & Logika",
        data: "Data & Pemrograman",
        design: "Desain & Karier",
      },
      courses: [
        {
          id: "msf",
          title: "Mathematical and Statistical Foundations",
          track: "math",
          trackLabel: "Matematika & Logika",
          description:
            "Dasar probabilitas, statistika deskriptif, dan penalaran kuantitatif untuk membaca pola data.",
        },
        {
          id: "discrete",
          title: "Discrete Mathematics",
          track: "math",
          trackLabel: "Matematika & Logika",
          description:
            "Logika himpunan, relasi, kombinatorika, dan struktur diskrit yang menopang pemodelan database & algoritma.",
        },
        {
          id: "calculus",
          title: "Differential Calculus",
          track: "math",
          trackLabel: "Matematika & Logika",
          description:
            "Konsep limit, turunan, dan laju perubahan sebagai landasan optimasi dalam ilmu data.",
        },
        {
          id: "fds",
          title: "Foundations of Data Science",
          track: "data",
          trackLabel: "Data & Pemrograman",
          description:
            "Pengenalan alur kerja Data Science mulai dari pengumpulan data, pembersihan, hingga penyampaian insight.",
        },
        {
          id: "algorithms",
          title: "Algorithms",
          track: "data",
          trackLabel: "Data & Pemrograman",
          description:
            "Perancangan langkah penyelesaian masalah secara terstruktur dan efisien sebagai dasar pemrograman Python.",
        },
        {
          id: "dataviz",
          title: "Data Visualization",
          track: "data",
          trackLabel: "Data & Pemrograman",
          description:
            "Prinsip penyajian grafik yang akurat dan komunikatif menggunakan tools seperti Power BI & Tableau.",
        },
        {
          id: "design-thinking",
          title: "Design Thinking",
          track: "design",
          trackLabel: "Desain & Karier",
          description:
            "Pendekatan empati dan pemecahan masalah berbasis pengguna untuk merancang solusi yang relevan.",
        },
        {
          id: "career-design",
          title: "Career and Design Development",
          track: "design",
          trackLabel: "Desain & Karier",
          description:
            "Perencanaan pengembangan karier, penyusunan portofolio profesional, dan komunikasi diri di dunia kerja.",
        },
      ],
      labHeading: "Applied Learning Lab (Konsep & Latihan Terapan)",
      labSubtitle:
        "Inisiatif belajar mandiri yang menghubungkan kebutuhan nyata di tempat kerja dan organisasi dengan tools Data Science yang sedang saya pelajari.",
      labConcepts: [
        {
          id: "lab-schema",
          badge: "Konsep Terapan · Lab",
          title: "Skema Inventaris Laboratorium & Rekap LPJ",
          tools: ["MySQL", "Microsoft Excel"],
          context:
            "Terinspirasi dari tugas rutin sebagai Laboran dalam memantau ketersediaan alat dan menyusun LPJ pengadaan.",
          outcome:
            "Merancang struktur tabel relasional sederhana untuk mencatat kondisi alat, peminjaman praktikum, dan kebutuhan restock.",
          metricLabel: "Fokus Latihan",
          metricValue: "SQL Schema & LPJ",
        },
        {
          id: "arena-matrix",
          badge: "Konsep Terapan · Organisasi",
          title: "Matriks & Rundown Lomba Cakrawala Arena",
          tools: ["Google Sheets", "Power BI"],
          context:
            "Berdasarkan tanggung jawab nyata sebagai PIC Stand Up Comedy dalam mengatur alur peserta dan koordinasi lintas divisi.",
          outcome:
            "Menyusun matriks jadwal dan konsep pelacakan kesiapan sesi lomba agar komunikasi peserta dan panitia tetap sinkron.",
          metricLabel: "Fokus Latihan",
          metricValue: "Event Ops Matrix",
        },
        {
          id: "viz-practice",
          badge: "Latihan Semester 1",
          title: "Eksplorasi Visualisasi Data & Logika Python",
          tools: ["Python", "Power BI", "Tableau"],
          context:
            "Menghubungkan materi mata kuliah Foundations of Data Science, Algorithms, dan Data Visualization.",
          outcome:
            "Membangun latihan pembersihan tabel sederhana di Python serta eksplorasi tampilan metrik visual pada Power BI dan Tableau.",
          metricLabel: "Fokus Latihan",
          metricValue: "Semester 1 Practice",
        },
      ],
    },
    education: {
      eyebrow: "Riwayat Pendidikan",
      title: "Latar Belakang Pendidikan",
      items: [
        {
          institution: "Cakrawala University",
          period: "September 2026 – Sekarang",
          program: "Program Studi Data Science (Sains Data) — Semester 1",
          details:
            "Menempuh kelas malam sebagai mahasiswi profesional sambil aktif berkontribusi dalam Student Government Association (SGA).",
        },
        {
          institution: "SMA Handayani",
          period: "Juli 2020 – Mei 2023",
          program: "Jurusan Ilmu Pengetahuan Sosial (IPS)",
          details:
            "Menyelesaikan pendidikan menengah atas sebelum langsung terjun berkarier di lingkungan institusi pendidikan.",
        },
      ],
    },
    cta: {
      eyebrow: "Mari Terhubung & Berkolaborasi",
      title: "Tertarik bekerja sama atau berdiskusi seputar Data & Operasional?",
      description:
        "Saya selalu bersemangat untuk belajar lebih cepat, berkontribusi dalam tim, dan mengeksplorasi peluang magang, proyek awal Data Science / Data Analytics, maupun kolaborasi lainnya. Jangan ragu untuk menghubungi saya melalui platform pilihan Anda!",
      availabilityNote:
        "Tersedia untuk diskusi kolaborasi, peluang magang fleksibel, atau proyek pemula Data Analytics.",
      buttons: {
        emailLabel: "Kirim Email",
        linkedinLabel: "LinkedIn",
        instagramLabel: "Instagram",
        githubLabel: "GitHub",
      },
    },
    footer: {
      rights: "© 2026 Alexandra Brigita Shandy. Disusun dengan dedikasi.",
      builtWith: "Dibangun menggunakan Next.js & Tailwind CSS · Bahasa: ID / EN",
    },
  },
  en: {
    nav: {
      brandRole: "Data Science Portfolio",
      links: [
        { id: "about", label: "About Me" },
        { id: "how-i-work", label: "How I Work" },
        { id: "projects", label: "Projects" },
        { id: "experience", label: "Experience" },
        { id: "contact", label: "Contact" },
      ],
    },
    hero: {
      statusBadge: "Open to Data Internships & Collaborations",
      greeting: "Hello, I am",
      name: "Alexandra Brigita Shandy",
      roleHeadline:
        "1st-Semester Data Science Student · Lab & Environmental Staff · SGA Intern",
      aboutTitle: "About Me",
      aboutBody: [
        "I am a first-semester Data Science undergraduate at Cakrawala University and a working professional in educational operations. By day I serve as Environmental Staff and Laboratory Staff at a senior high school; by night I study Data Science — a rhythm that trains me to think quickly, adapt, and still execute with care.",
        "With over three years managing laboratory inventory, facilitating practicums, compiling LPJ reports, and leading as PIC for Cakrawala Arena’s Stand Up Comedy competition, I combine analytical curiosity with active communication. I am now building a strong foundation in Python, MySQL, Power BI, and Tableau to turn field observations into data-informed decisions.",
      ],
      location: "Bekasi, West Java, Indonesia",
      scheduleBadge: "Work by Day · Study by Night",
      cvSectionLabel: "Download CV (ATS PDF Format)",
      downloadCvEn: "Download CV (English)",
      downloadCvId: "Unduh CV (Indonesia)",
      downloadPortfolioPdf: "Download Portfolio (PDF)",
      downloadPortfolioLoading: "Generating…",
      kpis: [
        {
          value: "3+ Years",
          label: "Lab & Operations",
          sub: "Yayasan Wacana Bhakti (2023–Present)",
        },
        {
          value: "Semester 1",
          label: "Data Science",
          sub: "Cakrawala University (Evening Track)",
        },
        {
          value: "Event PIC",
          label: "SGA Intern",
          sub: "Stand Up Comedy · Cakrawala Arena",
        },
      ],
    },
    toolkit: {
      eyebrow: "Data Science Stack & Skills",
      title: "Data Science Toolkit & Operational Foundation",
      subtitle:
        "Bridging emerging analytical tools from my Data Science coursework with real-world habits in inventory logging, structured documentation, and accountability reporting.",
      tools: [
        {
          id: "python",
          name: "Python",
          category: "Programming & Logic",
          status: "Currently Learning",
          statusType: "learning",
          description:
            "Building programming fundamentals, algorithmic thinking, and foundational data handling logic.",
          accent: "from-emerald-600 to-teal-700",
        },
        {
          id: "mysql",
          name: "MySQL / SQL",
          category: "Relational Database",
          status: "Currently Learning",
          statusType: "learning",
          description:
            "Learning table design, SELECT queries, grouping, and structured inventory record modeling.",
          accent: "from-green-700 to-emerald-800",
        },
        {
          id: "powerbi",
          name: "Power BI",
          category: "Business Intelligence",
          status: "Currently Learning",
          statusType: "learning",
          description:
            "Learning to craft interactive dashboards, KPI cards, and clear operational reporting views.",
          accent: "from-teal-600 to-emerald-700",
        },
        {
          id: "tableau",
          name: "Tableau",
          category: "Data Visualization",
          status: "Visual Exploration",
          statusType: "exploring",
          description:
            "Exploring visual storytelling practices to complement my Data Visualization coursework.",
          accent: "from-emerald-700 to-green-900",
        },
        {
          id: "excel",
          name: "Microsoft Excel",
          category: "Spreadsheet & Reporting",
          status: "Daily Use (3+ Yrs)",
          statusType: "daily",
          description:
            "Used daily for laboratory inventory tracking, stock monitoring, and LPJ procurement summaries.",
          accent: "from-green-600 to-emerald-700",
        },
        {
          id: "sheets",
          name: "Google Sheets",
          category: "Collaborative Tracking",
          status: "Daily Use",
          statusType: "daily",
          description:
            "Managing competition matrices, Cakrawala Arena rundowns, and cross-team operational checklists.",
          accent: "from-emerald-500 to-green-700",
        },
      ],
      codeSectionTitle: "Lab & Event Operations Through a Data Lens",
      codeSectionSubtitle:
        "How my day-to-day operational work translates naturally into Python logic, MySQL queries, and BI metrics.",
      tabs: [
        {
          id: "python",
          label: "Python",
          filename: "lab_inventory_check.py",
          caption:
            "A simple Python check simulating practicum equipment readiness verification prior to class.",
          code: `# Lab practicum equipment readiness check
inventory = [
    {"item": "Student Microscope", "available": 18, "needed": 15},
    {"item": "Beaker Glass 250ml", "available": 24, "needed": 24},
    {"item": "Dropper Pipette", "available": 10, "needed": 16},
]

restock_list = [
    row["item"] for row in inventory if row["available"] < row["needed"]
]
print("Items needing procurement / LPJ:", restock_list)`,
        },
        {
          id: "sql",
          label: "MySQL",
          filename: "lab_lpj_query.sql",
          caption:
            "An example MySQL query summarizing laboratory equipment categories ready for use vs. requiring procurement.",
          code: `-- Lab inventory summary for practicum prep & LPJ reporting
SELECT
    equipment_category,
    COUNT(item_id) AS total_units,
    SUM(CASE WHEN status = 'Ready' THEN 1 ELSE 0 END) AS units_ready,
    SUM(CASE WHEN status = 'Restock Needed' THEN 1 ELSE 0 END) AS needs_lpj
FROM lab_inventory
GROUP BY equipment_category
ORDER BY needs_lpj DESC;`,
        },
        {
          id: "bi",
          label: "Power BI & Tableau",
          filename: "dashboard_metrics_preview",
          caption:
            "A Power BI / Tableau style visual preview combining lab readiness and event coordination milestones.",
        },
      ],
      softAndAdminTitle: "Administration, Operations & Interpersonal Strengths",
      adminSkills: [
        "Laboratory Inventory Management",
        "Accountability Reporting (LPJ)",
        "Practicum Equipment Preparation",
        "Administration & Documentation",
        "Cross-Division Coordination & Rundowns",
      ],
      personalSkills: [
        "Time Management (Work & Study)",
        "Attention to Detail & Reliability",
        "Participant & Team Communication",
        "Teamwork & Collaboration",
        "Adaptability",
      ],
    },
    howIWork: {
      eyebrow: "Working Style",
      title: "How I Work",
      subtitle:
        "My working style is shaped by an ENTP-A profile and Investigative–Social RIASEC interests: analytical, communicative, and eager to pressure-test ideas until they become workable solutions.",
      paragraphs: [
        "As an ENTP-A (Debater), I am comfortable challenging assumptions, connecting ideas that seem unrelated, and steering discussions toward sharper options. In both data and operations work, I rarely settle for “this is how we always do it” — I want to understand why a pattern appears and how to improve it.",
        "My RIASEC results place Investigative and Social at the top. That means I enjoy researching and unpacking complex problems, while also working closely with people: explaining findings, facilitating practicums, and aligning event teams so everyone moves in the same direction.",
        "High Extraversion gives me energy for collaboration and presenting ideas, while balanced Conscientiousness keeps me structured when managing inventory, LPJ reports, and deadlines. That mix is what I bring into Data Science: active curiosity, clear communication, and accountable execution.",
      ],
      profiles: [
        {
          framework: "MBTI",
          value: "ENTP-A · Debater",
          detail:
            "Quick to spot openings, eager to test ideas, and energizing in solution-focused discussions.",
        },
        {
          framework: "RIASEC",
          value: "Investigative + Social",
          detail:
            "Analytical curiosity (16) paired with people-oriented collaboration (16).",
        },
      ],
      pillars: [
        {
          id: "probe",
          title: "Probe Ideas, Find Patterns",
          description:
            "I start with sharp questions: what data is missing, which assumptions are weak, and which signals can be measured.",
        },
        {
          id: "connect",
          title: "Connect People & Insight",
          description:
            "Findings matter when they can be explained. I translate lab, event, and data observations into language teams can act on.",
        },
        {
          id: "build",
          title: "Turn Ideas into Systems",
          description:
            "From brainstorming to checklists, queries, dashboards, or rundowns — I push ideas until they have an operational form.",
        },
        {
          id: "adapt",
          title: "Adaptive, Still Accountable",
          description:
            "A packed work–study schedule trains me to move fast without dropping documentation quality or follow-through.",
        },
      ],
      bigFiveTitle: "Big Five · My Work Snapshot",
      bigFive: [
        {
          id: "o",
          label: "Openness",
          score: 51,
          level: "Average",
          note: "Open to new ideas without losing practical focus.",
        },
        {
          id: "c",
          label: "Conscientiousness",
          score: 51,
          level: "Average",
          note: "Structured enough for inventory, LPJ, and deadlines.",
        },
        {
          id: "e",
          label: "Extraversion",
          score: 66,
          level: "High",
          note: "High energy for coordination, presenting, and debate.",
        },
        {
          id: "a",
          label: "Agreeableness",
          score: 49,
          level: "Average",
          note: "Collaborative, yet firm when challenging weak ideas.",
        },
        {
          id: "n",
          label: "Neuroticism",
          score: 43,
          level: "Average",
          note: "Steady enough for work + study pressure.",
        },
      ],
    },
    experience: {
      eyebrow: "Work & Organizational Experience",
      title: "Real-World Experience Cards",
      subtitle:
        "Each card highlights my actual responsibilities across school operations and student organization leadership.",
      balanceBannerTitle: "Working-Professional Discipline (Daytime Work · Evening Classes)",
      balanceBannerBody:
        "Balancing daytime duties at a senior high school with evening Data Science classes and SGA committee leadership has strengthened my time management, ownership, and precision under structured schedules.",
      workLabel: "Work Experience",
      orgLabel: "Organizational Experience",
      items: [
        {
          id: "laboran",
          type: "work",
          organization: "Yayasan Wacana Bhakti (Senior High School)",
          role: "Laboratory Staff (Laboran)",
          period: "September 2023 – Present",
          location: "Senior High School Environment",
          summary:
            "Ensuring laboratory instruments, practicum materials, inventory records, and procurement accountability remain well-organized and ready for learning.",
          highlights: [
            "Prepared laboratory tools and materials so students can run practicum sessions smoothly.",
            "Recorded and managed inventory logs while monitoring ongoing equipment availability.",
            "Assisted teachers with technical preparation and execution during science practicums.",
            "Performed routine cleaning and preventive upkeep on laboratory equipment and facilities.",
            "Compiled procurement accountability reports (LPJ) for laboratory tools and consumables.",
          ],
          tags: ["Inventory Tracking", "LPJ Reporting", "Practicum Support", "Attention to Detail"],
        },
        {
          id: "lingkungan",
          type: "work",
          organization: "Yayasan Wacana Bhakti (Senior High School)",
          role: "Environmental Staff",
          period: "September 2023 – Present",
          location: "Senior High School Environment",
          summary:
            "Maintaining a clean, orderly, and supportive campus environment while actively contributing to school event committees.",
          highlights: [
            "Maintained cleanliness and order across assigned institutional zones consistently.",
            "Executed structured daily cleaning routines including sweeping, mopping, and waste management.",
            "Joined institutional event committees to support event setup and smooth execution.",
          ],
          tags: ["Daily Operations", "Consistency", "Event Committees", "Teamwork"],
        },
        {
          id: "sga-cakrawala",
          type: "organization",
          organization: "Student Government Association (SGA) · Cakrawala University",
          role: "SGA Intern — PIC for Stand Up Comedy Competition (Cakrawala Arena)",
          period: "2026 – Present",
          location: "Cakrawala University",
          summary:
            "Entrusted as Person in Charge (PIC) to oversee and deliver a well-coordinated Stand Up Comedy competition at Cakrawala Arena.",
          highlights: [
            "Developed the competition concept and authored the official technical guidelines.",
            "Created the competition matrix and detailed event rundown to keep schedules on track.",
            "Coordinated across multiple divisions to align operational and stage requirements.",
            "Relayed timely updates, guidelines, and schedules directly to all participants.",
          ],
          tags: ["Competition PIC", "Matrix & Rundown", "Cross-Division Sync", "Participant Comms"],
        },
      ],
    },
    projectsSection: {
      eyebrow: "Data Analytics Projects",
      title: "From Classroom Cases to Business Insight",
      subtitle:
        "Four course deliverables that apply statistics, visualization, algorithms, and machine learning to real business questions.",
      viewProjectCta: "View project",
    },
    academic: {
      eyebrow: "Academics & Learning Lab",
      title: "Semester 1 Coursework & Applied Concepts",
      subtitle:
        "While I am in my first semester and still growing my project portfolio, these core courses are shaping my mathematical, algorithmic, and visual thinking.",
      courseworkHeading: "Semester 1 Courses — Cakrawala University",
      filterLabels: {
        all: "All (8)",
        math: "Math & Logic",
        data: "Data & Coding",
        design: "Design & Career",
      },
      courses: [
        {
          id: "msf",
          title: "Mathematical and Statistical Foundations",
          track: "math",
          trackLabel: "Math & Logic",
          description:
            "Foundational probability, descriptive statistics, and quantitative reasoning for interpreting data.",
        },
        {
          id: "discrete",
          title: "Discrete Mathematics",
          track: "math",
          trackLabel: "Math & Logic",
          description:
            "Set theory, relations, combinatorics, and discrete structures underpinning databases and algorithms.",
        },
        {
          id: "calculus",
          title: "Differential Calculus",
          track: "math",
          trackLabel: "Math & Logic",
          description:
            "Limits, derivatives, and rates of change serving as mathematical groundwork for optimization.",
        },
        {
          id: "fds",
          title: "Foundations of Data Science",
          track: "data",
          trackLabel: "Data & Coding",
          description:
            "End-to-end overview of the data science workflow from collection and cleaning to insights.",
        },
        {
          id: "algorithms",
          title: "Algorithms",
          track: "data",
          trackLabel: "Data & Coding",
          description:
            "Structured step-by-step problem solving and computational logic supporting Python development.",
        },
        {
          id: "dataviz",
          title: "Data Visualization",
          track: "data",
          trackLabel: "Data & Coding",
          description:
            "Principles of accurate, readable chart design and visual communication with Power BI & Tableau.",
        },
        {
          id: "design-thinking",
          title: "Design Thinking",
          track: "design",
          trackLabel: "Design & Career",
          description:
            "Human-centered problem framing and iterative ideation to craft practical solutions.",
        },
        {
          id: "career-design",
          title: "Career and Design Development",
          track: "design",
          trackLabel: "Design & Career",
          description:
            "Career planning, portfolio storytelling, and professional communication readiness.",
        },
      ],
      labHeading: "Applied Learning Lab (Practice & Case Concepts)",
      labSubtitle:
        "Self-directed practice concepts connecting my real workplace and campus responsibilities with the Data Science tools I am learning.",
      labConcepts: [
        {
          id: "lab-schema",
          badge: "Applied Concept · Lab",
          title: "Laboratory Inventory & LPJ Data Schema",
          tools: ["MySQL", "Microsoft Excel"],
          context:
            "Inspired by my daily Laboran duties tracking equipment availability and compiling LPJ procurement reports.",
          outcome:
            "Designing a clean relational table structure to log equipment condition, practicum usage, and restock items.",
          metricLabel: "Practice Focus",
          metricValue: "SQL Schema & LPJ",
        },
        {
          id: "arena-matrix",
          badge: "Applied Concept · SGA",
          title: "Cakrawala Arena Competition Matrix & Rundown",
          tools: ["Google Sheets", "Power BI"],
          context:
            "Grounded in my real role as Stand Up Comedy PIC coordinating participant flow and cross-division schedules.",
          outcome:
            "Structuring schedule matrices and milestone trackers so organizers and participants stay aligned.",
          metricLabel: "Practice Focus",
          metricValue: "Event Ops Matrix",
        },
        {
          id: "viz-practice",
          badge: "Semester 1 Practice",
          title: "Exploratory Data Visualization & Python Drills",
          tools: ["Python", "Power BI", "Tableau"],
          context:
            "Connecting lessons from Foundations of Data Science, Algorithms, and Data Visualization.",
          outcome:
            "Practicing basic Python list/table summaries alongside clean chart layouts in Power BI and Tableau.",
          metricLabel: "Practice Focus",
          metricValue: "Semester 1 Practice",
        },
      ],
    },
    education: {
      eyebrow: "Academic Background",
      title: "Education",
      items: [
        {
          institution: "Cakrawala University",
          period: "September 2026 – Present",
          program: "Bachelor of Data Science — Semester 1",
          details:
            "Attending evening classes as a working professional while actively contributing to the Student Government Association (SGA).",
        },
        {
          institution: "SMA Handayani",
          period: "July 2020 – May 2023",
          program: "Social Sciences Track (IPS)",
          details:
            "Completed senior high school before stepping directly into full-time educational institution operations.",
        },
      ],
    },
    cta: {
      eyebrow: "Let's Connect & Collaborate",
      title: "Ready to collaborate, learn, and grow together?",
      description:
        "I am eager to connect with fellow learners, mentors, recruiters, and teams open to internships, entry-level Data Science / Data Analytics collaborations, or operational projects. Feel free to reach out through any of the channels below!",
      availabilityNote:
        "Open to collaboration, flexible data internships, and beginner-friendly analytics projects.",
      buttons: {
        emailLabel: "Email Me",
        linkedinLabel: "LinkedIn",
        instagramLabel: "Instagram",
        githubLabel: "GitHub",
      },
    },
    footer: {
      rights: "© 2026 Alexandra Brigita Shandy. Crafted with dedication.",
      builtWith: "Built with Next.js & Tailwind CSS · Languages: EN / ID",
    },
  },
};
