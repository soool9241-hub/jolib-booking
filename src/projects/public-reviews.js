// 손님 화면 '지난 체험 후기'에 보여줄 후기 (reviews 테이블 id)
// DB에 공개 여부 칸이 없어서(Supabase 로그인 필요) 코드에서 고른다. 바꾸려면 id를 넣고 빼서 배포.
//   text  : 글 공개 (이름은 김*정처럼 가려서 보여줌)
//   photos: 공개할 사진. 원본이 아니라 아이 얼굴을 스마일 이모티콘으로 가린 사본(public/reviews/)만 쓴다
export const PUBLIC_REVIEWS = {
  // 이 시각 이후에 들어온 후기는 자동으로 공개 (글만, 맨 앞에 NEW 표시). 사진은 얼굴을 가린 뒤 photos에 추가
  autoAfter: '2026-11-01T09:02:13+00:00',
  minLength: 5, // '굿', '행복'처럼 너무 짧은 글은 자동 공개하지 않는다
  hidden: [], // 자동 공개된 후기 중 빼고 싶은 id
  newDays: 14, // 들어온 지 14일 안 된 후기에 NEW 표시

  // 남부시장 비밀기지 (2026-10~11): 내용이 구체적인 후기 12개
  text: [11, 12, 13, 14, 17, 19, 20, 21, 24, 28, 29, 30],
  photos: {
    11: ['/reviews/11-1.jpg', '/reviews/11-2.jpg'],
    13: ['/reviews/13-1.jpg', '/reviews/13-2.jpg', '/reviews/13-3.jpg', '/reviews/13-4.jpg'],
    17: ['/reviews/17-1.jpg'],
    19: ['/reviews/19-1.jpg', '/reviews/19-2.jpg', '/reviews/19-3.jpg'],
    20: ['/reviews/20-1.jpg'],
    21: ['/reviews/21-1.jpg'],
    24: ['/reviews/24-1.jpg', '/reviews/24-2.jpg'],
    28: ['/reviews/28-1.jpg'],
    30: ['/reviews/30-1.jpg', '/reviews/30-2.jpg', '/reviews/30-3.jpg'],
  },
};
