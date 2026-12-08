export const config = {
  matcher: '/(.*)',
};

const MAX_ATTEMPTS = 3;      // 최대 허용 횟수 (3회)
const BLOCK_SECONDS = 86400; // 차단 유지 시간 (24시간)

export default async function middleware(req) {
  const password = process.env.SITE_PASSWORD;
  const cookieHeader = req.headers.get('cookie') || '';

  const getCookie = (name) => {
    const match = cookieHeader.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? match[2] : null;
  };

  if (getCookie('site_auth') === password) {
    return;
  }

  let failCount = parseInt(getCookie('fail_count') || '0', 10);
  if (failCount >= MAX_ATTEMPTS) {
    return new Response(getBlockedHtml(), {
      status: 403,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  if (req.method === 'POST') {
    const formData = await req.formData();
    const inputPw = formData.get('password');

    if (inputPw === password) {
      const headers = new Headers();
      headers.append('Location', req.url);
      headers.append('Set-Cookie', `site_auth=${password}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400`);
      headers.append('Set-Cookie', `fail_count=0; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`);

      return new Response(null, { status: 302, headers });
    }

    failCount += 1;
    const isBlocked = failCount >= MAX_ATTEMPTS;

    const headers = new Headers();
    headers.append('Content-Type', 'text/html; charset=utf-8');
    headers.append(
      'Set-Cookie',
      `fail_count=${failCount}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${BLOCK_SECONDS}`
    );

    if (isBlocked) {
      return new Response(getBlockedHtml(), { status: 403, headers });
    }

    return new Response(getLoginHtml(true, MAX_ATTEMPTS - failCount), {
      status: 401,
      headers,
    });
  }

  return new Response(getLoginHtml(false, MAX_ATTEMPTS - failCount), {
    status: 401,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

// 업그레이드된 로그인 화면 HTML
function getLoginHtml(isError, remaining) {
  return `
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>접근 제한</title>
  <link rel="stylesheet" as="style" crossorigin href="https://jsdelivr.net" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif; }
    body {
      min-height: 100vh; display: flex; justify-content: center; align-items: center;
      background-color: #050811; color: #f8fafc; overflow: hidden; position: relative;
    }
    /* 배경 은은한 오로라 빛 효과 */
    .bg-glow {
      position: absolute; width: 450px; height: 450px; border-radius: 50%;
      filter: blur(110px); opacity: 0.35; z-index: 0; pointer-events: none;
    }
    .glow-1 { background: #3b82f6; top: -100px; left: -100px; animation: float 8s ease-in-out infinite; }
    .glow-2 { background: #8b5cf6; bottom: -100px; right: -100px; animation: float 10s ease-in-out infinite reverse; }
    @keyframes float {
      0%, 100% { transform: translate(0, 0); }
      50% { transform: translate(30px, 20px); }
    }

    /* 유리 질감 카드 */
    .card {
      position: relative; z-index: 1;
      background: rgba(17, 24, 39, 0.65); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 24px;
      padding: 44px 36px; width: 90%; max-width: 390px; text-align: center;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1);
      ${isError ? 'animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;' : ''}
    }
    @keyframes shake {
      10%, 90% { transform: translate3d(-1px, 0, 0); }
      20%, 80% { transform: translate3d(2px, 0, 0); }
      30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
      40%, 60% { transform: translate3d(4px, 0, 0); }
    }

    /* 자물쇠 아이콘 배지 */
    .icon-box {
      width: 56px; height: 56px; margin: 0 auto 20px; border-radius: 16px;
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2));
      border: 1px solid rgba(255, 255, 255, 0.1);
      display: flex; justify-content: center; align-items: center; color: #60a5fa;
    }

    h2 { font-size: 1.45rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 8px; }
    p { font-size: 0.92rem; color: #94a3b8; margin-bottom: 28px; line-height: 1.5; }

    /* 입력창 래퍼 (눈 아이콘 포함) */
    .input-group { position: relative; width: 100%; }
    input {
      width: 100%; padding: 14px 44px 14px 16px; border-radius: 14px;
      border: 1px solid ${isError ? 'rgba(248, 113, 113, 0.6)' : 'rgba(255, 255, 255, 0.1)'};
      background: rgba(9, 13, 22, 0.8); color: #fff; font-size: 1rem;
      outline: none; transition: all 0.25s ease;
    }
    input::placeholder { color: #475569; }
    input:focus {
      border-color: #60a5fa; background: rgba(9, 13, 22, 1);
      box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
    }

    .toggle-pw {
      position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
      background: none; border: none; color: #64748b; cursor: pointer;
      display: flex; align-items: center; padding: 4px; transition: color 0.2s;
    }
    .toggle-pw:hover { color: #cbd5e1; }

    /* 입장 버튼 */
    .submit-btn {
      width: 100%; padding: 14px; margin-top: 16px; border: none; border-radius: 14px;
      background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
      color: #fff; font-size: 1rem; font-weight: 600; cursor: pointer;
      box-shadow: 0 10px 20px -5px rgba(59, 130, 246, 0.4);
      transition: all 0.25s ease;
    }
    .submit-btn:hover { transform: translateY(-1px); box-shadow: 0 14px 24px -5px rgba(59, 130, 246, 0.5); filter: brightness(1.08); }
    .submit-btn:active { transform: translateY(0); }

    /* 에러 배지 */
    .error-badge {
      display: inline-flex; align-items: center; gap: 6px;
      margin-top: 16px; padding: 8px 14px; border-radius: 10px;
      background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.25);
      color: #fca5a5; font-size: 0.85rem; font-weight: 500;
    }
  </style>
</head>
<body>
  <div class="bg-glow glow-1"></div>
  <div class="bg-glow glow-2"></div>

  <div class="card">
    <div class="icon-box">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
    </div>
    <h2>접근 제한 구역</h2>
    <p>이 페이지에 들어가려면 비밀번호가 필요합니다.</p>

    <form method="POST">
      <div class="input-group">
        <input type="password" id="pw" name="password" placeholder="비밀번호를 입력하세요" required autofocus>
        <button type="button" class="toggle-pw" onclick="togglePw()" title="비밀번호 보기">
          <svg id="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </button>
      </div>
      <button type="submit" class="submit-btn">입장하기</button>
    </form>

    ${isError ? `<div class="error-badge">⚠️ 비밀번호가 틀렸습니다 (남은 기회: ${remaining}회)</div>` : ''}
  </div>

  <script>
    function togglePw() {
      const input = document.getElementById('pw');
      const icon = document.getElementById('eye-icon');
      if (input.type === 'password') {
        input.type = 'text';
        icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
      } else {
        input.type = 'password';
        icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
      }
    }
  </script>
</body>
</html>`;
}

// 업그레이드된 3회 실패 차단 화면 HTML
function getBlockedHtml() {
  return `
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>접속 차단됨</title>
  <link rel="stylesheet" as="style" crossorigin href="https://jsdelivr.net" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif; }
    body {
      min-height: 100vh; display: flex; justify-content: center; align-items: center;
      background-color: #050811; color: #f8fafc; overflow: hidden; position: relative;
    }
    .bg-glow {
      position: absolute; width: 420px; height: 420px; border-radius: 50%;
      background: #ef4444; filter: blur(120px); opacity: 0.22; pointer-events: none;
    }
    .card {
      position: relative; z-index: 1;
      background: rgba(24, 15, 20, 0.75); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(248, 113, 113, 0.25); border-radius: 24px;
      padding: 44px 36px; width: 90%; max-width: 390px; text-align: center;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
    }
    .icon-box {
      width: 56px; height: 56px; margin: 0 auto 20px; border-radius: 16px;
      background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(248, 113, 113, 0.3);
      display: flex; justify-content: center; align-items: center; color: #f87171;
    }
    h2 { font-size: 1.45rem; font-weight: 700; color: #fca5a5; margin-bottom: 10px; }
    p { font-size: 0.92rem; color: #94a3b8; line-height: 1.6; }
  </style>
</head>
<body>
  <div class="bg-glow"></div>
  <div class="card">
접속이 차단되었습니다
비밀번호 입력 횟수(3회)를 초과하여
일시적으로 접근이 제한되었습니다.
`;
}