export const config = {
  matcher: '/(.*)',
};

const MAX_ATTEMPTS = 3;      // 최대 허용 횟수 (3회)
const BLOCK_SECONDS = 10800; // 차단 유지 시간 (3시간)
const ASSET_PASS_SECONDS = 1800; // 페이지 통과 후 css/js/이미지 등 부속 파일 허용 시간 (30분)
const REPORT_PASS_SECONDS = 21600; // 오답 기록 전송 허용 시간 (6시간)
const WRONG_TTL_SECONDS = 1209600;  // 기기별 오답 기록 보관 (14일)
const SUBJECT_ORDER = ['korean', 'social', 'math', 'science', 'english'];
const CIRCLE_NUMS = ['①', '②', '③', '④', '⑤'];

// ─────────────────────────────────────────────
// 기기 단위 차단 (시크릿 모드·쿠키 삭제로 우회 불가)
// 서버 쪽 저장소(Upstash Redis)에 "접속 기기 해시"별 실패 횟수와 차단 상태를 저장합니다.
// 환경변수: UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN
//           (Vercel Marketplace의 Upstash/KV를 연결하면 KV_REST_API_URL, KV_REST_API_TOKEN도 인식)
// 저장소가 없거나 오류가 나면 기존 쿠키 방식으로만 동작합니다.
// ─────────────────────────────────────────────
async function redisPipeline(commands) {
  const base = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!base || !token) return null;
  try {
    const res = await fetch(`${base}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(commands),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

// IP + 브라우저 정보(User-Agent)를 해시해서 기기 식별값으로 사용 (원본 IP는 저장하지 않음)
async function getDeviceKey(req, password) {
  const fwd = req.headers.get('x-forwarded-for') || '';
  const ip = req.headers.get('x-real-ip') || fwd.split(',')[0].trim() || 'unknown';
  const ua = req.headers.get('user-agent') || 'unknown';
  return sha256Hex(`device:${ip}|${ua}|${password}`);
}

async function getServerState(deviceKey) {
  const out = await redisPipeline([
    ['GET', `pw:fail:${deviceKey}`],
    ['TTL', `pw:block:${deviceKey}`],
    ['GET', `pw:reset:${deviceKey}`],
    ['GET', 'pw:reset:all'],
  ]);
  if (!out || out.length < 4) return null;
  const fails = parseInt(out[0]?.result ?? '0', 10) || 0;
  const ttl = Number(out[1]?.result ?? -2);
  const resetAt = Math.max(parseInt(out[2]?.result ?? '0', 10) || 0, parseInt(out[3]?.result ?? '0', 10) || 0);
  return { failCount: fails, blockedRemaining: ttl > 0 ? ttl : 0, resetAt };
}

// ─────────────────────────────────────────────
// 관리자(/admin) · 점검 모드
// 환경변수: ADMIN_PASSWORD (필수), MAINTENANCE_MODE (on/off, 저장소 없이 쓰는 점검 스위치)
// 저장소(Redis)가 연결되어 있으면 /admin 에서 점검 모드 켜기·끄기, 기기별 오답 횟수 확인, 차단 해제가 가능합니다.
// ─────────────────────────────────────────────
const ADMIN_SESSION_SECONDS = 3600; // 관리자 로그인 유지 1시간
const ADMIN_MAX_FAILS = 5;          // 관리자 비밀번호 5회 오류
const ADMIN_BLOCK_SECONDS = 900;    // 15분 잠금

function hasRedis() {
  return !!((process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL) &&
            (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN));
}

function esc(v) {
  return String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

async function hmacHex(secret, text) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(text));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function makeAdminSession(secret) {
  const exp = Math.floor(Date.now() / 1000) + ADMIN_SESSION_SECONDS;
  return `${exp}.${await hmacHex(secret, `admin:${exp}`)}`;
}

async function verifyAdminSession(token, secret) {
  const [exp, sig] = String(token || '').split('.');
  if (!exp || !sig || Number(exp) < Math.floor(Date.now() / 1000)) return false;
  return safeEqual(sig, await hmacHex(secret, `admin:${exp}`));
}

// 점검 모드 여부: 저장소 값이 있으면 그 값, 없으면 환경변수 MAINTENANCE_MODE
async function isMaintenance() {
  const out = await redisPipeline([['GET', 'site:maintenance']]);
  const v = out?.[0]?.result;
  if (v === '1') return true;
  if (v === '0') return false;
  return ['on', '1', 'true'].includes(String(process.env.MAINTENANCE_MODE || '').toLowerCase());
}

async function scanKeys(pattern) {
  let cursor = '0';
  const keys = [];
  for (let i = 0; i < 10; i++) {
    const out = await redisPipeline([['SCAN', cursor, 'MATCH', pattern, 'COUNT', '100']]);
    const r = out?.[0]?.result;
    if (!r) break;
    cursor = String(r[0]);
    keys.push(...r[1]);
    if (cursor === '0' || keys.length >= 200) break;
  }
  return keys;
}

// 접속 기기 설명 (IP 일부 마스킹 + 브라우저 정보 앞부분)
function describeClient(req) {
  const fwd = req.headers.get('x-forwarded-for') || '';
  const ip = req.headers.get('x-real-ip') || fwd.split(',')[0].trim() || 'unknown';
  const masked = ip.includes('.') ? ip.split('.').slice(0, 2).join('.') + '.*.*' : ip.split(':').slice(0, 3).join(':') + ':*';
  const ua = (req.headers.get('user-agent') || 'unknown').slice(0, 70);
  return `${masked} | ${ua} | ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`;
}

async function getAdminState() {
  const redisOn = hasRedis();
  const state = { redisOn, maintenance: await isMaintenance(), devices: [], totalFails: null, wrongDevices: [] };
  if (!redisOn) return state;

  const waKeys = await scanKeys('wa:*');
  if (waKeys.length) {
    const waOut = await redisPipeline(waKeys.map((k) => ['HGETALL', k]));
    waKeys.forEach((k, i) => {
      const arr = waOut?.[i]?.result;
      if (!Array.isArray(arr)) return;
      let meta = '';
      const items = [];
      for (let j = 0; j + 1 < arr.length; j += 2) {
        if (arr[j] === '__meta') { meta = arr[j + 1]; continue; }
        try { items.push({ key: arr[j], ...JSON.parse(arr[j + 1]) }); } catch {}
      }
      if (!items.length) return;
      const subjects = {};
      items.forEach((it) => {
        const sid = String(it.key).split(':')[0];
        (subjects[sid] = subjects[sid] || { id: sid, name: it.n || sid, items: [] }).items.push(it);
      });
      const list = Object.values(subjects).sort((a, b) => {
        const ia = SUBJECT_ORDER.indexOf(a.id), ib = SUBJECT_ORDER.indexOf(b.id);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      });
      list.forEach((s) => s.items.sort((a, b) => (parseInt(a.i, 10) || 0) - (parseInt(b.i, 10) || 0)));
      state.wrongDevices.push({ id: k.split(':').pop(), meta, total: items.length, subjects: list });
    });
    state.wrongDevices.sort((a, b) => b.total - a.total);
  }

  const failKeys = await scanKeys('pw:fail:*');
  const blockKeys = await scanKeys('pw:block:*');
  const ids = Array.from(new Set([...failKeys, ...blockKeys].map((k) => k.split(':').pop())));
  const cmds = [['GET', 'pw:stat:total_fail']];
  ids.forEach((id) => cmds.push(['GET', `pw:fail:${id}`], ['TTL', `pw:block:${id}`], ['GET', `pw:meta:${id}`]));
  const out = await redisPipeline(cmds);
  if (out) {
    state.totalFails = parseInt(out[0]?.result ?? '0', 10) || 0;
    ids.forEach((id, i) => {
      const base = 1 + i * 3;
      const ttl = Number(out[base + 1]?.result ?? -2);
      state.devices.push({
        id,
        fails: parseInt(out[base]?.result ?? '0', 10) || 0,
        blockedRemaining: ttl > 0 ? ttl : 0,
        meta: out[base + 2]?.result || '',
      });
    });
    state.devices.sort((a, b) => (b.blockedRemaining > 0) - (a.blockedRemaining > 0) || b.fails - a.fails);
  }
  return state;
}

function htmlResponse(body, status = 200, extraHeaders) {
  const headers = new Headers({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  if (extraHeaders) for (const [k, v] of extraHeaders) headers.append(k, v);
  return new Response(body, { status, headers });
}

async function handleAdmin(req, isHttps, cookies) {
  const adminPw = process.env.ADMIN_PASSWORD;
  if (!adminPw) {
    return htmlResponse(getAdminShell('관리자', '<p class="muted">ADMIN_PASSWORD 환경변수가 설정되지 않았습니다.<br>Vercel 환경변수에 ADMIN_PASSWORD를 추가하고 다시 배포해 주세요.</p>'), 500);
  }

  const authed = await verifyAdminSession(cookies.get('admin_session'), adminPw);
  const redirect = (extra = []) => {
    const headers = new Headers({ Location: '/admin' });
    extra.forEach((c) => headers.append('Set-Cookie', c));
    return new Response(null, { status: 303, headers });
  };

  if (req.method === 'POST') {
    let form;
    try { form = await req.formData(); } catch { form = new FormData(); }
    const action = String(form.get('action') || '');

    if (action === 'login') {
      const deviceKey = await getDeviceKey(req, `${adminPw}:admin`);
      const out = await redisPipeline([['GET', `adm:fail:${deviceKey}`]]);
      const fails = Math.max(parseInt(out?.[0]?.result ?? '0', 10) || 0, parseInt(cookies.get('adm_fail') || '0', 10) || 0);
      if (fails >= ADMIN_MAX_FAILS) {
        return htmlResponse(getAdminShell('관리자', '<p class="muted">로그인 시도가 너무 많습니다. 15분 뒤 다시 시도해 주세요.</p>'), 429);
      }
      const input = String(form.get('password') || '');
      if (safeEqual(await sha256Hex(input), await sha256Hex(adminPw))) {
        await redisPipeline([['DEL', `adm:fail:${deviceKey}`]]);
        return redirect([
          buildCookie('admin_session', await makeAdminSession(adminPw), ADMIN_SESSION_SECONDS, isHttps),
          buildCookie('adm_fail', '0', 0, isHttps),
        ]);
      }
      await redisPipeline([['INCR', `adm:fail:${deviceKey}`], ['EXPIRE', `adm:fail:${deviceKey}`, String(ADMIN_BLOCK_SECONDS)]]);
      return htmlResponse(getAdminLoginHtml(`비밀번호가 맞지 않습니다. (${fails + 1}/${ADMIN_MAX_FAILS})`), 401,
        [['Set-Cookie', buildCookie('adm_fail', String(fails + 1), ADMIN_BLOCK_SECONDS, isHttps)]]);
    }

    if (!authed) return htmlResponse(getAdminLoginHtml(''), 401);

    if (action === 'logout') return redirect([buildCookie('admin_session', '', 0, isHttps)]);
    if (action === 'maintenance_on') await redisPipeline([['SET', 'site:maintenance', '1']]);
    if (action === 'maintenance_off') await redisPipeline([['SET', 'site:maintenance', '0']]);
    if (action === 'unblock') {
      const id = String(form.get('id') || '').replace(/[^a-f0-9]/gi, '');
      if (id) {
        await redisPipeline([
          ['DEL', `pw:fail:${id}`], ['DEL', `pw:block:${id}`], ['DEL', `pw:meta:${id}`],
          ['SET', `pw:reset:${id}`, String(Math.floor(Date.now() / 1000)), 'EX', String(BLOCK_SECONDS + 60)],
        ]);
      }
    }
    if (action === 'wa_clear') {
      const id = String(form.get('id') || '').replace(/[^a-f0-9]/gi, '');
      if (id) await redisPipeline([['DEL', `wa:${id}`]]);
    }
    if (action === 'wa_clear_all') {
      const keys = await scanKeys('wa:*');
      if (keys.length) await redisPipeline(keys.map((k) => ['DEL', k]));
    }
    if (action === 'reset_all') {
      const keys = [...(await scanKeys('pw:fail:*')), ...(await scanKeys('pw:block:*')), ...(await scanKeys('pw:meta:*'))];
      if (keys.length) await redisPipeline(keys.map((k) => ['DEL', k]));
      await redisPipeline([
        ['SET', 'pw:stat:total_fail', '0'],
        ['SET', 'pw:reset:all', String(Math.floor(Date.now() / 1000)), 'EX', String(BLOCK_SECONDS + 60)],
      ]);
    }
    return redirect();
  }

  if (!authed) return htmlResponse(getAdminLoginHtml(''), 401);
  return htmlResponse(getAdminDashboardHtml(await getAdminState()));
}

async function handleReport(req, password, cookies) {
  const reportToken = await sha256Hex(`report:${password}`);
  if (cookies.get('report_pass') !== reportToken) return new Response(null, { status: 403 });
  if (!hasRedis()) return new Response(null, { status: 204 });

  let body;
  try {
    const txt = await req.text();
    if (txt.length > 60000) return new Response(null, { status: 413 });
    body = JSON.parse(txt);
  } catch {
    return new Response(null, { status: 400 });
  }

  const subj = String(body.subject || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 20);
  if (!subj) return new Response(null, { status: 400 });
  const name = String(body.name || subj).slice(0, 20);
  const cleanId = (v) => String(v ?? '').replace(/[^\w-]/g, '').slice(0, 12);
  const now = Math.floor(Date.now() / 1000);
  const key = `wa:${await getDeviceKey(req, password)}`;

  const wrong = Array.isArray(body.wrong) ? body.wrong.slice(0, 200) : [];
  const correct = Array.isArray(body.correct) ? body.correct.slice(0, 200) : [];

  const hset = [];
  wrong.forEach((w) => {
    const id = cleanId(w?.id);
    if (!id) return;
    hset.push(`${subj}:${id}`, JSON.stringify({
      n: name,
      i: id,
      y: w.type === 'essay' ? 'essay' : 'choice',
      t: String(w.text || '').slice(0, 120),
      u: Number.isInteger(w.u) ? w.u : null,
      a: Number.isInteger(w.a) ? w.a : null,
      g: String(w.tag || '').slice(0, 12),
      ts: now,
    }));
  });
  const del = correct.map((id) => cleanId(id)).filter(Boolean).map((id) => `${subj}:${id}`);

  const cmds = [];
  if (hset.length) cmds.push(['HSET', key, ...hset]);
  if (del.length) cmds.push(['HDEL', key, ...del]);
  cmds.push(['HSET', key, '__meta', describeClient(req)], ['EXPIRE', key, String(WRONG_TTL_SECONDS)]);
  await redisPipeline(cmds);
  return new Response(null, { status: 204 });
}

// 주소창 이동·새로고침·iframe 처럼 '페이지' 자체를 요청하는지 판별
function isPageRequest(req) {
  const dest = req.headers.get('sec-fetch-dest');
  if (dest) {
    return ['document', 'iframe', 'frame', 'embed', 'object'].includes(dest);
  }
  // 오래된 브라우저 대비: Accept에 text/html이 있으면 페이지로 간주
  return (req.headers.get('accept') || '').includes('text/html');
}

async function sha256Hex(text) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function getCookieMap(cookieHeader) {
  const map = new Map();
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    map.set(key, decodeURIComponent(val));
  }
  return map;
}

function buildCookie(name, value, maxAge, isHttps) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAge}`,
  ];
  if (isHttps) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

export default async function middleware(req) {
  const password = process.env.SITE_PASSWORD;
  if (!password) {
    return new Response('SITE_PASSWORD 환경변수가 설정되지 않았습니다.', {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const url = new URL(req.url);
  const isHttps = url.protocol === 'https:';
  const cookies = getCookieMap(req.headers.get('cookie') || '');
  // 관리자 페이지 (/admin)
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/admin') return handleAdmin(req, isHttps, cookies);
  if (pathname === '/__report' && req.method === 'POST') return handleReport(req, password, cookies);

  const oneTimeToken = await sha256Hex(`once:${password}`);
  const assetToken = await sha256Hex(`asset:${password}`);

  const nowSec = Math.floor(Date.now() / 1000);
  const isPage = req.method === 'GET' && isPageRequest(req);
  const isPost = req.method === 'POST';

  // 부속 파일(css/js/이미지) 요청: 방금 통과한 페이지가 발급한 쿠키가 있을 때만 허용
  if (!isPage && !isPost && (req.method === 'GET' || req.method === 'HEAD')) {
    if (cookies.get('asset_pass') === assetToken) {
      return new Response(null, { status: 200, headers: { 'x-middleware-next': '1' } });
    }
  }

  // 점검 모드: 켜져 있으면 모든 방문자에게 점검 중 화면을 보여 줍니다 (/admin 제외)
  if ((isPage || isPost) && (await isMaintenance())) {
    return htmlResponse(getMaintenanceHtml(), 503, [['Retry-After', '300']]);
  }

  // 기기 단위 상태 조회 (쿠키를 지우거나 시크릿 모드를 써도 유지됨)
  const deviceKey = await getDeviceKey(req, password);
  const server = await getServerState(deviceKey); // 저장소 미설정/오류 시 null

  let blockedUntil = parseInt(cookies.get('blocked_until') || '0', 10);
  let failCount = parseInt(cookies.get('fail_count') || '0', 10);
  const failAt = parseInt(cookies.get('fail_at') || '0', 10);

  // 관리자가 해제한 뒤에는, 해제 이전에 발급된 차단·오답 쿠키를 무시하고 삭제
  let staleCookies = false;
  if (server && server.resetAt > 0 && failAt <= server.resetAt && (blockedUntil > 0 || failCount > 0)) {
    blockedUntil = 0;
    failCount = 0;
    staleCookies = true;
  }
  const clearStale = (h) => {
    if (!staleCookies) return;
    ['blocked_until', 'fail_count', 'fail_at'].forEach((n) => h.append('Set-Cookie', buildCookie(n, '', 0, isHttps)));
  };

  // 쿠키 기준 차단 시간이 지났다면 초기화
  if (blockedUntil > 0 && nowSec >= blockedUntil) {
    blockedUntil = 0;
    failCount = 0;
  }

  // 서버 기록과 쿠키 기록 중 더 불리한 쪽을 적용
  if (server) {
    failCount = Math.max(failCount, server.failCount);
    if (server.blockedRemaining > 0) {
      blockedUntil = Math.max(blockedUntil, nowSec + server.blockedRemaining);
    }
  }

  // 1. 차단 상태 확인
  if (blockedUntil > nowSec || failCount >= MAX_ATTEMPTS) {
    const remainingSec = Math.max(1, (blockedUntil || nowSec + BLOCK_SECONDS) - nowSec);
    const headers = new Headers();
    headers.set('Content-Type', 'text/html; charset=utf-8');
    headers.set('Cache-Control', 'no-store');
    if (!blockedUntil) {
      blockedUntil = nowSec + BLOCK_SECONDS;
      await redisPipeline([['SET', `pw:block:${deviceKey}`, '1', 'EX', String(BLOCK_SECONDS)]]);
    }
    headers.append('Set-Cookie', buildCookie('blocked_until', String(blockedUntil), remainingSec, isHttps));
    headers.append('Set-Cookie', buildCookie('fail_at', String(nowSec), remainingSec, isHttps));
    return new Response(getBlockedHtml(remainingSec), { status: 403, headers });
  }

  // 2. 비밀번호를 방금 맞힌 직후의 '페이지' 요청 1번만 통과
  //    - 통행권(site_once)은 이 요청에서 바로 폐기되므로 새로고침하면 다시 비밀번호를 묻습니다.
  //    - css/js/이미지는 짧은 부속 파일 쿠키(asset_pass)로 불러옵니다.
  if (isPage && cookies.get('site_once') === oneTimeToken) {
    const response = new Response(null, {
      status: 200,
      headers: {
        'x-middleware-next': '1',
        'Cache-Control': 'no-store',
      },
    });
    response.headers.append('Set-Cookie', buildCookie('site_once', '', 0, isHttps));
    response.headers.append('Set-Cookie', buildCookie('asset_pass', assetToken, ASSET_PASS_SECONDS, isHttps));
    response.headers.append('Set-Cookie', buildCookie('report_pass', await sha256Hex(`report:${password}`), REPORT_PASS_SECONDS, isHttps));
    clearStale(response.headers);
    return response;
  }

  // 3. 비밀번호 제출(POST) 처리
  if (isPost) {
    let inputPw = '';
    try {
      const formData = await req.formData();
      inputPw = String(formData.get('password') ?? '');
    } catch {
      inputPw = '';
    }

    if (inputPw === password) {
      await redisPipeline([['DEL', `pw:fail:${deviceKey}`]]);
      const headers = new Headers();
      headers.set('Location', req.url);
      // 5초 동안만 유효한 1회용 통행권 발급 후 GET으로 리다이렉트 (새로고침 시 양식 재전송 방지)
      headers.append('Set-Cookie', buildCookie('site_once', oneTimeToken, 5, isHttps));
      headers.append('Set-Cookie', buildCookie('fail_count', '0', 0, isHttps));
      headers.append('Set-Cookie', buildCookie('blocked_until', '0', 0, isHttps));
      headers.append('Set-Cookie', buildCookie('fail_at', '0', 0, isHttps));
      return new Response(null, { status: 303, headers });
    }

    // 오답 처리: 서버에 기기별 실패 횟수 누적
    failCount += 1;
    const counted = await redisPipeline([
      ['INCR', `pw:fail:${deviceKey}`],
      ['EXPIRE', `pw:fail:${deviceKey}`, String(BLOCK_SECONDS)],
      ['INCR', 'pw:stat:total_fail'],
      ['SET', `pw:meta:${deviceKey}`, describeClient(req), 'EX', String(BLOCK_SECONDS)],
    ]);
    const serverCount = Number(counted?.[0]?.result ?? 0);
    if (serverCount > failCount) failCount = serverCount;

    const isNowBlocked = failCount >= MAX_ATTEMPTS;
    const headers = new Headers();
    headers.set('Content-Type', 'text/html; charset=utf-8');
    headers.set('Cache-Control', 'no-store');
    clearStale(headers);
    headers.append('Set-Cookie', buildCookie('fail_count', String(failCount), BLOCK_SECONDS, isHttps));
    headers.append('Set-Cookie', buildCookie('fail_at', String(nowSec), BLOCK_SECONDS, isHttps));

    if (isNowBlocked) {
      await redisPipeline([['SET', `pw:block:${deviceKey}`, '1', 'EX', String(BLOCK_SECONDS)]]);
      const newBlockedUntil = nowSec + BLOCK_SECONDS;
      headers.append('Set-Cookie', buildCookie('blocked_until', String(newBlockedUntil), BLOCK_SECONDS, isHttps));
      return new Response(getBlockedHtml(BLOCK_SECONDS), { status: 403, headers });
    }

    return new Response(getLoginHtml(true, MAX_ATTEMPTS - failCount), { status: 401, headers });
  }

  // 4. 기본 상태: 비밀번호 입력 화면 표시
  const loginHeaders = new Headers({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  clearStale(loginHeaders);
  return new Response(getLoginHtml(false, MAX_ATTEMPTS - failCount), { status: 401, headers: loginHeaders });
}

function getLoginHtml(isError, remaining) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>접근 제한 · Protected Area</title>
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    }

    body {
      min-height: 100dvh;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #050811;
      color: #f8fafc;
      overflow: hidden;
      position: relative;
      padding: 20px;
    }

    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
      background-size: 36px 36px;
      mask-image: radial-gradient(circle at center, black 35%, transparent 85%);
      pointer-events: none;
      z-index: 0;
    }

    .bg-glow {
      position: fixed;
      width: 460px;
      height: 460px;
      border-radius: 50%;
      filter: blur(120px);
      opacity: 0.34;
      pointer-events: none;
      z-index: 0;
    }

    .glow-1 {
      background: #3b82f6;
      top: -120px;
      left: -120px;
      animation: floatA 9s ease-in-out infinite;
    }

    .glow-2 {
      background: #8b5cf6;
      bottom: -130px;
      right: -120px;
      animation: floatB 11s ease-in-out infinite;
    }

    @keyframes floatA {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(36px, 24px) scale(1.06); }
    }

    @keyframes floatB {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(-32px, -24px) scale(1.05); }
    }

    .card {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 400px;
      background: rgba(15, 23, 42, 0.72);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border: 1px solid rgba(255, 255, 255, 0.09);
      border-radius: 26px;
      padding: 40px 32px 32px;
      text-align: center;
      box-shadow:
        0 28px 60px -15px rgba(0, 0, 0, 0.75),
        inset 0 1px 0 rgba(255, 255, 255, 0.12);
      ${isError ? 'animation: shake 0.42s cubic-bezier(.36,.07,.19,.97) both;' : ''}
    }

    @keyframes shake {
      10%, 90% { transform: translate3d(-1px, 0, 0); }
      20%, 80% { transform: translate3d(3px, 0, 0); }
      30%, 50%, 70% { transform: translate3d(-5px, 0, 0); }
      40%, 60% { transform: translate3d(5px, 0, 0); }
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      color: #93c5fd;
      background: rgba(59, 130, 246, 0.12);
      border: 1px solid rgba(96, 165, 250, 0.24);
      margin-bottom: 18px;
    }

    .status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #60a5fa;
      box-shadow: 0 0 8px #60a5fa;
    }

    .icon-box {
      width: 60px;
      height: 60px;
      margin: 0 auto 18px;
      border-radius: 18px;
      background: linear-gradient(145deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.18));
      border: 1px solid rgba(255, 255, 255, 0.12);
      display: flex;
      justify-content: center;
      align-items: center;
      color: #7dd3fc;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15);
    }

    h2 {
      font-size: 1.48rem;
      font-weight: 700;
      letter-spacing: -0.025em;
      margin-bottom: 8px;
      color: #f8fafc;
    }

    .desc {
      font-size: 0.92rem;
      color: #94a3b8;
      margin-bottom: 26px;
      line-height: 1.55;
    }

    .input-group {
      position: relative;
      width: 100%;
    }

    input[type="password"],
    input[type="text"] {
      width: 100%;
      padding: 15px 46px 15px 16px;
      border-radius: 15px;
      border: 1px solid ${isError ? 'rgba(248, 113, 113, 0.65)' : 'rgba(255, 255, 255, 0.11)'};
      background: rgba(8, 12, 22, 0.85);
      color: #ffffff;
      font-size: 1rem;
      letter-spacing: 0.04em;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
    }

    input::placeholder {
      color: #475569;
      letter-spacing: normal;
    }

    input:focus {
      border-color: #60a5fa;
      background: rgba(8, 12, 22, 1);
      box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.16);
    }

    .toggle-pw {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      color: #64748b;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6px;
      border-radius: 8px;
      transition: color 0.2s ease, background 0.2s ease;
    }

    .toggle-pw:hover {
      color: #e2e8f0;
      background: rgba(255, 255, 255, 0.06);
    }

    .caps-hint {
      display: none;
      margin-top: 8px;
      text-align: left;
      font-size: 0.78rem;
      color: #fbbf24;
      padding-left: 4px;
    }

    .caps-hint.active {
      display: block;
    }

    .submit-btn {
      width: 100%;
      padding: 15px;
      margin-top: 16px;
      border: none;
      border-radius: 15px;
      background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
      color: #ffffff;
      font-size: 1rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      cursor: pointer;
      box-shadow: 0 12px 24px -6px rgba(59, 130, 246, 0.45);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 16px 28px -6px rgba(59, 130, 246, 0.55);
      filter: brightness(1.07);
    }

    .submit-btn:active:not(:disabled) {
      transform: translateY(0);
    }

    .submit-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .error-box {
      margin-top: 16px;
      padding: 10px 14px;
      border-radius: 12px;
      background: rgba(239, 68, 68, 0.12);
      border: 1px solid rgba(248, 113, 113, 0.28);
      color: #fca5a5;
      font-size: 0.85rem;
      font-weight: 500;
      line-height: 1.4;
    }

    .attempts-row {
      margin-top: 22px;
      padding-top: 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.78rem;
      color: #64748b;
    }

    .dots {
      display: flex;
      gap: 6px;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.25);
    }

    .dot.used {
      background: #f87171;
      box-shadow: 0 0 8px rgba(248, 113, 113, 0.5);
    }
  </style>
</head>
<body>
  <div class="bg-glow glow-1"></div>
  <div class="bg-glow glow-2"></div>

  <main class="card">
    <div class="status-pill">
      <span class="status-dot"></span>
      PRIVATE ACCESS
    </div>

    <div class="icon-box" aria-hidden="true">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
    </div>

    <h2>접근 제한 구역</h2>
    <p class="desc">비공개 사이트입니다.<br />특정 학생 이외에 입장할 수 없으니<br /> 비밀번호를 입력해주세요.</p>

    <form id="login-form" method="POST" autocomplete="off">
      <div class="input-group">
        <input
          type="password"
          id="pw"
          name="password"
          placeholder="비밀번호 입력"
          required
          autofocus
        />
        <button type="button" class="toggle-pw" id="toggle-btn" onclick="togglePw()" aria-label="비밀번호 표시 전환">
          <svg id="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </button>
      </div>
      <div id="caps-hint" class="caps-hint">Caps Lock이 켜져 있습니다.</div>
      <button type="submit" id="submit-btn" class="submit-btn">입장하기</button>
    </form>

    ${isError ? `
      <div class="error-box" role="alert">
        비밀번호가 일치하지 않습니다. (남은 시도: <strong>${remaining}회</strong>)
      </div>
    ` : ''}

    <div class="attempts-row">
      <span>3회 오류 시 3시간 차단</span>
      <div class="dots" aria-label="오류 횟수 표시">
        ${[0, 1, 2].map((idx) => `<span class="dot ${idx < (3 - remaining) ? 'used' : ''}"></span>`).join('')}
      </div>
    </div>
  </main>

  <script>
    const pwInput = document.getElementById('pw');
    const capsHint = document.getElementById('caps-hint');
    const form = document.getElementById('login-form');
    const submitBtn = document.getElementById('submit-btn');

    function togglePw() {
      const icon = document.getElementById('eye-icon');
      const isHidden = pwInput.type === 'password';
      pwInput.type = isHidden ? 'text' : 'password';
      icon.innerHTML = isHidden
        ? '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>'
        : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
    }

    function checkCapsLock(e) {
      if (typeof e.getModifierState === 'function') {
        capsHint.classList.toggle('active', e.getModifierState('CapsLock'));
      }
    }

    pwInput.addEventListener('keyup', checkCapsLock);
    pwInput.addEventListener('keydown', checkCapsLock);

    form.addEventListener('submit', () => {
      submitBtn.disabled = true;
      submitBtn.textContent = '확인 중...';
    });
  </script>
</body>
</html>`;
}

function getBlockedHtml(remainingSec) {
  const hours = Math.floor(remainingSec / 3600);
  const minutes = Math.floor((remainingSec % 3600) / 60);
  const timeText = hours > 0
    ? `${hours}시간 ${minutes}분`
    : `${Math.max(1, minutes)}분`;

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>접속 차단됨 · Access Locked</title>
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
    }

    body {
      min-height: 100dvh;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #050811;
      color: #f8fafc;
      overflow: hidden;
      position: relative;
      padding: 20px;
    }

    .bg-glow {
      position: fixed;
      width: 440px;
      height: 440px;
      border-radius: 50%;
      background: #ef4444;
      filter: blur(130px);
      opacity: 0.24;
      pointer-events: none;
      z-index: 0;
    }

    .card {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 400px;
      background: rgba(24, 14, 20, 0.78);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border: 1px solid rgba(248, 113, 113, 0.28);
      border-radius: 26px;
      padding: 40px 32px 32px;
      text-align: center;
      box-shadow:
        0 28px 60px -15px rgba(0, 0, 0, 0.8),
        inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }

    .lock-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      color: #fca5a5;
      background: rgba(239, 68, 68, 0.14);
      border: 1px solid rgba(248, 113, 113, 0.3);
      margin-bottom: 18px;
    }

    .icon-box {
      width: 60px;
      height: 60px;
      margin: 0 auto 18px;
      border-radius: 18px;
      background: rgba(239, 68, 68, 0.16);
      border: 1px solid rgba(248, 113, 113, 0.32);
      display: flex;
      justify-content: center;
      align-items: center;
      color: #f87171;
    }

    h2 {
      font-size: 1.48rem;
      font-weight: 700;
      letter-spacing: -0.025em;
      color: #fecaca;
      margin-bottom: 10px;
    }

    p {
      font-size: 0.92rem;
      color: #94a3b8;
      line-height: 1.6;
    }

    .timer-box {
      margin-top: 22px;
      padding: 14px 16px;
      border-radius: 14px;
      background: rgba(10, 12, 20, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.07);
      font-size: 0.86rem;
      color: #cbd5e1;
    }

    .timer-box strong {
      color: #fca5a5;
      font-weight: 700;
    }
  </style>
</head>
<body>
  <div class="bg-glow"></div>

  <main class="card">
    <div class="lock-badge">LOCKED · 403</div>
    <div class="icon-box" aria-hidden="true">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22s8-4 8-10V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7c0 6 8 10 8 10z"></path>
        <line x1="9" y1="9" x2="15" y2="15"></line>
        <line x1="15" y1="9" x2="9" y2="15"></line>
      </svg>
    </div>
    <h2>접속이 차단되었습니다</h2>
    <p>
      비밀번호 입력 허용 횟수(3회)를 초과하여<br />
      비정상적인 접속으로 간주하여 일시적으로 접근이 제한되었습니다.
    </p>
    <div class="timer-box">
      해제까지 남은 시간: <strong>약 ${timeText}</strong>
    </div>
  </main>
</body>
</html>`;
}

function getAdminShell(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex" />
  <title>${esc(title)} · 고촌중 기말 대비</title>
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Pretendard', -apple-system, system-ui, sans-serif; }
    body { background: #0b1020; color: #e5e9f2; min-height: 100dvh; padding: 24px 16px 48px; }
    .wrap { max-width: 860px; margin: 0 auto; }
    h1 { font-size: 1.35rem; font-weight: 800; letter-spacing: -0.02em; }
    h2 { font-size: 1rem; font-weight: 700; margin-bottom: 10px; }
    .top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 18px; }
    .card { background: #131a2e; border: 1px solid #222c47; border-radius: 14px; padding: 18px 20px; margin-bottom: 14px; }
    .muted { color: #8b97b3; font-size: 0.88rem; line-height: 1.6; }
    .row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .pill { display: inline-block; padding: 4px 11px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; }
    .pill.on { background: #3b1d24; color: #fca5a5; border: 1px solid #7f2d3a; }
    .pill.off { background: #11301f; color: #86efac; border: 1px solid #1f6b3e; }
    .pill.blocked { background: #3b1d24; color: #fca5a5; }
    .pill.warn { background: #3a2f12; color: #fcd34d; }
    button, input[type=password] { font: inherit; border-radius: 9px; }
    button { border: 1px solid #2c3858; background: #1a2340; color: #e5e9f2; padding: 8px 14px; cursor: pointer; font-weight: 600; font-size: 0.86rem; }
    button:hover:not(:disabled) { background: #222d52; }
    button:disabled { opacity: 0.45; cursor: not-allowed; }
    button.primary { background: #2f5bd6; border-color: #2f5bd6; }
    button.danger { background: #8f2236; border-color: #8f2236; }
    input[type=password] { width: 100%; padding: 12px 14px; background: #0b1020; border: 1px solid #2c3858; color: #fff; margin-bottom: 12px; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 14px; }
    .stat { background: #0f1527; border: 1px solid #222c47; border-radius: 11px; padding: 12px 14px; }
    .stat b { display: block; font-size: 1.5rem; font-variant-numeric: tabular-nums; }
    .stat span { font-size: 0.78rem; color: #8b97b3; }
    table { width: 100%; border-collapse: collapse; font-size: 0.84rem; }
    th, td { text-align: left; padding: 9px 8px; border-bottom: 1px solid #1d2742; vertical-align: top; }
    th { color: #8b97b3; font-weight: 600; font-size: 0.76rem; }
    code { font-family: ui-monospace, monospace; font-size: 0.8rem; color: #93c5fd; }
    .meta { color: #8b97b3; font-size: 0.78rem; word-break: break-all; }
    .err { color: #fca5a5; margin-bottom: 10px; font-size: 0.86rem; }
    form { display: inline; }
    details { border-top: 1px solid #1d2742; padding: 8px 0; }
    details > summary { cursor: pointer; font-weight: 600; font-size: 0.88rem; list-style-position: inside; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 4px; }
    .chip { padding: 3px 10px; border-radius: 999px; background: #1a2340; border: 1px solid #2c3858; font-size: 0.78rem; font-weight: 600; }
    .chip b { color: #fca5a5; margin-left: 4px; }
    ul.wq { list-style: none; margin: 8px 0 4px; }
    ul.wq li { padding: 7px 0; border-bottom: 1px dashed #1d2742; font-size: 0.82rem; line-height: 1.5; }
    ul.wq .qn { color: #93c5fd; font-weight: 700; margin-right: 6px; }
    ul.wq .ans { color: #8b97b3; font-size: 0.76rem; display: block; }
    .dev { border: 1px solid #222c47; border-radius: 11px; padding: 12px 14px; margin-top: 10px; background: #0f1527; }
  </style>
</head>
<body><div class="wrap">${bodyHtml}</div></body>
</html>`;
}

function getAdminLoginHtml(errorMsg) {
  return getAdminShell('관리자 로그인', `
    <div class="card" style="max-width:380px;margin:12vh auto 0;">
      <h1 style="margin-bottom:6px;">관리자</h1>
      <p class="muted" style="margin-bottom:16px;">관리자 비밀번호를 입력해 주세요.</p>
      ${errorMsg ? `<div class="err" role="alert">${esc(errorMsg)}</div>` : ''}
      <form method="POST" action="/admin" style="display:block;">
        <input type="hidden" name="action" value="login" />
        <input type="password" name="password" placeholder="관리자 비밀번호" autofocus required />
        <button class="primary" style="width:100%;" type="submit">로그인</button>
      </form>
    </div>`);
}

function getAdminDashboardHtml(st) {
  const blockedCount = st.devices.filter((d) => d.blockedRemaining > 0).length;
  const fmt = (sec) => (sec >= 3600 ? `${Math.floor(sec / 3600)}시간 ${Math.floor((sec % 3600) / 60)}분` : `${Math.max(1, Math.floor(sec / 60))}분`);

  const maintenanceCard = `
    <div class="card">
      <div class="row">
        <div>
          <h2>점검 모드 <span class="pill ${st.maintenance ? 'on' : 'off'}">${st.maintenance ? '점검 중 (ON)' : '정상 운영 (OFF)'}</span></h2>
          <p class="muted">켜면 모든 방문자에게 '점검 중' 화면이 표시됩니다. 이 /admin 페이지는 점검 중에도 열립니다.</p>
        </div>
        <div>
          <form method="POST" action="/admin"><input type="hidden" name="action" value="maintenance_on" /><button class="danger" ${st.redisOn && !st.maintenance ? '' : 'disabled'}>켜기</button></form>
          <form method="POST" action="/admin"><input type="hidden" name="action" value="maintenance_off" /><button class="primary" ${st.redisOn && st.maintenance ? '' : 'disabled'}>끄기</button></form>
        </div>
      </div>
      ${st.redisOn ? '' : `<p class="muted" style="margin-top:10px;">저장소가 연결되어 있지 않아 이 화면에서는 바꿀 수 없습니다.
        Vercel 환경변수 <code>MAINTENANCE_MODE</code> 를 <code>on</code> 또는 <code>off</code> 로 바꾸고 Redeploy 하면 적용됩니다.</p>`}
    </div>`;

  let failCard;
  if (!st.redisOn) {
    failCard = `<div class="card"><h2>틀린 횟수 · 차단 현황</h2>
      <p class="muted">저장소 없이는 다른 사람의 틀린 횟수를 서버가 기억하지 못해서 이 화면에 표시할 수 없습니다.
      (오답 횟수는 접속한 사람의 브라우저 쿠키에만 남습니다.)</p></div>`;
  } else {
    const rows = st.devices.map((d) => `
      <tr>
        <td><code>${esc(d.id.slice(0, 8))}</code><div class="meta">${esc(d.meta || '정보 없음')}</div></td>
        <td>${d.fails}회</td>
        <td>${d.blockedRemaining > 0 ? `<span class="pill blocked">차단 · ${fmt(d.blockedRemaining)} 남음</span>` : '<span class="pill warn">경고</span>'}</td>
        <td><form method="POST" action="/admin"><input type="hidden" name="action" value="unblock" /><input type="hidden" name="id" value="${esc(d.id)}" /><button>해제</button></form></td>
      </tr>`).join('');
    failCard = `
    <div class="card">
      <div class="stats">
        <div class="stat"><b>${blockedCount}</b><span>현재 차단된 기기</span></div>
        <div class="stat"><b>${st.devices.length}</b><span>오답 기록이 있는 기기</span></div>
        <div class="stat"><b>${st.totalFails ?? 0}</b><span>누적 오답 횟수</span></div>
      </div>
      <div class="row" style="margin-bottom:8px;">
        <h2 style="margin:0;">기기별 틀린 횟수</h2>
        <form method="POST" action="/admin" onsubmit="return confirm('모든 오답 기록과 차단을 초기화할까요?')"><input type="hidden" name="action" value="reset_all" /><button class="danger">전체 초기화</button></form>
      </div>
      ${st.devices.length ? `<div style="overflow-x:auto;"><table><thead><tr><th>기기</th><th>틀린 횟수</th><th>상태</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`
        : '<p class="muted">기록된 오답이 없습니다.</p>'}
    </div>`;
  }

  let wrongCard = '';
  if (st.redisOn) {
    const fmtAns = (it) => {
      if (it.y === 'essay') return '서술형';
      const mine = it.u == null ? '미응답' : (CIRCLE_NUMS[it.u] || it.u + 1);
      const ans = it.a == null ? '?' : (CIRCLE_NUMS[it.a] || it.a + 1);
      return `내 답 ${mine} / 정답 ${ans}`;
    };
    const devs = st.wrongDevices.map((d) => `
      <div class="dev">
        <div class="row">
          <div><code>${esc(d.id.slice(0, 8))}</code> <span class="pill warn">오답 ${d.total}문항</span><div class="meta">${esc(d.meta || '정보 없음')}</div></div>
          <form method="POST" action="/admin" onsubmit="return confirm('이 기기의 오답 기록을 삭제할까요?')"><input type="hidden" name="action" value="wa_clear" /><input type="hidden" name="id" value="${esc(d.id)}" /><button>기록 삭제</button></form>
        </div>
        <div class="chips">${d.subjects.map((s) => `<span class="chip">${esc(s.name)}<b>${s.items.length}</b></span>`).join('')}</div>
        ${d.subjects.map((s) => `
          <details>
            <summary>${esc(s.name)} · 틀린 문제 ${s.items.length}개</summary>
            <ul class="wq">${s.items.map((it) => `<li><span class="qn">#${esc(it.i)}</span>${it.g ? `<span class="meta">[${esc(it.g)}] </span>` : ''}${esc(it.t || '(문제 내용 없음)')}<span class="ans">${esc(fmtAns(it))}</span></li>`).join('')}</ul>
          </details>`).join('')}
      </div>`).join('');
    wrongCard = `
    <div class="card">
      <div class="row" style="margin-bottom:4px;">
        <h2 style="margin:0;">기기별 · 교과별 틀린 문제</h2>
        <form method="POST" action="/admin" onsubmit="return confirm('모든 기기의 오답 기록을 삭제할까요?')"><input type="hidden" name="action" value="wa_clear_all" /><button class="danger">전체 삭제</button></form>
      </div>
      <p class="muted">각 기기에서 채점할 때마다 갱신됩니다. 다시 풀어 맞히면 목록에서 빠집니다.</p>
      ${st.wrongDevices.length ? devs : '<p class="muted" style="margin-top:10px;">아직 채점 기록이 없습니다.</p>'}
    </div>`;
  }

  return getAdminShell('관리자', `
    <div class="top">
      <h1>관리자 대시보드</h1>
      <form method="POST" action="/admin"><input type="hidden" name="action" value="logout" /><button>로그아웃</button></form>
    </div>
    ${maintenanceCard}
    ${failCard}
    ${wrongCard}`);
}

function getMaintenanceHtml() {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>점검 중 · 고촌중 기말 대비</title>
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Pretendard', -apple-system, system-ui, sans-serif; }
    body { min-height: 100dvh; display: flex; align-items: center; justify-content: center; background: #0b1020; color: #e5e9f2; padding: 20px; }
    .card { max-width: 400px; width: 100%; background: #131a2e; border: 1px solid #222c47; border-radius: 22px; padding: 36px 28px; text-align: center; }
    .badge { display: inline-block; padding: 5px 12px; border-radius: 999px; font-size: 0.75rem; font-weight: 700; color: #fcd34d; background: #3a2f12; border: 1px solid #6b5518; margin-bottom: 16px; }
    h1 { font-size: 1.45rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 10px; }
    p { color: #9aa6c2; font-size: 0.92rem; line-height: 1.65; }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge">MAINTENANCE · 503</div>
    <h1>점검 중입니다</h1>
    <p>더 나은 서비스를 위해 잠시 점검하고 있습니다.<br />잠시 뒤에 다시 접속해 주세요.</p>
  </main>
</body>
</html>`;
}
