import type { Lang } from "@/context/LanguageContext";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
}

export interface ProjectDownload {
  href: string;
  label: string;
  kind: "notebook" | "pdf" | "pptx" | "pbix" | "xlsx" | "other";
}

export interface ProjectItem {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  problem: string;
  approach: string;
  outcomes: string[];
  tools: string[];
  courseLabel: string;
  highlights: string[];
  gallery: ProjectGalleryItem[];
  downloads: ProjectDownload[];
  demoHref?: string;
  demoLabel?: string;
}

const PROJECTS_ID: ProjectItem[] = [
  {
    slug: "zscore-fraud-detection",
    eyebrow: "Mathematical & Statistical Foundations",
    title: "Deteksi Transaksi Mencurigakan dengan Skor Z",
    summary:
      "Menerapkan distribusi normal dan skor Z untuk menandai transaksi yang jauh dari kebiasaan, termasuk penyesuaian skala log saat data menceng.",
    problem:
      "Tim pemeriksa perlu cara statistik yang transparan untuk memisahkan transaksi ekstrem dari pola harian tanpa model black-box yang rumit.",
    approach:
      "Notebook membuktikan teori (kurva normal, aturan 68-95-99,7, skor Z) lalu menerapkannya pada data transaksi simulasi. Karena nominal transaksi menceng ke kanan, nilai diubah ke skala log sebelum threshold |z| > 3 agar alarm palsu lebih terkendali.",
    outcomes: [
      "Pipeline skor Z yang bisa dijelaskan untuk deteksi anomali transaksi",
      "Perbandingan alarm palsu antara skala mentah vs logaritmik",
      "Batasan empiris yang dikaitkan langsung dengan biaya salah tangkap vs kecolongan",
    ],
    tools: ["Python", "NumPy", "Pandas", "Matplotlib", "Jupyter"],
    courseLabel: "Mathematical & Statistical Foundations",
    highlights: [
      "Teori → bukti kode → penerapan bisnis dalam satu alur",
      "Penanganan skewness dengan transformasi log",
      "Threshold |z| sebagai kompromi operasional",
    ],
    gallery: [],
    downloads: [
      {
        href: "/projects/zscore-fraud-detection/deteksi_transaksi_skor_z_edited.ipynb",
        label: "Notebook Jupyter",
        kind: "notebook",
      },
      {
        href: "/projects/zscore-fraud-detection/presentation.pdf",
        label: "Presentasi PDF",
        kind: "pdf",
      },
    ],
  },
  {
    slug: "powerbi-business-dashboards",
    eyebrow: "Data Visualization",
    title: "Dashboard Power BI untuk Empat Kasus Bisnis",
    summary:
      "Empat laporan Power BI yang mengubah data mentah penjualan, pesanan, performa siswa, dan HR menjadi insight yang siap dipresentasikan.",
    problem:
      "Stakeholder butuh ringkasan visual yang konsisten untuk empat domain berbeda agar keputusan harian tidak bergantung pada spreadsheet mentah saja.",
    approach:
      "Setiap kasus dibangun dari dataset Excel ke model semantik Power BI, lalu disusun menjadi dashboard dengan KPI, tren, dan breakdown dimensi (produk, waktu, segmen, departemen).",
    outcomes: [
      "Case 1 — Coffee Shop Sales: pantau penjualan dan performa produk",
      "Case 2 — Online Store Orders: telusuri pola pesanan dan fulfillment",
      "Case 3 — Student Performance: visualisasi capaian akademik",
      "Case 4 — Employee HR: ringkasan tenaga kerja dan indikator HR",
    ],
    tools: ["Power BI", "DAX", "Excel", "Data Modeling"],
    courseLabel: "Data Visualization",
    highlights: [
      "Empat domain bisnis dalam satu portofolio visualisasi",
      "Model semantik + report Power BI siap dibuka di Desktop",
      "Fokus pada storytelling KPI, bukan sekadar chart decoration",
    ],
    gallery: [],
    downloads: [
      {
        href: "/projects/powerbi-business-dashboards/Case1_Coffee_Shop_Sales.pbix",
        label: "Case 1 · Coffee Shop (.pbix)",
        kind: "pbix",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case1_Coffee_Shop_Sales.xlsx",
        label: "Case 1 · Dataset (.xlsx)",
        kind: "xlsx",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case2_Online_Store_Orders.pbix",
        label: "Case 2 · Online Store (.pbix)",
        kind: "pbix",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case2_Online_Store_Orders.xlsx",
        label: "Case 2 · Dataset (.xlsx)",
        kind: "xlsx",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case3_Student_Performance.pbix",
        label: "Case 3 · Student Performance (.pbix)",
        kind: "pbix",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case3_Student_Performance.xlsx",
        label: "Case 3 · Dataset (.xlsx)",
        kind: "xlsx",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case4_Employee_HR.pbix",
        label: "Case 4 · Employee HR (.pbix)",
        kind: "pbix",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case4_Employee_HR.xlsx",
        label: "Case 4 · Dataset (.xlsx)",
        kind: "xlsx",
      },
    ],
  },
  {
    slug: "algorithm-case-simulations",
    eyebrow: "Algoritma & Pemodelan Keputusan",
    title: "Simulasi Kasus Algoritma untuk Skenario Bisnis",
    summary:
      "Aplikasi simulasi interaktif yang menerapkan algoritma pada tiga kasus: logistik, retail kopi, dan operasional rumah sakit.",
    problem:
      "Keputusan operasional (rute, stok, antrian layanan) perlu dijelaskan langkah demi langkah agar solusi algoritmik bisa diaudit dan dipresentasikan ke non-teknis.",
    approach:
      "Membangun simulasi web (AlgoSolve) untuk Kasus A Nusantara Logistik, Kasus B KopiKita, dan Kasus C RS Harapan Sehat. Setiap kasus menampilkan alur langkah algoritma beserta hasil keputusan yang dihasilkan.",
    outcomes: [
      "Demo interaktif tiga skenario bisnis dalam satu antarmuka",
      "Penjelasan langkah algoritma yang bisa ditelusuri ulang",
      "Bridge antara teori algoritma dan narasi keputusan operasional",
    ],
    tools: ["HTML", "JavaScript", "Algorithm Design", "UX for Simulation"],
    courseLabel: "Algoritma",
    highlights: [
      "Kasus A · Nusantara Logistik",
      "Kasus B · KopiKita",
      "Kasus C · RS Harapan Sehat",
    ],
    gallery: [],
    downloads: [
      {
        href: "/projects/algorithm-case-simulations/presentation.pptx",
        label: "Presentasi PPTX",
        kind: "pptx",
      },
    ],
    demoHref: "/projects/algorithm-case-simulations/demo/index.html",
    demoLabel: "Buka simulasi interaktif",
  },
  {
    slug: "ecommerce-rfm-segmentation",
    eyebrow: "Foundations of Data Science",
    title: "Segmentasi Pelanggan E-Commerce (RFM + K-Means)",
    summary:
      "Pipeline end-to-end dari cleaning hingga clustering untuk membagi pelanggan BelanjaKita menjadi segmen promo yang berbeda.",
    problem:
      "Toko online BelanjaKita ingin promo yang berbeda per tipe pelanggan, tetapi belum punya segmentasi berbasis perilaku pembelian yang terukur.",
    approach:
      "Alur lengkap: extract multi-sheet Excel → understanding & cleaning → transformasi RFM → EDA → scaling + K-Means (elbow & silhouette) → profiling cluster → insight → export hasil.",
    outcomes: [
      "Segment pelanggan berbasis Recency, Frequency, Monetary",
      "Pemilihan jumlah cluster dengan Elbow dan Silhouette",
      "Visualisasi PCA, distribusi RFM, dan boxplot per segmen",
    ],
    tools: ["Python", "Pandas", "Scikit-learn", "RFM", "K-Means", "Excel"],
    courseLabel: "Foundations of Data Science",
    highlights: [
      "Business question → insight otomatis yang actionable",
      "Evaluasi model clustering yang transparan",
      "Output siap dipakai untuk strategi promo",
    ],
    gallery: [
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/01_distribusi_rfm.png",
        alt: "Distribusi metrik RFM pelanggan",
      },
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/02_tren_penjualan.png",
        alt: "Tren penjualan e-commerce",
      },
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/03_elbow_silhouette.png",
        alt: "Kurva Elbow dan Silhouette untuk memilih k",
      },
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/04_cluster_pca.png",
        alt: "Visualisasi cluster pada ruang PCA",
      },
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/05_boxplot_segmen.png",
        alt: "Boxplot karakteristik per segmen",
      },
    ],
    downloads: [
      {
        href: "/projects/ecommerce-rfm-segmentation/case1_clustering_segmentasi_pelanggan.ipynb",
        label: "Notebook clustering",
        kind: "notebook",
      },
      {
        href: "/projects/ecommerce-rfm-segmentation/hasil_segmentasi.xlsx",
        label: "Hasil segmentasi (.xlsx)",
        kind: "xlsx",
      },
    ],
  },
];

const PROJECTS_EN: ProjectItem[] = [
  {
    slug: "zscore-fraud-detection",
    eyebrow: "Mathematical & Statistical Foundations",
    title: "Suspicious Transaction Detection with Z-Scores",
    summary:
      "Applied the normal distribution and z-scores to flag transactions far from typical behavior, including a log-scale adjustment for skewed amounts.",
    problem:
      "Review teams needed a transparent statistical rule to separate extreme transactions from everyday patterns without a black-box model.",
    approach:
      "The notebook first proves the theory (normal curve, 68-95-99.7 rule, z-scores), then applies it to simulated transaction data. Because amounts are right-skewed, values are log-transformed before using a |z| > 3 threshold to keep false alarms manageable.",
    outcomes: [
      "Explainable z-score pipeline for transaction anomaly flags",
      "False-alarm comparison between raw and log scales",
      "Empirical thresholds tied to the cost of false positives vs misses",
    ],
    tools: ["Python", "NumPy", "Pandas", "Matplotlib", "Jupyter"],
    courseLabel: "Mathematical & Statistical Foundations",
    highlights: [
      "Theory → code proof → business application in one flow",
      "Skewness handled with log transformation",
      "|z| threshold framed as an operational trade-off",
    ],
    gallery: [],
    downloads: [
      {
        href: "/projects/zscore-fraud-detection/deteksi_transaksi_skor_z_edited.ipynb",
        label: "Jupyter notebook",
        kind: "notebook",
      },
      {
        href: "/projects/zscore-fraud-detection/presentation.pdf",
        label: "Presentation PDF",
        kind: "pdf",
      },
    ],
  },
  {
    slug: "powerbi-business-dashboards",
    eyebrow: "Data Visualization",
    title: "Power BI Dashboards for Four Business Cases",
    summary:
      "Four Power BI reports that turn raw sales, order, student, and HR data into presentation-ready insight.",
    problem:
      "Stakeholders needed consistent visual summaries across four domains so daily decisions were not stuck in raw spreadsheets.",
    approach:
      "Each case moves from Excel datasets into a Power BI semantic model, then into dashboards with KPIs, trends, and dimensional breakdowns (product, time, segment, department).",
    outcomes: [
      "Case 1 — Coffee Shop Sales: track sales and product performance",
      "Case 2 — Online Store Orders: explore order and fulfillment patterns",
      "Case 3 — Student Performance: visualize academic outcomes",
      "Case 4 — Employee HR: summarize workforce and HR indicators",
    ],
    tools: ["Power BI", "DAX", "Excel", "Data Modeling"],
    courseLabel: "Data Visualization",
    highlights: [
      "Four business domains in one visualization portfolio",
      "Semantic models + reports ready to open in Power BI Desktop",
      "KPI storytelling over decorative charts",
    ],
    gallery: [],
    downloads: [
      {
        href: "/projects/powerbi-business-dashboards/Case1_Coffee_Shop_Sales.pbix",
        label: "Case 1 · Coffee Shop (.pbix)",
        kind: "pbix",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case1_Coffee_Shop_Sales.xlsx",
        label: "Case 1 · Dataset (.xlsx)",
        kind: "xlsx",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case2_Online_Store_Orders.pbix",
        label: "Case 2 · Online Store (.pbix)",
        kind: "pbix",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case2_Online_Store_Orders.xlsx",
        label: "Case 2 · Dataset (.xlsx)",
        kind: "xlsx",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case3_Student_Performance.pbix",
        label: "Case 3 · Student Performance (.pbix)",
        kind: "pbix",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case3_Student_Performance.xlsx",
        label: "Case 3 · Dataset (.xlsx)",
        kind: "xlsx",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case4_Employee_HR.pbix",
        label: "Case 4 · Employee HR (.pbix)",
        kind: "pbix",
      },
      {
        href: "/projects/powerbi-business-dashboards/Case4_Employee_HR.xlsx",
        label: "Case 4 · Dataset (.xlsx)",
        kind: "xlsx",
      },
    ],
  },
  {
    slug: "algorithm-case-simulations",
    eyebrow: "Algorithms & Decision Modeling",
    title: "Algorithm Case Simulations for Business Scenarios",
    summary:
      "An interactive simulation app that applies algorithms to three cases: logistics, coffee retail, and hospital operations.",
    problem:
      "Operational decisions (routing, inventory, service queues) need step-by-step explanations so algorithmic solutions can be audited and presented to non-technical stakeholders.",
    approach:
      "Built a web simulation (AlgoSolve) for Case A Nusantara Logistics, Case B KopiKita, and Case C RS Harapan Sehat. Each case shows the algorithm walkthrough and the resulting decision output.",
    outcomes: [
      "Interactive demo of three business scenarios in one interface",
      "Replayable algorithm steps for presentation and review",
      "Bridge from algorithm theory to operational decision narratives",
    ],
    tools: ["HTML", "JavaScript", "Algorithm Design", "UX for Simulation"],
    courseLabel: "Algorithms",
    highlights: [
      "Case A · Nusantara Logistics",
      "Case B · KopiKita",
      "Case C · RS Harapan Sehat",
    ],
    gallery: [],
    downloads: [
      {
        href: "/projects/algorithm-case-simulations/presentation.pptx",
        label: "Presentation PPTX",
        kind: "pptx",
      },
    ],
    demoHref: "/projects/algorithm-case-simulations/demo/index.html",
    demoLabel: "Open interactive simulation",
  },
  {
    slug: "ecommerce-rfm-segmentation",
    eyebrow: "Foundations of Data Science",
    title: "E-Commerce Customer Segmentation (RFM + K-Means)",
    summary:
      "An end-to-end pipeline from cleaning to clustering that segments BelanjaKita customers for differentiated promotions.",
    problem:
      "Online store BelanjaKita wanted different promos per customer type, but lacked measurable purchase-behavior segments.",
    approach:
      "Full flow: extract multi-sheet Excel → understanding & cleaning → RFM transformation → EDA → scaling + K-Means (elbow & silhouette) → cluster profiling → insight → export.",
    outcomes: [
      "Customer segments based on Recency, Frequency, Monetary",
      "Cluster count selected with Elbow and Silhouette",
      "PCA, RFM distribution, and per-segment boxplot visuals",
    ],
    tools: ["Python", "Pandas", "Scikit-learn", "RFM", "K-Means", "Excel"],
    courseLabel: "Foundations of Data Science",
    highlights: [
      "Business question → actionable automated insight",
      "Transparent clustering evaluation",
      "Outputs ready for promo strategy",
    ],
    gallery: [
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/01_distribusi_rfm.png",
        alt: "Customer RFM metric distributions",
      },
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/02_tren_penjualan.png",
        alt: "E-commerce sales trend",
      },
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/03_elbow_silhouette.png",
        alt: "Elbow and Silhouette curves for choosing k",
      },
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/04_cluster_pca.png",
        alt: "Cluster visualization in PCA space",
      },
      {
        src: "/projects/ecommerce-rfm-segmentation/gallery/05_boxplot_segmen.png",
        alt: "Boxplots of characteristics per segment",
      },
    ],
    downloads: [
      {
        href: "/projects/ecommerce-rfm-segmentation/case1_clustering_segmentasi_pelanggan.ipynb",
        label: "Clustering notebook",
        kind: "notebook",
      },
      {
        href: "/projects/ecommerce-rfm-segmentation/hasil_segmentasi.xlsx",
        label: "Segmentation results (.xlsx)",
        kind: "xlsx",
      },
    ],
  },
];

export const PROJECTS: Record<Lang, ProjectItem[]> = {
  id: PROJECTS_ID,
  en: PROJECTS_EN,
};

export function getAllProjectSlugs(): string[] {
  return PROJECTS_ID.map((project) => project.slug);
}

export function getProjectBySlug(
  lang: Lang,
  slug: string
): ProjectItem | undefined {
  return PROJECTS[lang].find((project) => project.slug === slug);
}
