export const WORLD_HOTSPOTS = [
  {
    id: 'library',
    name: 'Ruang Cerita',
    subtitle: 'Perpustakaan Bima',
    instruction: 'Ayo masuk ke perpustakaan dan baca cerita Bima belajar mengantre!',
    route: '/cerita',
    missionId: 'story',
    ctaLabel: 'Masuk ke Ruang Cerita',
    badgeColor: '#BBD7EA',
    // Position on the 1200x720 SVG scene (percentage coordinates)
    leftPercent: 50,
    topPercent: 18,
    bimaLeftPercent: 45,
    bimaTopPercent: 40,
    mobileLeftPercent: 50,
    mobileTopPercent: 15,
    mobileBimaLeftPercent: 48,
    mobileBimaTopPercent: 32
  },
  {
    id: 'garden',
    name: 'Taman Perasaan',
    subtitle: 'Taman Ekspresi',
    instruction: 'Yuk ke taman! Kenali perasaanmu bersama empat teman di sana.',
    route: '/perasaan',
    missionId: 'emotion',
    ctaLabel: 'Ayo ke Taman',
    badgeColor: '#C6DCCB',
    leftPercent: 19,
    topPercent: 34,
    bimaLeftPercent: 32,
    bimaTopPercent: 52,
    mobileLeftPercent: 25,
    mobileTopPercent: 39,
    mobileBimaLeftPercent: 32,
    mobileBimaTopPercent: 58
  },
  {
    id: 'queue',
    name: 'Area Antre',
    subtitle: 'Wastafel Sekolah',
    instruction: 'Bantu aku menyusun urutan cara mengantre yang benar di wastafel!',
    route: '/antre',
    missionId: 'queue',
    ctaLabel: 'Main di Area Antre',
    badgeColor: '#F3D6C6',
    leftPercent: 80,
    topPercent: 32,
    bimaLeftPercent: 68,
    bimaTopPercent: 52,
    mobileLeftPercent: 75,
    mobileTopPercent: 38,
    mobileBimaLeftPercent: 66,
    mobileBimaTopPercent: 56
  },
  {
    id: 'reward',
    name: 'Ruang Penghargaan',
    subtitle: 'Rak Bintang & Stiker',
    instruction: 'Lihat bintang dan buku koleksi stiker yang sudah kamu kumpulkan!',
    route: '/penghargaan',
    missionId: null,
    ctaLabel: 'Buka Koleksi Stiker',
    badgeColor: '#DCD7EE',
    leftPercent: 79,
    topPercent: 65,
    bimaLeftPercent: 66,
    bimaTopPercent: 67,
    mobileLeftPercent: 74,
    mobileTopPercent: 70,
    mobileBimaLeftPercent: 46,
    mobileBimaTopPercent: 78
  }
]

export const MISSIONS = [
  {
    id: 'story',
    number: 1,
    title: 'Baca Cerita Bima',
    shortTitle: 'Petualangan di Perpustakaan',
    description: 'Membaca cerita bergambar "Bima Belajar Mengantre".',
    locationName: 'Ruang Cerita',
    route: '/cerita',
    colorBg: '#BBD7EA'
  },
  {
    id: 'emotion',
    number: 2,
    title: 'Taman Perasaan',
    shortTitle: 'Taman Perasaan',
    description: 'Mengenali perasaan senang, marah, lelah, atau butuh istirahat.',
    locationName: 'Taman Perasaan',
    route: '/perasaan',
    colorBg: '#C6DCCB'
  },
  {
    id: 'queue',
    number: 3,
    title: 'Latihan Urutan Antre',
    shortTitle: 'Tantangan Area Antre',
    description: 'Menyusun tiga langkah cara mengantre bersama Bima.',
    locationName: 'Area Antre',
    route: '/antre',
    colorBg: '#F3D6C6'
  }
]

export const STICKERS = [
  {
    id: 'reader',
    missionId: 'story',
    title: 'Bintang Pembaca Hebat',
    subtitle: 'Membaca buku cerita Bima sampai selesai.',
    colorBg: '#BBD7EA'
  },
  {
    id: 'emotion',
    missionId: 'emotion',
    title: 'Stiker Mengenal Perasaan',
    subtitle: 'Mengenali perasaan di Taman Perasaan.',
    colorBg: '#C6DCCB'
  },
  {
    id: 'patient',
    missionId: 'queue',
    title: 'Lencana Teman yang Sabar',
    subtitle: 'Menyusun urutan mengantre dengan tepat.',
    colorBg: '#F3E7B2'
  }
]

export const STORY_SLIDES = [
  {
    id: 1,
    title: 'Bima Ingin Mencuci Tangan',
    dialogue: 'Aku ingin mencuci tangan sebelum makan. Ada teman-teman di depan wastafel.',
    text: 'Ini Bima. Bima ingin mencuci tangan sebelum makan.',
    image: '/images/story-1.svg',
    alt: 'Bima berdiri di dekat wastafel sekolah sementara dua temannya sedang mengantre di depan.'
  },
  {
    id: 2,
    title: 'Bima Menunggu Giliran',
    dialogue: 'Aku berdiri di belakang teman dan menunggu giliran dengan tenang.',
    text: 'Bima berdiri di belakang teman dan menunggu giliran.',
    image: '/images/story-2.svg',
    alt: 'Bima berdiri rapi di belakang dua temannya dengan ekspresi tenang dan sabar.'
  },
  {
    id: 3,
    title: 'Giliran Bima Tiba',
    dialogue: 'Temanku sudah selesai. Sekarang giliranku mencuci tangan!',
    text: 'Teman selesai. Sekarang giliran Bima mencuci tangan!',
    image: '/images/story-3.svg',
    alt: 'Bima maju ke wastafel dengan wajah senang untuk mencuci tangan memakai sabun.'
  }
]

export const EMOTIONS = [
  {
    id: 'senang',
    label: 'Senang',
    characterName: 'Raka',
    dialogue: 'Aku merasa senang!',
    supportText: 'Senang sekali melihatmu tersenyum hari ini!',
    cardColor: '#F3E7B2'
  },
  {
    id: 'marah',
    label: 'Marah',
    characterName: 'Dina',
    dialogue: 'Aku sedang marah. Aku ingin menenangkan diri.',
    supportText: 'Tidak apa-apa merasa marah. Yuk tarik napas pelan bersama.',
    cardColor: '#F3D6C6'
  },
  {
    id: 'lelah',
    label: 'Lelah',
    characterName: 'Tono',
    dialogue: 'Aku merasa lelah. Aku ingin beristirahat sebentar.',
    supportText: 'Tubuhmu butuh istirahat. Kamu boleh duduk santai sebentar.',
    cardColor: '#BBD7EA'
  },
  {
    id: 'istirahat',
    label: 'Butuh Istirahat',
    characterName: 'Sari',
    dialogue: 'Aku butuh waktu tenang sebentar.',
    supportText: 'Waktu tenang membantu hati kembali nyaman.',
    cardColor: '#C6DCCB'
  }
]

export const QUEUE_STEPS = [
  {
    id: 1,
    correctOrder: 1,
    text: 'Berdiri di belakang teman.',
    image: '/images/queue-1.svg',
    alt: 'Ilustrasi Bima berdiri rapi di belakang temannya dalam barisan.'
  },
  {
    id: 2,
    correctOrder: 2,
    text: 'Menunggu giliran.',
    image: '/images/queue-2.svg',
    alt: 'Ilustrasi Bima menunggu giliran dengan sikap tenang dan sabar.'
  },
  {
    id: 3,
    correctOrder: 3,
    text: 'Maju saat giliran tiba.',
    image: '/images/queue-3.svg',
    alt: 'Ilustrasi Bima melangkah maju ke wastafel ketika gilirannya tiba.'
  }
]

export const SUMMARY_POINTS = [
  'Aku bisa mengenali perasaanku.',
  'Aku bisa menyampaikan perasaanku.',
  'Aku bisa mengantre dan menunggu giliran.'
]
