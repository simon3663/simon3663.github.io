window.GOCHON_META = {
  subjects: [
    {
      id: "korean",
      name: "국어",
      color: "#2563eb",
      textbook: "국어 1-2 ((주)미래엔 / 대표저자: 민병곤)",
      scope: "교과서 p.8 ~ p.169, 학습지",
      scopeHtml: "교과서 p.8 ~ p.169, 학습지",
      choiceCount: 20,
      choicePoints: 80,
      essayCount: 2,
      essayPoints: 20,
      summaryLine: "품사·단어의 형성·조사·문장 성분·문학 갈래·토의"
    },
    {
      id: "social",
      name: "사회",
      color: "#d97706",
      textbook: "사회 ① ((주)비상교육 / 대표저자: 강창숙)",
      scope: "교과서 p.126 ~ p.135, p.144 ~ p.173, p.180 ~ p.199, p.218 ~ p.237, 수업활동지",
      scopeHtml: "교과서 p.126~135, p.144~173, p.180~199, p.218~237, 수업활동지",
      choiceCount: 23,
      choicePoints: 90,
      essayCount: 1,
      essayPoints: 10,
      summaryLine: "VII 인간과 사회생활 · VIII 문화 · IX 민주주의 · X 정치과정"
    },
    {
      id: "math",
      name: "수학",
      color: "#059669",
      textbook: "수학 1 ((주)미래엔 / 대표저자: 황선욱)",
      scope: "교과서 p.181 ~ p.275, 수업활동지",
      scopeHtml: "교과서 p.181 ~ p.275, 수업활동지",
      choiceCount: 20,
      choicePoints: 90,
      essayCount: 1,
      essayPoints: 10,
      summaryLine: "평면도형·작도와 합동·부채꼴·입체도형·통계"
    },
    {
      id: "science",
      name: "과학",
      color: "#0891b2",
      textbook: "과학 1 ((주)미래엔 / 대표저자: 김태일)",
      scope: "교과서 p.78 ~ p.111, p.152 ~ p.247, p.252~253, p.255, p.258 ~ p.261, 수업활동지",
      scopeHtml: "교과서 p.78 ~ p.111, p.152 ~ p.247, <span class='highlight-page'>p.252~253</span>, p.255, p.258 ~ p.261, 수업활동지",
      choiceCount: 22,
      choicePoints: 80,
      essayCount: 2,
      essayPoints: 20,
      summaryLine: "여러 가지 힘·상태변화와 열·기체 법칙·태양계와 태양 활동"
    },
    {
      id: "english",
      name: "영어",
      color: "#e11d48",
      textbook: "중학교 영어 1 ((주)동아출판 / 대표저자: 윤정미)",
      scope: "교과서 58p~71p, 92p~103p, 108p~119p, 130p~137p, 학습지",
      scopeHtml: "교과서 58p~71p, 92p~103p, 108p~119p, 130p~137p, 학습지",
      choiceCount: 20,
      choicePoints: 80,
      essayCount: 3,
      essayPoints: 20,
      summaryLine: "비교급·최상급·동명사/to부정사·4형식·수동태·관계대명사"
    }
  ],

  studyNotes: {
    social: [
      {
        tabId: "ch7",
        tabLabel: "VII. 사회생활",
        cards: [
          {
            title: "VII. 인간과 사회생활 — ① 사회화",
            html: `
              <p style="margin-top:0;"><strong>사회화</strong> = 사회 구성원으로 살아가는 데 필요한 언어, 규범, 가치를 배우는 과정 → <span class="cloze">평생</span> 이루어짐 (변화 적응: <span class="cloze">재사회화</span>)</p>
              <table class="note-table">
                <thead><tr><th style="width:28%;">구분</th><th>해당 기관 및 특징</th></tr></thead>
                <tbody>
                  <tr><td><strong>1차적 기관</strong></td><td>가족, 또래 → <span class="cloze">기본 생활 습관, 언어, 인성</span> 형성</td></tr>
                  <tr><td><strong>2차적 기관</strong></td><td>학교, 직장, 대중 매체 → 사회생활에 필요한 <span class="cloze">지식·규범</span> 습득</td></tr>
                  <tr><td><strong>공식적 기관</strong></td><td>사회화 자체가 목적인 기관 (<span class="cloze">학교</span>)</td></tr>
                  <tr><td><strong>비공식적 기관</strong></td><td>다른 목적이지만 사회화도 됨 (가족, 또래, 대중 매체, 직장)</td></tr>
                </tbody>
              </table>
            `
          },
          {
            title: "② 사회적 지위와 역할 · 역할 갈등",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:28%;">개념</th><th>핵심 구분과 예시</th></tr></thead>
                <tbody>
                  <tr><td><strong>귀속 지위</strong></td><td><span class="cloze">태어나면서</span> 자연적으로 얻음 (예: 딸, 아들, 장남, 막내, 손자, 노인)</td></tr>
                  <tr><td><strong>성취 지위</strong></td><td>개인의 선택이나 <span class="cloze">노력해서</span> 얻음 (예: 학생, 반장, 학생회장, 교사, 의사, 엄마)</td></tr>
                  <tr><td><strong>사회적 역할</strong></td><td>지위에 따라 사회로부터 <span class="cloze">기대되는 행동</span> 양식</td></tr>
                  <tr><td><strong>역할 행동</strong></td><td>역할을 실제로 수행하는 구체적 행동 (수행 여부에 따라 보상 또는 제재)</td></tr>
                  <tr><td><strong>역할 갈등</strong></td><td>한 사람이 가진 <span class="cloze">여러 지위의 역할</span>이 서로 부딪히는 것</td></tr>
                </tbody>
              </table>
              <div class="essay-callout">
                <span class="badge">★ 서술형 문장</span>
                역할 갈등은 한 사람이 가진 여러 지위에 따른 역할이 서로 부딪히는 것이다. 예: 회사원이자 엄마인 사람이 중요한 회의와 아이의 학예회가 겹친 경우 → <strong>회사원</strong>이라는 지위와 <strong>엄마</strong>라는 지위가 부딪힘.
              </div>
              <div class="trap-callout"><strong>⚠️ 함정 체크:</strong> 문제가 '성취 지위'를 묻는지 '귀속 지위'를 묻는지 동그라미부터 치고 풀기! 서술형에는 '성취 지위 vs 귀속 지위'라고 쓰지 말고 <strong>'손자 vs 동아리 부원'</strong>처럼 구체적인 지위 이름을 적어야 감점이 없습니다.</div>
            `
          },
          {
            title: "③ 사회 집단과 갈등·차별",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:28%;">개념</th><th>핵심 내용</th></tr></thead>
                <tbody>
                  <tr><td><strong>사회 집단</strong></td><td>소속감을 가지고 지속적으로 상호 작용하는 집단 (<span class="cloze">내집단</span> / <span class="cloze">외집단</span>)</td></tr>
                  <tr><td><strong>차별</strong></td><td>편견과 고정 관념을 바탕으로 부당하게 대우하는 것 (<span class="cloze">인간의 존엄성</span> 훼손)</td></tr>
                  <tr><td><strong>해결 방안</strong></td><td>(개인) 다양성 존중, 편견 버리기 / (사회) 차별 금지 법률 제정 등 제도 정비</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        tabId: "ch8",
        tabLabel: "VIII. 문화",
        cards: [
          {
            title: "VIII. 다양한 문화의 이해 — ① 문화의 의미와 5가지 속성",
            html: `
              <p style="margin-top:0;"><strong>좁은 의미</strong>: 교양·세련·문학·예술 (문화생활) &nbsp;|&nbsp; <strong>넓은 의미(사회 시간의 문화)</strong> = <span class="cloze">한 사회 구성원들이 공유하는 생활 양식 전체</span></p>
              <table class="note-table">
                <thead><tr><th style="width:25%;">속성</th><th>뜻과 문장 속 신호어</th></tr></thead>
                <tbody>
                  <tr><td><strong>공유성</strong></td><td>구성원이 함께 나눔 (타인의 행동을 <span class="cloze">예측</span>하게 해 줌)</td></tr>
                  <tr><td><strong>학습성</strong></td><td>태어난 뒤 <span class="cloze">배워서</span> 후천적으로 습득함</td></tr>
                  <tr><td><strong>축적성</strong></td><td>세대를 거쳐 전해지며 <span class="cloze">쌓임</span> (신호어: 전해지다, 기록하다, 풍부해지다)</td></tr>
                  <tr><td><strong>전체성(총체성)</strong></td><td>문화 요소들이 서로 밀접히 <span class="cloze">연결됨</span> (연쇄적 영향)</td></tr>
                  <tr><td><strong>변동성</strong></td><td>시간이 지나며 끊임없이 <span class="cloze">바뀜</span> (신호어: 달라지다, 예전과 다르다)</td></tr>
                </tbody>
              </table>
              <div class="trap-callout"><strong>💡 구분 팁:</strong> 축적성 = 저축처럼 쌓인다 / 변동성 = 예전과 다르게 변한다!</div>
            `
          },
          {
            title: "② 미디어와 문화 · ③ 문화를 이해하는 태도",
            html: `
              <p style="margin-top:0;"><strong>뉴 미디어</strong>: 정보 생산자·소비자 경계 모호, 쌍방향 소통 활발 &nbsp;|&nbsp; <strong>미디어 리터러시</strong>: 정보를 <span class="cloze">비판적으로 분석·평가·검토</span>하는 능력</p>
              <table class="note-table">
                <thead><tr><th style="width:28%;">태도 유형</th><th>특징 및 문제점</th></tr></thead>
                <tbody>
                  <tr><td><strong>자문화 중심주의</strong></td><td><span class="cloze">우리 것이 최고</span>, 남의 문화를 낮춰 봄 → 갈등 유발</td></tr>
                  <tr><td><strong>문화 사대주의</strong></td><td><span class="cloze">남의 것이 최고</span>, 우리 문화를 낮춰 봄 → 주체성 상실</td></tr>
                  <tr><td><strong>문화 상대주의</strong></td><td>우열을 가릴 수 없으며 그 사회의 <span class="cloze">환경과 역사(맥락) 속에서</span> 이해 ← 바람직</td></tr>
                  <tr><td><strong>극단적 문화 상대주의</strong></td><td><span class="cloze">인권(인간 존엄성)</span>을 해치는 명예 살인 등 악습까지 인정 ❌ (경계 대상)</td></tr>
                </tbody>
              </table>
              <div class="trap-callout"><strong>⚠️ 함정 체크:</strong> 자문화 중심주의 ↔ 문화 사대주의는 정반대 개념이므로 선지에서 주어를 끝까지 읽으세요!</div>
            `
          }
        ]
      },
      {
        tabId: "ch9",
        tabLabel: "IX. 민주주의",
        cards: [
          {
            title: "IX. 민주주의와 시민 — ① 정치의 의미 · ② 민주주의 발전",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:26%;">구분</th><th>내용</th></tr></thead>
                <tbody>
                  <tr><td><strong>좁은 의미의 정치</strong></td><td>정치권력을 획득·행사하는 국가 관련 활동 (국회, 정부, 대통령, 법원)</td></tr>
                  <tr><td><strong>넓은 의미의 정치</strong></td><td>구성원 간의 대립과 갈등을 조정해 합의를 이루는 과정 (<span class="cloze">가족회의, 학급회의, 주민회의</span>)</td></tr>
                </tbody>
              </table>
              <div class="essay-callout">
                <span class="badge">★ 서술형 문장</span>
                정치는 공동체 구성원 간의 대립과 갈등을 <strong>조정</strong>해 합리적으로 해결함으로써 사회를 통합하고 질서를 유지한다.
              </div>
              <div class="trap-callout"><strong>⚠️ 함정 체크:</strong> 선지에 <strong>"갈등을 심화시킨다"</strong>가 나오면 무조건 틀린 선지! 정치는 갈등을 '조정·해결'하는 활동입니다.</div>
              <table class="note-table" style="margin-top:10px;">
                <thead><tr><th style="width:22%;">시기</th><th>민주주의 발전 과정</th></tr></thead>
                <tbody>
                  <tr><td><strong>고대 아테네</strong></td><td>성인 남성 시민만 참여하는 <span class="cloze">직접 민주주의</span> (여성·노예·외국인 제외 → 제한적)</td></tr>
                  <tr><td><strong>근대</strong></td><td>시민 혁명 이후 의회 중심 <span class="cloze">대의 민주주의</span> (재산·성별에 따른 선거권 제한)</td></tr>
                  <tr><td><strong>현대</strong></td><td>참정권 확대 투쟁을 통해 일정 나이 이상 모든 국민에게 선거권 부여 (<span class="cloze">보통 선거</span> 확립)</td></tr>
                </tbody>
              </table>
            `
          },
          {
            title: "③ 민주주의의 이념 · ④ 기본 원리 · 발전 과제",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:24%;">민주주의 이념</th><th>핵심 의미</th></tr></thead>
                <tbody>
                  <tr><td><strong>인간의 존엄성</strong></td><td>모든 사람은 사람이라는 이유만으로 존중받아야 함 → <span class="cloze">근본 이념(목표)</span></td></tr>
                  <tr><td><strong>자유</strong></td><td><span class="cloze">외부의 간섭 없이</span> 스스로 판단하고 결정</td></tr>
                  <tr><td><strong>평등</strong></td><td>성별·종교·신분으로 <span class="cloze">부당하게 차별받지 않고</span> 동등하게 대우</td></tr>
                </tbody>
              </table>
              <div class="trap-callout"><strong>⚠️ 함정 체크:</strong> 민주주의의 근본 이념을 '모든 국민이 주인'이라고 쓰면 오답! 그건 민주주의의 뜻이고, 근본 이념은 <strong>인간의 존엄성</strong>입니다.</div>

              <table class="note-table" style="margin-top:10px;">
                <thead><tr><th style="width:22%;">기본 원리</th><th style="width:36%;">뜻</th><th>문제 속 신호어</th></tr></thead>
                <tbody>
                  <tr><td><strong>국민 주권</strong></td><td>주권(최고 권력)이 국민에게 있음</td><td>국민의 동의, 모든 권력은 국민으로부터</td></tr>
                  <tr><td><strong>국민 자치</strong></td><td>국민이 스스로 다스림</td><td>선거, 주민 투표, 스스로 결정</td></tr>
                  <tr><td><strong>입헌주의</strong></td><td><span class="cloze">헌법</span>에 따라 국가기관 구성·통치</td><td>헌법 (권력 남용 방지)</td></tr>
                  <tr><td><strong>권력 분립</strong></td><td>권력을 나누어 서로 <span class="cloze">견제</span></td><td>나누어, 견제, 국정 감사 (권력 남용 방지)</td></tr>
                </tbody>
              </table>
              <div class="trap-callout"><strong>⚠️ 함정 체크:</strong> '권력 남용 방지'는 입헌주의·권력 분립 둘 다 해당 → 지문에 '헌법'이 나오면 <strong>입헌주의</strong>, '나누어 견제'가 나오면 <strong>권력 분립</strong>!</div>
              <p style="margin-bottom:0;"><strong>직접 민주주의 보완 요소:</strong> <span class="cloze">국민 투표</span>(중대한 사안 결정), <span class="cloze">국민 발안</span>(법률안 직접 제안), <span class="cloze">국민 소환</span>(부적격 공직자 임기 전 해임)</p>
            `
          }
        ]
      },
      {
        tabId: "ch10",
        tabLabel: "X. 정치과정",
        cards: [
          {
            title: "X. 정치과정과 시민 참여 — ① 선거",
            html: `
              <p style="margin-top:0;"><strong>선거</strong> = 국민을 대신할 대표를 뽑는 과정 ('민주주의의 꽃') &nbsp;|&nbsp; 숫자 암기: <span class="cloze">선거권 18세</span> · <span class="cloze">정당 가입 16세</span></p>
              <table class="note-table">
                <thead><tr><th style="width:24%;">선거의 4대 기능</th><th>내용</th></tr></thead>
                <tbody>
                  <tr><td><strong>기능 1</strong></td><td>대표자 선출</td></tr>
                  <tr><td><strong>기능 2</strong></td><td>정당성 부여 (국민이 뽑았으니 권한 인정)</td></tr>
                  <tr><td><strong>기능 3</strong></td><td><span class="cloze">대표자 통제·교체</span> (잘못하면 다음 선거에서 안 뽑음)</td></tr>
                  <tr><td><strong>기능 4</strong></td><td>국민의 정치 참여</td></tr>
                </tbody>
              </table>
              <div class="essay-callout">
                <span class="badge">★ 서술형 문장</span>
                대표자를 통제하고 교체하는 기능: 국민은 역할을 잘 못한 대표자를 다음 선거에서 뽑지 않을 수 있으므로, 선거는 대표자가 책임 정치를 하도록 통제한다.
              </div>
              <div class="trap-callout"><strong>⚠️ 함정 체크:</strong> "다음 선거에서 안 뽑았다" = 뽑는 기능 ❌, <strong>대표자 통제·교체</strong> ⭕!</div>
              <p><strong>선거 4대 원칙:</strong> <span class="cloze">보통</span>(일정 나이 이상 모든 국민) · <span class="cloze">평등</span>(표의 개수와 가치가 같음, 1인 1표) · <span class="cloze">직접</span>(본인이 직접) · <span class="cloze">비밀</span>(누구를 뽑았는지 비밀)</p>
              <div class="flow-strip">
                <span class="flow-node">선거인 명부 작성</span><span class="flow-arrow">→</span>
                <span class="flow-node">후보자 등록</span><span class="flow-arrow">→</span>
                <span class="flow-node">선거 운동</span><span class="flow-arrow">→</span>
                <span class="flow-node">투표</span><span class="flow-arrow">→</span>
                <span class="flow-node">개표·당선인 결정</span><span class="flow-arrow">→</span>
                <span class="flow-node">당선증 발급</span>
              </div>
              <p style="margin-bottom:0;"><strong>역할 구분:</strong> 정당(공천·공약 제시·정치 사회화) vs <span class="cloze">선관위</span>(선거 관리·개표·당선증 발급 ← 정당이 아님!)</p>
            `
          },
          {
            title: "② 정치 주체 · ③ 정치과정 5단계",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:24%;">정치 주체</th><th>특징과 목적</th></tr></thead>
                <tbody>
                  <tr><td><strong>국가기관</strong></td><td>공식적 주체 — 국회(입법), 정부(집행), 법원(사법)</td></tr>
                  <tr><td><strong>정당</strong></td><td><span class="cloze">정치권력 획득</span> 목적, 여론 집약 → 정책 반영, <span class="cloze">정치적 책임 짐</span></td></tr>
                  <tr><td><strong>이익 집단</strong></td><td><span class="cloze">특수한 이익(사익)</span> 추구, 지나치면 공익과 충돌, 정치적 책임 ❌</td></tr>
                  <tr><td><strong>시민단체</strong></td><td><span class="cloze">공익 추구</span>, 자발적 참여, 국가기관 감시, 정치적 책임 ❌</td></tr>
                  <tr><td><strong>언론 / 개인</strong></td><td>언론(정보 제공·감시·여론 형성) / 개인(투표·청원·SNS·집회)</td></tr>
                </tbody>
              </table>
              <div class="essay-callout">
                <span class="badge">★ 서술형 문장</span>
                정치과정은 정치 주체의 다양한 요구를 수렴하고 갈등을 조정해 민주적이고 합리적인 절차에 따라 정책을 결정·집행하는 과정이다.
              </div>
              <table class="note-table">
                <thead><tr><th style="width:22%;">정치과정 단계</th><th style="width:32%;">누가 (주체)</th><th>구체적 사례</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. 이익 표출</strong></td><td>개인, 이익 집단, 시민단체</td><td>학부모가 통학로 안전 대책 요구</td></tr>
                  <tr><td><strong>2. 이익 집약</strong></td><td><span class="cloze">언론, 정당</span></td><td>방송사 보도, 정당의 공약화</td></tr>
                  <tr><td><strong>3. 정책 결정</strong></td><td>국회, 정부</td><td>법 개정안 통과</td></tr>
                  <tr><td><strong>4. 정책 집행</strong></td><td>정부</td><td>경찰과 단속 실시</td></tr>
                  <tr><td><strong>5. 정책 평가</strong></td><td><span class="cloze">국민</span> → 환류</td><td>불편 민원 제기, 재수정 요구</td></tr>
                </tbody>
              </table>
            `
          },
          {
            title: "④ 지방 자치와 주민 참여",
            html: `
              <p style="margin-top:0;"><strong>지방 자치</strong> = 일정 지역 주민이 그 지역의 일을 스스로 처리</p>
              <div class="essay-callout">
                <span class="badge">★ 서술형 문장</span>
                • <strong>민주주의의 학교</strong>: 주민이 지역 문제를 해결하면서 민주주의를 배우고 실천할 수 있기 때문<br>
                • <strong>풀뿌리 민주주의</strong>: 주민의 자발적 참여로 민주주의의 기초를 다지고 발전시킬 수 있기 때문
              </div>
              <table class="note-table">
                <thead><tr><th style="width:24%;">구분</th><th>핵심 내용</th></tr></thead>
                <tbody>
                  <tr><td><strong>광역 vs 기초</strong></td><td>광역(특별시·광역시·<span class="cloze">도</span>·특별자치도·특별자치시) / 기초(시·군·구)</td></tr>
                  <tr><td><strong>지방 의회</strong></td><td>의결 기관: <span class="cloze">조례</span> 제정, 예산 심의·의결, 행정 감사</td></tr>
                  <tr><td><strong>단체장</strong></td><td>집행 기관: 시장·도지사·군수·구청장 — <span class="cloze">규칙</span> 제정, 행정 처리, 예산 집행</td></tr>
                  <tr><td><strong>주민 투표제</strong></td><td><span class="cloze">일·정책</span>을 투표로 결정 (예: 소각장 설치)</td></tr>
                  <tr><td><strong>주민 소환제</strong></td><td><span class="cloze">사람(공직자) 해임</span>을 투표로 결정</td></tr>
                  <tr><td><strong>주민 청원 / 참여예산</strong></td><td>요구 문서 제출(청원제) / 예산 편성 과정 직접 참여(참여 예산제)</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        tabId: "traps",
        tabLabel: "함정 모음 (시험 전날!)",
        cards: [
          {
            title: "⚠️ 시험 전날 이것만! 사회 최다 함정 총정리",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:24%;">출제 포인트</th><th>절대 헷갈리지 말 것</th></tr></thead>
                <tbody>
                  <tr><td><strong>반대말 주의</strong></td><td>성취/귀속 · 광역/기초 · 좁은/넓은 · 옳은/옳지 않은 → <strong>문제에 동그라미!</strong></td></tr>
                  <tr><td><strong>정치의 역할</strong></td><td>갈등 <strong>'조정' ⭕</strong> / '심화' ❌</td></tr>
                  <tr><td><strong>민주주의 이념</strong></td><td>근본 이념 = <span class="cloze">인간의 존엄성</span> / 간섭 없음 = <span class="cloze">자유</span> / 차별 없음 = <span class="cloze">평등</span></td></tr>
                  <tr><td><strong>기본 원리 신호어</strong></td><td>헌법 → <span class="cloze">입헌주의</span> / 나누어 견제 → <span class="cloze">권력 분립</span></td></tr>
                  <tr><td><strong>선거의 기능</strong></td><td>"다음 선거에서 안 뽑음" → <span class="cloze">통제·교체</span></td></tr>
                  <tr><td><strong>나이 숫자</strong></td><td>선거권 <span class="cloze">18세</span> / 정당 가입 <span class="cloze">16세</span></td></tr>
                  <tr><td><strong>정당 vs 선관위</strong></td><td>공천·공약 = 정당 / 개표·당선증 발급 = <span class="cloze">선관위</span></td></tr>
                  <tr><td><strong>정치 주체</strong></td><td>특수한 이익 = <span class="cloze">이익 집단</span> / 공익 = <span class="cloze">시민단체</span></td></tr>
                  <tr><td><strong>정치과정 단계</strong></td><td>언론 보도 = <span class="cloze">이익 집약</span> / 국민 민원 = <span class="cloze">정책 평가</span></td></tr>
                  <tr><td><strong>지방 자치</strong></td><td>조례 = <span class="cloze">지방 의회</span> / 규칙 = 단체장 / 도 = 광역 / 사람 해임 = <span class="cloze">주민 소환제</span></td></tr>
                </tbody>
              </table>
            `
          },
          {
            title: "참고 단권화: 4장 인권과 기본권 (단권화 요약집 보충)",
            html: `
              <p style="margin-top:0;">단권화 PDF 4장에 포함된 기본권·구제 기관 요약입니다 (정기시험 범위 7~10단원 외 배경지식 정리).</p>
              <table class="note-table">
                <thead><tr><th style="width:24%;">구분</th><th>핵심 내용</th></tr></thead>
                <tbody>
                  <tr><td><strong>5대 기본권</strong></td><td>평등권 · 자유권 · 참정권 · 청구권(수단적 권리) · 사회권(적극적 권리)</td></tr>
                  <tr><td><strong>기본권 제한</strong></td><td>국가 안전 보장·질서 유지·공공복리를 위해 필요한 경우에만 <strong>법률</strong>로 제한 (본질적 내용 침해 금지)</td></tr>
                  <tr><td><strong>구제 기관</strong></td><td>법원(재판), 헌법재판소(헌법 소원), 국가인권위원회(차별 조사·시정 권고)</td></tr>
                  <tr><td><strong>노동 삼권</strong></td><td>단결권 · 단체 교섭권 · 단체 행동권 (근로조건 최저 기준은 「근로기준법」)</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      }
    ],

    korean: [
      {
        tabId: "ko-essay",
        tabLabel: "손필기 서술형 1·2",
        cards: [
          {
            title: "[서술형 1] 단어의 짜임과 새말 형성 방법",
            html: `
              <div class="essay-callout">
                <span class="badge">★ 수업 필기 핵심</span>
                새말이 만들어지는 방법에는 기존 형태소를 합치는 방법(합성어·파생어)과 새로운 방법(줄임말, 단어의 첫머리 모으기 등)이 있다.
              </div>
              <table class="note-table">
                <thead><tr><th style="width:24%;">구분</th><th style="width:36%;">구조</th><th>예시</th></tr></thead>
                <tbody>
                  <tr><td><strong>단일어</strong></td><td>하나의 <span class="cloze">어근</span>으로 이루어진 말</td><td>도시락, 손, 하늘, 나무</td></tr>
                  <tr><td><strong>합성어 (복합어)</strong></td><td><span class="cloze">어근 + 어근</span></td><td>국어 + 선생님 = <span class="cloze">국어선생님</span>, 밤낮, 손수건</td></tr>
                  <tr><td><strong>파생어 (복합어)</strong></td><td><span class="cloze">어근 + 접사</span> 또는 <span class="cloze">접사 + 어근</span></td><td>부채 + -질 = <span class="cloze">부채질</span>, 햇- + 사과 = 햇사과</td></tr>
                  <tr><td><strong>줄임말</strong></td><td>원래 말의 일부를 줄여서 만듦</td><td>스터디 카페 → <span class="cloze">스카</span>, 별다줄</td></tr>
                  <tr><td><strong>단어 첫머리(머리글자)</strong></td><td>각 단어의 첫 음절만 따서 만듦</td><td>첫인상, 내로남불, 엄친아 등</td></tr>
                </tbody>
              </table>
            `
          },
          {
            title: "[서술형 2] 조사가 단어로 인정되는 이유",
            html: `
              <div class="essay-callout">
                <span class="badge">★ 서술형 모범 답안</span>
                조사는 혼자서 쓰일 수 없지만(자립성이 없지만), <strong>앞 단어(체언 등)와 쉽게 분리되기 때문에</strong> 하나의 단어로 인정된다.
              </div>
              <p><strong>문장 분절 예시:</strong> <code>나는 철수를 놀렸다.</code></p>
              <div class="flow-strip">
                <span class="flow-node">나 + <span class="cloze">는</span> (분리)</span>
                <span class="flow-node">철수 + <span class="cloze">를</span> (분리)</span>
                <span class="flow-node">놀렸 + <span class="cloze">-다</span> (어간+어미 분리)</span>
              </div>
              <div class="trap-callout"><strong>⚠️ 주의:</strong> 용언의 어미('-다', '-고')는 앞말(어간)과 분리하여 홀로 쓰이거나 다른 말과 쉽게 떨어지지 않으므로 단어가 아니지만, <strong>조사</strong>는 앞 체언과 쉽게 분리되므로 단어로 인정됩니다!</div>
            `
          }
        ]
      },
      {
        tabId: "ko-grammar",
        tabLabel: "9품사 · 문장 성분",
        cards: [
          {
            title: "9품사 분류 (형태 · 기능 · 의미)",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:20%;">형태</th><th style="width:22%;">기능</th><th>의미(품사) 및 특징</th></tr></thead>
                <tbody>
                  <tr><td rowspan="4"><strong>불변어</strong><br>(형태 안 변함)</td><td><strong>체언</strong></td><td>명사(고유·보통 / 자립·의존), 대명사, 수사</td></tr>
                  <tr><td><strong>수식언</strong></td><td><span class="cloze">관형사</span>(체언 수식: 새, 헌, 모든) / <span class="cloze">부사</span>(용언·문장 수식: 매우, 빨리)</td></tr>
                  <tr><td><strong>독립언</strong></td><td>감탄사 (아, 어머나, 예)</td></tr>
                  <tr><td><strong>관계언</strong></td><td>조사 (격조사, 보조사 '은/는/만/도', 접속조사)</td></tr>
                  <tr><td><strong>가변어</strong><br>(활용함)</td><td><strong>용언</strong></td><td><span class="cloze">동사</span>(움직임: 가다, 늙다) / <span class="cloze">형용사</span>(상태·성질: 밝다, 예쁘다) + 서술격 조사 '<span class="cloze">이다</span>'</td></tr>
                </tbody>
              </table>
              <div class="trap-callout"><strong>⚠️ 1순위 함정:</strong><br>• <strong>수사 vs 수관형사</strong>: "다섯<u>이다</u>"(조사 결합=수사) vs "<u>다섯</u> 개"(체언 꾸밈=수관형사)<br>• <strong>동사 vs 형용사</strong>: 현재 시제 '-는-/-ㄴ-' 붙으면 동사! (예: 아침이 밝는다 ⭕ 동사 / 달이 밝는다 ❌ 형용사)</div>
            `
          },
          {
            title: "문장 성분과 안은문장 · 이어진문장",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:24%;">구분</th><th>종류 및 핵심 표지</th></tr></thead>
                <tbody>
                  <tr><td><strong>문장의 주성분</strong></td><td>주어, 서술어, 목적어, 보어 ('되다/아니다' 앞의 이/가)</td></tr>
                  <tr><td><strong>부속 · 독립 성분</strong></td><td>관형어, 부사어 / 독립어</td></tr>
                  <tr><td><strong>안은문장 (5종)</strong></td><td>명사절(<span class="cloze">-(으)ㅁ, -기</span>), 관형절(<span class="cloze">-(으)ㄴ, -는, -(으)ㄹ, -던</span>), 부사절(-이, -게, -도록), 서술절(코끼리는 코가 길다), 인용절(라고/고)</td></tr>
                  <tr><td><strong>이어진문장</strong></td><td>대등(앞뒤 순서 바꿔도 의미 유지: -고, -지만) / 종속(원인·조건·목적: -면, -아서)</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        tabId: "ko-lit",
        tabLabel: "문학 · 읽기 · 토의",
        cards: [
          {
            title: "시 · 소설 · 극 · 수필 & 토의·매체 핵심",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:24%;">영역</th><th>핵심 개념</th></tr></thead>
                <tbody>
                  <tr><td><strong>시의 표현</strong></td><td>은유법(A=B), 직유법(처럼/같이), 반어법(반대로 표현), <span class="cloze">역설법</span>(겉으로 모순되나 진실: 소리 없는 아우성), 수미상관</td></tr>
                  <tr><td><strong>소설 시점</strong></td><td>1인칭 주인공('나'가 주인공) vs 1인칭 관찰자('나'가 주인공 관찰·추측) vs 전지적 작가</td></tr>
                  <tr><td><strong>극 · 수필</strong></td><td>극(서술자 없이 대사·지시문으로 전개) / 수필(형식 자유·개성·성찰)</td></tr>
                  <tr><td><strong>토의 vs 토론</strong></td><td>토의(<span class="cloze">협력적 문제 해결</span>) vs 토론(찬반 논증·설득)</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      }
    ],

    science: [
      {
        tabId: "sci-force",
        tabLabel: "1. 여러 가지 힘 (p.78~111)",
        cards: [
          {
            title: "힘의 표시와 평형 · 중력 · 탄성력 · 마찰력 · 부력",
            html: `
              <p style="margin-top:0;"><strong>힘의 3요소:</strong> 힘의 크기(화살표 길이), 힘의 방향(화살표 방향), 작용점(화살표 시작점). 단위: <span class="cloze">N(뉴턴)</span></p>
              <div class="essay-callout">
                <span class="badge">★ 힘의 평형 조건 3가지</span>
                한 물체에 작용하는 두 힘의 ① <strong>크기가 같고</strong>, ② <strong>방향이 반대</strong>이며, ③ <strong>같은 작용선(일직선)</strong> 위에 있을 때 두 힘은 평형을 이룬다 (알짜힘 = 0).
              </div>
              <table class="note-table">
                <thead><tr><th style="width:20%;">힘의 종류</th><th style="width:28%;">방향</th><th>크기 및 실생활 활용</th></tr></thead>
                <tbody>
                  <tr><td><strong>중력</strong></td><td>지구 중심 방향 (<span class="cloze">연직 아래</span>)</td><td>질량에 비례 (무게 = 9.8 × 질량, 지구와 달에서 <span class="cloze">질량 불변, 무게 1/6</span>)</td></tr>
                  <tr><td><strong>탄성력</strong></td><td>변형된 방향과 <span class="cloze">반대</span> 방향</td><td>용수철 늘어난 길이에 비례 (활, 트램펄린, 볼펜 용수철)</td></tr>
                  <tr><td><strong>마찰력</strong></td><td>물체 운동 방향과 <span class="cloze">반대</span> 방향</td><td>물체가 무거울수록(누르는 힘 큼), 접촉면이 거칠수록 큼 (접촉 면적 무관!)</td></tr>
                  <tr><td><strong>부력</strong></td><td>중력과 반대 (<span class="cloze">연직 위</span>)</td><td>물체가 액체·기체에 잠긴 <span class="cloze">부피</span>가 클수록 큼 (구명조끼, 배, 열기구)</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        tabId: "sci-matter",
        tabLabel: "2. 상태변화와 열 · 비열·열팽창",
        cards: [
          {
            title: "입자 운동 · 상태 변화 그래프 · 열에너지 출입",
            html: `
              <p style="margin-top:0;"><strong>입자 운동 증거:</strong> <span class="cloze">확산</span>(스스로 퍼짐) 및 <span class="cloze">증발</span>(액체 표면에서 기체로 날아감) → 온도가 높을수록, 입자가 가벼울수록 빠름.</p>
              <table class="note-table">
                <thead><tr><th style="width:28%;">상태 변화와 열 출입</th><th>핵심 원리</th></tr></thead>
                <tbody>
                  <tr><td><strong>열에너지 흡수 (주위 시원)</strong></td><td>융해(고→액), <span class="cloze">기화</span>(액→기), 승화(고→기) — 마당에 물 뿌리기, 얼음찜질</td></tr>
                  <tr><td><strong>열에너지 방출 (주위 따뜻)</strong></td><td><span class="cloze">응고</span>(액→고), 액화(기→액), 승화(기→고) — 과일 창고 물통, 손난로</td></tr>
                  <tr><td><strong>수평 구간 온도 일정 이유</strong></td><td>흡수·방출한 열에너지가 모두 <span class="cloze">상태 변화(입자 배열 변화)</span>에 쓰이기 때문</td></tr>
                  <tr><td><strong>변하는 것 vs 변하지 않는 것</strong></td><td>변함: 입자 배열·거리·부피 / 불변: <span class="cloze">입자 종류·개수·크기·질량</span></td></tr>
                </tbody>
              </table>
            `
          },
          {
            title: "비열과 열팽창 · 기체의 압력과 온도·부피 (보일·샤를)",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:26%;">개념</th><th>핵심 내용 및 활용</th></tr></thead>
                <tbody>
                  <tr><td><strong>비열</strong></td><td>어떤 물질 1kg의 온도를 1℃ 높이는 데 필요한 열량. 물은 비열이 커서 쉽게 데워지거나 식지 않음 (<span class="cloze">해륙풍</span>, 찜질팩)</td></tr>
                  <tr><td><strong>열팽창</strong></td><td>온도가 올라가면 입자 운동이 활발해져 부피 증가. 고체(바이메탈, 다리 이음새 틈, 철로 간격) &lt; 액체(온도계) &lt; 기체</td></tr>
                  <tr><td><strong>기체의 압력</strong></td><td>기체 입자들이 용기 벽에 <span class="cloze">충돌</span>하기 때문에 발생 (단위 면적당 충돌 횟수·세기)</td></tr>
                  <tr><td><strong>보일 법칙 (온도 일정)</strong></td><td>압력 × 부피 = 일정 (<span class="cloze">반비례</span>) — 높은 산에서 과자 봉지 팽창, 물속 공기 방울 커짐</td></tr>
                  <tr><td><strong>샤를 법칙 (압력 일정)</strong></td><td>온도가 높아지면 기체 입자 운동 활발 → <span class="cloze">부피 증가</span> (찌그러진 탁구공 뜨거운 물에 펴짐, 열기구)</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        tabId: "sci-space",
        tabLabel: "3. 태양계와 태양 (p.252~261)",
        cards: [
          {
            title: "태양계 행성 분류 (지구형 vs 목성형) & 태양의 활동",
            html: `
              <div class="trap-callout"><strong>📌 출제 범위 집중 강조:</strong> 시험 범위표에서 빨간색으로 강조된 <strong>p.252~253, p.255, p.258~261</strong>과 손필기 노트 <strong>태양계 행성·태양의 활동</strong> 영역입니다.</div>
              <table class="note-table">
                <thead><tr><th style="width:22%;">비교 항목</th><th style="width:39%;">지구형 행성 (수·금·지·화)</th><th>목성형 행성 (목·토·천·해)</th></tr></thead>
                <tbody>
                  <tr><td><strong>반지름 · 질량</strong></td><td>작다</td><td><span class="cloze">크다</span></td></tr>
                  <tr><td><strong>평균 밀도</strong></td><td><span class="cloze">크다</span> (단단한 암석질 표면)</td><td>작다 (주로 기체·액체 성분)</td></tr>
                  <tr><td><strong>고리 · 위성 수</strong></td><td>고리 없음 / 위성 없거나 적음</td><td><span class="cloze">고리 있음</span> / 위성 많음</td></tr>
                  <tr><td><strong>자전 주기</strong></td><td>느리다 (길다)</td><td>빠르다 (짧다)</td></tr>
                </tbody>
              </table>
              <div class="essay-callout">
                <span class="badge">★ 태양의 활동이 지구에 미치는 영향</span>
                태양 표면에 <span class="cloze">흑점</span> 수가 많아지고 <span class="cloze">플레어·태양풍</span>이 강해지면 지구에서 <strong>자기 폭풍</strong>, <strong>무선 통신 장애(델린저 현상)</strong>, <strong>인공위성 오작동</strong>, <strong>송전 시설 고장</strong> 및 저위도 지역에서의 <strong>오로라</strong> 관측이 증가한다.
              </div>
            `
          }
        ]
      }
    ],

    math: [
      {
        tabId: "math-plane",
        tabLabel: "1. 평면도형 · 작도",
        cards: [
          {
            title: "다각형 · 작도와 합동 · 원과 부채꼴",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:28%;">핵심 공식·개념</th><th>정리</th></tr></thead>
                <tbody>
                  <tr><td><strong>위치 관계</strong></td><td>꼬인 위치: 공간에서 만나지도 않고 평행하지도 않은 두 직선 (정육면체 한 모서리와 꼬인 모서리 = <span class="cloze">4개</span>)</td></tr>
                  <tr><td><strong>삼각형 결정·합동</strong></td><td>변의 범위: |b - c| &lt; x &lt; b + c &nbsp;|&nbsp; 합동 조건: <span class="cloze">SSS, SAS, ASA</span></td></tr>
                  <tr><td><strong>n각형 공식</strong></td><td>대각선 총수: <span class="cloze">n(n-3)/2</span> &nbsp;|&nbsp; 내각 합: <span class="cloze">180°×(n-2)</span> &nbsp;|&nbsp; 외각 합: 항상 <span class="cloze">360°</span></td></tr>
                  <tr><td><strong>부채꼴</strong></td><td>호의 길이 l = 2πr × (x/360) &nbsp;|&nbsp; 넓이 S = πr² × (x/360) = <span class="cloze">1/2 rl</span></td></tr>
                </tbody>
              </table>
              <div class="trap-callout"><strong>⚠️ 함정 체크:</strong> 중심각이 2배가 되면 호의 길이와 부채꼴 넓이는 2배가 되지만, <strong>현의 길이</strong>는 정비례하지 않습니다! 부채꼴 <strong>둘레</strong> 구할 때 반지름 2개(+2r) 빼먹지 않기!</div>
            `
          }
        ]
      },
      {
        tabId: "math-solid",
        tabLabel: "2. 입체도형 · 통계",
        cards: [
          {
            title: "정다면체 · 회전체 · 겉넓이/부피 · 상대도수",
            html: `
              <table class="note-table">
                <thead><tr><th>정다면체 (5종)</th><th>면 모양</th><th>면(f)</th><th>꼭짓점(v)</th><th>모서리(e)</th></tr></thead>
                <tbody>
                  <tr><td>정사면체</td><td>정삼각형 (한 점 3개)</td><td>4</td><td>4</td><td>6</td></tr>
                  <tr><td>정육면체</td><td>정사각형 (한 점 3개)</td><td>6</td><td>8</td><td>12</td></tr>
                  <tr><td>정팔면체</td><td>정삼각형 (한 점 4개)</td><td>8</td><td>6</td><td>12</td></tr>
                  <tr><td>정십이면체</td><td><span class="cloze">정오각형</span> (한 점 3개)</td><td>12</td><td>20</td><td>30</td></tr>
                  <tr><td>정이십면체</td><td>정삼각형 (한 점 5개)</td><td>20</td><td>12</td><td>30</td></tr>
                </tbody>
              </table>
              <p><strong>입체도형 공식:</strong> 원뿔 옆넓이 = <span class="cloze">πrl</span> &nbsp;|&nbsp; 뿔의 부피 = <span class="cloze">1/3 × 밑넓이 × 높이</span> &nbsp;|&nbsp; 구 겉넓이 = <span class="cloze">4πr²</span> &nbsp;|&nbsp; 구 부피 = <span class="cloze">4/3 πr³</span></p>
              <p style="margin-bottom:0;"><strong>통계:</strong> 상대도수 = (계급 도수) ÷ (도수 총합), 총합은 항상 <span class="cloze">1</span>. 도수의 총합이 다른 두 집단 비교 시 유리!</p>
            `
          }
        ]
      }
    ],

    english: [
      {
        tabId: "eng-gram1",
        tabLabel: "1. 비교 · 준동사",
        cards: [
          {
            title: "원급·비교급·최상급 & 동명사 vs to부정사",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:28%;">핵심 문법</th><th>정리 및 주의 포인트</th></tr></thead>
                <tbody>
                  <tr><td><strong>비교급 강조</strong></td><td><span class="cloze">much, even, still, far, a lot</span> + 비교급 (<strong>very 불가!</strong>)</td></tr>
                  <tr><td><strong>최상급 주요 구문</strong></td><td>one of the + 최상급 + <span class="cloze">복수명사</span></td></tr>
                  <tr><td><strong>동명사 목적어 동사</strong></td><td>enjoy, finish, mind, give up, avoid + <span class="cloze">-ing</span></td></tr>
                  <tr><td><strong>to부정사 목적어 동사</strong></td><td>want, hope, decide, plan, promise + <span class="cloze">to V</span></td></tr>
                  <tr><td><strong>뜻이 달라지는 동사</strong></td><td>remember/forget + to V(<span class="cloze">미래 할 일</span>) vs -ing(<span class="cloze">과거 한 일</span>) / stop + -ing(~하던 것 멈춤) vs to V(~하기 위해 멈춤)</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        tabId: "eng-gram2",
        tabLabel: "2. 문장구조 · 수동태 · 관계사",
        cards: [
          {
            title: "4형식→3형식 · 시제 대용 · 수동태 · 관계대명사",
            html: `
              <table class="note-table">
                <thead><tr><th style="width:28%;">핵심 문법</th><th>정리</th></tr></thead>
                <tbody>
                  <tr><td><strong>4형식 → 3형식 전치사</strong></td><td>give/send/teach → <span class="cloze">to</span> | buy/make/cook/get → <span class="cloze">for</span> | ask → <span class="cloze">of</span></td></tr>
                  <tr><td><strong>시간·조건 부사절</strong></td><td>when, if 절에서는 미래 대신 <span class="cloze">현재 시제</span> 사용</td></tr>
                  <tr><td><strong>수동태</strong></td><td>be + p.p. (+ by 행위자). 자동사(happen)는 수동태 ❌. 관용: be covered <span class="cloze">with</span>, be interested in</td></tr>
                  <tr><td><strong>관계대명사</strong></td><td>사람: <span class="cloze">who</span> / 사물·동물: <span class="cloze">which</span> / 둘 다: that (단, 콤마 뒤 계속적 용법 that ❌)</td></tr>
                  <tr><td><strong>감각동사 · 빈도부사</strong></td><td>look/taste/feel + <span class="cloze">형용사</span> (부사 ❌) &nbsp;|&nbsp; 빈도부사 위치: <strong>be동사·조동사 뒤, 일반동사 앞</strong></td></tr>
                </tbody>
              </table>
            `
          }
        ]
      }
    ]
  }
};
