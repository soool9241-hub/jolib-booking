// 프로젝트 #3 — CHRISTMAS with 조립공간 「크리스마스 마을 만들기 · 우리끼리 비밀마을」 (2026-12-20 일)
// 완주 달팽이아지트
//
// 버전 기록
//   v1 (2026-12-09) 45,000원 / 6명 단체 39,000원, 달아펜, 80분 3회차
//        자료: https://drive.google.com/drive/folders/1SvOkhFxdPEzpWcrx_3Jdw-36lRk7ppuw  (git 태그 page/christmas-village-v1)
//   v2 (2026-12-10) 29,000원(어린이1+보호자1), 3명 신청 시 2명분 결제, 4단계 프로그램, 리뷰 초대권 혜택
//        자료: https://drive.google.com/drive/folders/1DWodMep_3xQOEaVayhstb4tzatIb1fWp  (이미지 6장 → public/projects/christmas-village/)

export const christmasVillage = {
  id: 'christmas-village',
  name: '크리스마스 비밀마을 (달팽이아지트)',
  reviewLabel: '크리스마스 비밀마을',
  event: 'CHRISTMAS with 조립공간',
  place: '완주 달팽이아지트',
  status: 'open', // 'open' | 'closed'

  dates: [
    {
      key: '12/20 (일)', label: '12/20 (일)', day: 1, startHour: 16, endHour: 19,
      sessions: { '16:00': '1회차', '17:00': '2회차', '18:00': '3회차' },
    },
  ],
  slotMinutes: 60, // 4시, 5시, 6시 총 3회차
  maxPersons: 6, // 회차당 어린이 최대 6명, 선착순

  // 참가비: 어린이 1명 + 보호자 1명 29,000원
  // 혜택 1: 친구 2명과 함께 신청하면 1명 무료 (어린이 3명 신청 시 2명분만 결제 = 58,000원)
  //        → 3명마다 1명 무료로 계산 (6명이면 4명분 116,000원)
  priceTransfer: 29000,
  priceCard: 29000,
  unitLabel: '어린이 1명 + 보호자 1명',
  payments: ['transfer'], // 사전 계좌이체만 받는다
  freeEvery: 3,
  bank: '기업은행 056-108526-02-016 임세진',

  // 브랜드 컬러: #B08A63 / #D86F3D / #F6F1E8 / #2E2621
  theme: {
    accent: '#D86F3D',
    accentMid: '#B08A63',
    accent2: '#C9A27A',
    bg: '#F6F1E8',
  },

  intro: {
    tag: '🎄 CHRISTMAS with 조립공간',
    title: '크리스마스 마을 만들기',
    sub: '아이들은 상상의 세계로,\n엄마들은 따뜻한 티타임으로',
    icon: '🎄',
    image: '/projects/christmas-village/poster-v2.jpg',
    imageAlt: '크리스마스 마을 만들기 — 12.20(일) 완주 달팽이아지트, 4시·5시·6시, 어린이 1명 + 보호자 1명 29,000원',
    missionTitle: '크리스마스 마을에 초대합니다',
    mission: '아이들은 친구들과 비밀마을을 만들고,\n엄마들은 따뜻한 티타임으로 여유를 즐겨요.\n\n마지막엔 다 함께 크리스마스 다과를 나누고\n크리스마스 클리커 선물까지!\n\n아이도 엄마도 함께 즐거운 크리스마스 모임',
    cards: [
      { src: '/projects/christmas-village/card-1-invite.jpg', alt: '크리스마스 마을에 초대합니다: 아이들은 친구들과 비밀마을 만들기, 엄마들은 따뜻한 티타임으로 여유, 크리스마스 클리커 선물' },
      { src: '/projects/christmas-village/card-2-program.jpg', alt: '체험 프로그램 4가지 순서: 상상하기와 미니어처 만들기, 커다란 조각으로 마을 만들기, 엄마 초대와 우리 마을 자랑, 크리스마스 다과와 손동작 인터랙티브 놀이' },
      { src: '/projects/christmas-village/card-3-info.jpg', alt: '예약안내: 12월 20일 일요일, 완주 달팽이아지트, 4시·5시·6시 총 3회차, 회차당 어린이 최대 6명, 어린이 1명 + 보호자 1명 29,000원, 선착순 예약' },
      { src: '/projects/christmas-village/card-4-benefit.jpg', alt: '신청자 특별 혜택: 친구 2명과 함께 신청하면 1명 무료(어린이 3명 58,000원), 리뷰를 남겨주신 모든 분께 다음 프로그램 1회 무료 초대권' },
      { src: '/projects/christmas-village/card-5-closing.jpg', alt: '올해 크리스마스, 우리끼리 비밀마을에서 만나요' },
    ],
    assembly: {
      title: '크리스마스 비밀마을을 만드는 4가지 순서',
      steps: [
        { label: '1', icon: '🏠', title: '상상하기 & 미니어처 만들기', desc: '산타집, 트리, 썰매를 떠올려요' },
        { label: '2', icon: '🏰', title: '커다란 조각으로 마을 만들기', desc: '친구들과 함께 비밀마을 완성' },
        { label: '3', icon: '👩‍👧', title: '엄마 초대 & 우리 마을 자랑', desc: '직접 만든 공간을 이야기해요' },
        { label: '4', icon: '🧁', title: '크리스마스 다과 & 손동작 인터랙티브 놀이', desc: '함께 먹고 자유롭게 체험해요', highlight: true },
      ],
    },
    info: [
      { icon: '📅', label: '일시', value: '12월 20일 일요일\n단 하루' },
      { icon: '📍', label: '장소', value: '완주 달팽이아지트' },
      { icon: '⏰', label: '회차', value: '4시, 5시, 6시\n총 3회차' },
      { icon: '👨‍👧', label: '참가비', value: '어린이 1명 + 보호자 1명\n29,000원' },
    ],
    recommendTitle: '🎁 신청자 특별 혜택',
    recommend: [
      '혜택 1 · 친구 2명과 함께 신청하면 1명 무료! 어린이 3명 신청 시 2명분만 결제 (58,000원)',
      '혜택 2 · 리뷰를 남겨주신 모든 분들께 다음 프로그램 1회 무료 초대권 증정',
    ],
    notice: '선착순 예약 · 회차당 어린이 최대 6명\n올해 크리스마스, 우리끼리 비밀마을에서 만나요!',
    priceNote: '어린이 1명 + 보호자 1명 29,000원 · 3명 신청 시 2명분만 결제',
  },
  invite: null,
  ogImage: '/projects/christmas-village/poster-v2.jpg',
  ogDescription: '아이들은 상상의 세계로, 엄마들은 따뜻한 티타임으로. 12.20(일) 완주 달팽이아지트 · 4시·5시·6시 · 29,000원 (3명 신청 시 2명분)',
};
