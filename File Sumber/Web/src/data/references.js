/**
 * Sumber resmi materi kesehatan di web ini (Kemenkes RI, WHO, Pemkab Garut).
 * Setiap entri sudah dibuka dan dibaca pada tanggal ACCESSED. Tambahkan klaim baru hanya bila ada sumbernya.
 */
export const ACCESSED = { id: '28 Desember 2026', su: '28 Désémber 2026' }

export const SOURCES = {
  pnpk: {
    org: 'kemenkes',
    short: 'Kemenkes 2019',
    title: 'Pedoman Nasional Pelayanan Kedokteran Tata Laksana Tuberkulosis (KMK HK.01.07/MENKES/755/2019)',
    date: '2019',
    url: 'https://keslan.kemkes.go.id/unduhan/fileunduhan_1610422577_801904.pdf',
    use: {
      id: 'Gejala (hal. 14), penularan di ruang gelap dan minim ventilasi (hal. 10), daya penularan setelah berobat (hal. 29)',
      su: 'Gejala (kaca 14), panularan di rohangan poek sareng kirang ventilasi (kaca 10), daya panularan saatos ubar (kaca 29)',
    },
  },
  ayosehat: {
    org: 'kemenkes',
    short: 'Ayo Sehat Kemenkes',
    title: 'Tuberkulosis, Topik Kesehatan A-Z',
    date: '',
    url: 'https://ayosehat.kemkes.go.id/topik-kesehatan/subtopik/tuberkulosis',
    use: {
      id: 'Membuka pintu dan jendela tiap pagi, menjemur alas tidur, tidak merokok',
      su: 'Muka panto sareng jandela unggal enjing, moe alas sare, henteu ngudud',
    },
  },
  toss: {
    org: 'kemenkes',
    short: 'Kemenkes TOSS TBC',
    title: 'Apa itu TOSS TBC dan Kenali Gejala TBC',
    date: '18 Juli 2019',
    url: 'https://ayosehat.kemkes.go.id/apa-itu-toss-tbc-dan-kenali-gejala-tbc',
    use: { id: 'Gejala dan langkah etika batuk', su: 'Gejala sareng lengkah etika batuk' },
  },
  etika: {
    org: 'kemenkes',
    short: 'Kemenkes Etika Batuk',
    title: 'Cegah Penularan TBC, Lakukan Etika saat Batuk',
    date: '19 Maret 2019',
    url: 'https://kemkes.go.id/id/cegah-penularan-tbc-lakukan-etika-saat-batuk',
    use: {
      id: 'Tidak menutup batuk dengan tangan kosong, membuang tisu, ventilasi rumah',
      su: 'Henteu nutup batuk ku panangan kosong, miceun tisu, ventilasi imah',
    },
  },
  stigma: {
    org: 'kemenkes',
    short: 'Kemenkes 2024',
    title: 'Stop Diskriminasi, Temukan dan Obati Penderita Tuberkulosis Sampai Sembuh',
    date: '23 Juli 2024',
    url: 'https://ayosehat.kemkes.go.id/stop-diskriminasi-temukan-dan-obati-penderita-tuberkulosis-sampai-sembuh',
    use: {
      id: 'Mitos kutukan dan keturunan, dampak stigma, dukungan keluarga',
      su: 'Mitos kutukan sareng turunan, dampak stigma, dukungan kulawarga',
    },
  },
  gratis: {
    org: 'kemenkes',
    short: 'Kemenkes 2025',
    title: 'Layanan TBC Itu Gratis, Pemerintah Tegaskan Komitmen Lindungi SDM Indonesia',
    date: '19 Juni 2025',
    url: 'https://kemkes.go.id/id/layanan-tbc-itu-gratis-pemerintah-tegaskan-komitmen-lindungi-sdm-indonesia',
    use: { id: 'Pemeriksaan sampai pengobatan TBC gratis', su: 'Pamariksaan dugi ka pangobatan TBC gratis' },
  },
  kontak: {
    org: 'kemenkes',
    short: 'Kemenkes 2026',
    title: 'Wamenkes Benny Dorong Deteksi Dini TBC ke Tingkat Rumah: 100 Persen Kontak Erat Wajib Diperiksa',
    date: '10 Maret 2026',
    url: 'https://kemkes.go.id/id/wamenkes-benny-dorong-deteksi-dini-tbc-ke-tingkat-rumah-100-persen-kontak-erat-wajib-diperiksa',
    use: {
      id: 'Gratis di Puskesmas, sembuh bila teratur berobat, keluarga serumah ikut diperiksa',
      su: 'Gratis di Puskesmas, damang upami rutin ubar, kulawarga saimah ngiring dipariksa',
    },
  },
  who: {
    org: 'who',
    short: 'WHO 2026',
    title: 'Tuberculosis (Fact sheet)',
    date: '12 November 2026',
    url: 'https://www.who.int/news-room/fact-sheets/detail/tuberculosis',
    use: {
      id: 'Penyebab, penularan lewat udara, masker dan menutup batuk',
      su: 'Panyabab, panularan liwat hawa, masker sareng nutup batuk',
    },
  },
  whoTobacco: {
    org: 'who',
    short: 'WHO 2022',
    title: 'Tobacco Exposed: Poisoning our planet and a key driver for the TB epidemic',
    date: '31 Mei 2022',
    url: 'https://www.who.int/news/item/31-05-2022-tobacco-exposed---poisoning-our-planet-and-a-key-driver-for-the-tb-epidemic',
    use: {
      id: 'Risiko TBC dua kali lipat pada perokok dan orang yang terpapar asapnya',
      su: 'Risiko TBC dua kali lipet pikeun nu ngudud sareng nu kasambut haseupna',
    },
  },
  whoStigma: {
    org: 'who',
    short: 'WHO 2018',
    title: "Nigeria's struggle with ending TB stigma",
    date: '22 Mei 2018',
    url: 'https://www.afro.who.int/countries/nigeria/news/nigerias-struggle-ending-tb-stigma',
    use: {
      id: 'TBC tidak menular lewat jabat tangan dan berbagi alat makan',
      su: 'TBC henteu nular ku sasalaman sareng ngagunakeun parabot tuang sasarengan',
    },
  },
  garut: {
    org: 'garut',
    short: 'Pemkab Garut 2026',
    title: 'Garut Siapkan 620 Titik Skrining TBC melalui Program Cek Kesehatan Gratis',
    date: '23 September 2026',
    url: 'https://www.garutkab.go.id/berita/garut-siapkan-620-titik-skrining-tbc-melalui-program-cek-kesehatan-gratis',
    use: { id: 'Skrining TBC di Kabupaten Garut', su: 'Skrining TBC di Kabupatén Garut' },
  },
}

export const SOURCE_GROUPS = [
  { org: 'kemenkes', name: 'Kementerian Kesehatan RI' },
  { org: 'who', name: 'World Health Organization (WHO)' },
  { org: 'garut', name: 'Pemerintah Kabupaten Garut' },
].map((g) => ({ ...g, items: Object.entries(SOURCES).filter(([, s]) => s.org === g.org).map(([id, s]) => ({ id, ...s })) }))

/** Klaim mana memakai sumber mana. Urutannya mengikuti data di content.js. */
export const CITES = {
  mitos: { 1: ['who', 'stigma'], 2: ['whoStigma', 'who'], 3: ['kontak', 'gratis'], 4: ['pnpk'], 5: ['stigma', 'kontak'], 6: ['pnpk', 'kontak'] },
  compare: [['ayosehat', 'pnpk'], ['ayosehat', 'pnpk'], ['toss', 'who'], ['whoTobacco', 'ayosehat'], ['stigma', 'whoStigma']],
  kpi: [['pnpk'], ['ayosehat', 'toss'], ['gratis', 'kontak']],
  faq: [['ayosehat', 'pnpk'], ['pnpk', 'kontak'], ['pnpk'], ['kontak', 'gratis', 'garut'], []],
  cek: ['ayosehat', 'toss', 'pnpk'],
  materi: {
    'materi-gejala-tbc': ['pnpk', 'toss', 'kontak', 'gratis', 'who'],
    'materi-etika-batuk': ['toss', 'etika', 'who', 'whoStigma', 'pnpk', 'ayosehat'],
  },
}
