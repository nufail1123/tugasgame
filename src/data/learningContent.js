export const ACTIVITIES = [
  {
    id: 'story',
    title: 'Baca Cerita',
    description: 'Ikuti kisah Bima saat mencuci tangan dan mengantre di sekolah.',
    route: '/cerita',
    actionLabel: 'Baca Cerita',
    replayLabel: 'Baca Lagi',
    colorClass: 'bg-school-primary/40 border-school-primary'
  },
  {
    id: 'emotion',
    title: 'Tebak Perasaan',
    description: 'Kenali perasaanmu hari ini dan belajar mengungkapkannya dengan tenang.',
    route: '/perasaan',
    actionLabel: 'Pilih Perasaan',
    replayLabel: 'Lihat Lagi',
    colorClass: 'bg-school-pink/50 border-school-pink'
  },
  {
    id: 'queue',
    title: 'Latihan Urutan Antre',
    description: 'Bantu Bima menyusun langkah mengantre dari awal sampai giliran tiba.',
    route: '/antre',
    actionLabel: 'Mainkan Latihan',
    replayLabel: 'Main Lagi',
    colorClass: 'bg-school-secondary/50 border-school-secondary'
  }
]

export const STORY_SLIDES = [
  {
    id: 1,
    title: 'Bima Ingin Mencuci Tangan',
    text: 'Ini Bima. Bima ingin mencuci tangan sebelum makan.',
    image: '/images/story-1.svg',
    alt: 'Bima berdiri di dekat wastafel sekolah sementara dua temannya sedang mengantre di depan.'
  },
  {
    id: 2,
    title: 'Bima Menunggu Giliran',
    text: 'Bima berdiri di belakang temannya. Bima menunggu giliran dengan tenang.',
    image: '/images/story-2.svg',
    alt: 'Bima berdiri rapi di belakang dua temannya dengan ekspresi tenang dan sabar.'
  },
  {
    id: 3,
    title: 'Giliran Bima Tiba',
    text: 'Teman Bima sudah selesai. Sekarang giliran Bima mencuci tangan!',
    image: '/images/story-3.svg',
    alt: 'Bima maju ke wastafel dengan wajah senang untuk mencuci tangan memakai sabun.'
  }
]

export const EMOTIONS = [
  {
    id: 'senang',
    label: 'SENANG',
    emoji: '😊',
    sentence: 'Aku merasa senang!',
    cardColor: '#F5E9B8'
  },
  {
    id: 'marah',
    label: 'MARAH',
    emoji: '😠',
    sentence: 'Aku sedang marah. Aku ingin menenangkan diri.',
    cardColor: '#EBCFD0'
  },
  {
    id: 'lelah',
    label: 'LELAH',
    emoji: '😴',
    sentence: 'Aku merasa lelah. Aku ingin beristirahat sebentar.',
    cardColor: '#A9C7DF'
  },
  {
    id: 'istirahat',
    label: 'BUTUH ISTIRAHAT',
    emoji: '🌿',
    sentence: 'Aku butuh waktu tenang sebentar.',
    cardColor: '#C7DCCB'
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
    text: 'Menunggu giliran dengan tenang.',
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
