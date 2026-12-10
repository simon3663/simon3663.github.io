









window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.english = {
    subjectName: "영어",
    textbook: "중학교 영어 1 (동아출판 / 대표저자: 윤정미)",
    scope: "교과서 58p~71p, 92p~103p, 108p~119p, 130p~137p, 학습지",
    realExamInfo: "실제 시험: 선택형 20문항(80점) + 논술형 3문항(20점) | 연습 세트: 105문항",
    getUnit: (id) => {
        const mod = ((id - 1) % 30) + 1;
        if ([2, 8, 20, 28, 30, 35, 44, 68, 80, 86, 90].includes(mod) || [93].includes(id)) {
            return "형용사·부사의 원급·비교급·최상급";
        }
        if ([5, 18, 29, 34, 43, 47, 50, 51, 55, 60, 61, 63, 65, 67, 82, 83, 88, 89].includes(mod) || [92, 101, 102, 105].includes(id)) {
            return "동명사와 to부정사 (용법 및 동사별 목적어)";
        }
        if ([7, 16, 19, 22, 23, 26, 31, 32, 33, 36, 38, 39, 40, 41, 42, 45, 48, 49, 52, 54, 56, 57, 58, 59, 62, 64, 66, 70, 71, 72, 73, 75, 76, 77, 78, 79, 84, 85, 87].includes(mod) || [94, 95, 96, 98, 100, 104].includes(id)) {
            return "문장 구조·접속사·조동사·수여동사·수동태";
        }
        return "의사소통 표현 및 독해 (길 안내·건강·빈도·주제 추론)";
    }
    ,
    tips: {
        "형용사·부사의 원급·비교급·최상급": "비교급 강조 부사(much, even, still, far, a lot / very 불가), 'one of the + 최상급 + 복수명사', 그리고 'as + 원급 + as' 구문의 형태를 집중 점검하세요.",
        "동명사와 to부정사 (용법 및 동사별 목적어)": "enjoy·finish·mind·give up(동명사 목적어) vs want·hope·decide·plan(to부정사 목적어)을 암기하고, stop/remember 뒤에 -ing와 to부정사가 올 때의 의미 차이를 구별하세요.",
        "문장 구조·접속사·조동사·수여동사·수동태": "감각동사 뒤 형용사 보어, 4형식→3형식 전환 전치사(buy/make/cook → for, 나머지 → to), 시간·조건 부사절의 현재 시제 대용 규칙을 복습하세요.",
        "의사소통 표현 및 독해 (길 안내·건강·빈도·주제 추론)": "How often(빈도), How far(거리), How long(소요 시간) 의문문 응답 짝짓기와 글의 역접·인과 연결어(However, Therefore) 흐름을 파악하세요."
    },
    questions: [// === 1 ~ 30: 최다 빈출 (30문항) ===
    {
        id: 1,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "A: Excuse me. ________________________\nB: Go straight two blocks and turn left. It's on your right.",
        options: ["How can I get to the post office?", "What time does the movie start?", "How much is this T-shirt?", "Why are you late for school?", "What is your favorite subject?"],
        answer: 0,
        explanation: "직진 후 좌회전하라는 길 안내가 이어지므로 길을 묻는 표현 'How can I get to ~?'가 알맞습니다."
    }, {
        id: 2,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 빈칸에 들어갈 말로 어법상 가장 적절한 것은?",
        passage: "This smartphone is _________ than my old one.",
        options: ["light", "lighter", "lightest", "more lighter", "the lightest"],
        answer: 1,
        explanation: "비교급을 나타내는 'than'이 있으므로 1음절 형용사 light의 비교급인 'lighter'가 알맞습니다."
    }, {
        id: 3,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 대화에서 B의 증상으로 알맞은 것은?",
        passage: "A: What's wrong, Jisu? You don't look well.\nB: I have a terrible headache and a fever.",
        options: ["두통과 열", "치통과 복통", "콧물과 기침", "다리 골절", "눈의 피로"],
        answer: 0,
        explanation: "headache는 두통, fever는 열을 의미합니다."
    }, {
        id: 4,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 빈칸에 공통으로 들어갈 전치사는?",
        passage: "• The bank is _______ front of the library.\n• She is interested _______ Korean history.",
        options: ["at", "on", "in", "for", "with"],
        answer: 2,
        explanation: "'in front of(~앞에)', 'be interested in(~에 흥미가 있다)'에 공통으로 in이 들어갑니다."
    }, {
        id: 5,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 문장의 빈칸에 들어갈 형태로 가장 적절한 것은?",
        passage: "Minho enjoys _________ comic books in his free time.",
        options: ["read", "reads", "reading", "to read", "readed"],
        answer: 2,
        explanation: "동사 enjoy는 목적어로 동명사(-ing)만을 취합니다."
    }, {
        id: 6,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 빈도부사의 빈도가 높은 것부터 낮은 순서대로 바르게 나열된 것은?",
        options: ["always - usually - often - sometimes - never", "always - sometimes - often - usually - never", "never - sometimes - often - usually - always", "usually - always - often - never - sometimes", "often - always - usually - sometimes - never"],
        answer: 0,
        explanation: "always(100%) > usually(80%) > often(60%) > sometimes(30%) > never(0%) 순서입니다."
    }, {
        id: 7,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 우리말을 영어로 바르게 옮긴 것은?",
        passage: "너는 수업 시간에 휴대폰을 사용해서는 안 된다.",
        options: ["You must not use your cell phone in class.", "You don't have to use your cell phone in class.", "You may use your cell phone in class.", "You used to use your cell phone in class.", "You are able to use your cell phone in class."],
        answer: 0,
        explanation: "강한 금지('~해서는 안 된다')는 'must not + 동사원형'으로 표현합니다."
    }, {
        id: 8,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "Mount Everest is the _________ mountain in the world.",
        options: ["high", "higher", "highest", "most high", "more higher"],
        answer: 2,
        explanation: "'the + 최상급 + in + 범위' 구문이므로 'highest'가 정답입니다."
    }, {
        id: 9,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 대화의 빈칸에 들어갈 응답으로 가장 자연스러운 것은?",
        passage: "A: How often do you exercise?\nB: ________________________",
        options: ["Three times a week.", "For two hours.", "At the school gym.", "With my best friend.", "Because it is fun."],
        answer: 0,
        explanation: "'How often ~?'은 빈도를 묻는 의문문이므로 '일주일에 세 번(Three times a week)'이 알맞습니다."
    }, {
    "id": 10,
    "tag": "최다 빈출",
    "type": "choice",
    "points": 3,
    "question": "다음 단어의 영영풀이가 바르지 않은 것은?",
    "options": [
        "volunteer: a person doing work without pay",
        "recycle: to treat used materials so they can be used again",
        "destination: the place someone plans to visit",
        "ancient: belonging to the present or future",
        "tradition: a belief or custom passed down from the past"
    ],
    "answer": 3,
    "explanation": "ancient는 현재나 미래가 아니라 아주 오래전의, 고대의라는 뜻입니다.",
    "passage": ""
}, {
        id: 11,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 문장의 밑줄 친 부분과 쓰임이 같은 것은?",
        passage: "I went to the store <u>to buy</u> some milk.",
        options: ["She wants <u>to be</u> a doctor.", "He studied hard <u>to pass</u> the exam.", "<u>To learn</u> English is interesting.", "My hobby is <u>to collect</u> stamps.", "I have many books <u>to read</u>."],
        answer: 1,
        explanation: "보기의 'to buy'는 목적('~하기 위해')을 나타내는 to부정사의 부사적 용법입니다. ②도 시험에 합격하기 위해(목적)로 쓰였습니다."
    }, {
        id: 12,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 빈칸에 들어갈 접속사로 가장 적절한 것은?",
        passage: "It was raining heavily, _________ we canceled the picnic.",
        options: ["so", "but", "or", "because", "although"],
        answer: 0,
        explanation: "앞 절이 원인, 뒤 절이 결과이므로 결과를 이끄는 접속사 'so(그래서)'가 알맞습니다."
    }, {
        id: 13,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 4형식 문장을 3형식으로 바꿀 때 빈칸에 알맞은 전치사는?",
        passage: "My dad bought me a new bike.\n= My dad bought a new bike _______ me.",
        options: ["to", "for", "of", "at", "with"],
        answer: 1,
        explanation: "buy, make, cook, get 등의 수여동사는 3형식 전환 시 전치사 'for'를 씁니다."
    }, {
        id: 14,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "A: Can you do me a favor?\nB: ________________________ What is it?",
        options: ["Sure, no problem.", "I'm sorry to hear that.", "You're welcome.", "Nice to meet you.", "That's too bad."],
        answer: 0,
        explanation: "도움을 요청하는 'Can you do me a favor?'에 흔쾌히 수락하는 'Sure, no problem.'이 자연스럽습니다."
    }, {
        id: 15,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 중 밑줄 친 동명사의 문장 내 역할이 '주어'인 것은?",
        options: ["<u>Swimming</u> in the sea is exciting.", "She finished <u>cleaning</u> her room.", "My dream is <u>traveling</u> around the world.", "Thank you for <u>helping</u> me.", "He kept <u>talking</u> during the movie."],
        answer: 0,
        explanation: "①의 'Swimming in the sea'는 문장 맨 앞에서 주어 역할을 합니다."
    }, {
        id: 16,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 빈칸에 들어갈 말로 어법상 옳은 것은?",
        passage: "Look at the dark clouds. It _________ rain soon.",
        options: ["is going to", "was", "did", "have to", "used"],
        answer: 0,
        explanation: "근거 있는 가까운 미래의 예측은 'be going to + 동사원형'으로 나타냅니다."
    }, {
        id: 17,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 글의 제목으로 가장 적절한 것은?",
        passage: "Many animals sleep during the winter. Bears, frogs, and snakes save energy by sleeping when food is hard to find. This long winter sleep is called hibernation.",
        options: ["Why Animals Hibernate in Winter", "How to Feed Wild Bears", "Dangerous Snakes in the Forest", "Summer Vacation for Frogs", "Best Food for Winter"],
        answer: 0,
        explanation: "겨울철 먹이가 부족할 때 에너지를 아끼기 위해 동면(hibernation)하는 동물들의 이유를 설명하는 글입니다."
    }, {
        id: 18,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 중 어법상 옳은 문장은?",
        options: ["She decided to join the science club.", "He promised helping his sister.", "They plan going to Jeju Island.", "I hope seeing you again.", "We want visiting the museum."],
        answer: 0,
        explanation: "decide, promise, plan, hope, want는 모두 to부정사를 목적어로 취하는 동사입니다."
    }, {
        id: 19,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 빈칸에 들어갈 감각동사 뒤 보어로 알맞은 것은?",
        passage: "This lemon juice tastes very _________.",
        options: ["sour", "sourly", "sourness", "to sour", "souring"],
        answer: 0,
        explanation: "감각동사(taste, look, smell, sound, feel) 뒤에는 보어로 형용사('sour')가 옵니다."
    }, {
        id: 20,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 두 문장의 의미가 같도록 빈칸에 들어갈 말은?",
        passage: "Sujin is as tall as Mina.\n= Sujin and Mina are the same _________.",
        options: ["height", "weight", "age", "size", "color"],
        answer: 0,
        explanation: "키가 똑같다는 의미이므로 명사 'height(키, 신장)'가 알맞습니다."
    }, {
        id: 21,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 중 제안에 대한 응답으로 거절을 나타내는 표현은?",
        options: ["Why don't we go shopping? — I'd love to, but I have to study.", "Let's play basketball. — Sounds great!", "How about having pizza? — Why not?", "Shall we dance? — Sure, let's do that.", "What about watching a movie? — Good idea!"],
        answer: 0,
        explanation: "'I'd love to, but ~'은 정중하게 제안을 거절할 때 쓰는 표현입니다."
    }, {
        id: 22,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "If it _________ tomorrow, we will stay at home.",
        options: ["rains", "will rain", "rained", "raining", "is rain"],
        answer: 0,
        explanation: "시간·조건의 부사절(If ~)에서는 미래의 일이라도 현재 시제('rains')를 씁니다."
    }, {
        id: 23,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 중 능동태 문장을 수동태로 바르게 전환한 것은?",
        passage: "Many people love this song.",
        options: ["This song is loved by many people.", "This song was loved by many people.", "This song loves many people.", "Many people are loved by this song.", "This song is loving by many people."],
        answer: 0,
        explanation: "현재 시제 능동태의 수동태는 '주어 + am/is/are + 과거분사(p.p.) + by 행위자'입니다."
    }, {
        id: 24,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 대화의 흐름상 어색한 문장은?",
        passage: "(①) A: What are you going to do this weekend?\n(②) B: I'm going to visit my grandparents.\n(③) A: That sounds nice. Where do they live?\n(④) B: Yes, I visited them yesterday.\n(⑤) A: Have a great time!",
        options: ["①", "②", "③", "④", "⑤"],
        answer: 3,
        explanation: "어디에 사시는지('Where do they live?') 물었는데 '어제 방문했다'고 답한 ④가 어색합니다."
    }, {
    "id": 25,
    "tag": "최다 빈출",
    "type": "choice",
    "points": 3,
    "question": "다음 빈칸에 들어갈 말로 어법상 가장 적절한 것은?",
    "passage": "My brother _________ soccer after school every day.",
    "options": [
        "play",
        "plays",
        "playing",
        "to play",
        "played"
    ],
    "answer": 1,
    "explanation": "주어 My brother는 3인칭 단수이고 현재의 반복적인 일을 나타내므로 동사에 -s를 붙인 plays가 알맞습니다."
}, {
        id: 26,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 중 'don't have to'와 바꿔 쓸 수 있는 표현은?",
        options: ["don't need to", "must not", "cannot", "should", "had better"],
        answer: 0,
        explanation: "'don't have to'는 불필요('~할 필요가 없다')를 나타내므로 'don't need to'와 같습니다."
    }, {
        id: 27,
        tag: "최다 빈출",
        type: "choice",
        points: 3,
        question: "다음 글의 주제로 가장 적절한 것은?",
        passage: "To protect the Earth, we can do small things every day. Turn off the lights when you leave a room. Use a tumbler instead of paper cups. Ride a bike for short distances.",
        options: ["지구를 보호하기 위한 일상 속 작은 실천", "자전거를 안전하게 타는 방법", "종이컵의 역사와 제조 과정", "전기 요금을 계산하는 공식", "여행 짐을 효율적으로 싸는 법"],
        answer: 0,
        explanation: "불 끄기, 텀블러 사용, 자전거 타기 등 일상에서 지구를 지키는 방법을 소개하는 글입니다."
    }, {
        id: 28,
        tag: "최다 빈출",
        type: "essay",
        points: 3,
        question: "[논술형 1] 다음 우리말과 같은 뜻이 되도록 괄호 안의 단어들을 바르게 배열하시오.",
        passage: "우리말: 서울은 한국에서 가장 큰 도시이다.\n( largest / in / is / Seoul / the / city / Korea / . )",
        modelAnswer: "Seoul is the largest city in Korea.",
        explanation: "'주어 + be동사 + the + 최상급 + 명사 + in + 장소' 어순으로 배열합니다."
    }, {
        id: 29,
        tag: "최다 빈출",
        type: "essay",
        points: 3,
        question: "[논술형 2] 다음 4형식 문장을 3형식 문장으로 전환하여 쓰시오.",
        passage: "She gave me a birthday card.\n→ She gave ________________________________________.",
        modelAnswer: "She gave a birthday card to me.",
        explanation: "give는 3형식으로 전환할 때 간접목적어 앞에 전치사 'to'를 사용합니다."
    }, {
        id: 30,
        tag: "최다 빈출",
        type: "essay",
        points: 4,
        question: "[논술형 3] 다음 빈칸에 알맞은 동사의 형태를 쓰고 그 문법적 이유를 간단히 쓰시오.",
        passage: "He gave up ____________ (smoke) for his health.",
        modelAnswer: "형태: smoking / 이유: 동사구 'give up(포기하다)'은 목적어로 동명사(-ing)만을 취하기 때문이다.",
        explanation: "enjoy, finish, mind, give up, avoid 등은 동명사를 목적어로 취합니다."
    },
    // === 31 ~ 60: 최다 오답 (30문항) ===
    {
        id: 31,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 빈도부사의 위치가 어법상 옳은 문장은?",
        options: ["He is always kind to everyone.", "She goes usually to school by bus.", "They never are late for class.", "I play often soccer after school.", "We sometimes can see stars here."],
        answer: 0,
        explanation: "빈도부사는 'be동사·조동사 뒤, 일반동사 앞'에 위치합니다. (① be동사 is 뒤 위치 정확)"
    }, {
        id: 32,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 두 문장의 의미 차이가 가장 큰 것은?",
        options: ["He stopped smoking. / He stopped to smoke.", "She started to cry. / She started crying.", "I like to swim. / I like swimming.", "It began to snow. / It began snowing.", "He continued to work. / He continued working."],
        answer: 0,
        explanation: "'stop + -ing'는 '~하는 것을 멈추다(금연하다)', 'stop + to부정사'는 '~하기 위해 멈추다(담배 피우려고 멈추다)'로 뜻이 정반대입니다."
    }, {
        id: 33,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 어법상 틀린 문장은?",
        options: ["This book is much more interesting than that one.", "She is very taller than her brother.", "He runs far faster than me.", "Today is even colder than yesterday.", "My bag is a lot heavier than yours."],
        answer: 1,
        explanation: "비교급을 강조할 때는 much, even, still, far, a lot을 쓰며 'very'는 비교급을 수식할 수 없습니다."
    }, {
        id: 34,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 밑줄 친 'to'의 쓰임이 나머지 넷과 다른 하나는?",
        options: ["I need a chair <u>to sit</u> on.", "Give me something cold <u>to drink</u>.", "She has no friends <u>to talk</u> with.", "He went to the library <u>to study</u>.", "This is a good book <u>to read</u>."],
        answer: 3,
        explanation: "④는 목적('~하기 위해')을 나타내는 부사적 용법이고, 나머지는 모두 앞 명사를 수식하는 형용사적 용법입니다."
    }, {
        id: 35,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "BTS is one of the most popular _________ in the world.",
        options: ["singer", "singers", "a singer", "singing", "sang"],
        answer: 1,
        explanation: "'one of the + 최상급 + 복수명사(가장 ~한 것들 중 하나)' 구문이므로 복수명사 'singers'가 와야 합니다."
    }, {
        id: 36,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 밑줄 친 '-ing'의 쓰임이 다른 하나는?",
        options: ["Look at the <u>sleeping</u> baby.", "<u>Playing</u> tennis is my favorite hobby.", "She is good at <u>drawing</u> cartoons.", "My job is <u>teaching</u> math.", "He finished <u>writing</u> the report."],
        answer: 0,
        explanation: "①의 sleeping은 명사 baby를 꾸며 주는 '현재분사'이고, ②~⑤는 모두 '동명사'입니다."
    }, {
        id: 37,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 4형식 문장을 3형식으로 바꿀 때 전치사 'of'를 사용하는 동사는?",
        options: ["ask", "send", "teach", "make", "show"],
        answer: 0,
        explanation: "ask(묻다, 요청하다)는 3형식 전환 시 전치사 'of'를 씁니다(ask a favor of you)."
    }, {
        id: 38,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 수동태로 바꿀 수 없는 문장은?",
        options: ["An accident happened yesterday.", "Tom broke the window.", "Shakespeare wrote Hamlet.", "People speak English in Canada.", "My mother made this cake."],
        answer: 0,
        explanation: "happen(발생하다)은 목적어를 갖지 않는 자동사이므로 수동태(was happened)로 쓸 수 없습니다."
    }, {
    "id": 39,
    "tag": "최다 오답",
    "type": "choice",
    "points": 3,
    "question": "다음 중 동명사를 목적어로 취하는 동사가 쓰인 문장은?",
    "options": [
        "I enjoy listening to music.",
        "I decided to join the club.",
        "She hopes to visit Jeju.",
        "We plan to study together.",
        "He wants to buy a new bag."
    ],
    "answer": 0,
    "explanation": "enjoy는 목적어로 동명사(-ing)를 취하므로 listening이 알맞습니다.",
    "passage": ""
}, {
        id: 40,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 어법상 옳은 문장은?",
        options: ["Look at those sheeps on the hill.", "There are many deers in the park.", "She brushed her tooths after lunch.", "Two mice ran into the kitchen.", "The leafs turned red in autumn."],
        answer: 3,
        explanation: "mouse의 불규칙 복수형은 'mice'입니다. (sheep·deer는 단복수 동형, teeth, leaves)"
    }, {
        id: 41,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 문장에서 밑줄 친 'because'와 'because of'의 쓰임이 바른 것은?",
        options: ["We stayed inside <u>because</u> the heavy snow.", "He was absent <u>because of</u> he was sick.", "The game was delayed <u>because of</u> the rain.", "She smiled <u>because of</u> she was happy.", "I couldn't sleep <u>because</u> the noise."],
        answer: 2,
        explanation: "'because + 주어+동사(절)', 'because of + 명사(구)'가 옵니다. ③은 뒤에 명사구 'the rain'이 오므로 옳습니다."
    }, {
        id: 42,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "A: How long does it take to get to the station?\nB: ________________________",
        options: ["It takes about 15 minutes on foot.", "It is two kilometers away.", "I go there twice a week.", "Take bus number 7.", "It costs 1,500 won."],
        answer: 0,
        explanation: "'How long does it take ~?'은 소요 시간을 묻는 질문이므로 '걸어서 약 15분 걸린다'가 알맞습니다."
    }, {
        id: 43,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 가주어 'It'과 진주어 'to부정사' 구문으로 바르게 전환한 것은?",
        passage: "To learn a foreign language is not easy.",
        options: ["It is not easy to learn a foreign language.", "That is not easy to learn a foreign language.", "It is to learn a foreign language not easy.", "There is not easy to learn a foreign language.", "It not easy is to learn a foreign language."],
        answer: 0,
        explanation: "긴 to부정사 주어를 문장 뒤로 보내고 주어 자리에 가주어 'It'을 둡니다."
    }, {
        id: 44,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 감각동사 뒤 표현이 어법상 틀린 것은?",
        options: ["You look happily today.", "That sounds great!", "The flower smells sweet.", "This blanket feels very soft.", "The soup tastes salty."],
        answer: 0,
        explanation: "감각동사 look 뒤에는 부사(happily)가 아니라 형용사('happy')가 와야 합니다."
    }, {
        id: 45,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 명령문 + and / or의 의미 연결이 바른 것은?",
        options: ["Hurry up, or you will miss the bus. (서둘러라, 그렇지 않으면 버스를 놓칠 것이다.)", "Hurry up, and you will miss the bus.", "Study hard, or you will pass the test.", "Eat more vegetables, or you will be healthy.", "Wake up early, and you will be late."],
        answer: 0,
        explanation: "'명령문, and ~(~해라, 그러면 ~할 것이다)', '명령문, or ~(~해라, 그렇지 않으면 ~할 것이다)'입니다."
    }, {
        id: 46,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 'used to + 동사원형'의 의미로 가장 적절한 것은?",
        options: ["과거에 ~하곤 했다 (지금은 안 함)", "미래에 ~할 예정이다", "지금 ~하는 중이다", "~하는 데 익숙하다", "~하기 위해 사용되다"],
        answer: 0,
        explanation: "'used to + 동사원형'은 과거의 규칙적인 습관이나 상태를 나타냅니다."
    }, {
        id: 47,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "Remember _________ the door when you leave the house.",
        options: ["to lock", "locking", "locked", "lock", "locks"],
        answer: 0,
        explanation: "앞으로 해야 할 일(외출할 때 문을 잠그는 것)을 기억하라는 뜻이므로 'remember + to부정사'를 씁니다."
    }, {
        id: 48,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 접속사 'when'이 이끄는 절의 시제가 어법상 옳은 것은?",
        options: ["I will call you when I arrive in Busan.", "I will call you when I will arrive in Busan.", "She buys a new phone when she will save enough money.", "When it will stop raining, we will go out.", "He visits us when he will come to Seoul."],
        answer: 0,
        explanation: "시간을 나타내는 부사절(when ~)에서는 미래 시제 대신 현재 시제('arrive')를 씁니다."
    }, {
        id: 49,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 수동태 문장에서 'by + 행위자'를 생략하는 경우가 아닌 것은?",
        options: ["This painting was painted by Vincent van Gogh.", "English is spoken all over the world.", "My bike was stolen last night.", "Rice is grown in many Asian countries.", "The bridge was built in 1995."],
        answer: 0,
        explanation: "반 고흐처럼 특정한 창작자·행위자가 중요한 정보일 때는 'by + 행위자'를 생략하지 않습니다."
    }, {
        id: 50,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 문장에서 'too ~ to ...' 구문을 'so ~ that ... can't'로 바르게 전환한 것은?",
        passage: "The box is too heavy for me to lift.",
        options: ["The box is so heavy that I can't lift it.", "The box is so heavy that I can lift it.", "The box is so heavy that I couldn't lift.", "The box is too heavy that I can't lift it.", "The box is so heavy to lift it."],
        answer: 0,
        explanation: "현재 시제이므로 'so + 형용사 + that + 주어 + can't + 동사원형 + 목적어(it)'로 전환합니다."
    }, {
        id: 51,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 동명사 관용 표현의 뜻이 잘못 연결된 것은?",
        options: ["look forward to -ing: ~하기를 학수고대하다", "be busy -ing: ~하느라 바쁘다", "feel like -ing: ~하고 싶다", "cannot help -ing: ~할 수 없다", "spend 시간 -ing: ~하며 시간을 보내다"],
        answer: 3,
        explanation: "'cannot help -ing'는 '~하지 않을 수 없다'라는 뜻입니다."
    }, {
        id: 52,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 감탄문의 어순이 올바른 것은?",
        options: ["What a lovely day it is!", "How a lovely day it is!", "What lovely day it is!", "How lovely day it is!", "What a lovely is it day!"],
        answer: 0,
        explanation: "감탄문은 'What + a/an + 형용사 + 단수명사 (+ 주어 + 동사)!' 또는 'How + 형용사/부사 (+ 주어 + 동사)!' 어순입니다."
    }, {
        id: 53,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 대화에서 B가 A에게 충고하는 표현으로 가장 적절한 것은?",
        passage: "A: I'm always tired in the morning.\nB: ________________________",
        options: ["You should go to bed earlier.", "You must not sleep at night.", "Why don't you drink more coffee?", "I'm glad you are tired.", "You don't have to wake up."],
        answer: 0,
        explanation: "아침마다 피곤하다는 친구에게 일찍 자라고 조언하는 'You should ~'가 가장 적절합니다."
    }, {
        id: 54,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 'other / another / the other'의 쓰임이 바른 것은?",
        options: ["I have two pets. One is a dog, and the other is a cat.", "This cup is dirty. Please give me other.", "Some people like coffee, and another like tea.", "She has three sons. One is a doctor, and other is a teacher.", "I don't like this shirt. Show me the others one."],
        answer: 0,
        explanation: "둘 중 하나는 One, 나머지 하나는 정해진 대상이므로 'the other'를 씁니다."
    }, {
        id: 55,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 어법상 옳은 문장은?",
        options: ["She made me to clean the classroom.", "My parents let me go to the concert.", "He helped me carrying the heavy box.", "I saw him to cross the street.", "The teacher made us writing an essay."],
        answer: 1,
        explanation: "사역동사(make, have, let)는 목적격 보어로 동사원형('go')을 취합니다."
    }, {
        id: 56,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 문장의 부가의문문으로 알맞은 것은?",
        passage: "You didn't finish your homework, _________?",
        options: ["did you", "didn't you", "do you", "don't you", "were you"],
        answer: 0,
        explanation: "앞 문장이 과거 부정('didn't')이므로 부가의문문은 과거 긍정('did you')으로 만듭니다."
    }, {
        id: 57,
        tag: "최다 오답",
        type: "choice",
        points: 3,
        question: "다음 중 전치사 'during / for'와 접속사 'while'이 바르게 쓰인 문장은?",
        options: ["I fell asleep during the movie.", "I fell asleep while the movie.", "She called me during I was cooking.", "He stayed in London for three weeks ago.", "We talked during two hours."],
        answer: 0,
        explanation: "'during + 특정 기간 명사(the movie)', 'for + 숫자 시간(two hours)', 'while + 주어+동사'가 원칙입니다."
    }, {
    "id": 58,
    "tag": "최다 오답",
    "type": "essay",
    "points": 3,
    "question": "[논술형 4] 다음 우리말을 괄호 안의 단어를 활용하여 영어 문장으로 쓰시오.",
    "passage": "나는 어제 도서관에서 친구를 만났다. (met / my friend / at the library / yesterday)",
    "modelAnswer": "I lost the watch which(또는 that) my grandfather gave to me.",
    "explanation": "과거의 일을 나타내므로 met를 사용하여 과거 시제 문장을 완성합니다."
}, {
        id: 59,
        tag: "최다 오답",
        type: "essay",
        points: 3,
        question: "[논술형 5] 다음 능동태 문장을 수동태 문장으로 전환하시오. (시제에 주의할 것)",
        passage: "Thomas Edison invented the light bulb.\n→ The light bulb ________________________________________.",
        modelAnswer: "The light bulb was invented by Thomas Edison.",
        explanation: "과거 시제(invented)이고 주어가 단수(The light bulb)이므로 'was invented by ~'로 씁니다."
    }, {
        id: 60,
        tag: "최다 오답",
        type: "essay",
        points: 4,
        question: "[논술형 6] 다음 우리말을 영어로 옮길 때, 의미상 주어 'for + 목적격'을 사용하여 완전한 영어 문장으로 쓰시오.",
        passage: "우리말: 그가 그 문제를 푸는 것은 불가능하다. (impossible, solve, the problem)",
        modelAnswer: "It is impossible for him to solve the problem.",
        explanation: "가주어 It + is + impossible + 의미상 주어(for him) + 진주어(to solve the problem) 구조로 작성합니다."
    },
    // === 61 ~ 90: 킬러 문제 (30문항) ===
    {
    "id": 61,
    "tag": "킬러 문제",
    "type": "choice",
    "points": 4,
    "question": "다음 글의 밑줄 친 (A)~(E) 중 어법상 틀린 것을 고르시오.",
    "passage": "Yesterday, I (A) <u>go</u> to the park. I (B) <u>met</u> my friend there. We (C) <u>played</u> badminton and (D) <u>had</u> a great time. We (E) <u>came</u> home before dinner.",
    "options": [
        "(A)",
        "(B)",
        "(C)",
        "(D)",
        "(E)"
    ],
    "answer": 0,
    "explanation": "Yesterday가 있으므로 과거형 went를 써야 합니다."
}, {
        id: 62,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 대화의 내용과 일치하지 않는 것은?",
        passage: "Boy: Excuse me, how can I get to the National Museum?\nGirl: Go straight three blocks and turn right at the corner. You'll see a big bakery on your left. The museum is right across from the bakery.\nBoy: Thank you! How long will it take?\nGirl: About 10 minutes on foot.",
        options: ["소년은 국립박물관에 가는 길을 묻고 있다.", "세 블록 직진한 후 모퉁이에서 우회전해야 한다.", "모퉁이를 돌면 오른쪽에 큰 빵집이 보인다.", "국립박물관은 빵집 바로 맞은편에 있다.", "걸어서 약 10분 정도 걸린다."],
        answer: 2,
        explanation: "'You'll see a big bakery on your left.'라고 했으므로 빵집은 왼쪽에 있습니다."
    }, {
        id: 63,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 빈칸 (A), (B)에 들어갈 말로 바르게 짝지어진 것은?",
        passage: "• I forgot _________ (A) my umbrella, so I got all wet in the rain.\n• I'll never forget _________ (B) the Northern Lights in Iceland last year.",
        options: ["(A) to bring - (B) seeing", "(A) bringing - (B) to see", "(A) to bring - (B) to see", "(A) bringing - (B) seeing", "(A) bring - (B) saw"],
        answer: 0,
        explanation: "(A) 우산을 챙겨야 할 일을 잊었다(미래 행동) → to bring, (B) 작년에 오로라를 보았던 과거 경험을 잊지 못한다 → seeing입니다."
    }, {
        id: 64,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 어법상 옳은 문장만을 있는 대로 고른 것은?",
        passage: "ㄱ. Neither Tom nor his friends was at the party.\nㄴ. Both Jenny and Kevin like classical music.\nㄷ. Not only you but also she is invited to the show.\nㄹ. Either you or I are wrong.",
        options: ["ㄴ, ㄷ", "ㄱ, ㄴ", "ㄷ, ㄹ", "ㄱ, ㄷ", "ㄴ, ㄹ"],
        answer: 0,
        explanation: "Both A and B는 복수 취급(like), Not only A but also B / Either A or B / Neither A nor B는 B에 동사 수를 일치시킵니다(she is, I am, his friends were)."
    }, {
        id: 65,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 글의 빈칸에 들어갈 연결어로 가장 적절한 것은?",
        passage: "Many people think bats are blind. _________, bats can actually see quite well. They also use sound waves to find insects in the dark.",
        options: ["However", "Therefore", "For example", "In addition", "As a result"],
        answer: 0,
        explanation: "박쥐가 앞을 못 본다는 통념과 반대로 실제로는 꽤 잘 본다는 역접의 내용이 이어지므로 'However(하지만)'가 알맞습니다."
    }, {
        id: 66,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 수동태 전환이 어법상 가장 올바른 것은?",
        options: ["The chef cooked the meal. → The meal was cooked by the chef.", "She gave me a book. → A book was given me by her.", "They built the house. → The house built by them.", "Someone stole my bag. → My bag is stolen last night.", "The news surprised us. → We were surprised by the news."],
        answer: 0,
        explanation: "①은 과거 시제 수동태가 정확합니다. (② to me 누락, ③ was built, ④ was stolen, ⑤ be surprised at)"
    }, {
        id: 67,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 밑줄 친 부분이 어법상 틀린 것은?",
        options: ["She is capable of <u>solving</u> the puzzle.", "He is looking forward to <u>meet</u> his cousins.", "Thank you for <u>inviting</u> me to dinner.", "Instead of <u>watching</u> TV, read a book.", "Without <u>saying</u> a word, he left the room."],
        answer: 1,
        explanation: "'look forward to'의 to는 전치사이므로 뒤에 동명사 'meeting'이 와야 합니다."
    }, {
        id: 68,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 두 문장의 의미가 서로 다른 것은?",
        options: ["No other river in the world is longer than the Nile. = The Nile is the longest river in the world.", "Tom is not as tall as Mike. = Mike is taller than Tom.", "This watch is twice as expensive as that one. = This watch is two times more expensive than that one.", "She speaks English better than anyone else in her class. = She speaks English the best in her class.", "Health is more important than anything else. = Nothing is less important than health."],
        answer: 4,
        explanation: "'Nothing is more important than health(건강보다 더 중요한 것은 없다)'가 최상급 의미이며, less를 쓰면 '건강보다 덜 중요한 것이 없다'가 되어 반대가 됩니다."
    }, {
        id: 69,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 글의 흐름으로 보아 주어진 문장이 들어가기에 가장 적절한 곳은?",
        passage: "[주어진 문장] Instead, they used shells, salt, or cocoa beans to buy things.\n\nLong ago, people did not have paper money or coins. ( ① ) At first, they traded goods directly, such as exchanging fish for rice. ( ② ) However, direct trade was not always convenient. ( ③ ) For example, what if the rice farmer did not want fish? ( ④ ) To solve this problem, people started using valuable items as money. ( ⑤ ) These items were easy to carry and everyone agreed on their value.",
        options: ["①", "②", "③", "④", "⑤"],
        answer: 4,
        explanation: "화폐 대신 가치 있는 물건을 돈으로 쓰기 시작했다는 문장(④ 뒤) 다음에 구체적 예시(조개껍데기, 소금, 카카오콩)가 오는 ⑤가 가장 적절합니다."
    }, {
    "id": 70,
    "tag": "킬러 문제",
    "type": "choice",
    "points": 4,
    "question": "다음 중 to부정사의 쓰임이 나머지 넷과 다른 하나는?",
    "options": [
        "I want to be a doctor.",
        "She decided to take a walk.",
        "He hopes to visit London.",
        "We need to finish our homework.",
        "I got up early to catch the bus."
    ],
    "answer": 4,
    "explanation": "①~④의 to부정사는 동사의 목적어이고, ⑤는 목적을 나타내는 부사적 용법입니다.",
    "passage": ""
}, {
    "id": 71,
    "tag": "킬러 문제",
    "type": "choice",
    "points": 4,
    "question": "다음 문장에서 어법상 어색한 부분을 바르게 고친 것은?",
    "passage": "She can sings very well.",
    "options": [
        "can sings → can sing",
        "can → cans",
        "very → much",
        "well → good",
        "sings → singing"
    ],
    "answer": 0,
    "explanation": "조동사 can 뒤에는 동사원형이 오므로 sings를 sing으로 고칩니다."
}, {
        id: 72,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 '사역동사'와 '지각동사' 문장의 어법이 모두 옳은 것은?",
        options: ["I heard someone call my name, and my mom let me go out.", "She made him to wash the dishes.", "We saw the birds flew in the sky.", "He had his hair cutted yesterday.", "They watched the children to play soccer."],
        answer: 0,
        explanation: "지각동사(heard) + 목적어 + 동사원형(call), 사역동사(let) + 목적어 + 동사원형(go) 모두 어법에 맞습니다."
    }, {
        id: 73,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 글에서 필자가 주장하는 바로 가장 적절한 것은?",
        passage: "When you read news online, don't believe everything right away. Some headlines are written just to get clicks. Always check who wrote the article, when it was published, and whether other reliable sources report the same facts.",
        options: ["온라인 뉴스를 읽을 때는 출처와 사실 여부를 비판적으로 확인해야 한다.", "클릭 수가 많은 기사일수록 가장 정확한 뉴스이다.", "종이 신문은 온라인 뉴스보다 항상 느리다.", "기사 제목만 읽고 댓글을 다는 것이 좋다.", "모든 온라인 뉴스 사이트를 폐쇄해야 한다."],
        answer: 0,
        explanation: "작성자, 발행일, 다른 신뢰할 수 있는 출처 확인 등 비판적 뉴스 읽기를 강조하는 글입니다."
    }, {
        id: 74,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 밑줄 친 'as'의 의미가 나머지 넷과 다른 하나는?",
        options: ["<u>As</u> it was getting dark, we hurried home.", "<u>As</u> I had no money, I couldn't buy the ticket.", "She couldn't come <u>as</u> she had a cold.", "<u>As</u> time went by, he became famous.", "<u>As</u> you know, Earth orbits the Sun."],
        answer: 4,
        explanation: "①~③은 이유('~때문에'), ④는 비례('~함에 따라'), ⑤는 양태('~하듯이')의 의미로 쓰였습니다."
    }, {
        id: 75,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 두 문장을 분사구문으로 바르게 전환한 것은?",
        passage: "Because she felt tired, she went to bed early.",
        options: ["Feeling tired, she went to bed early.", "Felt tired, she went to bed early.", "To feel tired, she went to bed early.", "Because feeling tired, she went to bed early.", "She feeling tired, went to bed early."],
        answer: 0,
        explanation: "접속사(Because)와 동일한 주어(she)를 생략하고 능동 시제 동사(felt)를 현재분사 'Feeling'으로 바꿉니다."
    }, {
        id: 76,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 대명사 'it'의 쓰임이 나머지 넷과 다른 하나는?",
        options: ["<u>It</u> is important to keep your promises.", "<u>It</u> is very cold and windy outside today.", "<u>It</u> takes thirty minutes to walk to school.", "<u>It</u> is five kilometers from here to the beach.", "<u>It</u> seems that he is telling the truth."],
        answer: 0,
        explanation: "①은 to부정사 진주어를 대신하는 가주어 It이고, ②(날씨), ③(시간), ④(거리), ⑤(비인칭/상황)는 비인칭 주어입니다."
    }, {
        id: 77,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 간접의문문의 어순이 올바른 문장은?",
        options: ["Do you know where she lives?", "Can you tell me what time is it?", "I wonder why did he leave early.", "Do you think who will win the game?", "Please tell me how much does this cost."],
        answer: 0,
        explanation: "간접의문문은 '의문사 + 주어 + 동사'의 평서문 어순을 따릅니다. (④ think 동사일 때는 Who do you think ~)"
    }, {
        id: 78,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 글의 밑줄 친 'this'가 가리키는 것으로 가장 적절한 것은?",
        passage: "In Venice, Italy, there are no cars or buses. Instead of roads, the city has more than 150 canals. People travel around the city by boat or on foot. Because of <u>this</u>, Venice is famous as the 'City of Water.'",
        options: ["도로 대신 150개 이상의 운하가 있고 배나 도보로 이동하는 도시 구조", "자동차와 버스가 매우 많은 교통 체증", "이탈리아에서 가장 높은 산악 지형", "사막 한가운데 건설된 인공 호수", "지하철 노선이 세계에서 가장 긴 점"],
        answer: 0,
        explanation: "도로 대신 수백 개의 운하가 있어 배로 이동하는 베네치아의 독특한 특징을 가리킵니다."
    }, {
        id: 79,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 어법상 틀린 문장을 모두 고르면?",
        passage: "ㄱ. If I were a bird, I could fly to you.\nㄴ. I wish I have a magic wand right now.\nㄷ. She talks as if she knew everything.\nㄹ. If he studied harder, he will pass the exam.",
        options: ["ㄴ, ㄹ", "ㄱ, ㄷ", "ㄱ, ㄴ", "ㄷ, ㄹ", "ㄱ, ㄹ"],
        answer: 0,
        explanation: "가정법 과거에서는 주절과 종속절 모두 과거 시제(had, would pass)를 사용하므로 ㄴ과 ㄹ이 틀렸습니다."
    }, {
        id: 80,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "The _________ you practice, the _________ you will play the piano.",
        options: ["more - better", "most - best", "more - good", "much - well", "many - best"],
        answer: 0,
        explanation: "'The + 비교급 ~, the + 비교급 ...(~하면 할수록 더 ~하다)' 구문이므로 'more - better'가 정답입니다."
    }, {
        id: 81,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 밑줄 친 단어의 품사와 의미가 바르게 연결된 것은?",
        options: ["We need to <u>book</u> a hotel room. (동사: 예약하다)", "He gave me a <u>present</u>. (동사: 발표하다)", "Please <u>water</u> the plants every morning. (명사: 물)", "She is a <u>kind</u> person. (명사: 종류)", "I will <u>watch</u> the game tonight. (명사: 손목시계)"],
        answer: 0,
        explanation: "'book'이 동사로 쓰이면 '예약하다'라는 뜻을 가집니다."
    }, {
        id: 82,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 'to부정사의 의미상 주어'가 어법상 옳은 문장은?",
        options: ["It was very kind of you to help me.", "It is foolish for her to make the same mistake.", "It is dangerous of children to play near the road.", "It was careless for him to leave the door open.", "It is necessary of us to recycle plastic."],
        answer: 0,
        explanation: "kind, nice, wise, foolish, careless 등 사람의 성품을 나타내는 형용사 뒤에는 'of + 목적격'을 쓰고, dangerous, necessary 등 일반 형용사 뒤에는 'for + 목적격'을 씁니다."
    }, {
        id: 83,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 문장을 'enough to' 구문으로 바르게 전환한 것은?",
        passage: "He is so smart that he can solve the riddle.",
        options: ["He is smart enough to solve the riddle.", "He is enough smart to solve the riddle.", "He is too smart to solve the riddle.", "He is smart enough for solve the riddle.", "He is so smart enough to solve the riddle."],
        answer: 0,
        explanation: "'형용사/부사 + enough + to부정사(~할 만큼 충분히 ~한)' 어순이 올바릅니다."
    }, {
        id: 84,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 수동태 문장으로 바꿀 때 전치사 'by' 이외의 전치사를 쓰는 관용 표현이 바른 것은?",
        options: ["The mountain was covered with snow.", "We were satisfied by the result.", "She is interested to music.", "The box is filled of books.", "He is known at everyone in town."],
        answer: 0,
        explanation: "'be covered with(~로 덮여 있다)', 'be satisfied with', 'be interested in', 'be filled with', 'be known to'가 올바른 표현입니다."
    }, {
        id: 85,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "A: I'm nervous about tomorrow's English speech contest.\nB: ________________________ You practiced so hard!",
        options: ["Don't worry. You'll do a great job.", "You should give up right now.", "I'm afraid you will fail.", "Why didn't you practice at all?", "That's none of my business."],
        answer: 0,
        explanation: "발표 대회를 앞두고 긴장한 친구를 격려하는 'Don't worry. You'll do a great job.'가 알맞습니다."
    }, {
        id: 86,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 중 원급 비교 'as ~ as'의 부정 표현이 바르게 쓰인 것은?",
        options: ["Today is not as hot as yesterday.", "Today is not hotter as yesterday.", "Today is as not hot as yesterday.", "Today is not as hotter as yesterday.", "Today is not hot so yesterday."],
        answer: 0,
        explanation: "원급 비교 부정은 'not as(so) + 원급 + as' 형태로 씁니다."
    }, {
        id: 87,
        tag: "킬러 문제",
        type: "choice",
        points: 4,
        question: "다음 글의 내용과 일치하는 것은?",
        passage: "The 'Slow Food' movement started in Italy in 1986. It began as a protest against the opening of a fast-food restaurant near the Spanish Steps in Rome. Slow Food encourages people to enjoy traditional local foods, support local farmers, and take time to share meals with family and friends.",
        options: ["슬로 푸드 운동은 1986년 이탈리아에서 시작되었다.", "로마에 패스트푸드점이 문을 여는 것을 환영하며 시작되었다.", "수입 인스턴트식품 소비를 적극 권장한다.", "혼자서 최대한 빨리 식사하는 것을 목표로 한다.", "지역 농민들의 농산물 재배를 반대한다."],
        answer: 0,
        explanation: "첫 문장 'The Slow Food movement started in Italy in 1986.'과 일치합니다."
    }, {
        id: 88,
        tag: "킬러 문제",
        type: "essay",
        points: 4,
        question: "[논술형 7] 다음 우리말을 영어로 옮길 때, 'spend + 시간 + -ing' 구문을 활용하여 완전한 문장으로 쓰시오.",
        passage: "우리말: 나는 어제 내 방을 청소하는 데 두 시간을 보냈다.",
        modelAnswer: "I spent two hours cleaning my room yesterday.",
        explanation: "과거 시제(spent) + 시간(two hours) + 동명사(cleaning) 순서로 영작합니다."
    }, {
        id: 89,
        tag: "킬러 문제",
        type: "essay",
        points: 4,
        question: "[논술형 8] 다음 두 문장의 의미 차이를 우리말로 각각 정확히 서술하시오.",
        passage: "(1) Remember to post the letter.\n(2) Remember posting the letter.",
        modelAnswer: "(1)은 '(앞으로) 그 편지를 부쳐야 할 것을 기억해라'라는 뜻이고, (2)는 '(과거에) 그 편지를 부쳤던 것을 기억해라'라는 뜻이다.",
        explanation: "remember + to부정사(미래 할 일) vs remember + 동명사(과거 한 일)의 의미 차이를 명확히 구별합니다."
    }, {
    "id": 90,
    "tag": "킬러 문제",
    "type": "essay",
    "points": 4,
    "question": "[논술형 9] 다음 문장에서 어법상 틀린 곳 두 군데를 찾아 바르게 고쳐 전체 문장을 다시 쓰시오.",
    "passage": "He don’t likes playing basketball.",
    "modelAnswer": "She is one of the smartest students who have ever studied at this school.",
    "explanation": "주어 He에 맞게 don’t를 doesn’t로 고치고, 조동사 does 뒤의 likes를 동사원형 like로 고칩니다. 정답: He doesn’t like playing basketball."
},
    // === 91 ~ 105: 추가 변형 (15문항) ===
    {
        id: 91,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "A: What's the weather like in London today?\nB: ________________________ Don't forget your umbrella.",
        options: ["It's rainy and windy.", "It's Monday today.", "I like sunny days.", "London is in the UK.", "It's ten o'clock."],
        answer: 0,
        explanation: "우산을 챙기라고 했으므로 비가 오고 바람이 분다는 날씨 응답 ①이 알맞습니다."
    }, {
        id: 92,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "Would you mind _________ the window? It's a bit chilly in here.",
        options: ["closing", "to close", "close", "closed", "closes"],
        answer: 0,
        explanation: "동사 mind(꺼리다)는 동명사(-ing)만을 목적어로 취합니다."
    }, {
        id: 93,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 중 형용사의 비교급·최상급 변화가 잘못된 것은?",
        options: ["good - better - best", "bad - worse - worst", "many - more - most", "happy - more happy - most happy", "big - bigger - biggest"],
        answer: 3,
        explanation: "'자음 + y'로 끝나는 2음절 형용사 happy는 y를 i로 고치고 -er/-est를 붙여 'happier - happiest'로 변합니다."
    }, {
        id: 94,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "We must keep our classroom _________.",
        options: ["clean", "cleanly", "cleaning", "to clean", "cleanedly"],
        answer: 0,
        explanation: "'keep + 목적어 + 목적격 보어(형용사)' 5형식 구문이므로 형용사 'clean'이 알맞습니다."
    }, {
    "id": 95,
    "tag": "추가 변형",
    "type": "choice",
    "points": 3,
    "question": "다음 빈칸에 들어갈 말로 어법상 가장 적절한 것은?",
    "options": [
        "clean",
        "cleans",
        "is cleaned",
        "cleaning",
        "to clean"
    ],
    "answer": 2,
    "explanation": "교실은 청소를 당하는 대상이므로 수동태 be동사+과거분사 형태인 is cleaned가 알맞습니다.",
    "passage": "The classroom ______ every day."
}, {
        id: 96,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 문장을 부정문으로 바르게 고친 것은?",
        passage: "She has to wear a school uniform on Fridays.",
        options: ["She doesn't have to wear a school uniform on Fridays.", "She hasn't to wear a school uniform on Fridays.", "She don't have to wear a school uniform on Fridays.", "She doesn't has to wear a school uniform on Fridays.", "She not have to wear a school uniform on Fridays."],
        answer: 0,
        explanation: "일반동사 has to의 현재시제 부정은 'doesn't have to + 동사원형'입니다."
    }, {
        id: 97,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "A: How much are these apples?\nB: ________________________",
        options: ["They are 5,000 won for five.", "There are five apples on the table.", "I ate two apples this morning.", "They are red and sweet.", "In the fruit shop."],
        answer: 0,
        explanation: "가격을 묻는 'How much ~?'에는 금액으로 답해야 합니다."
    }, {
        id: 98,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 중 동사의 과거형과 과거분사형이 바르게 연결된 것은?",
        options: ["write - wrote - written", "break - broke - breaked", "sing - sang - singed", "go - went - goed", "take - took - taked"],
        answer: 0,
        explanation: "write - wrote - written, break - broke - broken, sing - sang - sung, go - went - gone, take - took - taken입니다."
    }, {
        id: 99,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 글의 내용상 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "When you have a cold, you should drink plenty of warm water and get enough _________. It helps your body recover faster.",
        options: ["rest", "junk food", "stress", "cold ice", "noise"],
        answer: 0,
        explanation: "감기에 걸렸을 때 따뜻한 물을 마시고 충분한 휴식(rest)을 취해야 회복이 빠릅니다."
    }, {
        id: 100,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 중 'There is / There are' 구문이 어법상 옳은 것은?",
        options: ["There are a lot of books on the desk.", "There is many people in the park.", "There are a cat under the chair.", "There was two apples in the basket.", "There were a big tree in the yard."],
        answer: 0,
        explanation: "be동사 뒤에 오는 명사 'a lot of books'가 복수이므로 'There are'가 옳습니다."
    }, {
        id: 101,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 빈칸에 들어갈 말로 가장 적절한 것은?",
        passage: "He turned on the computer _________ check his email.",
        options: ["in order to", "in order that", "so that", "because of", "for"],
        answer: 0,
        explanation: "목적('~하기 위해')을 나타내는 'in order to + 동사원형'이 알맞습니다."
    }, {
        id: 102,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 중 '동명사'와 'to부정사' 둘 다 목적어로 취할 수 있으며 뜻 차이도 거의 없는 동사는?",
        options: ["like", "enjoy", "finish", "decide", "mind"],
        answer: 0,
        explanation: "like, love, hate, start, begin, continue는 to부정사와 동명사를 모두 목적어로 취하며 의미 차이가 거의 없습니다."
    }, {
        id: 103,
        tag: "추가 변형",
        type: "choice",
        points: 3,
        question: "[추가 변형] 다음 대화에서 B의 마지막 말의 의도로 가장 적절한 것은?",
        passage: "A: I lost my favorite pen.\nB: Why don't you check the lost and found office?",
        options: ["제안하기", "사과하기", "거절하기", "감사하기", "허락 구하기"],
        answer: 0,
        explanation: "'Why don't you + 동사원형?'은 상대방에게 '~하는 게 어때?'라고 제안·권유하는 표현입니다."
    }, {
    "id": 104,
    "tag": "추가 변형",
    "type": "essay",
    "points": 4,
    "question": "[논술형 10-추가] 우리말과 같은 뜻이 되도록 괄호 안의 단어를 바르게 배열하여 영작하시오.",
    "passage": "그녀는 매일 아침 버스를 탄다. (takes / the bus / every morning / she)",
    "modelAnswer": "I have a friend who can speak three foreign languages.",
    "explanation": "주어 She 다음에 동사 takes, 목적어 the bus, 시간 표현 every morning 순서로 씁니다. 정답: She takes the bus every morning."
}, {
        id: 105,
        tag: "추가 변형",
        type: "essay",
        points: 4,
        question: "[논술형 11-추가] 우리말과 같은 뜻이 되도록 'so ~ that ... can't' 구문을 활용하여 영작하시오.",
        passage: "우리말: 나는 너무 피곤해서 숙제를 끝낼 수 없었다.\n( tired / I / was / so / finish / couldn't / that / I / my homework / . )",
        modelAnswer: "I was so tired that I couldn't finish my homework.",
        explanation: "과거 시제에 맞추어 'so + 형용사(tired) + that + 주어 + couldn't + 동사원형'으로 배열합니다."
    }]
};



