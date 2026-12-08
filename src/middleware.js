import { NextResponse } from 'next/server';

// 점검 모드: true면 모든 방문자에게 점검 안내만 보여준다. 다시 열 때 false로 바꾸고 배포
const MAINTENANCE = false;
// 운영자는 /?pass=9241 로 한 번 들어오면 쿠키가 남아서 점검 중에도 사이트를 볼 수 있다
const PASS = '9241';
const COOKIE = 'jolib_pass';

const PAGE = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>잠시 점검 중이에요 | 조립공간</title>
<style>
  body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: #FFF8F0; color: #333; font-family: -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; }
  .box { text-align: center; padding: 32px 24px; }
  .icon { font-size: 56px; margin-bottom: 12px; }
  h1 { font-size: 22px; margin: 0 0 10px; }
  p { font-size: 15px; line-height: 1.7; color: #666; margin: 0; }
</style></head>
<body><div class="box">
  <div class="icon">🧩</div>
  <h1>잠시 점검 중이에요</h1>
  <p>더 좋은 모습으로 곧 다시 찾아올게요!<br>조금만 기다려 주세요.</p>
</div></body></html>`;

export function middleware(req) {
  if (!MAINTENANCE) return NextResponse.next();

  const { searchParams } = req.nextUrl;
  if (searchParams.get('pass') === PASS) {
    const url = req.nextUrl.clone();
    url.searchParams.delete('pass');
    const res = NextResponse.redirect(url);
    res.cookies.set(COOKIE, '1', { path: '/', maxAge: 60 * 60 * 24 * 30, httpOnly: true, sameSite: 'lax', secure: true });
    return res;
  }
  if (req.cookies.get(COOKIE)?.value === '1') return NextResponse.next();

  return new NextResponse(PAGE, {
    status: 503,
    headers: { 'content-type': 'text/html; charset=utf-8', 'retry-after': '3600', 'cache-control': 'no-store' },
  });
}

// 이미지 최적화(_next/image)는 서버가 쿠키 없이 원본 사진을 다시 읽어 오므로, 정적 파일(사진 등)은 막지 않는다
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|projects/|.*\.(?:jpg|jpeg|png|webp|gif|svg|ico)$).*)'],
};
