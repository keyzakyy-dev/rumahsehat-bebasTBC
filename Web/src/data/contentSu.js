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
      mobileCek: 'Cek Kondisi Rumah',
      mobileStartTour: 'Mulai Tur Rumah 3D',
    },
    app: {
      loading3d: 'Menyiapkan diorama rumah 3D...',
    },
    hero: {
      titleLine1Prefix: 'Rumah ',
      titleLine1Accent: 'aman',
      titleLine2Prefix: 'bebas dari ',
      titleLine2Accent: 'TBC',
      subtitle: 'Edukasi visual 3D interaktif untuk hunian sehat dan pencegahan TBC.',
      stat1Suffix: ' Mgg',
      stat1Desc: 'batuk berdahak segera periksa ke Puskesmas.',
      stat2Suffix: ' Pilar',
      stat2Desc: 'langkah praktis rumah sehat bebas stigma.',
      refLabel: 'Rujukan resmi',
      ctaTour: 'Mulai Tur Rumah 3D',
      mockupBar: 'Pratinjau · 5 Pilar Rumah Sehat',
      mockupListTitle: 'Daftar Pilar Hunian',
      mockupListDesc: 'Simulasi otomatis lima kebiasaan kunci rumah sehat',
      mockupAirLabel: 'Status Udara',
      mockupOptimal: 'Kondisi Rumah Optimal',
      mockupSimulating: 'Simulasi Pilar Aktif',
      kpi0Suffix: ' Minggu',
      kpi1Suffix: ' Langkah',
      kpi2Suffix: '% Gratis',
    },
    compare: {
      headingTop: 'Rumah kurang sehat',
      headingVs: 'vs',
      headingBottom: 'rumah sehat bebas TBC',
      riskBadge: 'Kondisi Berisiko',
      prevAria: 'Aspek Sebelumnya',
      nextAria: 'Aspek Berikutnya',
      viewIn3d: 'Lihat di Tur Rumah 3D',
      interactiveHint: 'Interaktif di diorama 3D',
    },
    mitos: {
      headingPrefix: 'Mitos vs ',
      headingAccent: 'Fakta',
      headingSuffix: ' TBC',
      desc: 'Uji pemahamanmu atas enam anggapan populer seputar TBC.',
      statementCounter: 'Pernyataan',
      playAudioAria: 'Putar audio pernyataan',
      playAudioTitle: 'Dengarkan audio',
      prevAria: 'Pernyataan Sebelumnya',
      nextAria: 'Pernyataan Berikutnya',
      correctPrefix: 'Tepat! ',
      wrongPrefix: 'Kurang tepat. ',
      statementIs: 'Pernyataan ini adalah',
      btnMitos: 'Mitos',
      btnFakta: 'Fakta',
      guessHint: 'Tebak dulu untuk melihat penjelasannya',
      nextStatement: 'Pernyataan Berikutnya',
      pickOtherHint: 'Pilih pernyataan lain pada daftar',
      answeredLabel: 'Terjawab',
      correctSuffix: 'tepat',
      reset: 'Ulangi',
      ttsAnswerPrefix: 'Jawabannya adalah',
    },
    cek: {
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
        'Terdapat gejala batuk berdahak 2 minggu atau lebih. Segera periksa ke Puskesmas terdekat; layanan gratis dan TBC bisa sembuh total.',
      symptomNormalBody:
        'Jika ada keluarga yang batuk berdahak 2 minggu atau lebih, segera periksa gratis ke Puskesmas.',
      allAnsweredTitle: 'Semua pertanyaan terjawab',
      remainingTitle: (n) => `Sisa ${n} pertanyaan lagi`,
      allAnsweredDesc: 'Klik tombol di bawah untuk melihat hasil evaluasi rumahmu.',
      remainingDesc: 'Pilih Ya atau Tidak pada ketujuh pertanyaan yang tersedia.',
      scoreBtn: 'Lihat Hasil Evaluasi',
      retryBtn: 'Isi Ulang Evaluasi',
    },
    video: {
      headingPrefix: 'Pojok ',
      headingAccent: 'video',
      headingSuffix: ' edukasi',
      desc: 'Ringkasan visual 3 langkah rumah sehat dan etika batuk.',
      resumeAria: 'Lanjutkan video',
      playAria: 'Putar video edukasi',
      pauseAria: 'Jeda',
      playBtnAria: 'Putar',
      restartAria: 'Ulangi',
      progressAria: 'Progres video',
      closeCinemaAria: 'Tutup mode besar',
      openCinemaAria: 'Perbesar pemutar video',
      closeCinemaTitle: 'Tutup (Esc)',
      openCinemaTitle: 'Perbesar pemutar',
      modalAria: 'Pemutar Video Edukasi Diperbesar',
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
    footer: {
      about:
        'Platform edukasi web 3D dari Institut Teknologi Garut untuk membangun hunian sehat dan menghapus stigma TBC.',
      disclaimer:
        'Bersifat edukatif, bukan pengganti layanan medis. Periksa gratis ke Puskesmas bila batuk berdahak 2 minggu atau lebih.',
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
      refs: [
        {
          num: '01',
          org: 'Kementerian Kesehatan RI',
          desc: 'Pedoman Nasional & Edukasi TOSS TBC Indonesia.',
        },
        {
          num: '02',
          org: 'WHO Global TB Programme',
          desc: 'Panduan Pencegahan & Penularan TBC Global.',
        },
        {
          num: '03',
          org: 'Puskesmas & Dinkes Kab. Garut',
          desc: 'Layanan pemeriksaan dan pengobatan TBC gratis setempat.',
        },
      ],
      copyright: '© 2026 Proyek A2 · Rumah Sehat Bebas TBC · Institut Teknologi Garut',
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
      conceptLabel: 'Konsep Animasi:',
      subtitleRequired: 'Wajib Subtitle ID (.vtt)',
      ctaHeading: 'Lihat simulasinya langsung di Tur Rumah 3D',
      ctaDesc:
        'Amati cara ventilasi silang, cahaya matahari, dan etika batuk bekerja di dalam diorama 3D, atau cek kesiapan rumahmu lewat 7 pertanyaan singkat.',
      ctaTour: 'Mulai Tur Rumah 3D',
      ctaCek: 'Cek Kondisi Rumah',
      footerDisclaimer:
        'Bersifat edukatif dan tidak memberikan saran dosis maupun pengobatan. Segera periksa gratis ke Puskesmas terdekat bila muncul gejala batuk berdahak 2 minggu atau lebih.',
      refHeading: 'Sumber Materi & Rujukan Resmi',
    },
    tour: {
      loading: 'Memuat diorama rumah 3D...',
      beforeStage: 'Sebelum Solusi',
      sceneLabel: 'Adegan',
      pillarActive: 'Pilar Aktif',
      openingOverline: 'Adegan Pembuka · Teras Senja',
      openingLine1: 'Seberapa Aman Udara',
      openingLine2: 'di Rumah Kita dari ',
      enterHouseBtn: 'Masuk ke Dalam Rumah 3D',
      narrationBtn: 'Narasi Audio',
      stopAudioBtn: 'Stop Audio',
      applySolutionBtn: 'Terapkan Solusi',
      viewBeforeBtn: 'Lihat Kondisi Sebelum',
      typingNarrating: 'Memutar narasi...',
      typingShowing: 'Menampilkan cerita...',
      cueTestChange: 'Uji perubahan di ruangan',
      cueContinue: 'Klik untuk lanjut',
      cueFixBtn: 'Perbaiki',
      cueNextBtn: 'Lanjut',
      skipTypingTitle: 'Klik untuk langsung tampilkan seluruh teks',
      prevStepAria: 'Langkah Sebelumnya',
      nextStepAria: 'Langkah Selanjutnya',
      openSummaryAria: 'Buka Ringkasan & Evaluasi',
      exploreOverline: 'Bab Akhir · Jelajah Bebas',
      exploreHintMobile: 'Geser putar · Cubit zoom · Tap pin',
      exploreHintDesktop: 'Geser untuk putar · Gulir untuk zoom · Klik pin',
      closingNarrationBtn: 'Narasi Penutup',
      resetCameraBtn: 'Reset Kamera',
      resetCameraTitle: 'Kembalikan kamera ke posisi awal',
      closeTooltipAria: 'Tutup detail ruangan',
      statusHealthy: 'Aktif (Sehat)',
      statusInitial: 'Kondisi Awal',
      playAudioShort: 'Putar Audio',
      summaryBtnShort: 'Ringkasan',
      summaryBtnFull: 'Ringkasan & Cek Rumah',
      contextLostTitle: 'Tampilan 3D terjeda sementara',
      contextLostDesc:
        'Memori grafis perangkat penuh atau halaman baru kembali dibuka. Ketuk tombol di bawah untuk memuat ulang diorama 3D.',
      reload3dBtn: 'Muat Ulang Diorama 3D',
    },
  },
  su: {
    brandAria: 'Imah Sehat Bebas TBC: Tepas',
    nav: {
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
      mobileCek: 'Pariksa Kaayaan Imah',
      mobileStartTour: 'Mimitian Tur Imah 3D',
    },
    app: {
      loading3d: 'Nyiapkeun diorama imah 3D...',
    },
    hero: {
      titleLine1Prefix: 'Imah ',
      titleLine1Accent: 'aman',
      titleLine2Prefix: 'bebas tina ',
      titleLine2Accent: 'TBC',
      subtitle: 'Edukasi visual 3D interaktif pikeun padumukan sehat sareng panyegahan TBC.',
      stat1Suffix: ' Mgg',
      stat1Desc: 'batuk reuhak enggal mariksa ka Puskesmas.',
      stat2Suffix: ' Pilar',
      stat2Desc: 'lengkah praktis imah sehat bebas stigma.',
      refLabel: 'Rujukan resmi',
      ctaTour: 'Mimitian Tur Imah 3D',
      mockupBar: 'Pratinjau · 5 Pilar Imah Sehat',
      mockupListTitle: 'Daptar Pilar Padumukan',
      mockupListDesc: 'Simulasi otomatis lima kabiasaan konci imah sehat',
      mockupAirLabel: 'Kaayaan Hawa',
      mockupOptimal: 'Kaayaan Imah Optimal',
      mockupSimulating: 'Simulasi Pilar Aktip',
      kpi0Suffix: ' Minggu',
      kpi1Suffix: ' Lengkah',
      kpi2Suffix: '% Gratis',
    },
    compare: {
      headingTop: 'Imah kirang sehat',
      headingVs: 'vs',
      headingBottom: 'imah sehat bebas TBC',
      riskBadge: 'Kaayaan Ngandung Risiko',
      prevAria: 'Aspek Samemehna',
      nextAria: 'Aspek Saterasna',
      viewIn3d: 'Tingali dina Tur Imah 3D',
      interactiveHint: 'Interaktif dina diorama 3D',
    },
    mitos: {
      headingPrefix: 'Mitos vs ',
      headingAccent: 'Fakta',
      headingSuffix: ' TBC',
      desc: 'Uji pamahaman anjeun kana genep anggapan anu sering kapendak ngeunaan TBC.',
      statementCounter: 'Pernyataan',
      playAudioAria: 'Setel sora pernyataan',
      playAudioTitle: 'Dangukeun sora',
      prevAria: 'Pernyataan Samemehna',
      nextAria: 'Pernyataan Saterasna',
      correctPrefix: 'Leres! ',
      wrongPrefix: 'Kirang leres. ',
      statementIs: 'Pernyataan ieu kalebet',
      btnMitos: 'Mitos',
      btnFakta: 'Fakta',
      guessHint: 'Tebak heula kanggo ningali kateranganana',
      nextStatement: 'Pernyataan Saterasna',
      pickOtherHint: 'Pilih pernyataan sanesna dina daptar',
      answeredLabel: 'Kawaler',
      correctSuffix: 'leres',
      reset: 'Balikan',
      ttsAnswerPrefix: 'Waleranana nyaeta',
    },
    cek: {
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
        'Aya gejala batuk reuhak 2 minggu atanapi langkung. Enggal mariksa ka Puskesmas pangcaketna; layanan gratis sareng TBC tiasa damang total.',
      symptomNormalBody:
        'Upami aya kulawarga anu batuk reuhak 2 minggu atanapi langkung, enggal mariksa gratis ka Puskesmas.',
      allAnsweredTitle: 'Sadaya patarosan parantos kawaler',
      remainingTitle: (n) => `Kantun ${n} patarosan deui`,
      allAnsweredDesc: 'Klik tombol di handap kanggo ningali hasil evaluasi imah anjeun.',
      remainingDesc: 'Pilih Muhun atanapi Henteu dina katujuh patarosan anu sayogi.',
      scoreBtn: 'Tingali Hasil Evaluasi',
      retryBtn: 'Eusian Deui Evaluasi',
    },
    video: {
      headingPrefix: 'Pojok ',
      headingAccent: 'video',
      headingSuffix: ' edukasi',
      desc: 'Ringkesan visual 3 lengkah praktis ngajaga imah sehat sareng etika batuk.',
      resumeAria: 'Teraskeun video',
      playAria: 'Setel video edukasi',
      pauseAria: 'Eureunkeun sakedap',
      playBtnAria: 'Setel',
      restartAria: 'Balikan ti awal',
      progressAria: 'Kamajuan video',
      closeCinemaAria: 'Tutup tampilan ageung',
      openCinemaAria: 'Gedean pamuter video',
      closeCinemaTitle: 'Tutup (Esc)',
      openCinemaTitle: 'Gedean pamuter',
      modalAria: 'Pamuter Video Edukasi Ageung',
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
    footer: {
      about:
        'Platform edukasi web 3D ti Institut Teknologi Garut kanggo ngawangun padumukan sehat sareng ngaleungitkeun stigma TBC.',
      disclaimer:
        'Sipatna edukatif, sanes gaganti layanan medis. Mangga mariksa gratis ka Puskesmas upami batuk reuhak 2 minggu atanapi langkung.',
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
      refs: [
        {
          num: '01',
          org: 'Kementerian Kesehatan RI',
          desc: 'Pituduh Nasional & Edukasi TOSS TBC Indonesia.',
        },
        {
          num: '02',
          org: 'WHO Global TB Programme',
          desc: 'Pituduh Panyegahan & Panularan TBC Global.',
        },
        {
          num: '03',
          org: 'Puskesmas & Dinkes Kab. Garut',
          desc: 'Layanan pamariksaan sareng pangobatan TBC gratis di wewengkon Garut.',
        },
      ],
      copyright: '© 2026 Proyek A2 · Imah Sehat Bebas TBC · Institut Teknologi Garut',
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
      conceptLabel: 'Konsep Animasi:',
      subtitleRequired: 'Nganggo Takarir ID (.vtt)',
      ctaHeading: 'Tingali simulasina langsung dina Tur Imah 3D',
      ctaDesc:
        'Amati kumaha ventilasi silang, cahaya panonpoe, sareng etika batuk jalan dina diorama 3D, atanapi pariksa kesiapan imah anjeun ngalangkungan 7 patarosan singget.',
      ctaTour: 'Mimitian Tur Imah 3D',
      ctaCek: 'Pariksa Kaayaan Imah',
      footerDisclaimer:
        'Sipatna edukatif sareng henteu masihan saran dosis atanapi ubar. Enggal mariksa gratis ka Puskesmas pangcaketna upami aya gejala batuk reuhak 2 minggu atanapi langkung.',
      refHeading: 'Sumber Materi & Rujukan Resmi',
    },
    tour: {
      loading: 'Nuju muka diorama imah 3D...',
      beforeStage: 'Sateuacan Solusi',
      sceneLabel: 'Adegan',
      pillarActive: 'Pilar Aktip',
      openingOverline: 'Adegan Bubuka · Teras Sonten',
      openingLine1: 'Sakumaha Aman Hawa',
      openingLine2: 'di Jero Imah Urang tina ',
      enterHouseBtn: 'Lebet ka Jero Imah 3D',
      narrationBtn: 'Narasi Sora',
      stopAudioBtn: 'Eureunkeun Sora',
      applySolutionBtn: 'Terapkeun Solusi',
      viewBeforeBtn: 'Tingali Kaayaan Samemehna',
      typingNarrating: 'Nyetel narasi...',
      typingShowing: 'Nampilkeun carita...',
      cueTestChange: 'Cobi parobahan di rohangan',
      cueContinue: 'Klik kanggo neraskeun',
      cueFixBtn: 'Lereskeun',
      cueNextBtn: 'Teraskeun',
      skipTypingTitle: 'Klik kanggo langsung nampilkeun sadaya teks',
      prevStepAria: 'Lengkah Samemehna',
      nextStepAria: 'Lengkah Saterasna',
      openSummaryAria: 'Buka Ringkesan & Evaluasi',
      exploreOverline: 'Bab Akhir · Jelajah Bebas',
      exploreHintMobile: 'Geser muter · Cubit zoom · Ketok pin',
      exploreHintDesktop: 'Geser kanggo muter · Gulir zoom · Klik pin',
      closingNarrationBtn: 'Narasi Panutup',
      resetCameraBtn: 'Reset Kamera',
      resetCameraTitle: 'Balikkeun kamera ka posisi awal',
      closeTooltipAria: 'Tutup katerangan rohangan',
      statusHealthy: 'Aktip (Sehat)',
      statusInitial: 'Kaayaan Awal',
      playAudioShort: 'Setel Sora',
      summaryBtnShort: 'Ringkesan',
      summaryBtnFull: 'Ringkesan & Pariksa Imah',
      contextLostTitle: 'Tampilan 3D kaeureunkeun sakedap',
      contextLostDesc:
        'Memori grafis alat pinuh atanapi halaman nembe dibuka deui. Ketok tombol di handap kanggo muka deui diorama 3D.',
      reload3dBtn: 'Buka Deui Diorama 3D',
    },
  },
}

export const STAGE_LABELS_SU = {
  'TERAS DEPAN': 'Teras Payun',
  'RUANG PENGAP': 'Rohangan Pengap',
  'VENTILASI AKTIF': 'Ventilasi Aktip',
  'CAHAYA MASUK': 'Cahaya Lebet',
  'ETIKA BATUK': 'Etika Batuk',
  'BEBAS ROKOK': 'Bebas Udud',
  'RUMAH SEHAT': 'Imah Sehat',
  'MODE EKSPLORASI': 'Mode Jelajah',
}

export const HEALTH_PILLARS_SU = {
  1: 'Ventilasi Silang',
  2: 'Cahaya Panonpoe',
  3: 'Etika Batuk & Masker',
  4: 'Bebas Haseup Udud',
  5: 'Dukungan Tanpa Stigma',
}

export const POV_BUBBLE_META_SU = {
  1: { label: 'Rohangan Katutup', beforeLabel: 'Rohangan Katutup' },
  2: { label: 'Ventilasi Silang', beforeLabel: 'Jandela Katutup' },
  3: { label: 'Sinar Panonpoe', beforeLabel: 'Rohangan Poek & Lembap' },
  4: { label: 'Etika Batuk & Masker', beforeLabel: 'Tanpa Panutup' },
  5: { label: 'Kamar Bebas Haseup', beforeLabel: 'Paparan Haseup Udud' },
  6: { label: 'Dukungan Kulawarga', beforeLabel: 'Stigma & Dijauhan' },
}

export const HERO_MOCKUP_NOTES_SU = [
  'Sirkulasi hawa, cahaya, sareng etika batuk aktip ngajaga hawa tetep bersih.',
  'Kualitas kamar kajaga bebas tina haseup udud sareng henteu lembap.',
  'Kalima pilar aktip: hawa seger ngalir sareng kulawarga silih dukung.',
  'Kamar sare bersih, kasur rutin dipoe, sareng bebas tina haseup udud.',
]

export const COMPARISON_DETAILS_SU = [
  {
    shortTab: 'Sirkulasi Hawa',
    riskNote: 'Tanpa sirkulasi hawa, droplet TBC tahan langkung lami di rohangan anu katutup.',
    actions: [
      'Buka jandela minimal 1-2 jam unggal enjing.',
      'Pastikeun liang ventilasi bersih tina parabot atanapi plastik.',
    ],
  },
  {
    shortTab: 'Cahaya Alami',
    riskNote: 'Kuman TBC tahan langkung lami di juru rohangan anu poek sareng lembap.',
    actions: [
      'Buka hordeng ti enjing supados cahaya panonpoe nyaangan kamar.',
      'Anggo kenteng kaca dina rohangan anu kirang jandela.',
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
    summary: 'Nutup baham ku leungeun luhur atanapi tisu sarta nganggo masker langsung nahan cipratan droplet.',
  },
  h4: {
    label: '4. Bebas Udud',
    summary: 'Kamar sare bebas tina haseup udud, ditambah kasur sareng bantal anu rutin dipoe supados henteu lembap.',
  },
  h5: {
    label: '5. Anti-Stigma',
    summary:
      'Kenali gejala batuk reuhak dua minggu atanapi langkung, teras dampingan pamariksaan gratis ka Puskesmas tanpa stigma.',
  },
}

const ROOM_TOOLTIPS_SU_OVERRIDES = {
  1: {
    name: 'Jandela & Ventilasi Silang',
    area: 'Tembok Kenca · Sirkulasi Hawa',
    fact: 'Buka jandela unggal enjing minimal 1 dugi ka 2 jam supados hawa pengap kaganti ku hawa seger.',
  },
  2: {
    name: 'Kenteng Kaca & Hordeng Panonpoe',
    area: 'Hateup & Tembok Tukang',
    fact: 'Sinar panonpoe langsung ngabantos ngaleuleuskeun bakteri Mycobacterium tuberculosis di rohangan lembap.',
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
  'Enggal mariksa ka Puskesmas upami batuk reuhak terus lumangsung.',
  'Lima pilar utama panyegahan panularan TBC di imah.',
  'Pamariksaan sareng pangobatan TBC gratis dugi ka damang total.',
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
    statement: 'TBC nular ngalangkungan sasalaman atanapi calik sasarengan.',
    explanation:
      'TBC nular ngalangkungan cipratan reuhak di hawa nalika batuk atanapi bersin tanpa panutup.',
  },
  3: {
    statement: 'Penderita TBC tiasa damang total upami ubarna teratur.',
    explanation:
      'Pamariksaan sareng pangobatan TBC gratis di Puskesmas dugi ka damang total upami rutin ubar.',
  },
  4: {
    statement: 'Imah poek sareng pengap ngagampangkeun panularan TBC.',
    explanation:
      'Kirangna ventilasi sareng sinar panonpoe ngajantenkeun kuman TBC tahan langkung lami di rohangan.',
  },
  5: {
    statement: 'Penderita TBC kedah dijauhan ti kulawarga.',
    explanation:
      'Dukungan kulawarga ngagancangkeun kasembuhan; cekap jaga etika batuk, masker, sareng ventilasi.',
  },
  6: {
    statement: 'Batuk reuhak 2 minggu langkung kedah enggal dipariksa.',
    explanation:
      'Deteksi awal di Puskesmas ngagancangkeun pananganan sareng ngajaga sadaya anggota kulawarga.',
  },
}

const CHECKLIST_QUESTIONS_SU_OVERRIDES = {
  1: {
    text: 'Naha jandela imah dibuka unggal enjing supados hawa kaganti?',
    tip: 'Buka jandela minimal 1-2 jam unggal enjing kanggo gagantian hawa.',
  },
  2: {
    text: 'Naha sinar panonpoe lebet ka rohangan utama atanapi kamar sare?',
    tip: 'Buka hordeng ti enjing atanapi pasang kenteng kaca di rohangan poek.',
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
    text: 'Naha aya anggota kulawarga anu batuk reuhak 2 minggu atanapi langkung?',
    tip: '',
  },
}

const FAQ_ITEMS_SU = [
  {
    q: 'Naha imah alit atanapi padet tiasa dicegah tina panularan TBC?',
    a: 'Tiasa. Buka jandela unggal enjing, jaga ventilasi tetep bersih, maksimalkeun cahaya alami, terapkeun etika batuk, sareng bebas tina haseup udud.',
  },
  {
    q: 'Naha aman cicing saimah sareng penderita anu nuju ubar TBC?',
    a: 'Aman, asal pasien nganggo masker di awal pangobatan, nginum ubar sacara teratur, sareng imah gaduh ventilasi anu sae. Dukungan kulawarga ngagancangkeun kasembuhan.',
  },
  {
    q: 'Naon wae gejala awal TBC anu kedah diwaspadaan?',
    a: 'Gejala utamana nyaeta batuk reuhak 2 minggu atanapi langkung, sering dibarengan muriang, kesangan peuting tanpa kagiatan, sareng beurat awak turun.',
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
    subtitle: 'Batuk reuhak 2 minggu langkung? Enggal mariksa gratis ka Puskesmas.',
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
    videoTitle: 'Video Animasi Karakter 01 · Kenali 4 Tanda Awal TBC',
    videoDuration: '53 detik · 1080p MP4',
    videoConcept:
      'Animasi karakter kasapopoe di imah anu ngagambarkeun 4 tanda awal TBC, ti batuk reuhak 2 minggu langkung dugi ka pangajak ramah kulawarga kanggo mariksa gratis ka Puskesmas.',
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
        title: 'Batuk Reuhak 2 Minggu atanapi Langkung',
        desc: 'Batuk lumangsung terus-terusan salami 14 dinten atanapi langkung, henteu membaik sapertos batuk biasa, sareng dina kaayaan tangtu reuhak tiasa kacampur getih.',
      },
      {
        num: '02',
        badge: 'Gejala Panyerta',
        isPrimary: false,
        title: 'Muriang Berkepanjangan',
        desc: 'Muncul rasa muriang atanapi panas tiris hampang anu sering leungit-timbul, utamina karasa waktos sonten atanapi wengi.',
      },
      {
        num: '03',
        badge: 'Gejala Panyerta',
        isPrimary: false,
        title: 'Kesangan Wengi Tanpa Kagiatan',
        desc: 'Awak ngaluarkeun seueur kesang nalika istirahat wengi sanaos hawa henteu nuju panas.',
      },
      {
        num: '04',
        badge: 'Gejala Panyerta',
        isPrimary: false,
        title: 'Nafsu Tuang & Beurat Awak Turun',
        desc: 'Selera tuang ngirangan, awak gampil cape, sareng beurat awak turun lalaunan tanpa sabab anu jelas.',
      },
    ],
    keyActionsHeading: 'Lengkah Leres Upami Gejala Muncul',
    keyActions: [
      'Ulah nunda pamariksaan atanapi nganggap batuk > 2 minggu salaku batuk biasa.',
      'Hindari ngadiagnosis sorangan atanapi nginum ubar tanpa pamariksaan tanaga kasehatan.',
      'Enggal sumping ka Puskesmas pangcaketna kanggo pamariksaan TBC anu gratis sareng akurat.',
      'Anggo masker nalika ngobrol di imah salami gejala batuk masih karasa.',
    ],
    ethicalNote: {
      title: 'Pamariksaan Gratis & TBC Tiasa Damang Total',
      body: 'Materi ieu sipatna edukatif sareng henteu ngagentos diagnosis dokter atanapi saran dosis pangobatan. Layanan pamariksaan sareng pananganan TBC sayogi gratis di Puskesmas Kabupaten Garut sareng sa-Indonesia.',
    },
    narrationText:
      'Batuk dua minggu langkung? Kenali opat tanda awal TBC ti ayeuna. Gejala utamana nyaeta batuk reuhak dua minggu atanapi langkung, sering dibarengan muriang, kesangan wengi tanpa kagiatan, sarta nafsu tuang sareng beurat awak turun. Upami tanda ieu muncul, enggal mariksa gratis ka Puskesmas pangcaketna. TBC sanes aib sareng tiasa damang total.',
  },
  'materi-etika-batuk': {
    category: 'Cara Panularan & Etika Batuk',
    readTime: '2 menit baca',
    title: '4 Lengkah Etika Batuk: Kabiasaan Alit anu Ngajaga Saimah',
    highlightWord: '4 Lengkah Etika Batuk',
    subtitle:
      'Kuman TBC pindah ngalangkungan cipratan lemes (droplet) di hawa nalika penderita batuk atanapi bersin tanpa panutup. Kabiasaan etika batuk anu leres sanggup nahan cipratan sakaligus.',
    videoTitle: 'Video Animasi Karakter 02 · 4 Lengkah Etika Batuk anu Leres',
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
      'Nalika aya jalmi batuk atanapi bersin tanpa panutup di rohangan katutup, rebuan cipratan reuhak mikroskopis (droplet) sumebar kana hawa sareng tiasa tahan lami upami imah kirang ventilasi. Kedah diemut, TBC henteu nular ngalangkungan sasalaman, calik sasarengan, atanapi turunan; koncina nyaeta ngajaga hawa tetep bersih sareng nerapkeun etika batuk unggal dinten.',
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
        desc: 'Tisu anu parantos dianggo sakali langsung dipiceun kana wadah runtah katutup supados cipratan henteu garing sareng hiber deui.',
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
        desc: 'Enggal ngumbah panangan nganggo sabun dina cai ngocor atanapi hand sanitizer, sareng ulah nyiduh dina ubin atanapi tempat terbuka.',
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
        'Buka jandela 1-2 jam unggal enjing sareng jaga imah bebas tina haseup udud.',
      ],
    },
    keyActionsHeading: 'Kagiatan Sapopoe anu Aman (Henteu Nularkeun TBC)',
    keyActions: [
      'Sasalaman atanapi silih sapa kalayan ramah henteu nularkeun TBC.',
      'Calik sasarengan di rohangan anu ventilasina sae bari nerapkeun etika batuk.',
      'Ngadampingan anggota kulawarga anu nuju ubar tetep aman sareng ngabantos kasembuhan.',
    ],
    ethicalNote: {
      title: 'Kabiasaan Alit, Panangtayungan Ageung pikeun Kulawarga',
      body: 'Etika batuk anu dihijikeun sareng ventilasi silang, cahaya panonpoe enjing, sarta lingkungan bebas haseup udud sacara efektif neken risiko panularan TBC di imah atanapi sakola.',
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
