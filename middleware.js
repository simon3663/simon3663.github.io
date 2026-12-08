export const config = {
  matcher: '/(.*)',
};

export default async function middleware(req) {
  const password = process.env.SITE_PASSWORD;
  const cookieHeader = req.headers.get('cookie') || '';

  // 1. 이미 인증 쿠키가 있으면 사이트 정상 표시
  if (cookieHeader.includes(`site_auth=${password}`)) {
    return;
  }

  // 2. 비밀번호를 입력하고 '입장' 버튼을 눌렀을 때(POST 요청) 검증
  if (req.method === 'POST') {
    const formData = await req.formData();
    const inputPw = formData.get('password');

    if (inputPw === password) {
      return new Response(null, {
        status: 302,
        headers: {
          Location: req.url,
          'Set-Cookie': `site_auth=${password}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400`,
        },
      });
    }
    return new Response(getLoginHtml(true), {
      status: 401,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  // 3. 인증되지 않은 접속자에게 커스텀 로그인 페이지 전송
  return new Response(getLoginHtml(false), {
    status: 401,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

// 커스텀 로그인 화면 HTML & CSS (원하는 대로 디자인 수정 가능)
function getLoginHtml(isError) {
  return `
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>접근 제한</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body {
      height: 100vh; display: flex; justify-content: center; align-items: center;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #f8fafc;
    }
    .card {
      background: rgba(30, 41, 59, 0.7); backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px;
      padding: 40px 32px; width: 90%; max-width: 360px; text-align: center;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3);
    }
    h2 { font-size: 1.4rem; margin-bottom: 8px; font-weight: 600; }
    p { font-size: 0.9rem; color: #94a3b8; margin-bottom: 24px; }
    input {
      width: 100%; padding: 12px 16px; border-radius: 10px; border: 1px solid #334155;
      background: #0f172a; color: #fff; font-size: 1rem; outline: none; transition: 0.2s;
    }
    input:focus { border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.2); }
    button {
      width: 100%; padding: 12px; margin-top: 14px; border: none; border-radius: 10px;
      background: #38bdf8; color: #0f172a; font-size: 1rem; font-weight: 600;
      cursor: pointer; transition: 0.2s;
    }
    button:hover { background: #7dd3fc; }
    .error { color: #f87171; font-size: 0.85rem; margin-top: 12px; }
  </style>
</head>
<body>
  <div class="card">
    <h2>🔒 비공개 페이지</h2>
    <p>계속하려면 비밀번호를 입력하세요.</p>
    <form method="POST">
      <input type="password" name="password" placeholder="비밀번호 입력" required autofocus>
      <button type="submit">입장하기</button>
    </form>
    ${isError ? '<div class="error">비밀번호가 일치하지 않습니다.</div>' : ''}
  </div>
</body>
</html>`;
}
