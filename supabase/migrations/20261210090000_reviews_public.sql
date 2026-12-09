-- 손님 화면 '지난 체험 후기': 관리자가 고른 후기만 공개한다
--   is_public    글 공개 (이름은 화면에서 김*정 처럼 가린다)
--   photo_public 사진도 공개 (아이 얼굴이 나올 수 있어 따로 켠다)
--   consent      후기 작성 때 '홍보에 사용해도 괜찮아요'에 체크했는지
alter table reviews add column if not exists is_public boolean not null default false;
alter table reviews add column if not exists photo_public boolean not null default false;
alter table reviews add column if not exists consent boolean not null default false;

-- 관리자 모드(앱)에서 공개 여부를 바꿀 수 있게 수정 허용 (bookings와 같은 방식)
drop policy if exists "reviews anon update" on reviews;
create policy "reviews anon update" on reviews for update to anon using (true) with check (true);

-- 처음 공개할 후기 (남부시장 비밀기지, 내용이 구체적인 글 위주. 사진은 대표님이 직접 골라 켠다)
update reviews set is_public = true where id in (11, 12, 13, 14, 17, 19, 20, 21, 24, 28, 29, 30);
