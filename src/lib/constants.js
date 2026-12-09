import { CURRENT, DEFAULT_INTRO } from '@/projects';

export const DATES = CURRENT.dates;
export const SLOT_MINUTES = CURRENT.slotMinutes || 20;
export const MAX_PERSONS = CURRENT.maxPersons;
export const PT = CURRENT.priceTransfer; // transfer price
export const PC = CURRENT.priceCard; // card price
export const BANK = CURRENT.bank;
// 결제 방식: 행사마다 다르다 (예: 크리스마스는 사전 계좌이체만). 기본은 이체 + 현장카드
export const PAYMENTS = CURRENT.payments || ['transfer', 'card'];
// 단체 할인: { size: 6, price: 39000 } → 한 번에 6명 이상 신청하면 1인 39,000원
export const GROUP_PRICE = CURRENT.groupPrice || null;
// N명마다 1명 무료: 3 → 3명 신청 시 2명분만 결제 (6명이면 4명분)
// 참가비 기준 문구 (예: '어린이 1명 + 보호자 1명'). 없으면 '1인'
export const UNIT_LABEL = CURRENT.unitLabel || '1인';
export const FREE_EVERY = CURRENT.freeEvery || null;
// 한 회차 실제 진행 시간(분). 있으면 시간 옆에 '16:00~17:20'처럼 끝나는 시각도 보여준다
export const SESSION_MINUTES = CURRENT.sessionMinutes || null;

// 1인 가격: 결제 방식 + 인원(단체 할인)에 따라 정한다
export function unitPrice(payment, count) {
  if (GROUP_PRICE && count >= GROUP_PRICE.size) return GROUP_PRICE.price;
  return payment === 'transfer' ? PT : PC;
}
// 결제할 인원 수와 총액 (무료 인원 반영)
export function priceOf(payment, count) {
  const unit = unitPrice(payment, count);
  const free = FREE_EVERY ? Math.floor(count / FREE_EVERY) : 0;
  return { unit, free, paid: count - free, total: unit * (count - free) };
}
// 소개 페이지 '1인 ○○원부터'에 쓰는 가장 낮은 가격
export const FROM_PRICE = Math.min(PT, PC, GROUP_PRICE ? GROUP_PRICE.price : Infinity);
export const BOOKING_OPEN = CURRENT.status === 'open';
export const SNAPSHOT = CURRENT.snapshot || {};
export const PRE_BOOKED = CURRENT.preBooked || {}; // DB 밖에서 받은 예약 (구글폼 등)
export const INTRO = BOOKING_OPEN ? CURRENT.intro : DEFAULT_INTRO;
export const INVITE = BOOKING_OPEN ? CURRENT.invite : null; // 상세페이지 맨 아래·완료 화면 링크
export const ADMIN_PW = '9241';
