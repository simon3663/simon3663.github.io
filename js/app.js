(function () {
  const STORAGE_KEY = "gochon_1_2_final_v1";
  const CIRCLE_NUMS = ["①", "②", "③", "④", "⑤"];

  const defaultState = {
    theme: "light",
    ddayDate: "2026-12-14",
    currentView: "home",
    currentSubject: "korean",
    noteTabBySubject: {},
    blindMode: false,
    currentTagFilter: "ALL",
    practiceLayout: "web",
    reviewSubtab: "essay",
    realMockIdsBySubject: {},
    mixedIdsBySubject: {},
    userAnswers: {},
    essayGrades: {},
    bookmarks: {},
    wrongHistory: {},
    lastScores: {}
  };

  let state = loadState();
  let isGraded = false;
  let wrongOnlyIds = [];
  let forcePrintAnswers = false;
  let isExamMode = false;
  let examTimerInterval = null;
  let examRemainingSeconds = 45 * 60;
  let revealedEssaySamples = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getSubjectMeta(subjId) {
    return window.GOCHON_META.subjects.find((s) => s.id === subjId);
  }

  function getExamData(subjId) {
    return window.EXAM_DATA[subjId];
  }

  // =========================================================
  // Initialization & Theme / D-Day
  // =========================================================
  function init() {
    applyTheme();
    updateDdayUI();
    renderHome();
    switchView(state.currentView || "home", true);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
    const label = document.getElementById("theme-label");
    if (label) {
      label.innerText = state.theme === "dark" ? "라이트" : "다크";
    }
  }

  window.toggleTheme = function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  };

  function updateDdayUI() {
    const btn = document.getElementById("dday-btn");
    const valEl = document.getElementById("home-dday-val");
    const subEl = document.getElementById("home-dday-sub");

    if (!state.ddayDate) {
      if (btn) btn.innerText = "D-Day 설정";
      if (valEl) valEl.innerText = "날짜 미지정";
      if (subEl) subEl.innerText = "상단 버튼에서 시험일 지정";
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(state.ddayDate + "T00:00:00");
    const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24));

    let label = "";
    if (diffDays > 0) label = `D-${diffDays}`;
    else if (diffDays === 0) label = "D-Day";
    else label = `D+${Math.abs(diffDays)}`;

    if (btn) btn.innerText = `기말 ${label}`;
    if (valEl) valEl.innerText = label;
    if (subEl) subEl.innerText = `${state.ddayDate} 기준`;
  }

  window.openDdayModal = function () {
    const input = document.getElementById("dday-date-input");
    if (input) input.value = state.ddayDate || "";
    document.getElementById("dday-modal").classList.remove("hidden");
  };

  window.closeDdayModal = function () {
    document.getElementById("dday-modal").classList.add("hidden");
  };

  window.saveDdayDate = function () {
    const input = document.getElementById("dday-date-input");
    state.ddayDate = input ? input.value : "";
    saveState();
    updateDdayUI();
    closeDdayModal();
  };

  // =========================================================
  // View & Subject Navigation
  // =========================================================
  window.switchView = function (viewName, skipSave) {
    state.currentView = viewName;
    if (!skipSave) saveState();

    ["home", "notes", "practice", "review"].forEach((v) => {
      const sec = document.getElementById(`view-${v}`);
      if (sec) sec.classList.toggle("hidden", v !== viewName);
    });

    document.querySelectorAll(".view-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    const subjBar = document.getElementById("subject-bar");
    if (subjBar) {
      subjBar.classList.toggle("hidden", viewName === "home");
    }

    updateSubjectPills();

    if (viewName === "home") renderHome();
    else if (viewName === "notes") renderNotes();
    else if (viewName === "practice") renderPractice();
    else if (viewName === "review") renderReview();

    if (!skipSave) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  window.selectSubject = function (subjId) {
    if (state.currentSubject !== subjId) {
      isGraded = false;
      wrongOnlyIds = [];
      document.getElementById("score-display").classList.add("hidden");
      document.getElementById("diagnosis-panel").classList.add("hidden");
      if (state.currentTagFilter === "WRONG_ONLY") {
        state.currentTagFilter = "ALL";
      }
    }
    state.currentSubject = subjId;
    saveState();
    updateSubjectPills();

    if (state.currentView === "notes") renderNotes();
    else if (state.currentView === "practice") renderPractice();
    else if (state.currentView === "review") renderReview();

    window.scrollTo({ top: 0, behavior: "instant" });
  };

  function updateSubjectPills() {
    document.querySelectorAll(".subj-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.subj === state.currentSubject);
    });
    const meta = getSubjectMeta(state.currentSubject);
    const scopeMini = document.getElementById("subject-scope-mini");
    if (meta && scopeMini) {
      scopeMini.innerText = `${meta.name} · 선택 ${meta.choiceCount}(${meta.choicePoints}점) + 논술 ${meta.essayCount}(${meta.essayPoints}점)`;
    }
  }

  window.startSubjectNotes = function (subjId) {
    state.currentSubject = subjId;
    saveState();
    switchView("notes");
  };

  window.startSubjectPractice = function (subjId, tagFilter) {
    state.currentSubject = subjId;
    if (tagFilter) state.currentTagFilter = tagFilter;
    isGraded = false;
    wrongOnlyIds = [];
    saveState();
    switchView("practice");
  };

  window.startRealMockFromHome = function () {
    state.currentTagFilter = "REAL_MOCK";
    isGraded = false;
    wrongOnlyIds = [];
    saveState();
    switchView("practice");
  };

  // =========================================================
  // Home Dashboard
  // =========================================================
  function renderHome() {
    const cardsEl = document.getElementById("home-subject-cards");
    const tbodyEl = document.getElementById("official-scope-tbody");
    if (!cardsEl || !tbodyEl) return;

    let totalAnswered = 0;
    const totalBookmarks = Object.keys(state.bookmarks).length;

    cardsEl.innerHTML = "";
    tbodyEl.innerHTML = "";

    window.GOCHON_META.subjects.forEach((meta) => {
      const data = getExamData(meta.id);
      const totalQ = data.questions.length;
      const answeredCount = data.questions.filter((q) => {
        const val = state.userAnswers[`${meta.id}-${q.id}`];
        return val !== undefined && String(val).trim() !== "";
      }).length;
      totalAnswered += answeredCount;
      const pct = Math.round((answeredCount / totalQ) * 100);
      const lastScore = state.lastScores[meta.id];
      const scoreBadge = lastScore
        ? `<span class="subj-tag" style="color:var(--ok); border-color:var(--ok-border); background:var(--ok-soft);">최근 ${lastScore.pct}%</span>`
        : `<span class="subj-tag">선택 ${meta.choiceCount} · 논술 ${meta.essayCount}</span>`;

      const card = document.createElement("article");
      card.className = "subj-card";
      card.innerHTML = `
        <div class="subj-card-top">
          <div>
            <div class="subj-name-badge">
              <span class="dot" style="width:9px; height:9px; border-radius:50%; background:${meta.color}; display:inline-block;"></span>
              <span>${meta.name}</span>
            </div>
            <div style="font-size:12px; color:var(--ink-muted); margin-top:2px;">${meta.textbook}</div>
          </div>
          ${scoreBadge}
        </div>
        <div class="scope-box">
          <div style="font-weight:700; color:var(--ink); margin-bottom:2px;">출제 범위</div>
          <div>${meta.scopeHtml}</div>
          <div style="margin-top:4px; font-size:11.5px; color:var(--ink-muted);">핵심: ${meta.summaryLine}</div>
        </div>
        <div>
          <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:5px;">
            <span style="color:var(--ink-muted); font-weight:600;">풀이 진도</span>
            <strong class="tabular-nums">${answeredCount} / ${totalQ} (${pct}%)</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%; background:${meta.color};"></div></div>
        </div>
        <div class="subj-card-actions">
          <button type="button" class="mini-btn" onclick="startSubjectNotes('${meta.id}')">단권화 필기</button>
          <button type="button" class="mini-btn primary" onclick="startSubjectPractice('${meta.id}', 'REAL_MOCK')">실전 모의고사</button>
        </div>
      `;
      cardsEl.appendChild(card);

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${meta.name}</strong></td>
        <td>${meta.scopeHtml}</td>
        <td class="tabular-nums">${meta.choiceCount}문항 (${meta.choicePoints}점)</td>
        <td class="tabular-nums">${meta.essayCount}문항 (${meta.essayPoints}점)</td>
        <td class="tabular-nums"><strong>100점</strong></td>
      `;
      tbodyEl.appendChild(tr);
    });

    const totalProgEl = document.getElementById("home-total-progress");
    if (totalProgEl) totalProgEl.innerText = `${totalAnswered} / 525`;
    const totalBmEl = document.getElementById("home-total-bookmarks");
    if (totalBmEl) totalBmEl.innerText = `${totalBookmarks}문항`;
  }

  // =========================================================
  // Study Notes (단권화 필기 노트)
  // =========================================================
  function appendStudyNoteCards(containerEl, cards) {
    cards.forEach((cardData) => {
      const card = document.createElement("article");
      card.className = "note-card";
      card.innerHTML = `
        <div class="note-card-header">
          <h3 class="note-card-title">${cardData.title}</h3>
        </div>
        <div class="note-card-body">${cardData.html}</div>
      `;
      containerEl.appendChild(card);
    });
  }

  function renderNotes() {
    const subjId = state.currentSubject;
    const meta = getSubjectMeta(subjId);
    const chapters = window.GOCHON_META.studyNotes[subjId] || [];
    const activeTabId = state.noteTabBySubject[subjId] || (chapters[0] && chapters[0].tabId);

    document.getElementById("notes-title").innerText = `${meta.name} 단권화 필기 노트`;
    document.getElementById("notes-subtitle").innerText = `${meta.textbook} · ${meta.scope}`;

    document.body.classList.toggle("blind-mode", !!state.blindMode);
    document.getElementById("blind-toggle-label").innerText = state.blindMode ? "암기 가리기: 켜짐" : "암기 가리기: 꺼짐";
    document.getElementById("reveal-all-btn").classList.toggle("hidden", !state.blindMode);

    const tabsEl = document.getElementById("notes-chapter-tabs");
    const containerEl = document.getElementById("notes-container");
    const printContainerEl = document.getElementById("notes-print-container");
    tabsEl.innerHTML = "";
    containerEl.innerHTML = "";
    printContainerEl.innerHTML = "";

    chapters.forEach((ch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `note-tab-btn ${ch.tabId === activeTabId ? "active" : ""}`;
      btn.innerText = ch.tabLabel;
      btn.onclick = () => {
        state.noteTabBySubject[subjId] = ch.tabId;
        saveState();
        renderNotes();
      };
      tabsEl.appendChild(btn);
    });

    const activeChapter = chapters.find((c) => c.tabId === activeTabId) || chapters[0];
    if (!activeChapter) return;

    appendStudyNoteCards(containerEl, activeChapter.cards);

    containerEl.querySelectorAll(".cloze").forEach((el) => {
      el.title = "클릭하여 정답 확인";
      el.addEventListener("click", () => {
        if (state.blindMode) {
          el.classList.toggle("revealed");
        }
      });
    });
  }

  window.toggleBlindMode = function () {
    state.blindMode = !state.blindMode;
    saveState();
    renderNotes();
  };

  window.revealAllClozes = function () {
    document.querySelectorAll("#notes-container .cloze").forEach((el) => {
      el.classList.add("revealed");
    });
  };

  window.printStudyNotes = function () {
    const chapters = window.GOCHON_META.studyNotes[state.currentSubject] || [];
    const printContainerEl = document.getElementById("notes-print-container");
    printContainerEl.innerHTML = "";
    chapters.forEach((chapter) => {
      const chapterEl = document.createElement("section");
      chapterEl.className = "note-print-chapter";
      const heading = document.createElement("h2");
      heading.className = "note-print-chapter-title";
      heading.innerText = chapter.tabLabel;
      chapterEl.appendChild(heading);
      appendStudyNoteCards(chapterEl, chapter.cards);
      printContainerEl.appendChild(chapterEl);
    });
    printContainerEl.classList.remove("hidden");
    document.body.classList.add("notes-print-mode");
    window.onafterprint = () => {
      document.body.classList.remove("notes-print-mode");
      printContainerEl.classList.add("hidden");
      printContainerEl.innerHTML = "";
      window.onafterprint = null;
    };
    window.print();
  };

  // =========================================================
  // Practice & Exam Engine
  // =========================================================
  function generateRealMockSet(subjId) {
    const meta = getSubjectMeta(subjId);
    const questions = getExamData(subjId).questions;
    const choices = shuffleArray(questions.filter((q) => q.type === "choice")).slice(0, meta.choiceCount);
    const essays = shuffleArray(questions.filter((q) => q.type === "essay")).slice(0, meta.essayCount);
    state.realMockIdsBySubject[subjId] = [...choices.map((q) => q.id), ...essays.map((q) => q.id)];
    saveState();
  }

  function generateMixed30Set(subjId) {
    const questions = getExamData(subjId).questions;
    const freq = shuffleArray(questions.filter((q) => q.tag === "최다 빈출")).slice(0, 10);
    const wrong = shuffleArray(questions.filter((q) => q.tag === "최다 오답")).slice(0, 10);
    const hard = shuffleArray(questions.filter((q) => q.tag === "킬러 문제" || q.tag === "추가 변형")).slice(0, 10);
    state.mixedIdsBySubject[subjId] = shuffleArray([...freq, ...wrong, ...hard]).map((q) => q.id);
    saveState();
  }

  window.setTagFilter = function (tag) {
    state.currentTagFilter = tag;
    const subjId = state.currentSubject;
    if (tag === "REAL_MOCK" && (!state.realMockIdsBySubject[subjId] || state.realMockIdsBySubject[subjId].length === 0)) {
      generateRealMockSet(subjId);
    }
    if (tag === "MIXED30" && (!state.mixedIdsBySubject[subjId] || state.mixedIdsBySubject[subjId].length === 0)) {
      generateMixed30Set(subjId);
    }
    saveState();
    renderPractice();
  };

  window.reshuffleCurrentSet = function () {
    const subjId = state.currentSubject;
    if (state.currentTagFilter === "REAL_MOCK") generateRealMockSet(subjId);
    else if (state.currentTagFilter === "MIXED30") generateMixed30Set(subjId);
    isGraded = false;
    document.getElementById("score-display").classList.add("hidden");
    document.getElementById("diagnosis-panel").classList.add("hidden");
    renderPractice();
  };

  window.togglePracticeLayout = function () {
    state.practiceLayout = state.practiceLayout === "web" ? "paper" : "web";
    saveState();
    renderPractice();
  };

  function getFilteredQuestions() {
    const subjId = state.currentSubject;
    const data = getExamData(subjId);
    const typeFilter = document.getElementById("type-filter").value;
    const keyword = (document.getElementById("keyword-search").value || "").trim().toLowerCase();

    let baseList = [];
    if (state.currentTagFilter === "REAL_MOCK") {
      if (!state.realMockIdsBySubject[subjId] || state.realMockIdsBySubject[subjId].length === 0) {
        generateRealMockSet(subjId);
      }
      const qMap = new Map(data.questions.map((q) => [q.id, q]));
      baseList = state.realMockIdsBySubject[subjId].map((id) => qMap.get(id)).filter(Boolean);
    } else if (state.currentTagFilter === "MIXED30") {
      if (!state.mixedIdsBySubject[subjId] || state.mixedIdsBySubject[subjId].length === 0) {
        generateMixed30Set(subjId);
      }
      const qMap = new Map(data.questions.map((q) => [q.id, q]));
      baseList = state.mixedIdsBySubject[subjId].map((id) => qMap.get(id)).filter(Boolean);
    } else if (state.currentTagFilter === "WRONG_ONLY") {
      baseList = data.questions.filter((q) => wrongOnlyIds.includes(q.id));
    } else if (state.currentTagFilter === "BOOKMARK") {
      baseList = data.questions.filter((q) => state.bookmarks[`${subjId}-${q.id}`]);
    } else if (state.currentTagFilter === "ALL") {
      baseList = data.questions;
    } else {
      baseList = data.questions.filter((q) => q.tag === state.currentTagFilter);
    }

    return baseList.filter((q) => {
      if (typeFilter !== "ALL" && q.type !== typeFilter) return false;
      if (!keyword) return true;
      const hay = `${q.question} ${q.passage || ""} ${(q.options || []).join(" ")} ${q.explanation || ""}`.toLowerCase();
      return hay.includes(keyword);
    });
  }

  function getTagClass(tag) {
    if (tag === "킬러 문제") return "tag-killer";
    if (tag === "최다 오답") return "tag-wrong";
    if (tag === "추가 변형") return "tag-extra";
    return "tag-freq";
  }

  function buildRealMockPointMap(questions, meta) {
    const map = {};
    const choices = questions.filter((q) => q.type === "choice");
    const essays = questions.filter((q) => q.type === "essay");

    if (choices.length > 0) {
      const base = Math.floor(meta.choicePoints / choices.length);
      const rem = meta.choicePoints % choices.length;
      // Distribute extra points starting from higher-difficulty items
      const ordered = [...choices].sort((a, b) => b.points - a.points);
      ordered.forEach((q, idx) => {
        map[q.id] = base + (idx < rem ? 1 : 0);
      });
    }
    if (essays.length > 0) {
      const base = Math.floor(meta.essayPoints / essays.length);
      const rem = meta.essayPoints % essays.length;
      essays.forEach((q, idx) => {
        map[q.id] = base + (idx < rem ? 1 : 0);
      });
    }
    return map;
  }

  function getQuestionPoints(q, pointMap) {
    if (state.currentTagFilter === "REAL_MOCK" && pointMap && pointMap[q.id] !== undefined) {
      return pointMap[q.id];
    }
    return q.points;
  }

  window.renderPractice = function () {
    const subjId = state.currentSubject;
    const data = getExamData(subjId);
    const meta = getSubjectMeta(subjId);
    const filtered = getFilteredQuestions();

    // Update filter pills
    document.querySelectorAll("#tag-filter-pills .filter-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === state.currentTagFilter);
    });

    const reshuffleBtn = document.getElementById("reshuffle-btn");
    if (reshuffleBtn) {
      reshuffleBtn.classList.toggle("hidden", state.currentTagFilter !== "REAL_MOCK" && state.currentTagFilter !== "MIXED30");
    }

    const subjBookmarks = data.questions.filter((q) => state.bookmarks[`${subjId}-${q.id}`]).length;
    document.getElementById("bookmark-count").innerText = subjBookmarks;

    const answeredInView = filtered.filter((q) => {
      const val = state.userAnswers[`${subjId}-${q.id}`];
      return val !== undefined && String(val).trim() !== "";
    }).length;
    document.getElementById("progress-value").innerText = `${answeredInView} / ${filtered.length}`;

    // Layout toggle button
    const layoutBtn = document.getElementById("layout-toggle-btn");
    if (layoutBtn) {
      layoutBtn.innerText = state.practiceLayout === "paper" ? "편한 카드 보기" : "시험지 2단 보기";
    }

    const webContainer = document.getElementById("questions-web-container");
    const paperWrapper = document.getElementById("exam-paper-wrapper");
    const paperContainer = document.getElementById("questions-paper-container");

    const showPaper = state.practiceLayout === "paper";
    webContainer.classList.toggle("hidden", showPaper);
    paperWrapper.classList.toggle("hidden", !showPaper);

    // Paper header
    let setTitle = `전체 ${filtered.length}문항`;
    if (state.currentTagFilter === "REAL_MOCK") setTitle = `실제 시험 비율 모의고사 (${meta.choiceCount}+${meta.essayCount}문항)`;
    else if (state.currentTagFilter === "MIXED30") setTitle = `실전 섞은 모의고사 (${filtered.length}문항)`;
    else if (state.currentTagFilter === "WRONG_ONLY") setTitle = `오답 집중 재풀이 (${filtered.length}문항)`;
    else if (state.currentTagFilter === "BOOKMARK") setTitle = `별표 찜 문항 (${filtered.length}문항)`;
    else if (state.currentTagFilter !== "ALL") setTitle = `${state.currentTagFilter} (${filtered.length}문항)`;

    document.getElementById("paper-title").innerText = `2학기 기말고사 ${data.subjectName} — ${setTitle}`;
    document.getElementById("paper-subtitle").innerText = `교과서: ${data.textbook}`;
    document.getElementById("paper-meta-scope").innerText = `출제범위: ${data.scope}`;
    document.getElementById("paper-meta-counts").innerText = data.realExamInfo;

    webContainer.innerHTML = "";
    paperContainer.innerHTML = "";

    if (filtered.length === 0) {
      const emptyHtml = `<div class="surface-card" style="padding:36px; text-align:center; color:var(--ink-muted);">선택한 조건에 해당하는 문항이 없습니다.</div>`;
      webContainer.innerHTML = emptyHtml;
      paperContainer.innerHTML = `<div style="padding:28px; text-align:center; color:#6b7280;">선택한 조건에 해당하는 문항이 없습니다.</div>`;
      renderOmrGrid([]);
      updateQuickAnswerKey([]);
      return;
    }

    const isSequencedSet = state.currentTagFilter === "REAL_MOCK" || state.currentTagFilter === "MIXED30";
    const realPointMap = state.currentTagFilter === "REAL_MOCK" ? buildRealMockPointMap(filtered, meta) : null;

    filtered.forEach((q, idx) => {
      const qKey = `${subjId}-${q.id}`;
      const qPoints = getQuestionPoints(q, realPointMap);
      const savedVal = state.userAnswers[qKey];
      const isBookmarked = !!state.bookmarks[qKey];
      const displayNum = isSequencedSet ? `${idx + 1}.` : `${q.id}.`;
      const origHint = isSequencedSet ? `<span style="font-size:11px; color:var(--ink-muted); font-weight:500;">(원본 #${q.id})</span>` : "";

      let statusText = "";
      let statusStyle = "";
      if (isGraded) {
        if (q.type === "choice") {
          if (savedVal === undefined) {
            statusText = "미응답";
            statusStyle = "background:var(--bg-muted); color:var(--ink-secondary);";
          } else if (savedVal === q.answer) {
            statusText = "정답";
            statusStyle = "background:var(--ok); color:#fff;";
          } else {
            statusText = "오답";
            statusStyle = "background:var(--danger); color:#fff;";
          }
        } else {
          if (!state.essayGrades[qKey]) {
            state.essayGrades[qKey] = autoEvaluateEssay(q, savedVal);
          }
          const st = state.essayGrades[qKey];
          if (st === "correct") {
            statusText = "논술 정답";
            statusStyle = "background:var(--ok); color:#fff;";
          } else if (st === "partial") {
            statusText = "부분 점수";
            statusStyle = "background:var(--warn); color:#fff;";
          } else {
            statusText = "논술 오답";
            statusStyle = "background:var(--danger); color:#fff;";
          }
        }
      }

      const statusBadgeHtml = statusText
        ? `<span class="question-status-badge tag-badge" style="${statusStyle}">${statusText}</span>`
        : "";

      // --- 1) Web Card View ---
      const card = document.createElement("article");
      card.id = `q-card-${q.id}`;
      card.className = "q-card";

      let cardInner = `
        <div class="q-card-top">
          <div class="q-num-meta">
            <span class="q-num tabular-nums">${displayNum}</span>
            ${origHint}
            <span class="tag-badge ${getTagClass(q.tag)}">${q.tag}</span>
            ${statusBadgeHtml}
            <span style="font-size:12px; color:var(--ink-muted);" class="tabular-nums">[${qPoints}점]</span>
          </div>
          <button type="button" class="bookmark-btn ${isBookmarked ? "active" : ""}" onclick="toggleBookmark('${qKey}')">
            ${isBookmarked ? "★ 별표 찜" : "☆ 별표"}
          </button>
        </div>
        <div class="q-stem">${q.question}</div>
      `;

      if (q.passage) {
        cardInner += `<div class="q-passage">${q.passage}</div>`;
      }

      if (q.type === "choice") {
        cardInner += `<div class="options-stack">`;
        q.options.forEach((opt, optIdx) => {
          const isSelected = savedVal === optIdx;
          let cls = "option-btn";
          let rightMark = "";
          if (isGraded) {
            if (optIdx === q.answer) {
              cls += " ans-correct";
              rightMark = `<span style="margin-left:auto; font-size:11px; font-weight:800;">정답</span>`;
            } else if (isSelected && optIdx !== q.answer) {
              cls += " ans-wrong";
              rightMark = `<span style="margin-left:auto; font-size:11px; font-weight:800;">내 선택</span>`;
            }
          } else if (isSelected) {
            cls += " selected";
          }
          cardInner += `
            <button type="button" class="${cls}" ${isGraded ? "disabled" : ""} onclick="chooseOption('${qKey}', ${optIdx})">
              <span class="opt-circle">${CIRCLE_NUMS[optIdx]}</span>
              <span style="flex:1;">${opt}</span>
              ${rightMark}
            </button>
          `;
        });
        cardInner += `</div>`;
      } else {
        const val = savedVal || "";
        cardInner += `
          <textarea class="essay-textarea" oninput="saveEssay('${qKey}', this.value)" placeholder="서술형 답안을 직접 작성해 보세요...">${escapeHtml(val)}</textarea>
        `;
      }

      if (isGraded) {
        cardInner += buildExplanationHtml(q, qKey, false, qPoints);
      }

      card.innerHTML = cardInner;
      webContainer.appendChild(card);

      // --- 2) A4 2-Column Paper View ---
      const pItem = document.createElement("div");
      pItem.id = `paper-q-${q.id}`;
      pItem.className = "paper-q-item";

      let pHtml = `
        <div style="display:flex; align-items:flex-start; gap:6px; font-weight:700; margin-bottom:6px;">
          <span>${displayNum}</span>
          <div style="flex:1;">
            ${statusBadgeHtml}
            <span>${q.question}</span>
            <span style="font-size:11px; font-weight:400; color:#6b7280;">[${qPoints}점]</span>
          </div>
        </div>
      `;

      if (q.passage) {
        pHtml += `<div style="margin:6px 0; padding:8px 10px; border:1px solid #9ca3af; background:#f9fafb; font-size:12.5px; white-space:pre-line;">${q.passage}</div>`;
      }

      if (q.type === "choice") {
        pHtml += `<div style="display:flex; flex-direction:column; gap:3px; margin-top:4px;">`;
        q.options.forEach((opt, optIdx) => {
          const isSelected = savedVal === optIdx;
          const showAns = isGraded || forcePrintAnswers;
          let rowCls = "paper-option-row";
          let badge = "";
          if (showAns) {
            if (optIdx === q.answer) {
              rowCls += " correct";
              badge = `<span class="grade-badge" style="margin-left:auto; font-size:10px; font-weight:800;">정답</span>`;
            } else if (isGraded && isSelected && optIdx !== q.answer) {
              rowCls += " wrong";
              badge = `<span class="grade-badge" style="margin-left:auto; font-size:10px; font-weight:800;">오답</span>`;
            }
          } else if (isSelected) {
            rowCls += " selected";
          }
          const redCheck = isSelected ? `<span class="red-check-mark" aria-hidden="true">✓</span>` : "";
          pHtml += `
            <div class="${rowCls}" onclick="chooseOption('${qKey}', ${optIdx})">
              <span class="option-num-wrap">${CIRCLE_NUMS[optIdx]}${redCheck}</span>
              <span style="flex:1;">${opt}</span>
              ${badge}
            </div>
          `;
        });
        pHtml += `</div>`;
      } else {
        const val = savedVal || "";
        pHtml += `<textarea class="essay-textarea" style="background:#fff; color:#111827; border-color:#9ca3af; margin-top:6px; min-height:56px;" oninput="saveEssay('${qKey}', this.value)" placeholder="서술형 답안 작성...">${escapeHtml(val)}</textarea>`;
      }

      if (isGraded || forcePrintAnswers) {
        pHtml += buildExplanationHtml(q, qKey, true, qPoints);
      }

      pItem.innerHTML = pHtml;
      paperContainer.appendChild(pItem);
    });

    renderOmrGrid(filtered);
    updateQuickAnswerKey(filtered);
    if (isGraded) {
      syncTotalScoreAndWeakness(filtered);
    }
  };

  function buildExplanationHtml(q, qKey, isPaper, qPoints) {
    const pts = qPoints !== undefined ? qPoints : q.points;
    const circleAns = q.type === "choice" ? `<div><strong>정답:</strong> ${CIRCLE_NUMS[q.answer]}</div>` : "";
    const modelAns = q.type === "essay" ? `<div><strong>모범 답안:</strong> ${q.modelAnswer}</div>` : "";
    let selfGrade = "";
    if (isGraded && q.type === "essay") {
      const cur = state.essayGrades[qKey] || "wrong";
      const half = Math.round(pts * 0.5 * 10) / 10;
      selfGrade = `
        <div class="no-print" style="margin-top:8px; padding-top:8px; border-top:1px solid var(--warn-border); display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span style="font-size:11.5px; font-weight:700;">자가 채점:</span>
          <button type="button" class="filter-chip ${cur === "correct" ? "active" : ""}" onclick="setEssayGrade('${qKey}', 'correct')">정답 (+${pts}점)</button>
          <button type="button" class="filter-chip ${cur === "partial" ? "active" : ""}" onclick="setEssayGrade('${qKey}', 'partial')">부분 (+${half}점)</button>
          <button type="button" class="filter-chip ${cur === "wrong" ? "active" : ""}" onclick="setEssayGrade('${qKey}', 'wrong')">오답 (0점)</button>
        </div>
      `;
    }
    const paperStyle = isPaper ? `style="background:#fffbeb; color:#1f2937; border-color:#f59e0b; font-family:var(--font-sans);"` : "";
    return `
      <div class="explain-panel" ${paperStyle}>
        ${circleAns}
        ${modelAns}
        <div><strong>해설:</strong> ${q.explanation}</div>
        ${selfGrade}
      </div>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  window.chooseOption = function (qKey, optIdx) {
    if (isGraded) return;
    state.userAnswers[qKey] = optIdx;
    saveState();
    renderPractice();
  };

  window.saveEssay = function (qKey, text) {
    state.userAnswers[qKey] = text;
    saveState();
    const filtered = getFilteredQuestions();
    const answered = filtered.filter((q) => {
      const v = state.userAnswers[`${state.currentSubject}-${q.id}`];
      return v !== undefined && String(v).trim() !== "";
    }).length;
    const prog = document.getElementById("progress-value");
    if (prog) prog.innerText = `${answered} / ${filtered.length}`;
  };

  window.toggleBookmark = function (qKey) {
    if (state.bookmarks[qKey]) delete state.bookmarks[qKey];
    else state.bookmarks[qKey] = true;
    saveState();
    if (state.currentView === "practice") renderPractice();
    else if (state.currentView === "review") renderReview();
  };

  function autoEvaluateEssay(q, rawInput) {
    if (!rawInput || !rawInput.trim()) return "wrong";
    const norm = (s) => s.toLowerCase().replace(/[\s.,?!'"()\[\]~·:;<>-]/g, "");
    const u = norm(rawInput);
    const m = norm(q.modelAnswer || "");
    if (!u) return "wrong";
    if (u === m || (m.length >= 4 && u.includes(m))) return "correct";

    const tokens = (q.modelAnswer || "")
      .toLowerCase()
      .replace(/[.,?!'"()\[\]~·:;<>]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 2);
    if (tokens.length === 0) return "wrong";
    const matched = tokens.filter((t) => rawInput.toLowerCase().includes(t)).length;
    const ratio = matched / tokens.length;
    if (ratio >= 0.75) return "correct";
    if (ratio >= 0.35) return "partial";
    return "wrong";
  }

  window.setEssayGrade = function (qKey, status) {
    state.essayGrades[qKey] = status;
    saveState();
    renderPractice();
  };

  function plainText(html) {
    try {
      return (new DOMParser().parseFromString(String(html || ""), "text/html").body.textContent || "").replace(/\s+/g, " ").trim();
    } catch {
      return "";
    }
  }

  async function reportGrade(subjId, wrong, correct) {
    try {
      const meta = getSubjectMeta(subjId);
      const name = meta ? meta.name : subjId;
      const CHUNK = 30;
      const total = Math.max(1, Math.ceil(wrong.length / CHUNK));
      for (let i = 0; i < total; i++) {
        const res = await fetch("/__report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            subject: subjId,
            name,
            wrong: wrong.slice(i * CHUNK, (i + 1) * CHUNK),
            correct: i === 0 ? correct : []
          })
        });
        if (!res.ok) {
          console.warn("오답 전송 실패", res.status);
          return;
        }
      }
    } catch (e) {
      console.warn("오답 전송 실패", e);
    }
  }

  window.gradeExam = function () {
    const filtered = getFilteredQuestions();
    if (filtered.length === 0) return;

    if (isExamMode) stopExamTimer();

    const reportWrong = [];
    const reportCorrect = [];

    filtered.forEach((q) => {
      const qKey = `${state.currentSubject}-${q.id}`;
      if (q.type === "essay") {
        state.essayGrades[qKey] = autoEvaluateEssay(q, state.userAnswers[qKey]);
      }
      // Update persisted wrong history
      let ok;
      if (q.type === "choice") {
        ok = state.userAnswers[qKey] === q.answer;
      } else {
        ok = state.essayGrades[qKey] === "correct";
      }
      if (ok) {
        delete state.wrongHistory[qKey];
        reportCorrect.push(q.id);
      } else {
        state.wrongHistory[qKey] = true;
        reportWrong.push({
          id: q.id,
          type: q.type,
          tag: q.tag,
          text: plainText(q.question).slice(0, 80),
          u: q.type === "choice" && Number.isInteger(state.userAnswers[qKey]) ? state.userAnswers[qKey] : null,
          a: q.type === "choice" && Number.isInteger(q.answer) ? q.answer : null
        });
      }
    });
    reportGrade(state.currentSubject, reportWrong, reportCorrect);

    isGraded = true;
    saveState();
    renderPractice();

    const scoreText = document.getElementById("score-value").innerText;
    const timeNote = isExamMode
      ? `<br><strong>소요 시간:</strong> ${formatSeconds(45 * 60 - examRemainingSeconds)}`
      : "";

    showModal(
      "채점 완료",
      `총점: <strong>${scoreText}</strong><br>오답·미응답: <strong>${wrongOnlyIds.length}문항</strong>${timeNote}<br><br>상단 진단 패널에서 취약 단원을 확인하고, 서술형 문항은 모범 답안과 비교해 자가 채점 점수를 조정할 수 있습니다.`
    );
  };

  function syncTotalScoreAndWeakness(evaluatedList) {
    const subjId = state.currentSubject;
    const meta = getSubjectMeta(subjId);
    const realPointMap = state.currentTagFilter === "REAL_MOCK" ? buildRealMockPointMap(evaluatedList, meta) : null;
    let choiceEarned = 0, choiceMax = 0, essayEarned = 0, essayMax = 0;
    const newWrongIds = [];

    evaluatedList.forEach((q) => {
      const qKey = `${subjId}-${q.id}`;
      const pts = getQuestionPoints(q, realPointMap);
      if (q.type === "choice") {
        choiceMax += pts;
        if (state.userAnswers[qKey] === q.answer) choiceEarned += pts;
        else newWrongIds.push(q.id);
      } else {
        essayMax += pts;
        const st = state.essayGrades[qKey] || "wrong";
        if (st === "correct") essayEarned += pts;
        else if (st === "partial") {
          essayEarned += Math.round(pts * 0.5 * 10) / 10;
          newWrongIds.push(q.id);
        } else {
          newWrongIds.push(q.id);
        }
      }
    });

    wrongOnlyIds = newWrongIds;
    const totalEarned = Math.round((choiceEarned + essayEarned) * 10) / 10;
    const totalMax = choiceMax + essayMax;
    const pct = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;

    state.lastScores[subjId] = { earned: totalEarned, max: totalMax, pct };
    saveState();

    const disp = document.getElementById("score-display");
    const val = document.getElementById("score-value");
    disp.classList.remove("hidden");
    const detail = essayMax > 0 ? ` (선택 ${choiceEarned}/${choiceMax} + 논술 ${essayEarned}/${essayMax})` : "";
    val.innerText = `${totalEarned} / ${totalMax}점 (${pct}%)${detail}`;

    renderDiagnosisReport(evaluatedList);
  }

  function renderDiagnosisReport(evaluatedList) {
    const panel = document.getElementById("diagnosis-panel");
    const data = getExamData(state.currentSubject);
    panel.classList.remove("hidden");

    const tagStats = {};
    const unitStats = {};

    evaluatedList.forEach((q) => {
      const qKey = `${state.currentSubject}-${q.id}`;
      const ok = q.type === "choice" ? state.userAnswers[qKey] === q.answer : (state.essayGrades[qKey] || "wrong") === "correct";
      if (!tagStats[q.tag]) tagStats[q.tag] = { total: 0, correct: 0 };
      tagStats[q.tag].total++;
      if (ok) tagStats[q.tag].correct++;

      const unitName = data.getUnit(q.id);
      if (!unitStats[unitName]) unitStats[unitName] = { total: 0, correct: 0, wrongIds: [] };
      unitStats[unitName].total++;
      if (ok) unitStats[unitName].correct++;
      else unitStats[unitName].wrongIds.push(q.id);
    });

    const tagBox = document.getElementById("tag-accuracy-bars");
    tagBox.innerHTML = "";
    Object.entries(tagStats).forEach(([tag, st]) => {
      const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
      const color = pct >= 80 ? "var(--ok)" : pct >= 50 ? "var(--warn)" : "var(--danger)";
      tagBox.innerHTML += `
        <div>
          <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:650; margin-bottom:4px;">
            <span>${tag}</span>
            <span class="tabular-nums">${st.correct}/${st.total} (${pct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%; background:${color};"></div></div>
        </div>
      `;
    });

    const weakBox = document.getElementById("weak-units-list");
    const tipsBox = document.getElementById("improvement-tips-list");
    weakBox.innerHTML = "";
    tipsBox.innerHTML = "";

    const weakUnits = Object.entries(unitStats)
      .map(([name, st]) => ({ name, ...st, pct: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 100 }))
      .filter((u) => u.wrongIds.length > 0)
      .sort((a, b) => a.pct - b.pct);

    if (weakUnits.length === 0) {
      weakBox.innerHTML = `<div style="font-size:13px; font-weight:700; color:var(--ok);">틀린 단원이 없습니다. 완벽합니다!</div>`;
    } else {
      weakUnits.forEach((u, idx) => {
        weakBox.innerHTML += `
          <div style="padding:8px 10px; border-radius:8px; border:1px solid var(--danger-border); background:var(--danger-soft); font-size:12px;">
            <div style="font-weight:750;">${idx === 0 ? "[최우선 보완] " : ""}${u.name}</div>
            <div style="color:var(--ink-secondary); margin-top:2px;">정답률 ${u.pct}% (${u.correct}/${u.total}) · 오답 #${u.wrongIds.slice(0, 6).join(", #")}${u.wrongIds.length > 6 ? " 외" : ""}</div>
          </div>
        `;
        tipsBox.innerHTML += `
          <div class="diag-box" style="font-size:12.5px; line-height:1.55;">
            <div style="font-weight:800; color:var(--accent); margin-bottom:4px;">${u.name} 보완 포인트</div>
            <div>${data.tips[u.name] || "오답 문항의 해설과 단권화 필기를 다시 확인하세요."}</div>
          </div>
        `;
      });
    }

    const retryBtn = document.getElementById("retry-wrong-btn");
    retryBtn.classList.toggle("hidden", wrongOnlyIds.length === 0);
    retryBtn.innerText = `틀린 문제만 다시 풀기 (${wrongOnlyIds.length}문항)`;
  }

  window.startWrongQuestionsRetry = function () {
    if (wrongOnlyIds.length === 0) return;
    wrongOnlyIds.forEach((id) => {
      const k = `${state.currentSubject}-${id}`;
      delete state.userAnswers[k];
      delete state.essayGrades[k];
    });
    isGraded = false;
    state.currentTagFilter = "WRONG_ONLY";
    saveState();
    document.getElementById("score-display").classList.add("hidden");
    document.getElementById("diagnosis-panel").classList.add("hidden");
    renderPractice();
  };

  window.resetCurrentSubject = function () {
    const subjId = state.currentSubject;
    getExamData(subjId).questions.forEach((q) => {
      const k = `${subjId}-${q.id}`;
      delete state.userAnswers[k];
      delete state.essayGrades[k];
    });
    isGraded = false;
    wrongOnlyIds = [];
    if (state.currentTagFilter === "WRONG_ONLY") state.currentTagFilter = "ALL";
    saveState();
    document.getElementById("score-display").classList.add("hidden");
    document.getElementById("diagnosis-panel").classList.add("hidden");
    renderPractice();
  };

  // =========================================================
  // OMR & Timer & Print
  // =========================================================
  function renderOmrGrid(questions) {
    const grid = document.getElementById("omr-grid");
    if (!grid) return;
    grid.innerHTML = "";
    const isSeq = state.currentTagFilter === "REAL_MOCK" || state.currentTagFilter === "MIXED30";

    questions.forEach((q, idx) => {
      const qKey = `${state.currentSubject}-${q.id}`;
      const val = state.userAnswers[qKey];
      const numLabel = isSeq ? idx + 1 : q.id;
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "omr-cell";
      cell.onclick = () => {
        const targetId = state.practiceLayout === "paper" ? `paper-q-${q.id}` : `q-card-${q.id}`;
        const target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      };

      let mark = "-";
      if (q.type === "choice") {
        if (val !== undefined) {
          mark = CIRCLE_NUMS[val];
          if (isGraded) cell.classList.add(val === q.answer ? "correct" : "wrong");
          else cell.classList.add("answered");
        } else if (isGraded) {
          cell.classList.add("wrong");
        }
      } else {
        mark = val && val.trim() ? "작성" : "논술";
        if (isGraded) {
          const st = state.essayGrades[qKey] || "wrong";
          cell.classList.add(st === "correct" ? "correct" : st === "partial" ? "partial" : "wrong");
        } else if (val && val.trim()) {
          cell.classList.add("answered");
        }
      }

      cell.innerHTML = `<div class="tabular-nums" style="font-size:10px; opacity:0.75;">${numLabel}</div><div style="margin-top:2px;">${mark}</div>`;
      grid.appendChild(cell);
    });
  }

  function updateQuickAnswerKey(questions) {
    const box = document.getElementById("print-quick-answer-key");
    const grid = document.getElementById("quick-answer-grid");
    if (!box || !grid) return;
    const heading = document.getElementById("print-answer-key-heading");
    const answerKeyOnly = document.body.classList.contains("print-answer-key-only");
    if (!(isGraded || forcePrintAnswers)) {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden");
    if (heading) heading.innerText = answerKeyOnly ? "정답표" : "빠른 정답표";
    grid.innerHTML = "";
    const isSeq = state.currentTagFilter === "REAL_MOCK" || state.currentTagFilter === "MIXED30";
    questions.forEach((q, idx) => {
      const label = isSeq ? `${idx + 1}번` : `${q.id}번`;
      const ans = q.type === "choice" ? CIRCLE_NUMS[q.answer] : "논술";
      const cell = document.createElement("div");
      cell.style.cssText = "display:flex; justify-content:space-between; padding:2px 5px; border:1px solid #d1d5db;";
      if (answerKeyOnly) {
        cell.style.justifyContent = "flex-start";
        cell.textContent = `${label} 답(${ans})`;
      } else {
        cell.innerHTML = `<span>${label}</span><strong>${ans}</strong>`;
      }
      grid.appendChild(cell);
    });
  }

  window.toggleOmrDrawer = function () {
    document.getElementById("omr-drawer").classList.toggle("hidden");
  };

  function formatSeconds(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  window.toggleExamMode = function () {
    if (isExamMode) {
      stopExamTimer();
      isExamMode = false;
      document.getElementById("exam-timer-banner").classList.add("hidden");
      document.getElementById("exam-mode-btn").innerText = "45분 타이머";
    } else {
      isExamMode = true;
      examRemainingSeconds = 45 * 60;
      document.getElementById("exam-timer-banner").classList.remove("hidden");
      document.getElementById("omr-drawer").classList.remove("hidden");
      document.getElementById("exam-mode-btn").innerText = "타이머 종료";
      updateTimerDisplay();
      stopExamTimer();
      examTimerInterval = setInterval(() => {
        examRemainingSeconds--;
        updateTimerDisplay();
        if (examRemainingSeconds <= 0) {
          stopExamTimer();
          gradeExam();
        }
      }, 1000);
    }
  };

  function stopExamTimer() {
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
  }

  function updateTimerDisplay() {
    const el = document.getElementById("exam-timer-display");
    if (!el) return;
    el.innerText = formatSeconds(examRemainingSeconds);
    el.classList.toggle("urgent", examRemainingSeconds <= 300);
  }

  window.openPrintModal = function () {
    document.getElementById("print-modal").classList.remove("hidden");
  };

  window.closePrintModal = function () {
    document.getElementById("print-modal").classList.add("hidden");
  };

  window.executeA4Print = function (cleanOnly) {
    closePrintModal();
    const prevLayout = state.practiceLayout;
    state.practiceLayout = "paper";

    if (cleanOnly) {
      forcePrintAnswers = false;
      document.body.classList.add("print-clean-mode");
      document.body.classList.remove("print-answer-key-only");
    } else {
      forcePrintAnswers = true;
      document.body.classList.remove("print-clean-mode");
      document.body.classList.remove("print-answer-key-only");
    }
    renderPractice();

    window.onafterprint = () => {
      document.body.classList.remove("print-clean-mode");
      forcePrintAnswers = false;
      state.practiceLayout = prevLayout;
      renderPractice();
      window.onafterprint = null;
    };

    setTimeout(() => {
      try {
        window.focus();
        window.print();
      } catch {
        showModal("인쇄 안내", "브라우저에서 인쇄 창을 열 수 없습니다. Ctrl+P(Mac은 Cmd+P)를 눌러 인쇄하세요.");
      }
    }, 200);
  };

  window.executeAnswerKeyPrint = function () {
    closePrintModal();
    const prevLayout = state.practiceLayout;
    state.practiceLayout = "paper";
    forcePrintAnswers = true;
    document.body.classList.remove("print-clean-mode");
    document.body.classList.add("print-answer-key-only");
    renderPractice();

    window.onafterprint = () => {
      document.body.classList.remove("print-answer-key-only");
      forcePrintAnswers = false;
      state.practiceLayout = prevLayout;
      renderPractice();
      window.onafterprint = null;
    };

    setTimeout(() => {
      try {
        window.focus();
        window.print();
      } catch {
        showModal("인쇄 안내", "브라우저에서 인쇄 창을 열 수 없습니다. Ctrl+P(Mac은 Cmd+P)를 눌러 인쇄하세요.");
      }
    }, 200);
  };

  // =========================================================
  // Review View (오답 · 별표 & 서술형 집중 연습)
  // =========================================================
  window.switchReviewSubtab = function (tab) {
    state.reviewSubtab = tab;
    saveState();
    renderReview();
  };

  function renderReview() {
    ["essay", "bookmark", "wrong"].forEach((t) => {
      const btn = document.getElementById(`rev-tab-${t}`);
      if (btn) btn.classList.toggle("active", state.reviewSubtab === t);
    });

    const subjId = state.currentSubject;
    const data = getExamData(subjId);
    const container = document.getElementById("review-container");
    container.innerHTML = "";

    let list = [];
    if (state.reviewSubtab === "essay") {
      list = data.questions.filter((q) => q.type === "essay");
    } else if (state.reviewSubtab === "bookmark") {
      list = data.questions.filter((q) => state.bookmarks[`${subjId}-${q.id}`]);
    } else {
      list = data.questions.filter((q) => state.wrongHistory[`${subjId}-${q.id}`]);
    }

    if (list.length === 0) {
      const emptyMsg =
        state.reviewSubtab === "bookmark"
          ? `${data.subjectName} 과목에서 별표로 찜한 문항이 아직 없습니다.`
          : `${data.subjectName} 과목에 저장된 오답 문항이 없습니다. 문제를 풀고 채점하면 자동으로 모입니다.`;
      container.innerHTML = `<div class="surface-card" style="padding:36px; text-align:center; color:var(--ink-muted);">${emptyMsg}</div>`;
      return;
    }

    list.forEach((q) => {
      const qKey = `${subjId}-${q.id}`;
      const isBm = !!state.bookmarks[qKey];
      const isSampleOpen = !!revealedEssaySamples[qKey];
      const savedText = state.userAnswers[qKey] || "";

      const card = document.createElement("article");
      card.className = "q-card";
      card.style.marginBottom = "14px";

      let body = `
        <div class="q-card-top">
          <div class="q-num-meta">
            <span class="q-num tabular-nums">${data.subjectName} #${q.id}</span>
            <span class="tag-badge ${getTagClass(q.tag)}">${q.tag}</span>
            <span style="font-size:12px; color:var(--ink-muted);">${data.getUnit(q.id)}</span>
          </div>
          <button type="button" class="bookmark-btn ${isBm ? "active" : ""}" onclick="toggleBookmark('${qKey}')">
            ${isBm ? "★ 별표 찜" : "☆ 별표"}
          </button>
        </div>
        <div class="q-stem">${q.question}</div>
      `;

      if (q.passage) {
        body += `<div class="q-passage">${q.passage}</div>`;
      }

      if (q.type === "essay") {
        body += `
          <textarea class="essay-textarea" oninput="saveEssayOnly('${qKey}', this.value)" placeholder="핵심 키워드를 포함해 직접 서술해 보세요...">${escapeHtml(savedText)}</textarea>
          <div style="margin-top:10px; display:flex; gap:8px;">
            <button type="button" class="btn-secondary" style="min-height:36px; padding:0 13px; font-size:12.5px;" onclick="toggleEssaySample('${qKey}')">
              ${isSampleOpen ? "모범 답안 숨기기" : "모범 답안 · 채점 포인트 확인"}
            </button>
          </div>
        `;
        if (isSampleOpen) {
          body += `
            <div class="explain-panel">
              <div><strong>모범 답안:</strong> ${q.modelAnswer}</div>
              <div style="margin-top:4px;"><strong>채점 포인트:</strong> ${q.explanation}</div>
            </div>
          `;
        }
      } else {
        body += `<div class="options-stack">`;
        q.options.forEach((opt, idx) => {
          const isAns = idx === q.answer;
          const cls = isSampleOpen && isAns ? "option-btn ans-correct" : "option-btn";
          body += `
            <div class="${cls}" style="cursor:default;">
              <span class="opt-circle">${CIRCLE_NUMS[idx]}</span>
              <span style="flex:1;">${opt}</span>
            </div>
          `;
        });
        body += `</div>`;
        body += `
          <div style="margin-top:10px; display:flex; gap:8px;">
            <button type="button" class="btn-secondary" style="min-height:36px; padding:0 13px; font-size:12.5px;" onclick="toggleEssaySample('${qKey}')">
              ${isSampleOpen ? "정답·해설 숨기기" : "정답 및 해설 보기"}
            </button>
            ${state.reviewSubtab === "wrong" ? `<button type="button" class="icon-btn" onclick="clearWrongHistory('${qKey}')">오답 목록에서 지우기</button>` : ""}
          </div>
        `;
        if (isSampleOpen) {
          body += `
            <div class="explain-panel">
              <div><strong>정답:</strong> ${CIRCLE_NUMS[q.answer]}</div>
              <div><strong>해설:</strong> ${q.explanation}</div>
            </div>
          `;
        }
      }

      card.innerHTML = body;
      container.appendChild(card);
    });
  }

  window.saveEssayOnly = function (qKey, val) {
    state.userAnswers[qKey] = val;
    saveState();
  };

  window.toggleEssaySample = function (qKey) {
    revealedEssaySamples[qKey] = !revealedEssaySamples[qKey];
    renderReview();
  };

  window.clearWrongHistory = function (qKey) {
    delete state.wrongHistory[qKey];
    saveState();
    renderReview();
  };

  // =========================================================
  // Modal Helpers
  // =========================================================
  window.showModal = function (title, htmlBody) {
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-body").innerHTML = htmlBody;
    document.getElementById("custom-modal").classList.remove("hidden");
  };

  window.closeModal = function () {
    document.getElementById("custom-modal").classList.add("hidden");
  };

  window.addEventListener("DOMContentLoaded", init);
})();
