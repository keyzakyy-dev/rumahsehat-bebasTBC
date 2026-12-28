import {
  EXPLORE_FILTERS,
  ROOM_TOOLTIPS,
  EDITORIAL_KPIS,
  COMPARISON_ROWS,
  MITOS_FAKTA,
  CHECKLIST_QUESTIONS,
  FAQ_ITEMS,
  VIDEO_SCENES,
  TEAM_MEMBERS,
  MATERI_POSTS,
} from './content.js'

export const UI_COPY = {
  id: {
    brandAria: 'Rumah Sehat Bebas TBC: Beranda',
    nav: {
      menu: 'Menu',
      close: 'Tutup',
      ringkasan: 'Beranda',
      tour: 'Tur 3D',
      materi: 'Materi TBC',
      perbandingan: 'Perbandingan',
      mitos: 'Mitos vs Fakta',
      cek: 'Cek Rumah',
      video: 'Video',
      sumber: 'Sumber',
      tim: 'Tim',
      audioOn: 'Audio',
      audioOff: 'Off',
      backHome: 'Beranda',
      langSwitchTitle: 'Ganti Bahasa Indonesia / Sunda',
      muteAria: 'Senyapkan Audio',
      unmuteAria: 'Aktifkan Audio',
      mobileMenuAria: 'Menu Navigasi',
    },
    app: {
      loading3d: 'Menyiapkan rumahnya, sebentar ya',
      fail3dTitle: 'Tur 3D belum bisa dibuka di perangkat ini',
      fail3dDesc: 'Peramban ini tidak mendukung tampilan 3D. Coba perbarui peramban atau buka lewat perangkat lain. Materi dan video tetap bisa kamu lihat.',
      fail3dBack: 'Kembali ke Beranda',
    },
    hero: {
      titleLine1Prefix: 'Rumah ',
      titleLine1Accent: 'aman',
      titleLine2Prefix: 'bebas dari ',
      titleLine2Accent: 'TBC',
      subtitle: 'Edukasi visual 3D interaktif untuk hunian sehat dan pencegahan TBC.',
      refLabel: 'Materi merujuk pada',
      ctaTour: 'Mulai Tur Rumah 3D',
      ctaMateri: 'Baca Materi TBC',
      openWindow: 'Buka jendela',
      closeWindow: 'Tutup jendela',
      stateOpen: 'Udara segar masuk, kuman terbawa keluar.',
      stateClosed: 'Jendela tertutup, ruangan pengap, kuman betah.',
      kpi0Suffix: ' Minggu',
      kpi1Suffix: ' Langkah',
      kpi2Suffix: 'Gratis',
    },
    compare: {
      headingTop: 'Rumah kurang sehat',
      headingVs: 'vs',
      headingBottom: 'rumah sehat bebas TBC',
      prevAria: 'Aspek Sebelumnya',
      nextAria: 'Aspek Berikutnya',
      viewIn3d: 'Lihat di Tur Rumah 3D',
    },
    mitos: {
      headingPrefix: 'Mitos vs ',
      headingAccent: 'Fakta',
      headingSuffix: ' TBC',
      desc: 'Uji pemahamanmu atas enam anggapan populer seputar TBC.',
      playAudioAria: 'Putar audio pernyataan',
      playAudioTitle: 'Dengarkan audio',
      prevAria: 'Pernyataan Sebelumnya',
      nextAria: 'Pernyataan Berikutnya',
      correctPrefix: 'Tepat! ',
      wrongPrefix: 'Kurang tepat. ',
      btnMitos: 'Mitos',
      btnFakta: 'Fakta',
      progress: (n, t) => `${n} dari ${t} pernyataan sudah dijawab`,
      backToFirst: 'Kembali ke awal',
      finishTitle: (n, t) => (n === t ? 'Semua jawabanmu tepat!' : `${n} jawabanmu tepat. Coba lagi?`),
      answeredLabel: 'Terjawab',
      reset: 'Ulangi',
      ttsAnswerPrefix: 'Jawabannya adalah',
    },
    cek: {
      houseAria: 'Ilustrasi rumah yang membaik mengikuti jawabanmu',
      headingPrefix: 'Cek kondisi ',
      headingAccent: 'rumahmu',
      desc: 'Jawab 7 pertanyaan singkat untuk mengevaluasi kesehatan rumahmu.',
      answeredLabel: 'Terjawab',
      reset: 'Ulangi',
      symptomTag: 'Indikator gejala dini TBC',
      yes: 'Ya',
      no: 'Tidak',
      catGood: 'Sangat Baik',
      catAttention: 'Perlu Perhatian Segera',
      catFair: 'Cukup Baik, Masih Bisa Ditingkatkan',
      indicatorsMet: (n) => `${n} dari 6 indikator terpenuhi`,
      tipsHeading: 'Saran Praktis Prioritas',
      allGoodMsg: 'Seluruh kebiasaan dasar rumah sehat sudah diterapkan. Pertahankan setiap hari.',
      symptomAlertTitle: 'Segera Periksa ke Puskesmas',
      symptomNormalTitle: 'Catatan Layanan Kesehatan',
      symptomAlertBody:
        'Ada gejala batuk 2 minggu atau lebih. Segera periksa ke Puskesmas terdekat. Layanannya gratis, dan TBC dapat disembuhkan.',
      symptomNormalBody:
        'Jika ada keluarga yang batuk 2 minggu atau lebih, segera periksa gratis ke Puskesmas.',
      retryBtn: 'Isi Ulang Evaluasi',
    },
    video: {
      headingPrefix: 'Pojok ',
      headingAccent: 'video',
      headingSuffix: ' edukasi',
      desc: 'Ringkasan visual 3 langkah rumah sehat dan etika batuk.',
      title: 'Tiga langkah rumah sehat',
      start: 'Putar video',
      resume: 'Lanjutkan',
      again: 'Putar lagi',
      captionsAria: 'Takarir',
      pauseAria: 'Jeda',
      playBtnAria: 'Putar',
      progressAria: 'Progres video',
      closeCinemaAria: 'Tutup mode besar',
      openCinemaAria: 'Perbesar pemutar video',
      closeCinemaTitle: 'Tutup (Esc)',
      openCinemaTitle: 'Perbesar pemutar',
    },
    faq: {
      headingPrefix: 'Pertanyaan yang sering ',
      headingAccent: 'diajukan',
      desc: 'Informasi singkat seputar pencegahan dan pemeriksaan TBC.',
      shareTitle: 'Bagikan panduan rumah sehat ini',
      copied: 'Tautan Tersalin',
      copyLink: 'Salin Tautan',
      printPdf: 'Cetak / Simpan PDF',
    },
    tim: {
      headingPrefix: 'Tim ',
      headingAccent: 'pengembang',
      desc: 'Tim di balik riset, desain antarmuka, animasi 3D, dan pengembangan platform ini.',
      courseLabel: 'Sistem Multimedia · Kelas A · Proyek A2',
      lecturerLabel: 'Dosen Pengampu: Dewi Tresnawati, M.T. · Institut Teknologi Garut',
    },
    sources: {
      headingAccent: 'Sumber resmi',
      headingSuffix: ' materi ini',
      desc: 'Setiap informasi kesehatan di web ini dicocokkan dengan dokumen berikut. Ketuk judulnya untuk membaca aslinya.',
      useLabel: 'Dipakai untuk',
      accessed: 'Dibaca pada',
      note: 'Web ini karya mahasiswa, bukan situs resmi lembaga di atas.',
    },
    footer: {
      closing: 'Mulai dari membuka jendela hari ini.',
      about:
        'Platform edukasi web 3D dari Institut Teknologi Garut untuk membangun hunian sehat dan menghapus stigma TBC.',
      disclaimer:
        'Bersifat edukatif, bukan pengganti layanan medis. Periksa gratis ke Puskesmas bila batuk 2 minggu atau lebih.',
      navTitle: 'Navigasi',
      navTour: 'Tur Rumah 3D',
      navMateri: 'Materi TBC',
      navCompare: 'Perbandingan',
      navMitos: 'Mitos vs Fakta',
      navCek: 'Cek Rumah',
      navVideo: 'Video Edukasi',
      navFaq: 'Tanya Jawab',
      navTim: 'Tim Pengembang',
      refTitle: 'Sumber Rujukan',
      allSources: 'Buka semua sumber',
      campus: 'Institut Teknologi Garut',
      course: 'Proyek A2 Sistem Multimedia',
      copyright: '© 2026 Rumah Sehat Bebas TBC',
      backToTop: 'Kembali ke atas',
    },
    materi: {
      backHome: 'Kembali ke Beranda',
      h1Part1: 'Kenali ',
      h1Accent1: 'gejala dini',
      h1Part2: ' & praktikkan ',
      h1Accent2: 'etika batuk',
      h1Part3: ' di rumah',
      introDesc:
        'Dua pembahasan praktis dilengkapi video animasi karakter untuk membantu keluarga dan pelajar mengenali tanda awal TBC serta memutus penularan lewat kebiasaan harian.',
      materiBadge: 'Materi',
      mutedTooltip: 'Audio sedang disenyapkan di bilah atas',
      listenTooltip: 'Dengarkan ringkasan materi',
      stopAudio: 'Hentikan Audio',
      listenAudio: 'Dengarkan Ringkasan',
      ctaCek: 'Cek Kondisi Rumah',
    },
    tour: {
      before: 'Sebelum',
      after: 'Sesudah',
      readFull: 'Baca lengkap',
      readShort: 'Ringkas',
      closeCard: 'Tutup',
      pledgeAsk: 'Pilih satu untuk dilakukan hari ini',
      pledgeDone: 'Janjimu hari ini',
      pledgeChange: 'Ganti pilihan',
      missionShort: 'Bantu keluarga ini memperbaiki 5 hal di rumahnya.',
      scoreLabel: 'Skor Rumah',
      actions: { 1: 'Buka Jendela', 2: 'Buka Tirai', 3: 'Pakai Masker', 4: 'Bersihkan Kamar', 5: 'Beri Dukungan' },
      pillars: { 1: 'Udara Segar', 2: 'Sinar Matahari', 3: 'Etika Batuk', 4: 'Bebas Rokok', 5: 'Dukungan Keluarga' },
      habits: {
        1: 'Buka jendela setiap pagi',
        2: 'Biarkan sinar matahari masuk',
        3: 'Tutup mulut saat batuk dan pakai masker',
        4: 'Jemur kasur, jangan merokok di rumah',
        5: 'Dukung keluarga yang sakit, jangan dijauhi',
      },
      endTitleDone: 'Hebat! Rumahnya sudah sehat',
      endTitleLeft: (n) => `Tinggal ${n} hal lagi`,
      endDescLeft: 'Masih ada yang belum diperbaiki. Pilih salah satu untuk kembali ke ruangannya.',
      endHealth: 'Batuk 2 minggu atau lebih? Periksa gratis ke Puskesmas.',
      endCheckBtn: 'Cek Rumahmu',
      endExploreBtn: 'Jelajahi Rumah',
      endOpenBtn: 'Lihat Hasil',
      openingLine1: 'Seberapa Aman Udara',
      openingLine2: 'di Rumah Kita dari ',
      enterHouseBtn: 'Masuk ke Rumah',
      narrationBtn: 'Narasi Audio',
      stopAudioBtn: 'Stop Audio',
      viewBeforeBtn: 'Lihat Kondisi Sebelum',
      cueNextBtn: 'Lanjut',
      prevStepAria: 'Langkah Sebelumnya',
      nextStepAria: 'Langkah Selanjutnya',
      resetCameraBtn: 'Reset Kamera',
      resetCameraTitle: 'Kembalikan kamera ke posisi awal',
      statusHealthy: 'Aktif (Sehat)',
      statusInitial: 'Kondisi Awal',
      playAudioShort: 'Putar Audio',
      contextLostTitle: 'Tampilan 3D terjeda sementara',
      contextLostDesc:
        'Memori grafis perangkat penuh atau halaman baru kembali dibuka. Ketuk tombol di bawah untuk memuat ulang diorama 3D.',
      reload3dBtn: 'Muat Ulang Diorama 3D',
    },
  },
  su: {
    brandAria: 'Imah Sehat Bebas TBC: Tepas',
    nav: {
      menu: 'Menu',
      close: 'Tutup',
      ringkasan: 'Tepas',
      tour: 'Tur 3D',
      materi: 'Materi TBC',
      perbandingan: 'Bandingan',
      mitos: 'Mitos & Fakta',
      cek: 'Pariksa Imah',
      video: 'Video',
      sumber: 'Sumber',
      tim: 'Tim',
      audioOn: 'Sora',
      audioOff: 'Pareum',
      backHome: 'Tepas',
      langSwitchTitle: 'Gentos Basa Indonesia / Sunda',
      muteAria: 'Pareuman Sora',
      unmuteAria: 'Hurungkeun Sora',
      mobileMenuAria: 'Menu Navigasi',
    },
    app: {
      loading3d: 'Nyiapkeun imahna, sakedap nya',
      fail3dTitle: 'Tur 3D teu acan tiasa dibuka dina parangkat ieu',
      fail3dDesc: 'Panyungsi ieu teu ngarojong tampilan 3D. Cobian anyarkeun panyungsi atanapi buka dina parangkat sanes. Materi sareng video tetep tiasa ditingali.',
      fail3dBack: 'Balik ka Tepas',
    },
    hero: {
      titleLine1Prefix: 'Imah ',
      titleLine1Accent: 'aman',
      titleLine2Prefix: 'bebas tina ',
      titleLine2Accent: 'TBC',
      subtitle: 'Edukasi visual 3D interaktif pikeun padumukan sehat sareng panyegahan TBC.',
      refLabel: 'Materi ngarujuk kana',
      ctaTour: 'Mimitian Tur Imah 3D',
      ctaMateri: 'Maca Materi TBC',
      openWindow: 'Buka jandela',
      closeWindow: 'Tutup jandela',
      stateOpen: 'Hawa seger lebet, kuman kabawa kaluar.',
      stateClosed: 'Jandela nutup, rohangan pengap, kuman betah.',
      kpi0Suffix: ' Minggu',
      kpi1Suffix: ' Lengkah',
      kpi2Suffix: 'Gratis',
    },
    compare: {
      headingTop: 'Imah kirang sehat',
      headingVs: 'vs',
      headingBottom: 'imah sehat bebas TBC',
      prevAria: 'Aspek Samemehna',
      nextAria: 'Aspek Saterasna',
      viewIn3d: 'Tingali dina Tur Imah 3D',
    },
    mitos: {
      headingPrefix: 'Mitos vs ',
      headingAccent: 'Fakta',
      headingSuffix: ' TBC',
      desc: 'Uji pamahaman anjeun kana genep anggapan anu sering kapendak ngeunaan TBC.',
      playAudioAria: 'Setel sora pernyataan',
      playAudioTitle: 'Dangukeun sora',
      prevAria: 'Pernyataan Samemehna',
      nextAria: 'Pernyataan Saterasna',
      correctPrefix: 'Leres! ',
      wrongPrefix: 'Kirang leres. ',
      btnMitos: 'Mitos',
      btnFakta: 'Fakta',
      progress: (n, t) => `${n} tina ${t} pernyataan parantos kawaler`,
      backToFirst: 'Balik ka awal',
      finishTitle: (n, t) => (n === t ? 'Sadaya waleran anjeun leres!' : `${n} waleran anjeun leres. Cobian deui?`),
      answeredLabel: 'Kawaler',
      reset: 'Balikan',
      ttsAnswerPrefix: 'Waleranana nyaeta',
    },
    cek: {
      houseAria: 'Ilustrasi imah anu beuki sehat nuturkeun jawaban anjeun',
      headingPrefix: 'Pariksa kaayaan ',
      headingAccent: 'imah anjeun',
      desc: 'Waler 7 patarosan singget kanggo ngukur kasehatan lingkungan imah anjeun.',
      answeredLabel: 'Kawaler',
      reset: 'Balikan',
      symptomTag: 'Tanda awal gejala TBC',
      yes: 'Muhun',
      no: 'Henteu',
      catGood: 'Sae Pisan',
      catAttention: 'Peryogi Perhatosan Enggal',
      catFair: 'Cekap Sae, Tiasa Ditingkatkeun',
      indicatorsMet: (n) => `${n} tina 6 indikator parantos kacumponan`,
      tipsHeading: 'Saran Praktis Utama',
      allGoodMsg: 'Sadaya kabiasaan dasar imah sehat parantos dilaksanakeun. Mangga jaga unggal dinten.',
      symptomAlertTitle: 'Enggal Mariksa ka Puskesmas',
      symptomNormalTitle: 'Catetan Layanan Kasehatan',
      symptomAlertBody:
        'Aya gejala batuk 2 minggu atanapi langkung. Enggal mariksa ka Puskesmas pangcaketna; layanan gratis sareng TBC tiasa didamangkeun.',
      symptomNormalBody:
        'Upami aya kulawarga anu batuk 2 minggu atanapi langkung, enggal mariksa gratis ka Puskesmas.',
      retryBtn: 'Eusian Deui Evaluasi',
    },
    video: {
      headingPrefix: 'Pojok ',
      headingAccent: 'video',
      headingSuffix: ' edukasi',
      desc: 'Ringkesan visual 3 lengkah praktis ngajaga imah sehat sareng etika batuk.',
      title: 'Tilu lengkah imah sehat',
      start: 'Setel video',
      resume: 'Teraskeun',
      again: 'Setel deui',
      captionsAria: 'Takarir',
      pauseAria: 'Eureunkeun sakedap',
      playBtnAria: 'Setel',
      progressAria: 'Kamajuan video',
      closeCinemaAria: 'Tutup tampilan ageung',
      openCinemaAria: 'Gedean pamuter video',
      closeCinemaTitle: 'Tutup (Esc)',
      openCinemaTitle: 'Gedean pamuter',
    },
    faq: {
      headingPrefix: 'Patarosan anu sering ',
      headingAccent: 'ditaroskeun',
      desc: 'Inpormasi singget ngeunaan panyegahan sareng pamariksaan TBC.',
      shareTitle: 'Bagikeun pituduh imah sehat ieu',
      copied: 'Tautan Disalin',
      copyLink: 'Salin Tautan',
      printPdf: 'Citak / Simpen PDF',
    },
    tim: {
      headingPrefix: 'Tim ',
      headingAccent: 'pamekar',
      desc: 'Tim anu nyusun riset, desain antarmuka, animasi 3D, sareng pamekaran platform ieu.',
      courseLabel: 'Sistem Multimedia · Kelas A · Proyek A2',
      lecturerLabel: 'Dosen Pangampu: Dewi Tresnawati, M.T. · Institut Teknologi Garut',
    },
    sources: {
      headingAccent: 'Sumber resmi',
      headingSuffix: ' materi ieu',
      desc: 'Unggal informasi kasehatan dina web ieu dicocogkeun sareng dokumén ieu di handap. Toel judulna kanggo maca aslina.',
      useLabel: 'Dianggo kanggo',
      accessed: 'Dibaca dina',
      note: 'Web ieu karya mahasiswa, sanes situs resmi lembaga di luhur.',
    },
    footer: {
      closing: 'Mimitian ku muka jandela dinten ieu.',
      about:
        'Platform edukasi web 3D ti Institut Teknologi Garut kanggo ngawangun padumukan sehat sareng ngaleungitkeun stigma TBC.',
      disclaimer:
        'Sipatna edukatif, sanes gaganti layanan medis. Mangga mariksa gratis ka Puskesmas upami batuk 2 minggu atanapi langkung.',
      navTitle: 'Navigasi',
      navTour: 'Tur Imah 3D',
      navMateri: 'Materi TBC',
      navCompare: 'Bandingan',
      navMitos: 'Mitos & Fakta',
      navCek: 'Pariksa Imah',
      navVideo: 'Video Edukasi',
      navFaq: 'Tanya Waler',
      navTim: 'Tim Pamekar',
      refTitle: 'Sumber Rujukan',
      allSources: 'Buka sadaya sumber',
      campus: 'Institut Teknologi Garut',
      course: 'Proyek A2 Sistem Multimedia',
      copyright: '© 2026 Imah Sehat Bebas TBC',
      backToTop: 'Balik ka luhur',
    },
    materi: {
      backHome: 'Balik ka Tepas',
      h1Part1: 'Kenali ',
      h1Accent1: 'gejala awal',
      h1Part2: ' & terapkeun ',
      h1Accent2: 'etika batuk',
      h1Part3: ' di imah',
      introDesc:
        'Dua pedaran praktis anu dilengkepan video animasi karakter kanggo ngabantos kulawarga sareng pelajar mikawanoh tanda awal TBC sarta megatkeun panularan ngalangkungan kabiasaan sapopoe.',
      materiBadge: 'Materi',
      mutedTooltip: 'Sora nuju dipareuman dina bar luhur',
      listenTooltip: 'Dangukeun ringkesan materi',
      stopAudio: 'Eureunkeun Sora',
      listenAudio: 'Dangukeun Ringkesan',
      ctaCek: 'Pariksa Kaayaan Imah',
    },
    tour: {
      before: 'Samemehna',
      after: 'Saatosna',
      readFull: 'Baca sadayana',
      readShort: 'Ringkes',
      closeCard: 'Tutup',
      pledgeAsk: 'Pilih hiji kanggo dilakukeun dinten ieu',
      pledgeDone: 'Jangji anjeun dinten ieu',
      pledgeChange: 'Gentos pilihan',
      missionShort: 'Bantuan kulawarga ieu ngalereskeun 5 hal di imahna.',
      scoreLabel: 'Skor Imah',
      actions: { 1: 'Buka Jandela', 2: 'Buka Hordeng', 3: 'Anggo Masker', 4: 'Beresihan Kamar', 5: 'Pasihan Dukungan' },
      pillars: { 1: 'Hawa Seger', 2: 'Sinar Panonpoe', 3: 'Etika Batuk', 4: 'Bebas Udud', 5: 'Dukungan Kulawarga' },
      habits: {
        1: 'Buka jandela unggal enjing',
        2: 'Antepkeun sinar panonpoe lebet',
        3: 'Tutupan baham nalika batuk sareng anggo masker',
        4: 'Poe kasur, ulah udud di jero imah',
        5: 'Dukung kulawarga anu teu damang, ulah dijauhan',
      },
      endTitleDone: 'Hebat! Imahna tos sehat',
      endTitleLeft: (n) => `Kantun ${n} hal deui`,
      endDescLeft: 'Aya keneh anu teu acan dilereskeun. Pilih salah sahiji kanggo uih deui ka rohanganana.',
      endHealth: 'Batuk 2 minggu atanapi langkung? Pariksa gratis ka Puskesmas.',
      endCheckBtn: 'Pariksa Imah',
      endExploreBtn: 'Jelajahi Imah',
      endOpenBtn: 'Tingali Hasil',
      openingLine1: 'Sakumaha Aman Hawa',
      openingLine2: 'di Jero Imah Urang tina ',
      enterHouseBtn: 'Lebet ka Imah',
      narrationBtn: 'Narasi Sora',
      stopAudioBtn: 'Eureunkeun Sora',
      viewBeforeBtn: 'Tingali Kaayaan Samemehna',
      cueNextBtn: 'Teraskeun',
      prevStepAria: 'Lengkah Samemehna',
      nextStepAria: 'Lengkah Saterasna',
      resetCameraBtn: 'Reset Kamera',
      resetCameraTitle: 'Balikkeun kamera ka posisi awal',
      statusHealthy: 'Aktip (Sehat)',
      statusInitial: 'Kaayaan Awal',
      playAudioShort: 'Setel Sora',
      contextLostTitle: 'Tampilan 3D kaeureunkeun sakedap',
      contextLostDesc:
        'Memori grafis alat pinuh atanapi halaman nembe dibuka deui. Ketok tombol di handap kanggo muka deui diorama 3D.',
      reload3dBtn: 'Buka Deui Diorama 3D',
    },
  },
}

export const HEALTH_PILLARS_SU = {
  1: 'Ventilasi Silang',
  2: 'Cahaya Panonpoe',
  3: 'Etika Batuk & Masker',
  4: 'Bebas Haseup Udud',
  5: 'Dukungan Tanpa Stigma',
}

export const COMPARISON_DETAILS_SU = [
  {
    shortTab: 'Sirkulasi Hawa',
    riskNote: 'Tanpa sirkulasi hawa, droplet TBC tahan langkung lami di rohangan anu katutup.',
    actions: [
      'Buka panto sareng jandela unggal enjing.',
      'Pastikeun liang ventilasi bersih tina parabot atanapi plastik.',
    ],
  },
  {
    shortTab: 'Cahaya Alami',
    riskNote: 'Kuman TBC tahan langkung lami di juru rohangan anu poek sareng lembap.',
    actions: [
      'Buka hordeng ti enjing supados cahaya panonpoe nyaangan kamar.',
      'Pasihan jalan sinar panonpoe langsung lebet tina jandela.',
    ],
  },
  {
    shortTab: 'Etika Batuk',
    riskNote: 'Batuk tanpa panutup nyebarkeun droplet langsung kana hawa sakurilingna.',
    actions: [
      'Tutup baham sareng irung nganggo leungeun luhur bagian jero atanapi tisu.',
      'Anggo masker nalika aya gejala sareng ngumbah panangan nganggo sabun.',
    ],
  },
  {
    shortTab: 'Kualitas Kamar',
    riskNote: 'Haseup udud ngaleuleuskeun saluran napas, ari kasur lembap ngaruksak kualitas hawa.',
    actions: [
      'Terapkeun aturan imah bebas haseup udud di sadaya rohangan.',
      'Poe kasur, bantal, sareng simbut sacara rutin.',
    ],
  },
  {
    shortTab: 'Sikep Kulawarga',
    riskNote: 'Stigma nyababkeun penderita nunda mariksa sahingga panularan terus lumangsung.',
    actions: [
      'TBC sanes kutukan sareng henteu nular ku sasalaman.',
      'Dampingan kulawarga anu batuk ≥ 2 minggu ka Puskesmas.',
    ],
  },
]

const EXPLORE_FILTERS_SU_OVERRIDES = {
  all: {
    label: 'Sadaya Sehat (100%)',
    summary:
      'Sadaya 5 lengkah panyegahan aktip: ventilasi silang lancar, sinar panonpoe lebet, droplet katahan, bebas haseup udud, sareng lingkungan kulawarga silih dukung.',
  },
  risk: {
    label: 'Kaayaan Awal (0%)',
    summary:
      'Imah katutup sareng poek: jandela ngonci, hordeng nutup, droplet sumebar di rohangan tamu, sareng aya haseup udud di kamar sare.',
  },
  h1: {
    label: '1. Ventilasi Silang',
    summary: 'Jandela dibuka lega ngadorong gagantian hawa seger sacara terus-terusan ngalangkungan ventilasi silang.',
  },
  h2: {
    label: '2. Cahaya Panonpoe',
    summary: 'Sinar panonpoe anu lebet ngalangkungan jandela sareng kenteng kaca ngabantos ngaleuleuskeun kuman TBC di rohangan.',
  },
  h3: {
    label: '3. Etika Batuk',
    summary: 'Nutup baham ku leungeun luhur atanapi tisu sarta nganggo masker ngabantos nahan cipratan droplet.',
  },
  h4: {
    label: '4. Bebas Udud',
    summary: 'Kamar sare bebas tina haseup udud, ditambah kasur sareng bantal anu rutin dipoe supados henteu lembap.',
  },
  h5: {
    label: '5. Anti-Stigma',
    summary:
      'Kenali gejala batuk dua minggu atanapi langkung, teras dampingan pamariksaan gratis ka Puskesmas tanpa stigma.',
  },
}

const ROOM_TOOLTIPS_SU_OVERRIDES = {
  1: {
    name: 'Jandela & Ventilasi Silang',
    area: 'Tembok Kenca · Sirkulasi Hawa',
    fact: 'Buka panto sareng jandela unggal enjing supados hawa seger sareng sinar panonpoe lebet ka imah.',
  },
  2: {
    name: 'Kenteng Kaca & Hordeng Panonpoe',
    area: 'Hateup & Tembok Tukang',
    fact: 'Sinar panonpoe langsung tiasa maehan kuman TBC. Di tempat poek, kuman tahan langkung lami.',
  },
  3: {
    name: 'Rohangan Tamu · Etika Batuk',
    area: 'Tempat Ngobrol Tamu',
    fact: 'Tutup baham nganggo leungeun luhur bagian jero atanapi tisu nalika batuk sareng bersin, teras ngumbah panangan.',
  },
  4: {
    name: 'Kamar Sare · Kabersihan',
    area: 'Rohangan Istirahat Bebas Udud',
    fact: 'Poe kasur, bantal, sareng simbut sacara rutin sarta ulah ngudud di jero imah.',
  },
  5: {
    name: 'Rohangan Kulawarga · Lawan Stigma',
    area: 'Dukungan Kulawarga & Gejala',
    fact: 'TBC sanes kutukan sareng henteu nular ku sasalaman. Mangga mariksa gratis ka Puskesmas upami batuk dua minggu atanapi langkung.',
  },
}

const EDITORIAL_KPIS_SU_LABELS = [
  'Batuk salami kieu, aya reuhakan atanapi henteu, kedah dipariksa di Puskesmas.',
  'Lima kabiasaan kanggo ngirangan risiko panularan TBC di imah.',
  'Pamariksaan dugi ka pangobatan TBC henteu dipungut biaya.',
]

const COMPARISON_ROWS_SU_OVERRIDES = [
  {
    aspect: 'Sirkulasi Hawa',
    bad: 'Jandela jarang dibuka, rohangan karasa pengap.',
    good: 'Ventilasi silang rutin ngalirkeun hawa seger.',
  },
  {
    aspect: 'Cahaya Alami',
    bad: 'Rohangan poek sareng lembap; kuman tahan lami.',
    good: 'Sinar panonpoe langsung lebet ka jero rohangan.',
  },
  {
    aspect: 'Kabiasaan Nalika Batuk',
    bad: 'Batuk atanapi bersin tanpa nutupan baham.',
    good: 'Terapkeun etika batuk, masker, sareng ngumbah panangan.',
  },
  {
    aspect: 'Kualitas Hawa Kamar',
    bad: 'Haseup udud di jero imah sareng kasur lembap.',
    good: 'Imah bebas haseup udud sareng kasur rutin dipoe.',
  },
  {
    aspect: 'Sikep Kulawarga',
    bad: 'Stigma, rasa sieun, atanapi nunda pamariksaan.',
    good: 'Dukung sapinuhna tanpa stigma sareng mariksa ti awal.',
  },
]

const MITOS_FAKTA_SU_OVERRIDES = {
  1: {
    statement: 'TBC teh panyakit turunan atanapi guna-guna.',
    explanation:
      'TBC disababkeun ku bakteri Mycobacterium tuberculosis anu tiasa dicegah sareng didamangkeun.',
  },
  2: {
    statement: 'TBC nular ku sasalaman atanapi ngagunakeun parabot tuang sasarengan.',
    explanation:
      'TBC nular liwat hawa, nalika penderita TBC paru batuk, bersin, atanapi nyiduh.',
  },
  3: {
    statement: 'Penderita TBC tiasa damang upami ubarna teratur.',
    explanation:
      'Ubar kedah dileueut teratur dugi ka bérés. Pangobatanana gratis di Puskesmas.',
  },
  4: {
    statement: 'Imah poek sareng pengap ngagampangkeun panularan TBC.',
    explanation:
      'Di rohangan poek anu kirang ventilasi, cipratan anu mawa kuman tahan langkung lami dina hawa.',
  },
  5: {
    statement: 'Penderita TBC kedah dijauhan ti kulawarga.',
    explanation:
      'Stigma ngajantenkeun jalmi nunda ubar. Dampingan pasien, sareng pariksakeun ogé anggota kulawarga saimah.',
  },
  6: {
    statement: 'Batuk 2 minggu atanapi langkung kedah enggal dipariksa.',
    explanation:
      'Batuk 2 minggu atanapi langkung teh gejala utama TBC paru. Pariksakeun ka Puskesmas.',
  },
}

const CHECKLIST_QUESTIONS_SU_OVERRIDES = {
  1: {
    text: 'Naha jandela imah dibuka unggal enjing supados hawa kaganti?',
    tip: 'Buka panto sareng jandela unggal enjing supados hawa kaganti.',
  },
  2: {
    text: 'Naha sinar panonpoe lebet ka rohangan utama atanapi kamar sare?',
    tip: 'Buka hordeng sareng jandela unggal enjing supados sinar panonpoe lebet.',
  },
  3: {
    text: 'Naha unggal rohangan gaduh ventilasi anu henteu katutup rapet?',
    tip: 'Pastikeun liang angin bersih sareng bebas tina parabot atanapi plastik.',
  },
  4: {
    text: 'Naha kulawarga ngabiasakeun etika batuk (leungeun luhur atanapi tisu)?',
    tip: 'Tutup baham nganggo leungeun jero atanapi tisu nalika batuk, teras ngumbah panangan.',
  },
  5: {
    text: 'Naha lingkungan di jero imah bebas tina haseup udud?',
    tip: 'Terapkeun aturan imah tanpa haseup udud di sadaya rohangan.',
  },
  6: {
    text: 'Naha kasur, bantal, sareng simbut dipoe sacara rutin?',
    tip: 'Poe parabot sare sacara rutin kanggo ngirangan kalembapan.',
  },
  7: {
    text: 'Naha aya anggota kulawarga anu batuk 2 minggu atanapi langkung?',
    tip: '',
  },
}

const FAQ_ITEMS_SU = [
  {
    q: 'Naha risiko panularan TBC tiasa dikirangan di imah alit atanapi padet?',
    a: 'Tiasa. Buka panto sareng jandela unggal enjing supados hawa seger sareng sinar panonpoe lebet, terapkeun etika batuk, sareng ulah ngudud di imah.',
  },
  {
    q: 'Naha aman cicing saimah sareng penderita anu nuju ubar TBC?',
    a: 'Tiasa. Dina pangobatan anu teratur sareng tanpa panyulit, daya panularan parantos turun pisan saatos 2 minggu kahiji. Tetep anggo masker, jaga ventilasi, sareng turutan pituduh patugas. Sadaya anggota kulawarga saimah ogé kedah dipariksa.',
  },
  {
    q: 'Naon wae gejala awal TBC anu kedah diwaspadaan?',
    a: 'Gejala utamana nyaeta batuk 2 minggu atanapi langkung, tiasa aya reuhakan atanapi kacampur getih. Gejala sanesna: muriang, ngadegdeg, kesangan peuting, leuleus, nafsu tuang sareng beurat awak turun.',
  },
  {
    q: 'Kedah ka mana mariksa upami muncul gejala TBC?',
    a: 'Enggal ka Puskesmas pangcaketna. Pamariksaan sareng pangobatan TBC gratis. Website ieu sipatna edukatif sareng sanes gaganti diagnosis dokter.',
  },
  {
    q: 'Naon mangpaat website 3D ieu kanggo pelajar sareng masarakat?',
    a: 'Dirancang hampang supados gampil diakses tina HP atanapi laptop salaku pituduh visual praktis kanggo pelajar, masarakat, sareng kader kasehatan.',
  },
]

const VIDEO_SCENES_SU_OVERRIDES = [
  {
    title: 'Lengkah 1: Buka Jandela & Hordeng',
    subtitle: 'Pastikeun hawa seger sareng sinar panonpoe lebet unggal enjing.',
    badge: 'Ventilasi & Cahaya',
  },
  {
    title: 'Lengkah 2: Terapkeun Etika Batuk',
    subtitle: 'Tutup baham ku leungeun atanapi tisu, anggo masker, sareng ngumbah panangan.',
    badge: 'Etika Batuk',
  },
  {
    title: 'Lengkah 3: Deteksi Awal & Anti-Stigma',
    subtitle: 'Batuk 2 minggu atanapi langkung? Enggal mariksa gratis ka Puskesmas.',
    badge: 'TOSS TBC · Puskesmas',
  },
]

const TEAM_MEMBERS_SU_OVERRIDES = {
  1: { role: 'Programmer', duty: 'Pamekaran sistem web 3D interaktif sareng integrasi multimedia.' },
  2: { role: 'Audio Engineer', duty: 'Ngarekam narasi sora, efek audio, sareng tata sora.' },
  3: { role: 'Desain Grafis / UI', duty: 'Ngarancang antarmuka web, identitas visual, sareng ikonografi.' },
  4: { role: 'Animator / Videografer', duty: 'Pemodelan diorama 3D sareng produksi video edukasi.' },
  5: { role: 'Panyusun Naskah', duty: 'Nyusun naskah edukasi, alur carita, sareng materi TBC.' },
  6: { role: 'Project Manager', duty: 'Koordinasi proyek, manajemen jadwal, sareng validasi materi.' },
}

const MATERI_POSTS_SU_OVERRIDES = {
  'materi-gejala-tbc': {
    category: 'Gejala Awal & Rujukan',
    readTime: '2 menit baca',
    title: 'Batuk 2 Minggu Langkung? Kenali 4 Tanda Awal TBC ti Ayeuna',
    highlightWord: '4 Tanda Awal TBC',
    subtitle:
      'Seueur jalmi nyangka batuk anu lami ngan saukur flu atanapi asup angin biasa. Mikawanoh tanda awalna ti anggalna ngabantos ngagancangkeun pamariksaan sareng ngajaga sadaya kulawarga.',
    videoTitle: 'Kenali 4 Tanda Awal TBC',
    videoDuration: '53 detik · 1080p MP4',
    videoConcept:
      'Animasi karakter kasapopoe di imah anu ngagambarkeun 4 tanda awal TBC, ti batuk 2 minggu langkung dugi ka pangajak ramah kulawarga kanggo mariksa gratis ka Puskesmas.',
    videoScenes: [
      { code: '01', label: 'Batuk Teu Damang-Damang', desc: 'Karakter nyangka batuk > 2 minggu ngan asup angin biasa.' },
      { code: '02', label: '4 Gejala Panyerta', desc: 'Visual hampang ngeunaan muriang, kesangan peuting, sareng awak leuleus.' },
      { code: '03', label: 'Dukungan Kulawarga', desc: 'Kulawarga nenangkeun tanpa panik sareng tanpa stigma.' },
      { code: '04', label: 'Mariksa ka Puskesmas', desc: 'Pangajak pamariksaan reuhak gratis di Puskesmas pangcaketna.' },
    ],
    intro:
      'Tuberkulosis (TBC) nyaeta panyakit nular anu disababkeun ku bakteri Mycobacterium tuberculosis. Bakteri ieu paling sering nyerang paru-paru sareng tiasa keuna ka saha wae, boh sepuh atanapi murangkalih. Kusabab gejalana sering muncul lalaunan, pamariksaan awal penting pisan supados panularan di jero imah enggal kapegat.',
    pointsHeading: '4 Tanda Awal TBC anu Kedah Diwaspadaan',
    points: [
      {
        num: '01',
        badge: 'Gejala Utama',
        isPrimary: true,
        title: 'Batuk 2 Minggu atanapi Langkung',
        desc: 'Batuk lumangsung 2 minggu atanapi langkung, aya reuhakan atanapi henteu. Reuhakna sakapeung kacampur getih.',
      },
      {
        num: '02',
        badge: 'Gejala Panyerta',
        isPrimary: false,
        title: 'Muriang sareng Ngadegdeg',
        desc: 'Awak karasa muriang atanapi panas tiris babarengan sareng batuk anu teu damang-damang.',
      },
      {
        num: '03',
        badge: 'Gejala Panyerta',
        isPrimary: false,
        title: 'Kesangan Wengi Tanpa Kagiatan',
        desc: 'Awak kesangan wengi sanaos nuju istirahat sareng henteu aya kagiatan.',
      },
      {
        num: '04',
        badge: 'Gejala Panyerta',
        isPrimary: false,
        title: 'Nafsu Tuang & Beurat Awak Turun',
        desc: 'Selera tuang ngirangan, awak karasa leuleus, sareng beurat awak turun.',
      },
    ],
    keyActionsHeading: 'Lengkah Leres Upami Gejala Muncul',
    keyActions: [
      'Ulah nunda pamariksaan atanapi nganggap batuk > 2 minggu salaku batuk biasa.',
      'Hindari ngadiagnosis sorangan atanapi nginum ubar tanpa pamariksaan tanaga kasehatan.',
      'Enggal sumping ka Puskesmas pangcaketna kanggo pamariksaan TBC anu gratis.',
      'Anggo masker nalika ngobrol di imah salami gejala batuk masih karasa.',
    ],
    ethicalNote: {
      title: 'Pariksa Gratis, TBC Tiasa Didamangkeun',
      body: 'Materi ieu sipatna edukatif sareng henteu ngagentos diagnosis dokter atanapi saran dosis pangobatan. Layanan pamariksaan sareng pananganan TBC sayogi gratis di Puskesmas Kabupaten Garut sareng sa-Indonesia.',
    },
    narrationText:
      'Batuk dua minggu langkung? Kenali opat tanda awal TBC ti ayeuna. Gejala utamana nyaeta batuk dua minggu atanapi langkung, tiasa dibarengan muriang, kesangan wengi tanpa kagiatan, sarta nafsu tuang sareng beurat awak turun. Upami tanda ieu muncul, enggal mariksa gratis ka Puskesmas pangcaketna. TBC sanes aib sareng tiasa didamangkeun ku ubar anu teratur.',
  },
  'materi-etika-batuk': {
    category: 'Cara Panularan & Etika Batuk',
    readTime: '2 menit baca',
    title: '4 Lengkah Etika Batuk: Kabiasaan Alit anu Ngajaga Saimah',
    highlightWord: '4 Lengkah Etika Batuk',
    subtitle:
      'Kuman TBC pindah ngalangkungan cipratan lemes (droplet) di hawa nalika penderita batuk atanapi bersin tanpa panutup. Etika batuk anu leres ngabantos nahan cipratan eta.',
    videoTitle: '4 Lengkah Etika Batuk anu Leres',
    videoDuration: '59 detik · 1080p MP4',
    videoConcept:
      'Animasi bandingan hampang di rohangan tamu sareng kelas: ngabedakeun cara batuk anu lepat (kana dampal panangan) sareng 4 lengkah etika batuk anu aman pikeun sadaya kulawarga.',
    videoScenes: [
      { code: '01', label: 'Kabiasaan Lepat', desc: 'Karakter batuk kana dampal panangan teras nyabak meja atanapi panto.' },
      { code: '02', label: 'Tutup Leungeun & Tisu', desc: 'Tutup baham-irung nganggo leungeun luhur bagian jero atanapi tisu.' },
      { code: '03', label: 'Masker & Ngumbah Panangan', desc: 'Piceun tisu kana tempat runtah katutup, anggo masker, ngumbah panangan.' },
      { code: '04', label: 'Imah Aman Sasarengan', desc: 'Buka jandela supados hawa seger ngalir sareng sadayana kajaga.' },
    ],
    intro:
      'Nalika aya jalmi batuk atanapi bersin tanpa panutup di rohangan katutup, dugi ka rebuan cipratan lemes sumebar kana hawa. Cipratan ieu tiasa tahan dugi ka 4 jam, utamina di rohangan poek anu kirang ventilasi. TBC henteu nular ku sasalaman atanapi ngagunakeun parabot tuang sasarengan, sareng sanes panyakit turunan. Ku kituna, jaga hawa imah tetep kaganti sareng terapkeun etika batuk unggal dinten.',
    pointsHeading: '4 Lengkah Praktis Etika Batuk & Bersin',
    points: [
      {
        num: '01',
        badge: 'Lengkah 1',
        isPrimary: true,
        title: 'Tutup nganggo Leungeun Luhur Bagian Jero atanapi Tisu',
        desc: 'Hindari nutup baham nganggo dampal panangan kosong supados kuman henteu pindah nalika nyabak gagang panto, meja, atanapi buku.',
      },
      {
        num: '02',
        badge: 'Lengkah 2',
        isPrimary: false,
        title: 'Piceun Tisu Urut kana Tempat Runtah Katutup',
        desc: 'Tisu sakali anggo langsung dipiceun kana tempat runtah, ulah ditinggalkeun di mana wae.',
      },
      {
        num: '03',
        badge: 'Lengkah 3',
        isPrimary: false,
        title: 'Anggo Masker Nalika Karasa Gejala Batuk',
        desc: 'Anggo masker anu nutupan irung sareng baham kalayan rapet nalika aya di rohangan kulawarga, rohangan tamu, sakola, atanapi angkutan umum.',
      },
      {
        num: '04',
        badge: 'Lengkah 4',
        isPrimary: false,
        title: 'Ngumbah Panangan nganggo Sabun & Ulah Nyiduh Sambarangan',
        desc: 'Enggal ngumbah panangan nganggo sabun dina cai ngocor, sareng ulah nyiduh dina ubin atanapi tempat terbuka.',
      },
    ],
    comparison: {
      wrongTitle: 'Kabiasaan anu Ngandung Risiko',
      wrongItems: [
        'Batuk atanapi bersin bebas tanpa nutup baham di rohangan katutup.',
        'Nutup baham ku dampal panangan teras langsung nyabak barang sakurilingna.',
        'Nyiduh sambarangan di teras, buruan, atanapi juru rohangan.',
      ],
      rightTitle: 'Kabiasaan Imah Sehat',
      rightItems: [
        'Salawasna anggo leungeun luhur bagian jero atanapi tisu sakali anggo.',
        'Anggo masker nalika bergejala sareng ngumbah panangan ku sabun saatosna.',
        'Buka panto sareng jandela unggal enjing, sareng jaga imah bebas tina haseup udud.',
      ],
    },
    keyActionsHeading: 'Tetep Deukeut ku Cara anu Aman',
    keyActions: [
      'Sasalaman atanapi silih sapa kalayan ramah henteu nularkeun TBC.',
      'Nalika kumpul, pilih rohangan anu ventilasina sae; pasien nganggo masker sareng nerapkeun etika batuk.',
      'Dampingan anggota kulawarga anu ubar supados nginum ubar teratur, sareng ngiring dipariksa upami saimah.',
    ],
    ethicalNote: {
      title: 'Kabiasaan Alit, Panangtayungan Ageung pikeun Kulawarga',
      body: 'Etika batuk anu dihijikeun sareng ventilasi silang, cahaya panonpoe enjing, sarta imah bebas haseup udud ngabantos ngirangan risiko TBC di imah atanapi sakola.',
    },
    narrationText:
      'Opat lengkah etika batuk, kabiasaan alit anu ngajaga saimah. Kahiji, tutup baham sareng irung ku leungeun luhur bagian jero atanapi tisu nalika batuk sareng bersin. Kadua, piceun tisu urut kana tempat runtah katutup. Katilu, anggo masker nalika bergejala. Kaopat, ngumbah panangan nganggo sabun sareng ulah nyiduh sambarangan. Inget, TBC nular liwat hawa, sanes liwat sasalaman.',
  },
}

export function getUiCopy(lang = 'id') {
  return UI_COPY[lang] || UI_COPY.id
}

export function getExploreFilters(lang = 'id') {
  if (lang !== 'su') return EXPLORE_FILTERS
  return EXPLORE_FILTERS.map((f) => ({
    ...f,
    ...(EXPLORE_FILTERS_SU_OVERRIDES[f.id] || {}),
  }))
}

export function getRoomTooltips(lang = 'id') {
  if (lang !== 'su') return ROOM_TOOLTIPS
  return ROOM_TOOLTIPS.map((tip) => ({
    ...tip,
    ...(ROOM_TOOLTIPS_SU_OVERRIDES[tip.id] || {}),
  }))
}

export function getEditorialKpis(lang = 'id') {
  if (lang !== 'su') return EDITORIAL_KPIS
  return EDITORIAL_KPIS.map((kpi, i) => ({
    ...kpi,
    label: EDITORIAL_KPIS_SU_LABELS[i] || kpi.label,
  }))
}

export function getComparisonRows(lang = 'id') {
  if (lang !== 'su') return COMPARISON_ROWS
  return COMPARISON_ROWS.map((row, i) => ({
    ...row,
    ...(COMPARISON_ROWS_SU_OVERRIDES[i] || {}),
  }))
}

export function getMitosFakta(lang = 'id') {
  if (lang !== 'su') return MITOS_FAKTA
  return MITOS_FAKTA.map((item) => ({
    ...item,
    ...(MITOS_FAKTA_SU_OVERRIDES[item.id] || {}),
  }))
}

export function getChecklistQuestions(lang = 'id') {
  if (lang !== 'su') return CHECKLIST_QUESTIONS
  return CHECKLIST_QUESTIONS.map((q) => ({
    ...q,
    ...(CHECKLIST_QUESTIONS_SU_OVERRIDES[q.id] || {}),
  }))
}

export function getFaqItems(lang = 'id') {
  return lang === 'su' ? FAQ_ITEMS_SU : FAQ_ITEMS
}

export function getVideoScenes(lang = 'id') {
  if (lang !== 'su') return VIDEO_SCENES
  return VIDEO_SCENES.map((sc, i) => ({
    ...sc,
    ...(VIDEO_SCENES_SU_OVERRIDES[i] || {}),
  }))
}

export function getTeamMembers(lang = 'id') {
  if (lang !== 'su') return TEAM_MEMBERS
  return TEAM_MEMBERS.map((m) => ({
    ...m,
    ...(TEAM_MEMBERS_SU_OVERRIDES[m.id] || {}),
  }))
}

export function getMateriPosts(lang = 'id') {
  if (lang !== 'su') return MATERI_POSTS
  return MATERI_POSTS.map((post) => {
    const ov = MATERI_POSTS_SU_OVERRIDES[post.id]
    if (!ov) return post
    return {
      ...post,
      category: ov.category,
      readTime: ov.readTime,
      title: ov.title,
      highlightWord: ov.highlightWord,
      subtitle: ov.subtitle,
      video: {
        ...post.video,
        title: ov.videoTitle,
        chapters: post.video.chapters.map((c) => ({ ...c, label: c.su })),
        durationLabel: ov.videoDuration,
        concept: ov.videoConcept,
        scenes: ov.videoScenes,
      },
      intro: ov.intro,
      pointsHeading: ov.pointsHeading,
      points: ov.points,
      comparison: ov.comparison || post.comparison,
      keyActionsHeading: ov.keyActionsHeading,
      keyActions: ov.keyActions,
      ethicalNote: ov.ethicalNote,
      narrationText: ov.narrationText,
    }
  })
}
