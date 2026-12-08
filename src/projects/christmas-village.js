// 프로젝트 #3 — CHRISTMAS with 조립공간 「우리끼리, 크리스마스 비밀마을」 (2026-12-20 일)
// 달아펜(달팽이아지트 펜션) × 조립공간
// 자료: 구글 드라이브 폴더 https://drive.google.com/drive/folders/1SvOkhFxdPEzpWcrx_3Jdw-36lRk7ppuw
//   00_행사안내_문구.txt + 이미지 5장 → public/projects/christmas-village/ 에 저장

export const christmasVillage = {
  id: 'christmas-village',
  name: '크리스마스 비밀마을 (달아펜)',
  event: 'CHRISTMAS with 조립공간',
  place: '달아펜 (달팽이아지트 펜션)',
  status: 'open', // 'open' | 'closed'

  dates: [
    {
      key: '12/20 (일)', label: '12/20 (일)', day: 1, startHour: 16, endHour: 19,
      sessions: { '16:00': '1회차', '17:00': '2회차', '18:00': '3회차' },
    },
  ],
  slotMinutes: 60, // 16:00, 17:00, 18:00 시작
  sessionMinutes: 80, // 회차당 1시간 20분 (16:00~17:20 …)
  maxPersons: 6, // 회차당 어린이 최대 6명, 하루 18명 한정

  // 기본 참가비 45,000원, 친구 6명이 함께 신청하면 1인 39,000원 (어린이 1명 + 보호자 1명 기준)
  priceTransfer: 45000,
  priceCard: 45000,
  payments: ['transfer'], // 사전 계좌이체만 받는다
  groupPrice: { size: 6, price: 39000 },
  bank: '카카오뱅크 3333-06-4749542 임솔',

  // 브랜드 컬러 (05_브랜드가이드): #B08A63 / #D86F3D / #F6F1E8 / #2E2621
  theme: {
    accent: '#D86F3D',
    accentMid: '#B08A63',
    accent2: '#C9A27A',
    bg: '#F6F1E8',
  },

  intro: {
    tag: '🎄 CHRISTMAS with 조립공간',
    title: '크리스마스 비밀마을',
    sub: '아이들은 상상의 세계로,\n엄마들은 따뜻한 티타임으로.',
    icon: '🎄',
    image: '/projects/christmas-village/poster.jpg',
    imageAlt: '우리끼리, 크리스마스 비밀마을 포스터 — 2026.12.20 SUN 달아펜 × 조립공간',
    missionTitle: '우리끼리, 크리스마스 비밀마을',
    mission: '이번 크리스마스에는 친한 친구들과 함께\n특별한 오후를 보내보세요.\n\n아이들이 커다란 조각으로\n크리스마스에만 나타나는 비밀마을을 만드는 동안,\n엄마들은 따뜻한 차 한 잔과 함께\n오랜만의 여유를 즐겨요.\n\n그리고 다시 함께 모여 나누는\n크리스마스 다과와 작은 선물까지!',
    cards: [
      { src: '/projects/christmas-village/card-1-about.jpg', alt: '이번 크리스마스, 이런 모임 어때요? 아이들은 만들고, 엄마들은 쉬고, 마지막엔 함께 즐겨요' },
      { src: '/projects/christmas-village/card-2-info.jpg', alt: '예약 안내: 12월 20일(일) 달아펜, 1회차 16:00~17:20 / 2회차 17:00~18:20 / 3회차 18:00~19:20, 회차당 어린이 최대 6명' },
      { src: '/projects/christmas-village/card-3-price.jpg', alt: '참가비: 기본 45,000원, 친구 6명 함께 신청 시 1인 39,000원. 미니어처 키트, 대형 조립 체험, 보호자 티타임, 크리스마스 다과 한상, 클리커 선물 + 기념사진' },
    ],
    steps: [
      { icon: '🏰', title: '아이들 · 크리스마스 비밀마을 만들기', desc: '미니어처 키트로 연습하고\n커다란 조각으로 비밀마을을 지어요' },
      { icon: '☕', title: '엄마들 · 따뜻한 티타임', desc: '아이들이 만드는 동안\n편안하게 이야기를 나눠요' },
      { icon: '🧁', title: '함께 · 크리스마스 다과 한상', desc: '다 함께 모여 다과를 나누고\n클리커 선물과 기념사진까지!' },
    ],
    info: [
      { icon: '📅', label: '일시', value: '2026.12.20 (일)\n단 하루' },
      { icon: '📍', label: '장소', value: '달아펜\n(달팽이아지트 펜션)' },
      { icon: '⏱️', label: '운영', value: '1회차 16:00~17:20\n2회차 17:00~18:20\n3회차 18:00~19:20' },
      { icon: '🎁', label: '참가비', value: '45,000원\n친구 6명 함께 1인 39,000원' },
    ],
    recommendTitle: '이런 분들께 추천해요',
    recommend: [
      '아이들과 함께 만나고 싶지만 매번 비슷한 키즈카페가 아쉬웠다면',
      '아이들을 챙기느라 친구들과 제대로 이야기를 나누지 못했다면',
      '올해는 조금 다른 크리스마스 모임을 만들어보고 싶다면',
    ],
    notice: 'ALL INCLUSIVE · 미니어처 키트 / 대형 조립 체험 / 보호자 티타임 / 크리스마스 다과 한상 / 클리커 선물 + 기념사진\n어린이 1명 + 보호자 1명 기준 · 회차당 어린이 최대 6명, 단 하루 18명 한정\n친구들과 함께 신청하면 더 즐거워요!',
    priceNote: '1인 45,000원 · 친구 6명 함께 신청 시 1인 39,000원',
  },
  invite: null,
  ogImage: '/projects/christmas-village/poster.jpg',
  ogDescription: '아이들은 상상의 세계로, 엄마들은 따뜻한 티타임으로. 2026.12.20(일) 달아펜 × 조립공간 · 회차당 어린이 6명, 단 하루 18명 한정',
};
