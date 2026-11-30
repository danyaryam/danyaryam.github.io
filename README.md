# Portfolio Dany Arya Maulana (Next.js Edition)

Website portofolio pribadi modern yang dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, dan **Framer Motion** untuk menampilkan profil, pengalaman, keahlian teknis, selected work, dan sertifikasi terverifikasi sebagai **Frontend Engineer**, **Full-Stack Developer**, dan **AI/ML Engineer**.

## 🌐 Live Website

[danyaryam.github.io](https://danyaryam.github.io/)

---

## 🎨 Design System & Color Palette (60 - 30 - 10 Rule)

Portofolio ini menerapkan rasio warna terstruktur untuk menghasilkan visual yang bersih, berdimensi, dan berkelas:

- **60% Dominan (Canvas & Surfaces):** `Phantom Graphite` (`#202227` / RGB `32 34 39`)  
  Fondasi latar belakang, glassmorphism cards, dan struktur visual yang nyaman di mata.
- **30% Sekunder (Structure & Typography):** `Moonlit Silver` (`#C7CBD1` / RGB `199 203 209`)  
  Tipografi subjudul, garis batas halus (hairline borders), deskripsi, dan elemen pendukung.
- **10% Aksen (Focal Points & Action):** `Plasma Cyan` (`#00E1FF` / RGB `0 225 255`)  
  Tombol Call-to-Action (CTA), status indicator ("Available for work"), radial glow, focus rings, dan active state pills.

---

## ✨ Fitur Utama

- **Interactive Mouse & Scroll Parallax:** Efek kedalaman multi-layer responsif berbasis spring physics (Framer Motion).
- **Interactive Lightbox Modal:** Tinjau preview screenshot proyek (PsyScreening & Dr. Aquatic) serta 10 sertifikat beresolusi tinggi dengan zoom dan tombol buka gambar asli.
- **Copy-to-Clipboard & Cyber Confetti:** Salin email (`danyarya10k@gmail.com`) dan ID Kredensial sertifikat dengan 1 kali klik disertai animasi confetti.
- **Filter Kategori Sertifikat:** Eksplorasi sertifikat berdasarkan domain (Semua, AI & Deep Learning, Web Development, Software Foundations).
- **Tipografi Konsisten & Non-Generic:** Menggunakan kombinasi font **Plus Jakarta Sans** (display & body) dan **JetBrains Mono** (metrics, tags, code precision).
- **Shadowing & Animasi Aman:** Efek glow halus tanpa shadow keruh/muddy, lengkap dengan dukungan `prefers-reduced-motion`.
- **Automated GitHub Pages Deployment:** Terintegrasi dengan GitHub Actions (`.github/workflows/deploy.yml`) untuk build dan static export otomatis.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router, Static Export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Custom Design Tokens
- **Animation & Parallax:** Framer Motion
- **Icons:** Lucide React
- **Micro-Interactions:** Canvas-Confetti

---

## 🚀 Menjalankan Secara Lokal

1. Clone repository:
   ```bash
   git clone https://github.com/danyaryam/danyaryam.github.io.git
   cd danyaryam.github.io
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Jalankan development server:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

4. Build static export:
   ```bash
   npm run build
   ```
   Hasil build static akan berada di folder `/out`.

---

## 📬 Kontak & Profil

- **Email:** [danyarya10k@gmail.com](mailto:danyarya10k@gmail.com)
- **LinkedIn:** [linkedin.com/in/dany-arya-maulana](https://www.linkedin.com/in/dany-arya-maulana/)
- **GitHub:** [github.com/danyaryam](https://github.com/danyaryam)
- **Instagram:** [@danyarya.m](https://www.instagram.com/danyarya.m/)

Copyright &copy; 2026 Dany Arya Maulana.
