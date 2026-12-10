# simon3663.github.io

## 환경변수 (Vercel → Settings → Environment Variables)

| 이름 | 필수 | 설명 |
| --- | --- | --- |
| `SITE_PASSWORD` | 필수 | 사이트 입장 비밀번호 |
| `ADMIN_PASSWORD` | 필수 | `/admin` 로그인 비밀번호 (`SITE_PASSWORD`와 다르게) |
| `MAINTENANCE_MODE` | 선택 | `on` 이면 점검 중 화면. 바꾼 뒤 Redeploy 필요 (저장소 없이 쓰는 방식) |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | 선택 | 연결하면 기기 단위 차단, `/admin` 점검 켜기·끄기, 기기별 오답 횟수 확인이 가능 |

저장소를 연결하지 않으면 오답 횟수는 접속자의 브라우저 쿠키에만 저장됩니다.
