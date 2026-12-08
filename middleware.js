export const config = {
  matcher: '/(.*)', // 사이트의 모든 파일(HTML, CSS, JS)에 잠금 적용
};

export default function middleware(req) {
  const basicAuth = req.headers.get('authorization');

  if (basicAuth) {
    const authValue = basicAuth.split(' ')[1];
    const [, pwd] = atob(authValue).split(':');

    // Vercel 환경 변수에 등록한 비밀번호와 비교
    if (pwd === process.env.SITE_PASSWORD) {
      return; // 통과
    }
  }

  return new Response('접근 권한이 없습니다.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Secure Area"',
    },
  });
}
