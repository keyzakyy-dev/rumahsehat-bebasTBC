# Aset 3D Blender - Rumah Sehat Bebas TBC

Folder ini berisi seluruh aset 3D dari proyek web **Rumah Sehat Bebas TBC (Proyek A2, Kelas A)** yang diekspor ke format asli **Blender 4.2 LTS (`.blend`)**. Semua tekstur prosedural sudah tertanam (*packed*) di dalam setiap file `.blend` sekaligus disediakan sebagai file PNG terpisah di folder `textures/`.

## Struktur Folder

```text
Aset-3D-Blender/
├── Rumah_Sehat_Bebas_TBC_Diorama_Full.blend   # Diorama utuh (38.378 triangles, 11 koleksi)
├── aset_terpisah/                             # 9 modul aset 3D terpisah (berpusat di origin)
│   ├── 01_Struktur_Rumah_Cutaway.blend
│   ├── 02_Jendela_Berengsel_Ventilasi.blend
│   ├── 03_Tirai_dan_Sinar_Matahari.blend
│   ├── 04_Ruang_Tamu_Sofa_Meja_Tisu.blend
│   ├── 05_Kamar_Tidur_Furnitur_Rokok.blend
│   ├── 06_Ruang_Keluarga_Lesehan_Lampu.blend
│   ├── 07_Karakter_Manusia_3D.blend
│   ├── 08_Tanaman_Pot_dan_Pohon.blend
│   └── 09_Partikel_Edukasi_TBC.blend
├── textures/                                  # 11 tekstur prosedural PNG (sRGB & bump map)
└── README.md
```

## Ringkasan File `.blend`

| File | Objek | Mesh | Triangles | Tekstur Packed | Isi Utama |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `Rumah_Sehat_Bebas_TBC_Diorama_Full.blend` | 360 | 293 | 38.378 | 11 | Diorama rumah cutaway lengkap, 4 karakter, animasi, anchor hotspot, kamera isometrik, dan pencahayaan senja |
| `aset_terpisah/01_Struktur_Rumah_Cutaway.blend` | 40 | 30 | 826 | 8 | Platform rumput, fondasi batu, lantai keramik, tangga & lampu teras, dinding plaster, poster TOSS TBC, jam dinding, partisi, atap genteng, kaso kayu, genteng kaca |
| `aset_terpisah/02_Jendela_Berengsel_Ventilasi.blend` | 35 | 25 | 332 | 2 | Kusen kayu jati, roster bovenlicht 6 kisi, `Jendela_Kiri` dan `Jendela_Kanan` (origin di engsel) + animasi buka jendela |
| `aset_terpisah/03_Tirai_dan_Sinar_Matahari.blend` | 26 | 19 | 940 | 2 | Kusen jendela belakang, kaca surya, batang kuningan, `Tirai_Kiri` dan `Tirai_Kanan` + animasi buka tirai, berkas sinar matahari |
| `aset_terpisah/04_Ruang_Tamu_Sofa_Meja_Tisu.blend` | 27 | 19 | 2.114 | 3 | Sofa 2 dudukan + 2 bantal dekoratif, meja tamu kayu jati, kotak tisu dengan helai tisu |
| `aset_terpisah/05_Kamar_Tidur_Furnitur_Rokok.blend` | 38 | 27 | 3.604 | 3 | Ranjang jati, kasur, selimut, 2 bantal, meja nakas, vas tanaman sehat, lemari 2 pintu, serta koleksi asbak rokok dan asap |
| `aset_terpisah/06_Ruang_Keluarga_Lesehan_Lampu.blend` | 28 | 18 | 1.386 | 4 | Karpet lesehan, meja lesehan, 2 cangkir keramik, lampu berdiri, bingkai foto keluarga, emblem empati |
| `aset_terpisah/07_Karakter_Manusia_3D.blend` | 120 | 99 | 20.396 | 1 | 4 karakter 3D: 1 karakter bermasker medis dengan pose etika batuk dan 3 karakter keluarga tersenyum |
| `aset_terpisah/08_Tanaman_Pot_dan_Pohon.blend` | 17 | 11 | 1.648 | 1 | Pohon bercabang luar rumah dan pot tanaman terakota teras |
| `aset_terpisah/09_Partikel_Edukasi_TBC.blend` | 56 | 47 | 7.792 | 0 | Partikel aliran udara segar, kuman TBC, droplet batuk, asbak rokok beserta asap, dan emblem empati |

## Koleksi dan Konvensi Node di Diorama Penuh

Di dalam `Rumah_Sehat_Bebas_TBC_Diorama_Full.blend`, objek disusun ke dalam 11 koleksi Blender agar mudah diedit maupun diekspor ke `.glb`:

1. `01_Struktur_Rumah` (induk `Rumah_Struktur`)
2. `02_Jendela_Ventilasi` (berisi `Jendela_Kiri` dan `Jendela_Kanan` dengan pivot di engsel, serta `Partikel_Aliran_Udara`)
3. `03_Tirai_Cahaya_Matahari` (induk `Tirai_Utama`, berisi `Tirai_Kiri`, `Tirai_Kanan`, dan `Berkas_Sinar_Matahari`)
4. `04_Ruang_Tamu`
5. `05_Kamar_Tidur`
6. `06_Ruang_Keluarga`
7. `07_Karakter_Manusia`
8. `08_Tanaman_dan_Pohon`
9. `09_Kondisi_Sebelum_Solusi` (disembunyikan secara bawaan pada tampilan kondisi sehat; aktifkan ikon mata/kamera di Outliner Blender untuk menampilkan kuman TBC, droplet batuk, asbak rokok, dan asap)
10. `10_Hotspot_Anchors` (`Anchor_Hotspot_1` hingga `Anchor_Hotspot_5`)
11. `11_Kamera_dan_Pencahayaan` (`Kamera_Isometrik_Utama` dengan FOV vertikal 40 derajat dan tata lampu senja)

## Catatan Penggunaan di Blender

- **Animasi Bawaan (Frame 1 sampai 40):** Geser *Timeline* dari Frame 1 (jendela dan tirai tertutup) ke Frame 40 (jendela dan tirai terbuka penuh) untuk melihat aksi `Anim_BukaJendela_Jendela_Kiri`, `Anim_BukaJendela_Jendela_Kanan`, `Anim_BukaTirai_Tirai_Kiri`, dan `Anim_BukaTirai_Tirai_Kanan`.
- **Tampilan Kamera:** Tekan `Numpad 0` di Blender untuk langsung melihat sudut kamera isometrik utama yang sama dengan web interaktif.
- **Kompatibilitas:** Disimpan dengan Blender 4.2.9 LTS sehingga dapat dibuka langsung pada Blender 4.2, 4.3, 4.4, 4.5, maupun 5.x tanpa tekstur hilang.
