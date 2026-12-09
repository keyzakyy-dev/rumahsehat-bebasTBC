<div align="center">

<img src="Web/src/assets/logo-navbar.png" alt="Logo Institut Teknologi Garut & Rumah Sehat Bebas TBC" height="72" />

<h1>Rumah Sehat Bebas TBC</h1>

<p>
  <strong>Platform Edukasi Visual 3D Interaktif, Video Motion Graphics & Aset Diorama Blender untuk Pencegahan Penularan Tuberkulosis (TBC) di Lingkungan Rumah Tangga</strong>
</p>

<p>
  <em>Proyek Akhir Mata Kuliah Sistem Multimedia · Kelas A · Proyek A2 · Institut Teknologi Garut</em>
</p>

<p>
  <img src="https://img.shields.io/badge/React-18.3-00172F?style=for-the-badge&logo=react&logoColor=01EA75" alt="React 18.3" />
  <img src="https://img.shields.io/badge/Three.js-R3F%20%2B%20Drei-00172F?style=for-the-badge&logo=threedotjs&logoColor=01EA75" alt="Three.js" />
  <img src="https://img.shields.io/badge/Vite-6.0-00172F?style=for-the-badge&logo=vite&logoColor=01EA75" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-00172F?style=for-the-badge&logo=tailwindcss&logoColor=01EA75" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Remotion-4.0-00172F?style=for-the-badge&logo=typescript&logoColor=01EA75" alt="Remotion 4" />
  <img src="https://img.shields.io/badge/Blender-4.2_LTS-00172F?style=for-the-badge&logo=blender&logoColor=01EA75" alt="Blender 4.2 LTS" />
  <img src="https://img.shields.io/badge/Bahasa-ID_%7C_SU-00C763?style=for-the-badge" alt="Dwibahasa ID & Sunda" />
</p>

<p>
  <a href="#tentang-proyek">Tentang Proyek</a> •
  <a href="#fitur-utama">Fitur Utama</a> •
  <a href="#5-pilar-rumah-sehat-bebas-tbc">5 Pilar Pencegahan</a> •
  <a href="#desain--arsitektur">Desain & Arsitektur</a> •
  <a href="#ekosistem-multimedia">Aset 3D & Video</a> •
  <a href="#cara-menjalankan">Cara Menjalankan</a> •
  <a href="#tim-pengembang">Tim Pengembang</a>
</p>

<br />

<table>
  <tr>
    <td width="50%" align="center">
      <img src="Web/public/assets/video/video_poster.jpg" alt="Pratinjau Video Edukasi 3 Langkah Sederhana Rumah Sehat Bebas TBC" />
      <br />
      <sub><strong>Video Motion Graphics 1080p (Remotion)</strong> — 3 Langkah Pencegahan TBC</sub>
    </td>
    <td width="50%" align="center">
      <img src="Web/public/assets/video/video_materi_1_poster.jpg" alt="Pratinjau Video Animasi Karakter Kenali 4 Tanda Awal TBC" />
      <br />
      <sub><strong>Halaman Materi TBC</strong> — Video Animasi Karakter & Edukasi Gejala Dini</sub>
    </td>
  </tr>
</table>

</div>

---

## Tentang Proyek

**Rumah Sehat Bebas TBC** adalah platform multimedia edukatif berbasis web 3D interaktif yang dirancang untuk membantu pelajar, keluarga, masyarakat umum, dan kader kesehatan memahami bagaimana penularan Tuberkulosis (TBC) dapat dicegah langsung dari lingkungan rumah.

Alih-alih menyajikan teks kesehatan yang kaku, proyek ini menggabungkan **diorama rumah tinggal Indonesia 3D prosedural (*cutaway*)**, **tur kamera sudut pandang orang pertama (POV)** dengan simulasi kondisi *sebelum vs sesudah solusi*, **video edukasi *motion graphics* 1080p**, **narasi audio**, **dukungan dwibahasa (Bahasa Indonesia & Basa Sunda)**, hingga **alat evaluasi mandiri kondisi rumah**.

> [!NOTE]
> **Catatan Etis & Rujukan Medis:** Seluruh materi dalam repositori ini bersifat edukatif berdasarkan rujukan **Kementerian Kesehatan RI (TOSS TBC)**, **World Health Organization (WHO)**, dan **Puskesmas Kabupaten Garut**. Platform ini tidak menggantikan diagnosis tenaga medis maupun memberikan saran dosis obat. Pemeriksaan dan pengobatan TBC tersedia **gratis** di Puskesmas terdekat hingga sembuh tuntas.

---

## Fitur Utama

### 1. Tur Rumah 3D Interaktif (*Guided POV* & Eksplorasi Bebas)
- **8 Tahapan Cerita Interaktif:** Dimulai dari Teras Depan → 6 adegan POV di dalam ruangan (*sebelum vs sesudah menerapkan solusi*) → Mode Eksplorasi Bebas 3D.
- **Animasi 3D Real-Time:** Jendela berengsel yang terbuka dengan partikel aliran udara segar, tirai terbuka dengan berkas sinar matahari, perubahan perilaku etika batuk & masker, penghilangan asap rokok, hingga perubahan suasana ruang keluarga yang hangat dan suportif.
- **Meteran Rumah Sehat (0% – 100%):** Indikator skor dinamis yang meningkat 20% setiap kali satu pilar pencegahan diterapkan.
- **Mode Eksplorasi Bebas:** Kontrol `OrbitControls` terkalibrasi untuk desktop & Android, 5 pin ruangan (*hotspot tooltip*), dan filter fokus cepat tiap pilar.

### 2. Halaman Materi TBC Khusus (`#materi`)
- Tata letak bacaan editorial 1 kolom yang bersih dan mudah dipindai.
- Dilengkapi **2 Video Animasi Karakter 1080p MP4** beserta ringkasan poin dan fitur narasi suara:
  1. **Materi 01 — Gejala Dini & Rujukan:** *Batuk 2 Minggu Lebih? Kenali 4 Tanda Awal TBC Sejak Dini* (53 detik).
  2. **Materi 02 — Cara Penularan & Etika Batuk:** *4 Langkah Etika Batuk: Kebiasaan Kecil yang Melindungi Satu Rumah* (59 detik).

### 3. Fitur Interaktif Halaman Beranda
- **Perbandingan 5 Pilar Rumah:** Tab interaktif membandingkan kondisi hunian berisiko vs rumah sehat beserta aksi praktis.
- **Kuis Mitos vs Fakta TBC:** 6 kartu flip interaktif untuk meluruskan miskonsepsi dan melawan stigma sosial terhadap penderita TBC.
- **Cek Kondisi Rumahmu:** Evaluasi mandiri 7 pertanyaan (6 indikator lingkungan rumah + 1 skrining gejala batuk berdahak ≥ 2 minggu) lengkap dengan kategori skor, tips perbaikan personal, serta imbauan etis periksa gratis ke Puskesmas.
- **Pojok Video Edukasi:** Pemutar video 1080p (58 detik) bersubtitle Bahasa Indonesia (`.vtt`) dengan navigasi lompat bab (*chapter*).
- **Dukungan Dwibahasa & Utilitas:** Pergantian instan **Bahasa Indonesia (`ID`)** ↔ **Basa Sunda (`SU`)**, tombol *mute/unmute* audio & SFX, *smooth scrolling* (`Lenis`), salin tautan, serta dukungan cetak/simpan PDF.

---

## 5 Pilar Rumah Sehat Bebas TBC

| No | Pilar Pencegahan | Area di Diorama 3D | Perubahan Visual & Pesan Kunci |
| :-: | :--- | :--- | :--- |
| **01** | **Ventilasi Silang** | Jendela & Dinding Kiri | Membuka jendela lebar 1–2 jam setiap pagi mengalirkan udara segar dan mengusir udara pengap pembawa kuman. |
| **02** | **Cahaya Matahari Langsung** | Tirai Belakang & Genteng Kaca | Membuka tirai agar sinar matahari masuk langsung untuk membantu melemahkan bakteri *Mycobacterium tuberculosis*. |
| **03** | **Etika Batuk & Masker** | Ruang Tamu | Menutup mulut dengan lengan atas bagian dalam atau tisu, memakai masker saat bergejala, dan mencuci tangan pakai sabun. |
| **04** | **Kamar Bersih & Bebas Asap Rokok** | Kamar Tidur | Menerapkan aturan bebas asap rokok di dalam rumah serta rutin menjemur kasur, bantal, dan selimut agar tidak lembap. |
| **05** | **Dukungan Keluarga Tanpa Stigma** | Ruang Keluarga | TBC bukan kutukan dan tidak menular lewat jabat tangan. Dampingi anggota keluarga yang batuk ≥ 2 minggu untuk periksa gratis ke Puskesmas. |

---

## Desain & Arsitektur

### Panduan Gaya Visual (*Design System*)

<div align="center">
  <img src="M10%20-%20Storyboard%20dan%20Desain/aset_diagram/gambar_3_panduan_gaya_visual.png" alt="Panduan Gaya Visual Rumah Sehat Bebas TBC" width="95%" />
</div>

<details>
<summary><strong>Lihat Diagram Alur Aplikasi (Flowchart Web)</strong></summary>
<br />
<div align="center">
  <img src="M10%20-%20Storyboard%20dan%20Desain/aset_diagram/gambar_1_flowchart_web.png" alt="Flowchart Web Rumah Sehat Bebas TBC" width="90%" />
</div>
</details>

<details>
<summary><strong>Lihat Wireframe Antarmuka (Desktop, Android, Mode 3D & Materi)</strong></summary>
<br />
<div align="center">
  <img src="M10%20-%20Storyboard%20dan%20Desain/aset_diagram/gambar_2_wireframe_antarmuka.png" alt="Wireframe Antarmuka Web Rumah Sehat Bebas TBC" width="90%" />
</div>
</details>

---

## Ekosistem Multimedia

Repositori ini merupakan *monorepo* terpadu yang memuat seluruh elemen produksi multimedia dari hulu ke hilir:

| Komponen | Direktori | Teknologi Utama | Ringkasan Isi |
| :--- | :--- | :--- | :--- |
| **Aplikasi Web 3D** | [`Web/`](Web/) | React 18, Vite 6, Three.js, `@react-three/fiber`, `@react-three/drei`, Tailwind CSS, Lenis | Website interaktif lengkap (Landing page, Tur 3D prosedural, Halaman Materi `#materi`, Kuis, Cek Rumah, Video Player) |
| **Video Motion Graphics** | [`Video-Remotion/`](Video-Remotion/) | Remotion 4, React 18, TypeScript | Source code video edukasi 1920×1080 @ 30 fps (58 detik / 1.740 frame, 7 scene tersinkronisasi voiceover & BGM) |
| **Aset 3D Blender** | [`Aset-3D-Blender/`](Aset-3D-Blender/) | Blender 4.2.9 LTS | 1 diorama penuh (360 objek, 38.378 triangles, 11 koleksi, animasi frame 1–40) + 9 modul `.blend` terpisah + 11 tekstur PNG ([lihat dokumentasi detail](Aset-3D-Blender/README.md)) |
| **Dokumentasi M9–M16** | [`M9` – `M16`](M10%20-%20Storyboard%20dan%20Desain/) | DOCX, PDF, Draw.io, Markdown | Proposal Konsep A2, Logbook Tim, Flowchart & Storyboard Web, dan [Panduan Teknis & Spesifikasi Aset 3D](M10%20-%20Storyboard%20dan%20Desain/Panduan_Teknis_dan_Spesifikasi_Aset_3D.md) |

---

## Struktur Repositori

```text
rumahsehat-bebasTBC/
├── Web/                                      # Aplikasi Web 3D Interaktif (React + Vite + Three.js)
│   ├── public/
│   │   ├── assets/
│   │   │   ├── audio/                        # Efek suara UI (chat_pop.wav)
│   │   │   └── video/                        # Video edukasi 1080p MP4, poster & subtitle .vtt
│   │   └── team/                             # Foto profil tim pengembang
│   ├── src/
│   │   ├── components/
│   │   │   ├── scene3d/                      # HouseDiorama3D.jsx & proceduralTextures.js
│   │   │   ├── ScrollytellingStage.jsx       # Mode Tur 3D Full-Viewport POV & Eksplorasi Bebas
│   │   │   ├── EditorialAfterSection.jsx     # Landing Page utama (Hero, Perbandingan, FAQ, Footer)
│   │   │   ├── MateriTbcPage.jsx             # Halaman Materi TBC & 2 Video Animasi Karakter
│   │   │   ├── MitosFaktaSection.jsx         # 6 Kartu Flip Mitos vs Fakta
│   │   │   ├── CekRumahSection.jsx           # Checklist 7 Pertanyaan & Imbauan Puskesmas
│   │   │   ├── VideoSection.jsx              # Pemutar Video 1080p + Subtitle + Bab
│   │   │   └── TimSection.jsx                # Profil Tim Pengembang & Kredit Akademik
│   │   ├── data/content.js                   # Konten terstruktur dwibahasa (ID & SU)
│   │   └── utils/sound.js                    # Utilitas audio SFX & Web Speech narasi
│   └── package.json
├── Video-Remotion/                           # Proyek Video Motion Graphics (Remotion 4 + TS)
│   ├── public/                               # Voiceover MP3, transcript.json & logo
│   ├── src/
│   │   ├── scenes/                           # 7 Scene modular (Hook, Bridge, Ventilasi, Etika, Stigma, Puskesmas, Closing)
│   │   ├── timeline.ts                       # Konfigurasi 30 fps, 1.740 frame & sinkronisasi VO
│   │   └── RumahSehatVideo.tsx               # Komposisi utama video 1080p
│   └── out/                                  # Hasil render video_raw.mp4, bgm_ambient.wav & preview frames
├── Aset-3D-Blender/                          # Aset 3D Native Blender 4.2 LTS
│   ├── Rumah_Sehat_Bebas_TBC_Diorama_Full.blend
│   ├── aset_terpisah/                        # 9 modul aset 3D (Struktur, Jendela, Tirai, Furnitur, Karakter, Partikel)
│   ├── textures/                             # 11 tekstur prosedural PNG (sRGB & bump map)
│   └── README.md                             # Dokumentasi rinci poligon, koleksi & animasi Blender
├── M9 - Pembentukan Tim dan Proposal/        # Proposal Konsep A2 & Logbook Tim M9–M16
├── M10 - Storyboard dan Desain/              # Flowchart, Storyboard, Wireframe (.drawio/PNG) & Panduan Teknis
└── Proyek_Akhir_Sistem_Multimedia_TBC.pdf    # Dokumen spesifikasi tugas proyek akhir
```

---

## Cara Menjalankan

### Prasyarat
- **Node.js** `v18+` dan **npm** `v9+`
- **Blender** `4.2 LTS` atau lebih baru *(opsional, hanya untuk membuka/mengedit file `.blend`)*

### 1. Menjalankan Aplikasi Web 3D Interaktif

```bash
# 1. Clone repositori
git clone https://github.com/keyzakyy-dev/rumahsehat-bebasTBC.git
cd rumahsehat-bebasTBC/Web

# 2. Instal dependensi
npm install

# 3. Jalankan server pengembangan (Vite)
npm run dev
```

Untuk membuat *production build* dan menjalankannya secara lokal (misalnya untuk mode offline saat presentasi/showcase):

```bash
npm run build
npm run preview
```

### 2. Membuka & Merender Video Motion Graphics (Remotion)

```bash
cd Video-Remotion
npm install

# Membuka Remotion Studio di browser untuk pratinjau interaktif
npm run studio

# Merender ulang video 1080p (H.264, 30 fps)
npm run render
```

### 3. Membuka Aset 3D di Blender

1. Buka `Aset-3D-Blender/Rumah_Sehat_Bebas_TBC_Diorama_Full.blend` menggunakan **Blender 4.2 LTS** atau versi lebih baru.
2. Tekan **`Numpad 0`** untuk melihat sudut `Kamera_Isometrik_Utama`.
3. Geser *Timeline* dari **Frame 1 → Frame 40** untuk melihat animasi jendela dan tirai terbuka.
4. Dokumentasi lengkap setiap modul tersedia di [`Aset-3D-Blender/README.md`](Aset-3D-Blender/README.md).

---

## Tim Pengembang

Proyek ini dikembangkan oleh **Kelompok Proyek A2 — Kelas A** pada Mata Kuliah **Sistem Multimedia**, **Institut Teknologi Garut**, di bawah bimbingan **Dewi Tresnawati, M.T.**

| No | Nama Lengkap | NIM | Peran | Tanggung Jawab Utama |
| :-: | :--- | :---: | :--- | :--- |
| **01** | **Sayyid Dzaky Farhan** | `2406007` | Programmer | Pengembangan sistem web 3D interaktif dan integrasi multimedia |
| **02** | **Nauval Al-Ghafur** | `2406035` | Audio Engineer | Perekaman narasi suara, efek audio, dan tata suara |
| **03** | **Rahmat Apandi** | `2406006` | Desain Grafis / UI | Perancangan antarmuka web, identitas visual, dan ikonografi |
| **04** | **Regie Adhiya** | `2406031` | Animator / Videografer | Pemodelan diorama 3D dan produksi video edukasi |
| **05** | **Cecep Faisal Ahmad** | `2406033` | Penulis Naskah | Penyusunan naskah edukasi, alur cerita, dan materi TBC |
| **06** | **Asad Badriana** | `2406126` | Project Manager | Koordinasi proyek, manajemen jadwal, dan validasi materi |

---

## Sumber Rujukan

- **Kementerian Kesehatan Republik Indonesia (Kemenkes RI)** — Program Nasional Penanggulangan Tuberkulosis (*TOSS TBC: Temukan Obati Sampai Sembuh*)
- **World Health Organization (WHO)** — *Tuberculosis Fact Sheets & Infection Prevention and Control Guidelines*
- **Puskesmas Kabupaten Garut** — Informasi layanan deteksi dini dan pengobatan TBC gratis

---

<div align="center">
  <p>
    <strong>Rumah Sehat Bebas TBC</strong> · Sistem Multimedia (Kelas A · Proyek A2) · Institut Teknologi Garut
  </p>
  <sub>Dibangun dengan semangat edukasi kesehatan masyarakat bebas stigma — <em>Temukan, Obati, Sampai Sembuh (TOSS TBC)</em>.</sub>
</div>
