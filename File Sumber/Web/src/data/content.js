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
      id: 'Seberapa aman udara di rumah kita dari TBC? Di ruangan yang gelap dan pengap, kuman TBC mudah menyebar lewat udara. Yuk, bantu keluarga ini memperbaiki lima hal di rumahnya!',
      su: 'Sakumaha aman hawa di jero imah urang tina TBC? Di rohangan anu poek tur pengap, kuman TBC gampang sumebar liwat hawa. Hayu, bantuan kulawarga ieu ngalereskeun lima hal di imahna!',
    },
    voiceover: {
      id: 'vo_00_pembuka',
      file: { id: '/assets/audio/vo_00_pembuka.mp3', su: '/assets/audio/vo_00_pembuka_su.mp3' },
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
    short: {
      id: 'Ruang ini tertutup rapat. Kuman TBC bisa melayang lama di udara pengap.',
      su: 'Rohangan ieu katutup rapet. Kuman TBC tiasa ngambang lami dina hawa pengap.',
    },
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
      file: { id: '/assets/audio/vo_01_ruang_tertutup.mp3', su: '/assets/audio/vo_01_ruang_tertutup_su.mp3' },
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
    shortBefore: {
      id: 'Jendelanya masih tertutup rapat. Coba buka!',
      su: 'Jandelana katutup keneh. Cobian buka!',
    },
    short: {
      id: 'Udara segar masuk, udara pengap terdorong keluar.',
      su: 'Hawa seger lebet, hawa pengap kadorong kaluar.',
    },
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
      file: { id: '/assets/audio/vo_02_ventilasi_sebelum.mp3', su: '/assets/audio/vo_02_ventilasi_sebelum_su.mp3' },
    },
    voiceover: {
      id: 'vo_02_ventilasi_sesudah',
      file: { id: '/assets/audio/vo_02_ventilasi_sesudah.mp3', su: '/assets/audio/vo_02_ventilasi_sesudah_su.mp3' },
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
    anchor3D: [-2.36, 1.32, 0.45],
    bubbleOffset: { side: 'right', gap: 105, shiftX: 0, shiftY: 96 },
    tailCorner: 'top-left',
    fixedState: { 1: true, 2: false, 3: false, 4: false, 5: false },
  },
  {
    step: 3,
    shortBefore: {
      id: 'Gelap dan lembap, kuman betah di sini. Buka tirainya!',
      su: 'Poek tur lembap, kuman betah di dieu. Buka hordengna!',
    },
    short: {
      id: 'Terang dan hangat. Kuman TBC tidak tahan sinar matahari langsung.',
      su: 'Caang tur haneut. Kuman TBC henteu tahan kana sinar panonpoe langsung.',
    },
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
      file: { id: '/assets/audio/vo_03_cahaya_sebelum.mp3', su: '/assets/audio/vo_03_cahaya_sebelum_su.mp3' },
    },
    voiceover: {
      id: 'vo_03_cahaya_sesudah',
      file: { id: '/assets/audio/vo_03_cahaya_sesudah.mp3', su: '/assets/audio/vo_03_cahaya_sesudah_su.mp3' },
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
    shortBefore: {
      id: 'Awas, batuknya tidak ditutup! Beri dia masker.',
      su: 'Kade, batukna teu ditutupan! Pasihan masker.',
    },
    short: {
      id: 'Percikannya tertahan. Orang di sekitarnya lebih terlindungi.',
      su: 'Cipratanana katahan. Jalmi di sakurilingna langkung kajaga.',
    },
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
      file: { id: '/assets/audio/vo_04_batuk_sebelum.mp3', su: '/assets/audio/vo_04_batuk_sebelum_su.mp3' },
    },
    voiceover: {
      id: 'vo_04_batuk_sesudah',
      file: { id: '/assets/audio/vo_04_batuk_sesudah.mp3', su: '/assets/audio/vo_04_batuk_sesudah_su.mp3' },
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
    shortBefore: {
      id: 'Ada asap rokok di kamar tidur. Singkirkan asbaknya!',
      su: 'Aya haseup udud di kamar sare. Singkirkeun asbakna!',
    },
    short: {
      id: 'Tanpa asap rokok, risiko terkena TBC ikut berkurang.',
      su: 'Tanpa haseup udud, risiko katepaan TBC ngirangan.',
    },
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
      file: { id: '/assets/audio/vo_05_rokok_sebelum.mp3', su: '/assets/audio/vo_05_rokok_sebelum_su.mp3' },
    },
    voiceover: {
      id: 'vo_05_rokok_sesudah',
      file: { id: '/assets/audio/vo_05_rokok_sesudah.mp3', su: '/assets/audio/vo_05_rokok_sesudah_su.mp3' },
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
    mobileCamTarget: [2.08, 0.52, -0.6],
    mobileFov: 60,
    anchor3D: [2.18, 0.78, -0.52],
    anchor3DBefore: [2.25, 0.88, -0.48],
    bubbleOffset: { side: 'left', gap: 52, shiftY: -36 },
    tailCorner: 'bottom-right',
    fixedState: { 1: true, 2: true, 3: true, 4: true, 5: false },
  },
  {
    step: 6,
    shortBefore: {
      id: 'Yang sakit malah dijauhi. Ajak mereka saling mendekat.',
      su: 'Anu teu damang kalah dijauhan. Ajak aranjeunna ngadeukeutan.',
    },
    short: {
      id: 'TBC bisa sembuh total. Dampingi periksa gratis ke Puskesmas.',
      su: 'TBC tiasa damang total. Dampingan mariksa gratis ka Puskesmas.',
    },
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
      file: { id: '/assets/audio/vo_06_stigma_sebelum.mp3', su: '/assets/audio/vo_06_stigma_sebelum_su.mp3' },
    },
    voiceover: {
      id: 'vo_06_stigma_sesudah',
      file: { id: '/assets/audio/vo_06_stigma_sesudah.mp3', su: '/assets/audio/vo_06_stigma_sesudah_su.mp3' },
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
    bubbleOffset: { side: 'right', gap: 56, shiftX: 90, shiftY: -12 },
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
      id: 'Hebat, rumahnya sudah sehat! Ingat lima kebiasaan ini di rumahmu, ya. Sekarang kamu bebas menjelajahi setiap ruangan, lalu lanjut cek kondisi rumahmu sendiri.',
      su: 'Hebat, imahna tos sehat! Inget lima kabiasaan ieu di imah, nya. Ayeuna anjeun bebas ngajelajah unggal rohangan, teras lanjut mariksa kaayaan imah sorangan.',
    },
    voiceover: {
      id: 'vo_07_eksplorasi',
      file: { id: '/assets/audio/vo_07_eksplorasi.mp3', su: '/assets/audio/vo_07_eksplorasi_su.mp3' },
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
    summary: 'Menutup mulut dengan lengan atas atau tisu serta memakai masker membantu menahan percikan droplet.',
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
    summary: 'Kenali gejala batuk dua minggu atau lebih, lalu dampingi pemeriksaan gratis ke Puskesmas tanpa stigma.',
  },
]

export const ROOM_TOOLTIPS = [
  {
    id: 1,
    name: 'Jendela & Ventilasi Silang',
    area: 'Dinding Kiri · Sirkulasi Udara',
    pos: [-2.45, 1.65, 0.45],
    fact: 'Buka pintu dan jendela tiap pagi agar rumah mendapat udara segar dan sinar matahari.',
  },
  {
    id: 2,
    name: 'Genteng Kaca & Tirai Matahari',
    area: 'Atap & Dinding Belakang',
    pos: [-0.35, 2.35, -1.75],
    fact: 'Sinar matahari langsung dapat membunuh kuman TBC. Di tempat gelap, kuman bertahan lebih lama.',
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
    label: 'Batuk selama ini, berdahak atau tidak, perlu diperiksa di Puskesmas.',
  },
  {
    value: '5 Langkah',
    label: 'Lima kebiasaan untuk mengurangi risiko penularan TBC di rumah.',
  },
  {
    value: 'Gratis',
    label: 'Pemeriksaan sampai pengobatan TBC tidak dipungut biaya.',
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
      'TBC disebabkan bakteri Mycobacterium tuberculosis. Penyakit ini dapat dicegah dan disembuhkan.',
  },
  {
    id: 2,
    statement: 'TBC menular lewat jabat tangan atau berbagi alat makan.',
    status: 'MITOS',
    explanation:
      'TBC menular lewat udara, saat penderita TBC paru batuk, bersin, atau meludah.',
  },
  {
    id: 3,
    statement: 'Penderita TBC dapat sembuh jika berobat teratur.',
    status: 'FAKTA',
    explanation:
      'Obat harus diminum teratur sampai selesai. Pengobatannya gratis di Puskesmas.',
  },
  {
    id: 4,
    statement: 'Rumah gelap dan pengap mempermudah penularan TBC.',
    status: 'FAKTA',
    explanation:
      'Di ruang gelap yang minim ventilasi, percikan pembawa kuman bertahan lebih lama di udara.',
  },
  {
    id: 5,
    statement: 'Penderita TBC harus dikucilkan dari keluarga.',
    status: 'MITOS',
    explanation:
      'Stigma membuat orang menunda berobat. Dampingi pasien, dan periksakan juga anggota keluarga serumah.',
  },
  {
    id: 6,
    statement: 'Batuk 2 minggu atau lebih harus segera diperiksa.',
    status: 'FAKTA',
    explanation:
      'Batuk 2 minggu atau lebih adalah gejala utama TBC paru. Periksakan ke Puskesmas.',
  },
]

export const CHECKLIST_QUESTIONS = [
  {
    id: 1,
    text: 'Jendela rumah dibuka setiap pagi agar udara berganti?',
    tip: 'Buka pintu dan jendela tiap pagi agar udara berganti.',
    isSymptom: false,
  },
  {
    id: 2,
    text: 'Sinar matahari masuk ke ruang utama atau kamar tidur?',
    tip: 'Buka tirai dan jendela tiap pagi agar sinar matahari masuk.',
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
    text: 'Ada anggota keluarga yang batuk 2 minggu atau lebih?',
    tip: '',
    isSymptom: true,
  },
]

export const FAQ_ITEMS = [
  {
    q: 'Bisakah risiko penularan TBC dikurangi di rumah kecil atau padat?',
    a: 'Bisa. Buka pintu dan jendela tiap pagi agar udara segar dan sinar matahari masuk, terapkan etika batuk, dan jangan merokok di rumah.',
  },
  {
    q: 'Apakah aman tinggal serumah dengan penderita yang sedang berobat TBC?',
    a: 'Bisa. Pada pengobatan yang teratur dan tanpa penyulit, daya penularan sudah sangat menurun setelah 2 minggu pertama. Tetap pakai masker, jaga ventilasi, dan ikuti arahan petugas. Semua anggota keluarga serumah juga perlu diperiksa.',
  },
  {
    q: 'Apa saja gejala awal TBC yang perlu diwaspadai?',
    a: 'Gejala utamanya batuk 2 minggu atau lebih, bisa berdahak atau bercampur darah. Gejala lain: demam, menggigil, keringat malam, lemas, nafsu makan dan berat badan menurun.',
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
    subtitle: 'Batuk 2 minggu atau lebih? Segera periksa gratis ke Puskesmas.',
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
    photo: '/team/sayyid.webp',
    duty: 'Pengembangan sistem web 3D interaktif dan integrasi multimedia.',
  },
  {
    id: 2,
    name: 'Nauval Al-Ghafur',
    initials: 'NA',
    nim: '2406035',
    role: 'Audio Engineer',
    icon: 'mic',
    photo: '/team/nauval.webp',
    duty: 'Perekaman narasi suara, efek audio, dan tata suara.',
  },
  {
    id: 3,
    name: 'Rahmat Apandi',
    initials: 'RA',
    nim: '2406006',
    role: 'Desain Grafis / UI',
    icon: 'palette',
    photo: '/team/rahmat.webp',
    duty: 'Perancangan antarmuka web, identitas visual, dan ikonografi.',
  },
  {
    id: 4,
    name: 'Regie Adhiya',
    initials: 'RA',
    nim: '2406031',
    role: 'Animator / Videografer',
    icon: 'film',
    photo: '/team/regie.webp',
    duty: 'Pemodelan diorama 3D dan produksi video edukasi.',
  },
  {
    id: 5,
    name: 'Cecep Faisal Ahmad',
    initials: 'CF',
    nim: '2406033',
    role: 'Penulis Naskah',
    icon: 'file',
    photo: '/team/cecep.webp',
    duty: 'Penyusunan naskah edukasi, alur cerita, dan materi TBC.',
  },
  {
    id: 6,
    name: 'Asad Badriana',
    initials: 'AB',
    nim: '2406126',
    role: 'Project Manager',
    icon: 'clipboard',
    photo: '/team/asad.webp',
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
      seconds: 53,
      chapters: [
        { start: 0, label: 'Bukan batuk biasa', su: 'Sanes batuk biasa' },
        { start: 14.8, label: 'Empat tanda awal', su: 'Opat tanda awal' },
        { start: 39.4, label: 'Dampingi periksa', su: 'Dampingan mariksa' },
      ],
      poster: '/assets/video/video_materi_1_poster.webp',
      vtt: '/assets/video/video_materi_1_id.vtt',
      targetFile: 'public/assets/video/video_materi_1_gejala.mp4',
      title: 'Kenali 4 Tanda Awal TBC',
      durationLabel: '53 detik · 1080p MP4',
      concept:
        'Animasi karakter keseharian di rumah yang menggambarkan 4 tanda awal TBC, dari batuk 2 minggu lebih hingga ajakan ramah keluarga untuk periksa gratis ke Puskesmas.',
      scenes: [
        { code: '01', label: 'Batuk Tak Kunjung Reda', desc: 'Karakter mengira batuk > 2 minggu hanya masuk angin biasa.' },
        { code: '02', label: '4 Gejala Penyerta', desc: 'Visual ringan demam meriang, keringat malam, dan badan lemas.' },
        { code: '03', label: 'Dukungan Keluarga', desc: 'Keluarga menenangkan tanpa panik dan tanpa stigma.' },
        { code: '04', label: 'Periksa ke Puskesmas', desc: 'Ajakan pemeriksaan dahak gratis di Puskesmas terdekat.' },
      ],
    },
    intro:
      'Tuberkulosis (TBC) adalah penyakit menular yang disebabkan oleh bakteri Mycobacterium tuberculosis. Bakteri ini paling sering menyerang paru-paru dan dapat mengenai siapa saja, baik orang dewasa maupun anak-anak. Karena gejalanya sering muncul perlahan, pemeriksaan dini sangat penting agar penularan di dalam rumah segera terputus.',
    pointsHeading: '4 Tanda Awal TBC yang Perlu Diwaspadai',
    points: [
      {
        num: '01',
        badge: 'Gejala Utama',
        isPrimary: true,
        title: 'Batuk 2 Minggu atau Lebih',
        desc: 'Batuk berlangsung 2 minggu atau lebih, bisa berdahak maupun tidak. Dahaknya kadang bercampur darah.',
      },
      {
        num: '02',
        badge: 'Gejala Penyerta',
        isPrimary: false,
        title: 'Demam dan Menggigil',
        desc: 'Badan terasa demam atau meriang bersamaan dengan batuk yang tidak kunjung reda.',
      },
      {
        num: '03',
        badge: 'Gejala Penyerta',
        isPrimary: false,
        title: 'Berkeringat di Malam Hari Tanpa Aktivitas',
        desc: 'Tubuh berkeringat di malam hari meskipun sedang beristirahat dan tidak beraktivitas.',
      },
      {
        num: '04',
        badge: 'Gejala Penyerta',
        isPrimary: false,
        title: 'Nafsu Makan & Berat Badan Menurun',
        desc: 'Selera makan berkurang, badan terasa lemas, dan berat badan turun.',
      },
    ],
    keyActionsHeading: 'Langkah Tepat Bila Gejala Muncul',
    keyActions: [
      'Jangan menunda pemeriksaan atau menganggap batuk > 2 minggu sebagai batuk biasa.',
      'Hindari mendiagnosis sendiri maupun mengonsumsi obat tanpa pemeriksaan tenaga kesehatan.',
      'Segera kunjungi Puskesmas terdekat untuk pemeriksaan TBC gratis.',
      'Gunakan masker saat berinteraksi di rumah selama gejala batuk masih berlangsung.',
    ],
    ethicalNote: {
      title: 'Periksa Gratis, TBC Dapat Disembuhkan',
      body: 'Materi ini bersifat edukatif dan tidak menggantikan diagnosis dokter atau saran dosis pengobatan. Layanan pemeriksaan dan penanganan TBC tersedia gratis di Puskesmas Kabupaten Garut dan seluruh Indonesia.',
    },
    voiceover: { id: 'vo_materi_01_gejala', file: { id: '/assets/audio/vo_materi_01_gejala.mp3', su: '/assets/audio/vo_materi_01_gejala_su.mp3' } },
    narrationText:
      'Batuk dua minggu lebih? Kenali empat tanda awal TBC sejak dini. Gejala utamanya adalah batuk dua minggu atau lebih, bisa disertai demam meriang, berkeringat di malam hari tanpa aktivitas, serta penurunan nafsu makan dan berat badan. Jika tanda ini muncul, segera periksa gratis ke Puskesmas terdekat. TBC bukan aib dan dapat disembuhkan dengan berobat teratur.',
  },
  {
    id: 'materi-etika-batuk',
    number: '02',
    category: 'Cara Penularan & Etika Batuk',
    readTime: '2 menit baca',
    title: '4 Langkah Etika Batuk: Kebiasaan Kecil yang Melindungi Satu Rumah',
    highlightWord: '4 Langkah Etika Batuk',
    subtitle:
      'Kuman TBC berpindah lewat percikan halus (droplet) di udara saat penderita batuk atau bersin tanpa pelindung. Etika batuk yang benar membantu menahan percikan itu.',
    video: {
      src: '/assets/video/video_materi_2_etika_batuk.mp4',
      seconds: 59,
      chapters: [
        { start: 0, label: 'Gejala dini', su: 'Gejala awal' },
        { start: 24.5, label: 'Tutup batuk', su: 'Tutup batuk' },
        { start: 37, label: 'Buang tisu, cuci tangan', su: 'Piceun tisu, ngumbah panangan' },
      ],
      poster: '/assets/video/video_materi_2_poster.webp',
      vtt: '/assets/video/video_materi_2_id.vtt',
      targetFile: 'public/assets/video/video_materi_2_etika_batuk.mp4',
      title: '4 Langkah Etika Batuk yang Benar',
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
      'Saat seseorang batuk atau bersin tanpa penutup di ruangan tertutup, hingga ribuan percik renik terlepas ke udara. Percik ini dapat bertahan sampai 4 jam, terutama di ruang gelap yang minim ventilasi. TBC tidak menular lewat jabat tangan atau berbagi alat makan, dan bukan penyakit keturunan. Karena itu, jaga udara rumah tetap berganti dan terapkan etika batuk setiap hari.',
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
        desc: 'Tisu sekali pakai langsung dibuang ke tempat sampah, jangan ditinggalkan di sembarang tempat.',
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
        desc: 'Segera cuci tangan dengan sabun di air mengalir, dan jangan pernah meludah di lantai atau area terbuka.',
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
        'Buka pintu dan jendela tiap pagi, dan jaga rumah bebas asap rokok.',
      ],
    },
    keyActionsHeading: 'Tetap Dekat dengan Cara yang Aman',
    keyActions: [
      'Berjabat tangan atau saling menyapa dengan hangat tidak menularkan TBC.',
      'Saat berkumpul, pilih ruangan berventilasi baik; pasien memakai masker dan menerapkan etika batuk.',
      'Dampingi anggota keluarga yang berobat agar minum obat teratur, dan ikut periksa bila tinggal serumah.',
    ],
    ethicalNote: {
      title: 'Kebiasaan Kecil, Perlindungan Besar bagi Keluarga',
      body: 'Etika batuk yang dipadukan dengan ventilasi silang, cahaya matahari pagi, dan rumah bebas asap rokok membantu mengurangi risiko TBC di rumah maupun sekolah.',
    },
    voiceover: { id: 'vo_materi_02_etika_batuk', file: { id: '/assets/audio/vo_materi_02_etika_batuk.mp3', su: '/assets/audio/vo_materi_02_etika_batuk_su.mp3' } },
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
