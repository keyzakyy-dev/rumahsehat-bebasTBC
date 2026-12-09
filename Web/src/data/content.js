export const SCROLL_STEPS = [
  {
    step: 0,
    side: 'hero',
    eyebrow: { id: 'PROYEK A2 · PENCEGAHAN TBC', su: 'PROYEK A2 · PANYEGAHAN TBC' },
    title: {
      id: 'Seberapa Aman Udara di Rumah Kita dari TBC?',
      su: 'Sakumaha Aman Hawa di Jero Imah Urang tina TBC?',
    },
    body: {
      id: 'Rumah seharusnya jadi tempat paling aman untuk keluarga. Di ruangan yang gelap dan pengap, kuman TBC mudah menyebar lewat udara. Yuk masuk ke dalam, kita lihat lima langkah mencegahnya.',
      su: 'Imah kuduna janten tempat paling aman pikeun kulawarga. Di rohangan anu poek tur pengap, kuman TBC gampang sumebar liwat hawa. Hayu urang lebet, urang tingali lima lengkah nyegahna.',
    },
    voiceover: {
      id: 'vo_00_pembuka',
      file: null,
    },
    hud: {
      stage: 'TERAS DEPAN',
      score: 0,
      air: 'Gelap & Pengap',
      fixed: 0,
    },
    camPos: [0.35, 1.55, 5.75],
    camTarget: [-0.35, 1.15, -0.35],
    fov: 44,
    mobileCamPos: [0.55, 2.05, 6.85],
    mobileCamTarget: [-0.28, 0.72, -0.35],
    mobileFov: 50,
    fixedState: { 1: false, 2: false, 3: false, 4: false, 5: false },
  },
  {
    step: 1,
    side: 'right',
    eyebrow: { id: 'POV 1 · DI DALAM RUANG TERTUTUP', su: 'POV 1 · DI JERO ROHANGAN KATUTUP' },
    title: {
      id: 'Saat jendela jarang dibuka, udara pengap menahan kuman di ruangan',
      su: 'Nalika jandela salawasna katutup, hawa pengap ngajebak kuman',
    },
    body: {
      id: 'Coba rasakan suasana ruang tamu ini. Semuanya tertutup rapat, redup, dan terasa pengap. Kalau udara tidak berganti, percikan halus pembawa kuman TBC bisa melayang cukup lama di sekitar kita.',
      su: 'Cobi rasakeun kaayaan rohangan tamu ieu. Jandela sareng hordengna katutup rapet, poek tur pengap. Lamun hawa henteu kaganti, kuman TBC tiasa ngambang lami di sakuriling urang.',
    },
    voiceover: {
      id: 'vo_01_ruang_tertutup',
      file: null,
    },
    callout: { number: 'RISIKO', label: 'penularan TBC terjadi melalui udara (droplet)' },
    hud: {
      stage: 'RUANG PENGAP',
      score: 0,
      air: 'Udara Tertahan',
      fixed: 0,
    },
    camPos: [-0.15, 1.32, -0.35],
    camTarget: [-2.15, 1.15, 0.72],
    fov: 56,
    mobileCamPos: [0.05, 1.42, -0.25],
    mobileCamTarget: [-2.05, 1.18, 0.78],
    mobileFov: 60,
    anchor3D: [-1.42, 1.04, 0.95],
    bubbleOffset: { side: 'right', gap: 86, shiftX: 16, shiftY: -26 },
    tailCorner: 'bottom-left',
    fixedState: { 1: false, 2: false, 3: false, 4: false, 5: false },
  },
  {
    step: 2,
    side: 'right',
    hotspotId: 1,
    eyebrow: { id: 'POV 2 · TEPAT DI DEPAN JENDELA', su: 'POV 2 · PAYUNEUN JANDELA' },
    title: {
      id: 'Buka jendela tiap pagi agar udara segar mengalir lancar',
      su: 'Buka jandela unggal enjing: hawa seger ngaganti hawa pengap',
    },
    bodyBefore: {
      id: 'Nah, sekarang kita berada di depan jendela. Masih tertutup rapat ya, jadi udara segar dari luar tidak bisa masuk. Yuk kita buka jendelanya sekarang supaya ventilasi silang mulai mengalir.',
      su: 'Tah, ayeuna urang di payuneun jandela. Masih katutup rapet nya, jadi hawa seger ti luar teu tiasa lebet. Hayu urang buka jandelana ayeuna supados ventilasi silang mimiti ngalir.',
    },
    body: {
      id: 'Wah, langsung terasa lega ya! Begitu jendela dibuka lebar setiap pagi, udara segar mengalir lewat ventilasi silang dan mendorong udara pengap keluar agar kuman TBC tidak menumpuk.',
      su: 'Wah, langsung karasa lega nya! Nalika jandela dibuka lega unggal enjing, hawa seger ngalir liwat ventilasi silang sareng ngadorong hawa pengap kaluar supados kuman TBC henteu numpuk.',
    },
    voiceoverBefore: {
      id: 'vo_02_ventilasi_sebelum',
      file: null,
    },
    voiceover: {
      id: 'vo_02_ventilasi_sesudah',
      file: null,
    },
    callout: { number: '20%', label: 'Skor Rumah Sehat: Ventilasi Silang Aktif' },
    hud: {
      stage: 'VENTILASI AKTIF',
      score: 20,
      air: 'Udara Mengalir',
      fixed: 1,
    },
    camPos: [-0.85, 1.48, 0.42],
    camTarget: [-2.85, 1.38, 0.4],
    fov: 50,
    mobileCamPos: [-0.32, 1.52, 0.52],
    mobileCamTarget: [-2.55, 1.36, 0.45],
    mobileFov: 58,
    anchor3D: [-2.48, 1.46, 0.86],
    bubbleOffset: { side: 'bottom', gap: 58, shiftX: 155, shiftY: 0 },
    tailCorner: 'top-left',
    fixedState: { 1: true, 2: false, 3: false, 4: false, 5: false },
  },
  {
    step: 3,
    side: 'left',
    hotspotId: 2,
    eyebrow: { id: 'POV 3 · MENENGADAH KE ARAH CAHAYA', su: 'POV 3 · NINGALI CAHAYA PANONPOE' },
    title: {
      id: 'Sinar matahari langsung bantu melemahkan kuman TBC',
      su: 'Sinar panonpoe langsung ngaleuleuskeun kuman TBC',
    },
    bodyBefore: {
      id: 'Lihat ke arah tirai belakang ini. Karena masih tertutup, sudut ruangan jadi gelap dan lembap, padahal itu tempat favorit kuman TBC bertahan lama. Yuk kita buka tirainya agar cahaya masuk.',
      su: 'Tingali hordeng tukang ieu. Kusabab masih katutup, sudut rohangan janten poek tur lembap, padahal kuman TBC betah di tempat sapertos kitu. Hayu urang buka hordengna supados cahaya lebet.',
    },
    body: {
      id: 'Bedanya langsung terasa, ruangannya kini terang dan hangat! Sinar matahari yang masuk lewat jendela dan genteng kaca ini bantu melemahkan kuman TBC secara alami di dalam rumah.',
      su: 'Bedana langsung karasa, rohanganna ayeuna caang tur haneut! Sinar panonpoe anu lebet liwat jandela sareng kenteng kaca ieu ngabantos ngaleuleuskeun kuman TBC sacara alami di jero imah.',
    },
    voiceoverBefore: {
      id: 'vo_03_cahaya_sebelum',
      file: null,
    },
    voiceover: {
      id: 'vo_03_cahaya_sesudah',
      file: null,
    },
    callout: { number: '40%', label: 'Ruangan Terang & Kuman Melemah' },
    hud: {
      stage: 'CAHAYA MASUK',
      score: 40,
      air: 'Cerah & Kering',
      fixed: 2,
    },
    camPos: [-1.72, 1.15, 0.35],
    camTarget: [-0.35, 1.98, -1.72],
    fov: 60,
    mobileCamPos: [-1.75, 1.12, 0.75],
    mobileCamTarget: [-0.35, 1.72, -1.75],
    mobileFov: 62,
    anchor3D: [-0.28, 1.56, -1.78],
    bubbleOffset: { side: 'right', gap: 56, shiftY: 50 },
    tailCorner: 'top-left',
    fixedState: { 1: true, 2: true, 3: false, 4: false, 5: false },
  },
  {
    step: 4,
    side: 'right',
    hotspotId: 3,
    eyebrow: { id: 'POV 4 · BERHADAPAN DI RUANG TAMU', su: 'POV 4 · MAYUNAN DI ROHANGAN TAMU' },
    title: {
      id: 'Hentikan percikan droplet dengan etika batuk yang benar',
      su: 'Eureunkeun cipratan droplet langsung ku etika batuk',
    },
    bodyBefore: {
      id: 'Hati-hati di sini! Saat seseorang batuk tanpa menutup mulut, percikan droplet bisa langsung melayang ke arah lawan bicara. Yuk kita terapkan etika batuk yang benar dan pakai masker.',
      su: 'Kade di dieu! Nalika aya anu batuk henteu nutupan baham, cipratan droplet tiasa langsung ngalayang ka lawan nyarios. Hayu urang terapkeun etika batuk anu leres sareng nganggo masker.',
    },
    body: {
      id: 'Nah, begini baru tenang! Begitu masker dipakai dan mulut ditutup lengan atas atau tisu saat batuk, percikan droplet langsung tertahan sehingga orang di sekitar tetap terlindungi.',
      su: 'Tah, kieu nembe tenang! Ku nganggo masker sareng nutupan baham ku leungeun luhur atanapi tisu nalika batuk, cipratan droplet langsung katahan sahingga kulawarga di sabudeureun tetep kajaga.',
    },
    voiceoverBefore: {
      id: 'vo_04_batuk_sebelum',
      file: null,
    },
    voiceover: {
      id: 'vo_04_batuk_sesudah',
      file: null,
    },
    callout: { number: '60%', label: 'Percikan Droplet di Ruang Tamu Terhenti' },
    hud: {
      stage: 'ETIKA BATUK',
      score: 60,
      air: 'Droplet Terkendali',
      fixed: 3,
    },
    camPos: [-0.08, 1.18, 1.62],
    camTarget: [-1.38, 0.92, 0.92],
    fov: 48,
    mobileCamPos: [0.22, 1.28, 1.95],
    mobileCamTarget: [-1.15, 0.96, 0.95],
    mobileFov: 56,
    anchor3D: [-1.42, 1.05, 1.02],
    bubbleOffset: { side: 'left', gap: 60, shiftX: -8, shiftY: -24 },
    tailCorner: 'bottom-right',
    fixedState: { 1: true, 2: true, 3: true, 4: false, 5: false },
  },
  {
    step: 5,
    side: 'left',
    hotspotId: 4,
    eyebrow: { id: 'POV 5 · PINTU MASUK KAMAR TIDUR', su: 'POV 5 · LAWANG KAMAR SARE' },
    title: {
      id: 'Kamar tidur bersih, kasur dijemur berkala, dan bebas asap rokok',
      su: 'Kamar sare bersih, kasur dipoe rutin, sareng bebas udud',
    },
    bodyBefore: {
      id: 'Sekarang kita tengok kamar tidur. Asap rokok masih mengepul di dekat kasur yang lembap, padahal asapnya bisa melemahkan daya tahan paru-paru terhadap TBC. Yuk kita bereskan kamarnya.',
      su: 'Ayeuna urang tingali kamar sare. Haseup udud masih ngebul di caket kasur anu lembap, padahal haseupna tiasa ngaleuleuskeun daya tahan paru-paru kana TBC. Hayu urang beresihan kamarna.',
    },
    body: {
      id: 'Jauh lebih nyaman, kan? Kamar kini bebas asap rokok, diganti tanaman segar, ditambah kasur dan bantal yang rutin dijemur matahari. Udara bersih ini bantu menjaga paru-paru tetap kuat.',
      su: 'Langkung raos katingalina, nya? Kamar ayeuna bebas haseup udud, digentos ku pepelakan seger, ditambah kasur sareng bantal anu rutin dipoe. Hawa bersih ieu ngajaga paru-paru tetep kuat.',
    },
    voiceoverBefore: {
      id: 'vo_05_rokok_sebelum',
      file: null,
    },
    voiceover: {
      id: 'vo_05_rokok_sesudah',
      file: null,
    },
    callout: { number: '80%', label: 'Kamar Tidur Bersih & Bebas Asap Rokok' },
    hud: {
      stage: 'BEBAS ROKOK',
      score: 80,
      air: 'Bersih & Segar',
      fixed: 4,
    },
    camPos: [0.68, 1.28, 0.08],
    camTarget: [1.85, 0.85, -1.05],
    fov: 55,
    mobileCamPos: [0.64, 1.4, 0.04],
    mobileCamTarget: [1.88, 0.82, -0.92],
    mobileFov: 60,
    anchor3D: [2.18, 0.78, -0.52],
    anchor3DBefore: [2.25, 0.88, -0.48],
    bubbleOffset: { side: 'left', gap: 52, shiftY: -36 },
    tailCorner: 'bottom-right',
    fixedState: { 1: true, 2: true, 3: true, 4: true, 5: false },
  },
  {
    step: 6,
    side: 'right',
    hotspotId: 5,
    eyebrow: { id: 'POV 6 · DUDUK DI RUANG KELUARGA', su: 'POV 6 · CALIK DI ROHANGAN KULAWARGA' },
    title: {
      id: 'TBC bukan kutukan, dukung keluarga sembuh tanpa stigma',
      su: 'TBC sanes kutukan, dukung kulawarga tanpa stigma',
    },
    bodyBefore: {
      id: 'Di ruang keluarga ini suasananya terasa dingin saat anggota keluarga yang sakit malah dijauhi. Padahal TBC bukan kutukan dan tidak menular hanya karena duduk bersama. Yuk kita hadirkan dukungan.',
      su: 'Di rohangan kulawarga ieu kaayaanna karasa tiis nalika dulur anu teu damang malah dijauhan. Padahal TBC sanes kutukan sareng henteu nular ku calik sasarengan. Hayu urang pasihan dukungan.',
    },
    body: {
      id: 'Hangat banget kan suasananya sekarang? Ingat ya, TBC bisa sembuh total. Kalau ada yang batuk berdahak dua minggu atau lebih, yuk dampingi periksa gratis ke Puskesmas tanpa rasa takut.',
      su: 'Haneut pisan nya kaayaanna ayeuna? Inget nya, TBC tiasa damang total. Upami aya anu batuk reuhak dua minggu atanapi langkung, hayu urang dampingan mariksa gratis ka Puskesmas tanpa sieun.',
    },
    voiceoverBefore: {
      id: 'vo_06_stigma_sebelum',
      file: null,
    },
    voiceover: {
      id: 'vo_06_stigma_sesudah',
      file: null,
    },
    callout: { number: '100%', label: 'Rumah Sehat & Dukungan Keluarga Tercapai' },
    hud: {
      stage: 'RUMAH SEHAT',
      score: 100,
      air: 'Sehat & Empatik',
      fixed: 5,
    },
    camPos: [1.58, 1.18, 2.72],
    camTarget: [1.52, 0.78, 0.92],
    fov: 50,
    mobileCamPos: [1.55, 1.28, 3.15],
    mobileCamTarget: [1.35, 0.85, 0.92],
    mobileFov: 56,
    anchor3D: [1.68, 1.02, 0.88],
    bubbleOffset: { side: 'right', gap: 56, shiftY: -12 },
    tailCorner: 'bottom-left',
    fixedState: { 1: true, 2: true, 3: true, 4: true, 5: true },
  },
  {
    step: 7,
    side: 'explore',
    eyebrow: { id: 'EKSPLORASI BEBAS 3D', su: 'EKSPLORASI BEBAS 3D' },
    title: {
      id: 'Jelajahi Seluruh Diorama Rumah 3D Secara Bebas',
      su: 'Jelajahi Sadaya Diorama Imah 3D Sacara Bebas',
    },
    body: {
      id: 'Akhirnya, seluruh rumah sudah sehat dan terasa nyaman! Kamu bebas memutar diorama 3D ini, melihat tiap ruangan lewat tombol di bawah, lalu lanjut cek kondisi rumahmu sendiri.',
      su: 'Tungtungna, sadaya imah tos sehat tur raos! Anjeun bebas muterkeun diorama 3D ieu, ningali unggal rohangan liwat tombol di handap, teras lanjut mariksa kaayaan imah sorangan.',
    },
    voiceover: {
      id: 'vo_07_eksplorasi',
      file: null,
    },
    hud: {
      stage: 'MODE EKSPLORASI',
      score: 100,
      air: 'Interaktif Bebas',
      fixed: 5,
    },
    camPos: [6.4, 5.1, 6.6],
    camTarget: [0, 0.7, 0],
    fov: 40,
    mobileCamPos: [7.5, 5.8, 7.7],
    mobileCamTarget: [0, 0.55, 0],
    mobileFov: 48,
    fixedState: { 1: true, 2: true, 3: true, 4: true, 5: true },
  },
]

export const EXPLORE_FILTERS = [
  {
    id: 'all',
    label: 'Semua Sehat (100%)',
    state: { 1: true, 2: true, 3: true, 4: true, 5: true },
    cam: { pos: [6.4, 5.3, 6.7], target: [0, 0.7, 0] },
    summary: 'Seluruh 5 langkah pencegahan aktif: ventilasi silang lancar, sinar matahari masuk, droplet terkendali, bebas asap rokok, dan lingkungan suportif.',
  },
  {
    id: 'risk',
    label: 'Kondisi Awal (0%)',
    state: { 1: false, 2: false, 3: false, 4: false, 5: false },
    cam: { pos: [6.4, 5.3, 6.7], target: [0, 0.7, 0] },
    summary: 'Rumah tertutup dan redup: jendela terkunci, tirai gelap, droplet menyebar di ruang tamu, dan terdapat asap rokok di kamar tidur.',
  },
  {
    id: 'h1',
    label: '1. Ventilasi Silang',
    state: { 1: true, 2: false, 3: false, 4: false, 5: false },
    cam: { pos: [-0.85, 1.48, 0.42], target: [-2.85, 1.38, 0.4] },
    summary: 'Jendela terbuka lebar mendorong pertukaran udara segar secara terus-menerus lewat ventilasi silang.',
  },
  {
    id: 'h2',
    label: '2. Cahaya Matahari',
    state: { 1: false, 2: true, 3: false, 4: false, 5: false },
    cam: { pos: [-1.45, 2.25, 1.05], target: [-0.35, 1.38, -1.55] },
    summary: 'Sinar matahari yang masuk lewat jendela dan genteng kaca membantu melemahkan kuman TBC di ruangan.',
  },
  {
    id: 'h3',
    label: '3. Etika Batuk',
    state: { 1: false, 2: false, 3: true, 4: false, 5: false },
    cam: { pos: [-0.08, 1.18, 1.62], target: [-1.38, 0.92, 0.92] },
    summary: 'Menutup mulut dengan lengan atas atau tisu serta memakai masker langsung menahan percikan droplet.',
  },
  {
    id: 'h4',
    label: '4. Bebas Rokok',
    state: { 1: false, 2: false, 3: false, 4: true, 5: false },
    cam: { pos: [3.05, 1.98, 0.72], target: [1.55, 0.68, -0.82] },
    summary: 'Kamar tidur bebas asap rokok, ditambah kasur dan bantal yang rutin dijemur agar tidak lembap.',
  },
  {
    id: 'h5',
    label: '5. Anti-Stigma',
    state: { 1: false, 2: false, 3: false, 4: false, 5: true },
    cam: { pos: [1.58, 1.18, 2.72], target: [1.52, 0.78, 0.92] },
    summary: 'Kenali gejala batuk berdahak dua minggu atau lebih, lalu dampingi pemeriksaan gratis ke Puskesmas tanpa stigma.',
  },
]

export const ROOM_TOOLTIPS = [
  {
    id: 1,
    name: 'Jendela & Ventilasi Silang',
    area: 'Dinding Kiri · Sirkulasi Udara',
    pos: [-2.45, 1.65, 0.45],
    fact: 'Buka jendela setiap pagi minimal 1 hingga 2 jam agar udara pengap tergantikan udara segar.',
  },
  {
    id: 2,
    name: 'Genteng Kaca & Tirai Matahari',
    area: 'Atap & Dinding Belakang',
    pos: [-0.35, 2.35, -1.75],
    fact: 'Sinar matahari langsung membantu melemahkan bakteri Mycobacterium tuberculosis di ruang lembap.',
  },
  {
    id: 3,
    name: 'Ruang Tamu · Etika Batuk',
    area: 'Area Interaksi Tamu',
    pos: [-0.95, 1.35, 1.0],
    fact: 'Tutup mulut memakai lengan atas bagian dalam atau tisu saat batuk dan bersin, lalu cuci tangan.',
  },
  {
    id: 4,
    name: 'Kamar Tidur · Kebersihan',
    area: 'Area Istirahat Bebas Rokok',
    pos: [1.45, 1.25, -0.8],
    fact: 'Jemur kasur, bantal, dan selimut secara berkala serta hindari merokok di dalam rumah.',
  },
  {
    id: 5,
    name: 'Ruang Keluarga · Lawan Stigma',
    area: 'Dukungan Keluarga & Gejala',
    pos: [1.3, 1.3, 1.2],
    fact: 'TBC bukan kutukan dan tidak menular lewat jabat tangan. Periksa gratis ke Puskesmas bila batuk dua minggu atau lebih.',
  },
]

export const EDITORIAL_KPIS = [
  {
    value: '>= 2 Minggu',
    label: 'Segera periksa ke Puskesmas jika batuk berdahak berlanjut.',
  },
  {
    value: '5 Langkah',
    label: 'Lima pilar utama pencegahan penularan TBC di rumah.',
  },
  {
    value: 'Gratis',
    label: 'Pemeriksaan dan pengobatan TBC gratis hingga sembuh tuntas.',
  },
]

export const COMPARISON_ROWS = [
  {
    aspect: 'Sirkulasi Udara',
    bad: 'Jendela jarang dibuka, ruangan terasa pengap.',
    good: 'Ventilasi silang rutin mengalirkan udara segar.',
  },
  {
    aspect: 'Pencahayaan Alami',
    bad: 'Ruangan gelap dan lembap; kuman bertahan lama.',
    good: 'Sinar matahari langsung masuk ke dalam ruangan.',
  },
  {
    aspect: 'Perilaku Saat Batuk',
    bad: 'Batuk atau bersin tanpa menutup mulut.',
    good: 'Terapkan etika batuk, masker, dan cuci tangan.',
  },
  {
    aspect: 'Kualitas Udara Kamar',
    bad: 'Asap rokok di dalam rumah dan kasur lembap.',
    good: 'Rumah bebas asap rokok dan kasur rutin dijemur.',
  },
  {
    aspect: 'Sikap Keluarga',
    bad: 'Stigma, rasa takut, atau menunda pemeriksaan.',
    good: 'Dukung penuh tanpa stigma dan periksa sejak dini.',
  },
]

export const MITOS_FAKTA = [
  {
    id: 1,
    statement: 'TBC adalah penyakit keturunan atau guna-guna.',
    status: 'MITOS',
    explanation:
      'TBC disebabkan bakteri Mycobacterium tuberculosis yang dapat dicegah dan disembuhkan.',
  },
  {
    id: 2,
    statement: 'TBC menular lewat jabat tangan atau duduk bersama.',
    status: 'MITOS',
    explanation:
      'TBC menular lewat percikan dahak di udara saat batuk atau bersin tanpa pelindung.',
  },
  {
    id: 3,
    statement: 'Penderita TBC dapat sembuh total jika berobat teratur.',
    status: 'FAKTA',
    explanation:
      'Pemeriksaan dan pengobatan TBC gratis di Puskesmas hingga sembuh total bila rutin berobat.',
  },
  {
    id: 4,
    statement: 'Rumah gelap dan pengap memicu penularan TBC.',
    status: 'FAKTA',
    explanation:
      'Kurangnya ventilasi dan sinar matahari membuat kuman TBC bertahan lebih lama di ruangan.',
  },
  {
    id: 5,
    statement: 'Penderita TBC harus dikucilkan dari keluarga.',
    status: 'MITOS',
    explanation:
      'Dukungan keluarga mempercepat kesembuhan; cukup jaga etika batuk, masker, dan ventilasi.',
  },
  {
    id: 6,
    statement: 'Batuk berdahak 2 minggu lebih harus segera diperiksa.',
    status: 'FAKTA',
    explanation:
      'Deteksi dini di Puskesmas mempercepat penanganan dan melindungi anggota keluarga.',
  },
]

export const CHECKLIST_QUESTIONS = [
  {
    id: 1,
    text: 'Jendela rumah dibuka setiap pagi agar udara berganti?',
    tip: 'Buka jendela minimal 1-2 jam setiap pagi untuk pertukaran udara.',
    isSymptom: false,
  },
  {
    id: 2,
    text: 'Sinar matahari masuk ke ruang utama atau kamar tidur?',
    tip: 'Buka tirai di pagi hari atau pasang genteng kaca di ruang gelap.',
    isSymptom: false,
  },
  {
    id: 3,
    text: 'Setiap ruangan memiliki ventilasi yang tidak tertutup rapat?',
    tip: 'Pastikan lubang angin bersih dan bebas dari perabot atau plastik.',
    isSymptom: false,
  },
  {
    id: 4,
    text: 'Keluarga membiasakan etika batuk (lengan atas atau tisu)?',
    tip: 'Tutup mulut dengan lengan dalam atau tisu saat batuk, lalu cuci tangan.',
    isSymptom: false,
  },
  {
    id: 5,
    text: 'Lingkungan di dalam rumah bebas dari asap rokok?',
    tip: 'Terapkan aturan rumah tanpa asap rokok di seluruh ruangan.',
    isSymptom: false,
  },
  {
    id: 6,
    text: 'Kasur, bantal, dan selimut dijemur secara berkala?',
    tip: 'Jemur perlengkapan tidur secara rutin untuk mengurangi kelembapan.',
    isSymptom: false,
  },
  {
    id: 7,
    text: 'Ada anggota keluarga yang batuk berdahak 2 minggu atau lebih?',
    tip: '',
    isSymptom: true,
  },
]

export const FAQ_ITEMS = [
  {
    q: 'Bisakah rumah kecil atau padat dicegah dari penularan TBC?',
    a: 'Bisa. Buka jendela tiap pagi, jaga ventilasi bersih, maksimalkan cahaya alami, terapkan etika batuk, dan bebas asap rokok.',
  },
  {
    q: 'Apakah aman tinggal serumah dengan penderita yang sedang berobat TBC?',
    a: 'Aman, asalkan pasien memakai masker di awal pengobatan, minum obat teratur, dan rumah berventilasi baik. Dukungan keluarga mempercepat kesembuhan.',
  },
  {
    q: 'Apa saja gejala awal TBC yang perlu diwaspadai?',
    a: 'Gejala utamanya batuk berdahak 2 minggu atau lebih, sering disertai demam meriang, keringat malam, dan penurunan berat badan.',
  },
  {
    q: 'Ke mana harus periksa jika muncul gejala TBC?',
    a: 'Segera ke Puskesmas terdekat. Pemeriksaan dan pengobatan TBC gratis. Website ini bersifat edukatif dan bukan pengganti diagnosis dokter.',
  },
  {
    q: 'Apa manfaat website 3D ini bagi pelajar dan masyarakat?',
    a: 'Dirancang ringan agar mudah diakses dari ponsel maupun laptop sebagai panduan visual praktis bagi pelajar, masyarakat, dan kader kesehatan.',
  },
]

export const VIDEO_SCENES = [
  {
    start: 10,
    end: 21,
    title: 'Langkah 1: Buka Jendela & Tirai',
    subtitle: 'Pastikan udara segar dan sinar matahari masuk setiap pagi.',
    badge: 'Ventilasi & Cahaya',
  },
  {
    start: 21,
    end: 35,
    title: 'Langkah 2: Terapkan Etika Batuk',
    subtitle: 'Tutup mulut dengan lengan atau tisu, pakai masker, dan cuci tangan.',
    badge: 'Etika Batuk',
  },
  {
    start: 35,
    end: 58,
    title: 'Langkah 3: Deteksi Dini & Anti-Stigma',
    subtitle: 'Batuk berdahak 2 minggu lebih? Segera periksa gratis ke Puskesmas.',
    badge: 'TOSS TBC · Puskesmas',
  },
]

export const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Sayyid Dzaky Farhan',
    initials: 'SF',
    nim: '2406007',
    role: 'Programmer',
    icon: 'code',
    photo: '/team/sayyid.jpg',
    duty: 'Pengembangan sistem web 3D interaktif dan integrasi multimedia.',
  },
  {
    id: 2,
    name: 'Nauval Al-Ghafur',
    initials: 'NA',
    nim: '2406035',
    role: 'Audio Engineer',
    icon: 'mic',
    photo: '/team/nauval.jpg',
    duty: 'Perekaman narasi suara, efek audio, dan tata suara.',
  },
  {
    id: 3,
    name: 'Rahmat Apandi',
    initials: 'RA',
    nim: '2406006',
    role: 'Desain Grafis / UI',
    icon: 'palette',
    photo: '/team/rahmat.jpg',
    duty: 'Perancangan antarmuka web, identitas visual, dan ikonografi.',
  },
  {
    id: 4,
    name: 'Regie Adhiya',
    initials: 'RA',
    nim: '2406031',
    role: 'Animator / Videografer',
    icon: 'film',
    photo: '/team/regie.jpg',
    duty: 'Pemodelan diorama 3D dan produksi video edukasi.',
  },
  {
    id: 5,
    name: 'Cecep Faisal Ahmad',
    initials: 'CF',
    nim: '2406033',
    role: 'Penulis Naskah',
    icon: 'file',
    photo: '/team/cecep.jpg',
    duty: 'Penyusunan naskah edukasi, alur cerita, dan materi TBC.',
  },
  {
    id: 6,
    name: 'Asad Badriana',
    initials: 'AB',
    nim: '2406126',
    role: 'Project Manager',
    icon: 'clipboard',
    photo: '/team/asad.jpg',
    duty: 'Koordinasi proyek, manajemen jadwal, dan validasi materi.',
  },
]

export const MATERI_POSTS = [
  {
    id: 'materi-gejala-tbc',
    number: '01',
    category: 'Gejala Dini & Rujukan',
    readTime: '2 menit baca',
    title: 'Batuk 2 Minggu Lebih? Kenali 4 Tanda Awal TBC Sejak Dini',
    highlightWord: '4 Tanda Awal TBC',
    subtitle:
      'Banyak orang mengira batuk berkepanjangan hanya flu atau masuk angin biasa. Mengenali tanda awalnya sejak dini membantu mempercepat pemeriksaan dan melindungi seluruh anggota keluarga.',
    video: {
      src: '/assets/video/video_materi_1_gejala.mp4',
      poster: '/assets/video/video_materi_1_poster.jpg',
      vtt: null,
      targetFile: 'public/assets/video/video_materi_1_gejala.mp4',
      title: 'Video Animasi Karakter 01 · Kenali 4 Tanda Awal TBC',
      durationLabel: '53 detik · 1080p MP4',
      concept:
        'Animasi karakter keseharian di rumah yang menggambarkan 4 tanda awal TBC—dari batuk berdahak 2 minggu lebih hingga ajakan ramah keluarga untuk periksa gratis ke Puskesmas.',
      scenes: [
        { code: '01', label: 'Batuk Tak Kunjung Reda', desc: 'Karakter mengira batuk > 2 minggu hanya masuk angin biasa.' },
        { code: '02', label: '4 Gejala Penyerta', desc: 'Visual ringan demam meriang, keringat malam, dan badan lemas.' },
        { code: '03', label: 'Dukungan Keluarga', desc: 'Keluarga menenangkan tanpa panik dan tanpa stigma.' },
        { code: '04', label: 'Periksa ke Puskesmas', desc: 'Ajakan pemeriksaan dahak gratis di Puskesmas terdekat.' },
      ],
    },
    intro:
      'Tuberkulosis (TBC) adalah penyakit menular yang disebabkan oleh bakteri Mycobacterium tuberculosis. Bakteri ini paling sering menyerang paru-paru dan dapat mengenai siapa saja—baik orang dewasa maupun anak-anak. Karena gejalanya sering muncul perlahan, pemeriksaan dini sangat penting agar penularan di dalam rumah segera terputus.',
    pointsHeading: '4 Tanda Awal TBC yang Perlu Diwaspadai',
    points: [
      {
        num: '01',
        badge: 'Gejala Utama',
        isPrimary: true,
        title: 'Batuk Berdahak 2 Minggu atau Lebih',
        desc: 'Batuk berlangsung terus-menerus selama 14 hari atau lebih, tidak membaik seperti batuk biasa, dan pada kondisi tertentu dahak bisa bercampur darah.',
      },
      {
        num: '02',
        badge: 'Gejala Penyerta',
        isPrimary: false,
        title: 'Demam Meriang Berkepanjangan',
        desc: 'Muncul rasa meriang atau demam ringan yang sering hilang-timbul, terutama terasa pada sore atau malam hari.',
      },
      {
        num: '03',
        badge: 'Gejala Penyerta',
        isPrimary: false,
        title: 'Berkeringat di Malam Hari Tanpa Aktivitas',
        desc: 'Tubuh mengeluarkan banyak keringat saat beristirahat di malam hari meskipun cuaca tidak sedang panas.',
      },
      {
        num: '04',
        badge: 'Gejala Penyerta',
        isPrimary: false,
        title: 'Nafsu Makan & Berat Badan Menurun',
        desc: 'Selera makan berkurang, tubuh mudah lelah, dan berat badan turun secara bertahap tanpa penyebab yang jelas.',
      },
    ],
    keyActionsHeading: 'Langkah Tepat Bila Gejala Muncul',
    keyActions: [
      'Jangan menunda pemeriksaan atau menganggap batuk > 2 minggu sebagai batuk biasa.',
      'Hindari mendiagnosis sendiri maupun mengonsumsi obat tanpa pemeriksaan tenaga kesehatan.',
      'Segera kunjungi Puskesmas terdekat untuk pemeriksaan TBC gratis dan akurat.',
      'Gunakan masker saat berinteraksi di rumah selama gejala batuk masih berlangsung.',
    ],
    ethicalNote: {
      title: 'Pemeriksaan Gratis & TBC Dapat Sembuh Total',
      body: 'Materi ini bersifat edukatif dan tidak menggantikan diagnosis dokter atau saran dosis pengobatan. Layanan pemeriksaan dan penanganan TBC tersedia gratis di Puskesmas Kabupaten Garut dan seluruh Indonesia.',
    },
    narrationText:
      'Batuk dua minggu lebih? Kenali empat tanda awal TBC sejak dini. Gejala utamanya adalah batuk berdahak dua minggu atau lebih, sering disertai demam meriang, berkeringat di malam hari tanpa aktivitas, serta penurunan nafsu makan dan berat badan. Jika tanda ini muncul, segera periksa gratis ke Puskesmas terdekat. TBC bukan aib dan dapat sembuh total.',
  },
  {
    id: 'materi-etika-batuk',
    number: '02',
    category: 'Cara Penularan & Etika Batuk',
    readTime: '2 menit baca',
    title: '4 Langkah Etika Batuk: Kebiasaan Kecil yang Melindungi Satu Rumah',
    highlightWord: '4 Langkah Etika Batuk',
    subtitle:
      'Kuman TBC berpindah lewat percikan halus (droplet) di udara saat penderita batuk atau bersin tanpa pelindung. Kebiasaan etika batuk yang benar mampu menahan percikan secara seketika.',
    video: {
      src: '/assets/video/video_materi_2_etika_batuk.mp4',
      poster: '/assets/video/video_materi_2_poster.jpg',
      vtt: null,
      targetFile: 'public/assets/video/video_materi_2_etika_batuk.mp4',
      title: 'Video Animasi Karakter 02 · 4 Langkah Etika Batuk yang Benar',
      durationLabel: '59 detik · 1080p MP4',
      concept:
        'Animasi perbandingan ringan di ruang tamu dan ruang kelas: membedakan cara batuk yang keliru (ke telapak tangan) dengan 4 langkah etika batuk yang aman bagi seluruh keluarga.',
      scenes: [
        { code: '01', label: 'Kebiasaan Keliru', desc: 'Karakter batuk ke telapak tangan lalu menyentuh meja/pintu.' },
        { code: '02', label: 'Tutup Lengan & Tisu', desc: 'Tutup mulut-hidung pakai lengan atas bagian dalam atau tisu.' },
        { code: '03', label: 'Masker & Cuci Tangan', desc: 'Buang tisu ke tempat tertutup, pakai masker, cuci tangan.' },
        { code: '04', label: 'Rumah Aman Bersama', desc: 'Buka jendela agar udara segar mengalir dan semua terlindungi.' },
      ],
    },
    intro:
      'Saat seseorang batuk atau bersin tanpa penutup di ruangan tertutup, ribuan percikan dahak mikroskopis (droplet) terlepas ke udara dan dapat bertahan lama bila rumah minim ventilasi. Perlu diingat, TBC tidak menular melalui jabat tangan, duduk berdampingan, ataupun keturunan—kunci pencegahannya adalah menjaga udara tetap bersih dan menerapkan etika batuk setiap hari.',
    pointsHeading: '4 Langkah Praktis Etika Batuk & Bersin',
    points: [
      {
        num: '01',
        badge: 'Langkah 1',
        isPrimary: true,
        title: 'Tutup dengan Lengan Atas Bagian Dalam atau Tisu',
        desc: 'Hindari menutup mulut memakai telapak tangan kosong agar kuman tidak berpindah saat menyentuh gagang pintu, meja, atau buku.',
      },
      {
        num: '02',
        badge: 'Langkah 2',
        isPrimary: false,
        title: 'Buang Tisu Bekas ke Tempat Sampah Tertutup',
        desc: 'Tisu yang sudah dipakai sekali langsung dibuang ke wadah sampah tertutup agar percikan tidak mengering dan beterbangan kembali.',
      },
      {
        num: '03',
        badge: 'Langkah 3',
        isPrimary: false,
        title: 'Pakai Masker Saat Mengalami Gejala Batuk',
        desc: 'Gunakan masker yang menutup hidung dan mulut dengan rapat saat berada di ruang keluarga, ruang tamu, sekolah, atau kendaraan umum.',
      },
      {
        num: '04',
        badge: 'Langkah 4',
        isPrimary: false,
        title: 'Cuci Tangan Pakai Sabun & Jangan Meludah Sembarangan',
        desc: 'Segera cuci tangan dengan sabun di air mengalir atau gunakan hand sanitizer, dan jangan pernah meludah di lantai atau area terbuka.',
      },
    ],
    comparison: {
      wrongTitle: 'Kebiasaan yang Berisiko',
      wrongItems: [
        'Batuk atau bersin bebas tanpa menutup mulut di ruang tertutup.',
        'Menutup mulut dengan telapak tangan lalu langsung menyentuh benda sekitar.',
        'Meludah sembarangan di teras, halaman, atau sudut ruangan.',
      ],
      rightTitle: 'Kebiasaan Rumah Sehat',
      rightItems: [
        'Selalu gunakan lengan atas bagian dalam atau tisu sekali pakai.',
        'Pakai masker saat bergejala dan cuci tangan pakai sabun setelahnya.',
        'Buka jendela 1–2 jam tiap pagi dan jaga rumah bebas asap rokok.',
      ],
    },
    keyActionsHeading: 'Aktivitas Harian yang Aman (Tidak Menularkan TBC)',
    keyActions: [
      'Berjabat tangan atau saling menyapa dengan hangat tidak menularkan TBC.',
      'Duduk bersama di ruangan berventilasi baik sambil menerapkan etika batuk.',
      'Mendampingi anggota keluarga yang sedang berobat tetap aman dan membantu kesembuhan.',
    ],
    ethicalNote: {
      title: 'Kebiasaan Kecil, Perlindungan Besar bagi Keluarga',
      body: 'Etika batuk yang dipadukan dengan ventilasi silang, cahaya matahari pagi, dan lingkungan bebas asap rokok secara efektif menekan risiko penularan TBC di rumah maupun sekolah.',
    },
    narrationText:
      'Empat langkah etika batuk, kebiasaan kecil yang melindungi satu rumah. Pertama, tutup mulut dan hidung dengan lengan atas bagian dalam atau tisu saat batuk dan bersin. Kedua, buang tisu bekas ke tempat sampah tertutup. Ketiga, pakai masker saat bergejala. Keempat, cuci tangan pakai sabun dan jangan meludah sembarangan. Ingat, TBC menular lewat udara, bukan lewat jabat tangan.',
  },
]

export const UI_TEXT = {
  id: {
    brand: 'Rumah Sehat Bebas TBC',
    subtitle: 'Scrollytelling 3D Interaktif',
    nav: {
      explore: 'Kisah 3D',
      materi: 'Materi TBC',
      angka: 'Ringkasan',
      mitos: 'Mitos vs Fakta',
      cek: 'Cek Rumah',
      video: 'Video',
      sumber: 'Sumber',
    },
    mitosTitle: 'Mitos vs Fakta TBC',
    mitosDesc: 'Klik setiap kartu untuk membaliknya dan meluruskan kesalahpahaman di masyarakat.',
    tapFlip: 'Klik kartu untuk lihat jawaban',
    cekTitle: 'Cek Kondisi Rumahmu',
    cekDesc: 'Jawab 7 pertanyaan singkat untuk mengevaluasi kesehatan rumahmu.',
    yes: 'Ya',
    no: 'Tidak',
    scoreBtn: 'Lihat Hasil Evaluasi',
    resetQuiz: 'Ulangi',
    videoTitle: 'Pojok Video Edukasi',
    videoDesc: 'Ringkasan visual 3 langkah rumah sehat dan etika batuk.',
  },
  su: {
    brand: 'Imah Sehat Bebas TBC',
    subtitle: 'Scrollytelling 3D Interaktif',
    nav: {
      explore: 'Carita 3D',
      materi: 'Materi TBC',
      angka: 'Ringkesan',
      mitos: 'Mitos & Fakta',
      cek: 'Pariksa Imah',
      video: 'Video',
      sumber: 'Sumber',
    },
    mitosTitle: 'Mitos vs Fakta TBC',
    mitosDesc: 'Klik unggal kartu kanggo malikkeun sareng ngalereskeun anggapan anu lepat ngeunaan TBC.',
    tapFlip: 'Klik kartu kanggo ningali waleran',
    cekTitle: 'Pariksa Kaayaan Imah Anjeun',
    cekDesc: 'Waler 7 patarosan singget kanggo ningali skor lingkungan imah sareng saran praktisna.',
    yes: 'Muhun',
    no: 'Henteu',
    scoreBtn: 'Tingali Hasil Evaluasi',
    resetQuiz: 'Balikan',
    videoTitle: 'Pojok Video Edukasi',
    videoDesc: 'Ringkesan visual 3 lengkah praktis ngajaga imah sehat sareng etika batuk (nganggo takarir).',
  },
}
