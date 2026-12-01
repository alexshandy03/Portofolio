# Portofolio Data Science — Alexandra Brigita Shandy

Website portofolio pribadi bertema **Data Science & Data Analytics** dengan dukungan **dwi-bahasa (Bahasa Indonesia & English)**, dibangun menggunakan **Next.js (App Router, TypeScript)** dan **Tailwind CSS** dengan palet warna hijau botani yang selaras dengan foto profil.

---

## Tentang Saya / About Me

**Alexandra Brigita Shandy** adalah mahasiswi semester pertama Program Studi **Data Science (Sains Data)** di **Cakrawala University** (September 2026 – Sekarang) sekaligus mahasiswi profesional (*bekerja di siang hari, kuliah di malam hari*).

- **Pengalaman Kerja (> 3 Tahun)**: **Yayasan Wacana Bhakti — SMA** (September 2023 – Sekarang) sebagai **Laboran (Staf Laboratorium)** dan **Staf Lingkungan Hidup**. Berpengalaman dalam pencatatan inventaris, persiapan praktikum, pemeliharaan fasilitas, dan penyusunan Laporan Pertanggungjawaban (**LPJ**).
- **Pengalaman Organisasi**: **Intern Student Government Association (SGA)** di Cakrawala University, dipercaya sebagai **PIC Lomba Stand Up Comedy (Cakrawala Arena)**—merancang konsep & juknis, menyusun matriks dan rundown lomba, koordinasi lintas divisi, serta komunikasi peserta.
- **Lokasi**: Bekasi, Jawa Barat, Indonesia.

---

## Keterampilan & Perangkat / Skills & Toolkit

### Data Science & Analytics
- **Sedang Dipelajari**: `Python`, `MySQL / SQL`, `Power BI`, `Tableau` (eksplorasi visualisasi data)
- **Penggunaan Harian**: `Microsoft Excel`, `Google Sheets`, `Microsoft Word`, `Google Docs`, `Microsoft PowerPoint`
- **Operasional & Administrasi**: Pengelolaan inventaris laboratorium, penyusunan LPJ pengadaan, dokumentasi, koordinasi lintas divisi

### Mata Kuliah Semester 1 (Cakrawala University)
1. Mathematical and Statistical Foundations
2. Discrete Mathematics
3. Differential Calculus
4. Foundations of Data Science
5. Algorithms
6. Data Visualization
7. Design Thinking
8. Career and Design Development

---

## Fitur Utama Portofolio / Key Features

- **Bilingual Switcher (`ID | EN`)**: Seluruh konten halaman dapat dialihkan secara instan antara Bahasa Indonesia dan Bahasa Inggris.
- **Header Navigasi**: Akses cepat ke **About Me**, **Experience**, **Contact**, dan pengubah bahasa.
- **Opening About Me & Unduh CV 2 Bahasa**: Menampilkan foto profil beserta tombol unduh langsung **CV Bahasa Indonesia** dan **CV Bahasa Inggris** berformat PDF ATS-friendly di `public/cv/`.
- **Data Science Toolkit & Interactive Preview**: Kartu perangkat Python, MySQL, Power BI, Tableau, Excel, dan Google Sheets dilengkapi tab simulasi kode Python, query MySQL, dan pratinjau KPI ala Power BI / Tableau.
- **Content Cards Pengalaman & Akademik**: Kartu terstruktur untuk pengalaman kerja, kepanitiaan SGA, filter 8 mata kuliah Semester 1, serta **Applied Learning Lab**.
- **Pre-Footer Collaboration CTA & Contact**: Ajakan kolaborasi beserta tombol tautan langsung ke **Email**, **LinkedIn**, **Instagram**, dan **GitHub**.

---

## Tech Stack & Struktur Proyek

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Icons**: `lucide-react`

```text
├── public/
│   ├── cv/
│   │   ├── CV-Alexandra-Brigita-Shandy-EN.pdf
│   │   └── CV-Alexandra-Brigita-Shandy-ID.pdf
│   └── images/
│       └── profile.jpg
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── AcademicLabSection.tsx
    │   ├── ContactCTA.tsx
    │   ├── DataToolkit.tsx
    │   ├── ExperienceSection.tsx
    │   ├── Footer.tsx
    │   ├── HeroAbout.tsx
    │   └── Navbar.tsx
    ├── context/
    │   └── LanguageContext.tsx
    └── data/
        └── portfolio.ts
```

---

## Menjalankan Secara Lokal / Local Development

```bash
npm install
npm run dev
```

Lalu buka [http://localhost:3000](http://localhost:3000) di browser Anda.

Untuk build produksi:

```bash
npm run lint
npm run build
npm run start
```

---

## Kontak / Contact

- **Email**: [alexshandy03@gmail.com](mailto:alexshandy03@gmail.com)
- **LinkedIn**: [linkedin.com/in/alexandra-brigita-shandy](https://www.linkedin.com/in/alexandra-brigita-shandy/)
- **Instagram**: [@rigitashan](https://www.instagram.com/rigitashan/?utm_source=ig_web_button_share_sheet)
- **GitHub**: [github.com/alexshandy03/Portofolio](https://github.com/alexshandy03/Portofolio.git)
