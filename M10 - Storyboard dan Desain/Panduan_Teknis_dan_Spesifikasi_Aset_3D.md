# Panduan Teknis Web & Spesifikasi Aset 3D
## A2 — Rumah Sehat Bebas TBC (Infografis Interaktif Web 3D)

Dokumen ini berfungsi sebagai **kontrak teknis** antara **Programmer (Sayyid Dzaky Farhan — 2406007)** dengan anggota tim lainnya (**Animator/3D Artist, Desainer UI, Audio Engineer, Penulis Naskah, dan PM**) agar seluruh aset siap diintegrasikan tanpa bongkar ulang dan berjalan mulus di browser desktop maupun Android.

---

## 1. Tech Stack & Arsitektur Web 3D

| Lapisan | Teknologi Disarankan | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework Web** | **React + Vite** | Cepat dikembangkan, *hot reload* instan, hasil *build* statis sangat ringan. |
| **Styling & Responsif** | **Tailwind CSS** | Memudahkan tata letak responsif Desktop (*Side Drawer*) & Android (*Bottom Sheet*). |
| **3D Real-Time Engine** | **Three.js + `@react-three/fiber` + `@react-three/drei`** | Mendukung load `.glb` + kompresi Draco, `OrbitControls`, *hotspot* HTML 3D, dan animasi kamera halus. |
| **Animasi UI** | **Framer Motion** (atau CSS Transitions) | Halus untuk *flip card* Mitos vs Fakta, *progress bar*, dan *drawer* panel info. |
| **Deployment & Showcase** | **Vercel / Netlify / GitHub Pages** + **Build Lokal Offline** | Mudah diakses via QR Code di Poster A3, sekaligus bisa dijalankan lokal (`npx serve dist`) saat *Showcase M16* bila Wi-Fi kampus lambat. |

### Pengamanan Performa & UX 3D di Browser
1. **Batasi Kontrol Kamera (`OrbitControls`):**
   - Kunci sudut vertikal (`minPolarAngle` & `maxPolarAngle`) agar pengguna tidak bisa melihat bawah lantai rumah.
   - Batasi jarak zoom (`minDistance` & `maxDistance`) dan matikan *pan* bebas berlebihan agar model tidak hilang dari layar.
   - Wajib sediakan tombol **Fokus Ruangan (1–5)** dan **Reset Kamera**.
2. **Optimasi Mobile Android:**
   - Batasi `dpr={[1, 1.5]}` pada `<Canvas>` agar HP berlayar resolusi tinggi tidak kelebihan beban GPU.
   - Gunakan *loading screen* ringan saat `.glb` sedang diunduh.
   - Siapkan pesan *fallback* ramah jika perangkat tidak mendukung WebGL.

---

## 2. Kontrak Spesifikasi Aset 3D (`.glb`) — Untuk Animator / 3D Artist

### A. Standar Pemodelan di Blender
- **Gaya Visual:** Diorama rumah tinggal Indonesia bergaya ***stylized low-poly*** dengan potongan terbuka (*cutaway* — tanpa atap penuh atau terbuka 2 dinding depan) sehingga ruang tamu, kamar tidur, dan ruang keluarga terlihat jelas dari sudut isometrik.
- **Format Ekspor:** **glTF Binary (`.glb`)** dengan opsi *Apply Modifiers* aktif dan *Draco Mesh Compression* aktif (atau dikompresi ulang oleh Programmer via `gltf-transform`).
- **Skala & Orientasi:**
  - Skala `1 unit = 1 meter`, `Apply Scale & Rotation (Ctrl+A)` sebelum ekspor.
  - Pusat koordinat (*Origin*) dasar lantai rumah di `(0, 0, 0)` dengan bagian depan rumah menghadap sumbu **`+Z`**.

### B. Batas Ringan Wajib (Agar Lancar di Android)
- **Jumlah Poligon:** Target **≤ 30.000 – 50.000 triangles** total untuk seluruh rumah & furnitur.
- **Ukuran File `.glb`:** Ideal **< 5 MB** (batas atas **10 MB**).
- **Tekstur & Material:**
  - Utamakan material warna solid (*flat/stylized PBR*) atau 1 *color palette texture* kecil.
  - Jika memakai tekstur gambar, maksimal **1024 × 1024 px** format **WebP/PNG** (hindari tekstur 4K).
  - Tidak perlu menaruh banyak lampu di dalam file `.glb` — pencahayaan diatur lewat kode Three.js agar dinamis (redup saat rumah belum sehat → cerah saat jendela & cahaya matahari dibuka).

### C. Wajib Penamaan Objek/Node di Blender
Agar Programmer bisa langsung menganimasikan objek dan menempelkan *hotspot* tanpa menebak-nebak nama mesh, gunakan penamaan berikut:

| Nama Node / Mesh di Blender | Fungsi di Web 3D | Catatan Pivot / Animasi |
| :--- | :--- | :--- |
| `Rumah_Struktur` | Lantai, dinding statis, atap sebagian | Mesh statis |
| `Jendela_Kiri`, `Jendela_Kanan` | Objek jendela yang dibuka saat Hotspot 1 aktif | **Pivot/Origin wajib di engsel jendela** agar bisa diputar membuka! |
| `Tirai_Utama` *(atau `Penutup_Atap`)* | Objek penghalang sinar matahari (Hotspot 2) | Dibuka/digeser saat Hotspot 2 diperbaiki |
| `Anchor_Hotspot_1` s.d. `Anchor_Hotspot_5` | *Empty Object* di Blender sebagai titik koordinat pin 1–5 | Mempermudah penempatan pin 3D & target kamera |
| `Klip Animasi` *(opsional)* | Jika animasi dibuat di Blender, beri nama `Anim_BukaJendela`, `Anim_BukaTirai` | Boleh juga cukup pisahkan objek + pivot yang benar agar dianimasikan lewat kode |

### D. Sumber Aset 3D Berlisensi Bebas (Bila Merakit Aset)
Jika tidak memodelkan seluruh furnitur dari nol agar mengejar waktu M11–M13, gunakan aset legal berlisensi bebas dan **wajib catat sumbernya untuk halaman Atribusi**:
- **Poly Pizza** (CC0 / CC-BY)
- **Quaternius** (CC0 — sangat cocok untuk *low-poly* rumah & furnitur)
- **Kenney.nl** (CC0 — aset *low-poly* sangat ringan)
- **Sketchfab** (filter *Downloadable* + lisensi *CC Attribution*, wajib cantumkan nama kreator & tautan)

---

## 3. Spesifikasi Aset Multimedia Lainnya

### A. Audio — Untuk Audio Engineer
- **Kualitas:** Suara narasi jernih, **bebas *noise***, volume seragam (*normalize* sekitar `-14` s.d. `-16 LUFS`).
- **Format:** Serahkan **MP3 (128–192 kbps)** untuk dipakai langsung di web + simpan arsip **WAV** di folder file sumber.
- **Konvensi Penamaan File:**
  - Narasi Bahasa Indonesia: `vo_intro.mp3`, `vo_h1_ventilasi.mp3`, `vo_h2_cahaya.mp3`, `vo_h3_etikabatuk.mp3`, `vo_h4_kamar.mp3`, `vo_h5_gejala_stigma.mp3`
  - Narasi Bahasa Sunda *(opsional)*: tambahkan akhiran `_su.mp3` (misal `vo_h1_ventilasi_su.mp3`)
  - Efek suara & musik latar: `sfx_click.mp3`, `sfx_window_open.mp3`, `sfx_success.mp3`, `bgm_loop.mp3` *(pastikan musik bebas hak cipta + catat atribusinya)*

### B. Video — Untuk Animator / Videografer
- **Video Edukasi di Web:**
  - Format **MP4 (H.264 + AAC)**, resolusi minimal **1080p (1920×1080)**, 30 fps, durasi **45–60 detik**.
  - Ukuran file dioptimalkan (sekitar **15–30 MB**) agar lancar diputar di browser.
  - **Wajib Subtitle Bahasa Indonesia:** sertakan file **`video_edukasi_id.vtt`** (untuk HTML5 `<track>`) dan/atau *subtitle* terbaca jelas di video.
- **Video Demo / Trailer (Luaran #5 — M15):**
  - Durasi **1–2 menit**, minimal **1080p MP4**, bersubtitle Bahasa Indonesia, menampilkan cuplikan web 3D saat diputar, diklik, dan dipakai di HP/laptop.

### C. Desain UI, Ikon & Poster — Untuk Desainer Grafis/UI
- **Ikon UI:** Format **SVG** (atau gunakan pustaka seragam seperti `Lucide Icons` agar konsisten & ringan).
- **Gambar Pendukung Kartu:** Format **WebP** atau **PNG**, lebar maks `800px` untuk konten kartu.
- **Poster A3 (Luaran #6 — M15):** Ukuran A3 (`297 × 420 mm`), 300 DPI, tampilkan render terbaik rumah 3D proyek + **QR Code** yang mengarah langsung ke URL web agar pengunjung *showcase* bisa langsung mencoba di HP mereka.

### D. Konten Teks & Referensi — Untuk Penulis Naskah & PM
- Siapkan naskah final dalam bentuk poin terstruktur per bagian (`Hero`, `5 Hotspot`, `6 Kartu Mitos vs Fakta`, `7 Pertanyaan Checklist`, `Sumber & Atribusi`) agar mudah dikonversi Programmer ke `src/data/content.json`.
- Pastikan seluruh fakta medis sudah dicek silang ke **Kemenkes RI / WHO / Puskesmas Garut** dan **tidak mengandung saran dosis/obat**.

---

## 4. Rencana Struktur Folder Proyek Web (Disiapkan di M11)

```text
web-rumah-sehat-tbc/
├── public/
│   └── assets/
│       ├── models/          # rumah_sehat.glb (terkompresi Draco)
│       ├── audio/           # vo_*.mp3, sfx_*.mp3, bgm_loop.mp3
│       ├── video/           # video_edukasi_1080p.mp4 + video_edukasi_id.vtt
│       └── images/          # ilustrasi pendukung & og-image
├── src/
│   ├── components/
│   │   ├── scene3d/         # Canvas3D, RumahModel, HotspotPins, AirflowParticles, SunLight
│   │   ├── ui/              # Navbar, HealthMeter, HotspotDrawer, RoomQuickBar
│   │   ├── MitosFakta.jsx   # Kartu flip anti-stigma
│   │   ├── CekRumah.jsx     # Checklist 7 pertanyaan + imbauan Puskesmas
│   │   ├── PojokVideo.jsx   # Pemutar video 1080p + subtitle
│   │   └── FooterSumber.jsx # Rujukan Kemenkes/WHO/Dinkes Garut & Atribusi
│   ├── data/
│   │   └── content.json     # Naskah terstruktur (ID & opsional Sunda)
│   └── App.jsx
└── package.json
```

---

## 5. Target Checkpoint M12 (50%) & Rencana Pengujian M14

### Checklist Cek Progres 50% (Minggu 12)
- [ ] Aplikasi web React + Three.js sudah berjalan di browser desktop & HP Android.
- [ ] Model *blocking*/draf diorama rumah 3D `.glb` tampil dengan kontrol putar/zoom yang aman.
- [ ] Minimal **3 dari 5 *hotspot*** sudah bisa diklik, memindahkan kamera otomatis, menampilkan panel info, dan memicu animasi/perubahan kondisi rumah.
- [ ] Prototipe audio narasi (minimal 1–2 rekaman) sudah bisa diputar dari tombol audio.
- [ ] Draf konten teks sudah divalidasi PM terhadap rujukan Kemenkes/WHO.

### Checklist Pengujian Teknis & Pengguna (Minggu 14)
- **Uji Teknis (*Black-box* & Lintas Perangkat):**
  - Uji seluruh skenario utama di **Chrome Desktop**, **Chrome Android**, dan **Edge/Firefox** tanpa error di *console*.
  - Cek waktu muat halaman & kehalusan animasi 3D di minimal 2 HP Android berbeda.
  - Verifikasi video 1080p + subtitle Bahasa Indonesia tampil sinkron dan audio narasi tidak tumpang tindih saat berpindah *hotspot*.
- **Uji Pengguna (*Usability* & Pemahaman):**
  - Libatkan minimal 5–10 responden (siswa sekolah / masyarakat umum / kader) mencoba langsung web.
  - Catat kemudahan navigasi 3D, kejelasan pesan TBC, serta saran perbaikan untuk direvisi di **Minggu 15** dan dimasukkan ke **Laporan Akhir**.
