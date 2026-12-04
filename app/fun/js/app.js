(function () {
  const F = window.FUN_QUIZZES;

  const state = {
    screen: "hub",
    quizId: null,
    index: 0,
    answers: {},
    result: null,
  };

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function paras(text) {
    return String(text || "")
      .split(/\n+/)
      .filter(Boolean)
      .map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      })
      .join("");
  }

  function quiz() {
    return state.quizId ? F.get(state.quizId) : null;
  }

  function parseRoute() {
    const params = new URLSearchParams(window.location.search);
    let id = params.get("id");
    if (!id && window.location.hash) {
      id = window.location.hash.replace(/^#\/?/, "").split("?")[0];
    }
    if (id && F.get(id)) {
      state.quizId = id;
      state.screen = "home";
      state.index = 0;
      state.answers = {};
      state.result = null;
      applyTheme(F.get(id));
    } else {
      state.quizId = null;
      state.screen = "hub";
      clearTheme();
    }
  }

  function setRoute(id) {
    const url = new URL(window.location.href);
    if (id) {
      url.searchParams.set("id", id);
      url.hash = "";
    } else {
      url.searchParams.delete("id");
      url.hash = "";
    }
    window.history.pushState({ id: id || null }, "", url.pathname + url.search);
  }

  function applyTheme(q) {
    const t = (q && q.theme) || {};
    const root = document.documentElement;
    root.style.setProperty("--accent", t.accent || "#c45c4a");
    root.style.setProperty("--accent-soft", t.soft || "rgba(196,92,74,.14)");
    root.style.setProperty("--theme-from", t.from || "#f7ebe6");
    root.style.setProperty("--theme-to", t.to || "#efe4df");
    if (t.accent) document.querySelector('meta[name="theme-color"]').setAttribute("content", t.accent);
  }

  function clearTheme() {
    const root = document.documentElement;
    root.style.setProperty("--accent", "#c45c4a");
    root.style.setProperty("--accent-soft", "rgba(196,92,74,.14)");
    root.style.setProperty("--theme-from", "#f7ebe6");
    root.style.setProperty("--theme-to", "#efe4df");
    document.querySelector('meta[name="theme-color"]').setAttribute("content", "#c45c4a");
  }

  function render() {
    const app = $("#app");
    app.classList.remove("is-ready");
    if (state.screen === "hub") app.innerHTML = viewHub();
    else if (state.screen === "home") app.innerHTML = viewHome();
    else if (state.screen === "quiz") app.innerHTML = viewQuiz();
    else if (state.screen === "result") app.innerHTML = viewResult();
    bind();
    requestAnimationFrame(function () {
      app.classList.add("is-ready");
    });
    window.scrollTo(0, 0);
  }

  function viewHub() {
    const cards = F.list()
      .map(function (q) {
        const n = q.questions.length;
        return (
          '<li class="quiz-card" style="--card-accent:' +
          escapeHtml(q.theme.accent) +
          ";--card-from:" +
          escapeHtml(q.theme.from) +
          ";--card-to:" +
          escapeHtml(q.theme.to) +
          '">' +
          '<button type="button" class="quiz-card-btn" data-open="' +
          escapeHtml(q.id) +
          '">' +
          '<span class="quiz-card-brand">' +
          escapeHtml(q.brand) +
          "</span>" +
          '<span class="quiz-card-lede">' +
          escapeHtml(q.lede) +
          "</span>" +
          '<span class="quiz-card-meta">' +
          n +
          " 题 · 约 " +
          escapeHtml(q.minutes) +
          " 分钟</span>" +
          "</button></li>"
        );
      })
      .join("");

    return (
      '<section class="screen hub" aria-labelledby="brand">' +
      '<div class="home-atmosphere" aria-hidden="true"></div>' +
      '<header class="home-hero">' +
      '<p class="eyebrow">MBTI Lab · Trend Fun</p>' +
      '<h1 id="brand" class="brand">趣测</h1>' +
      '<p class="lede">十个当下流行的短测：浓淡、敏感、讨好、萌兽、古风、天赋、职途、城居、内缺、渴望。每套 8 题左右，轻量好玩。</p>' +
      '<div class="cta-row">' +
      '<a class="btn ghost" href="../">八维测</a>' +
      '<a class="btn ghost" href="../animal/">灵塑</a>' +
      '<a class="btn ghost" href="../enneagram/">九鉴</a>' +
      "</div>" +
      '<ul class="meta-line"><li>10 套短测</li><li>每套 8 题</li><li>约 2–3 分钟</li></ul>' +
      "</header>" +
      '<ul class="quiz-grid" role="list">' +
      cards +
      "</ul>" +
      '<p class="note hub-note">趣味向自我探索，不构成心理诊断、职业鉴定或迁居建议。</p>' +
      "</section>"
    );
  }

  function viewHome() {
    const q = quiz();
    const n = q.questions.length;
    return (
      '<section class="screen home" aria-labelledby="brand">' +
      '<div class="home-atmosphere" aria-hidden="true"></div>' +
      '<header class="home-hero">' +
      '<p class="eyebrow">' +
      escapeHtml(q.eyebrow) +
      "</p>" +
      '<h1 id="brand" class="brand">' +
      escapeHtml(q.brand) +
      "</h1>" +
      '<p class="lede">' +
      escapeHtml(q.lede) +
      "</p>" +
      '<div class="cta-row">' +
      '<button type="button" class="btn primary" data-action="start">开始测试</button>' +
      '<button type="button" class="btn ghost" data-action="hub">全部趣测</button>' +
      '<a class="btn ghost" href="../">八维测</a>' +
      "</div>" +
      '<ul class="meta-line"><li>' +
      n +
      " 题</li><li>约 " +
      escapeHtml(q.minutes) +
      " 分钟</li><li>趣味向</li></ul>" +
      "</header>" +
      '<aside class="about-panel">' +
      "<h2>怎么玩</h2>" +
      "<p>凭第一直觉选最贴近日常的一项。结果是流行文化滤镜下的自我对照，用来聊天与觉察，不是医学或招聘结论。</p>" +
      "</aside></section>"
    );
  }

  function viewQuiz() {
    const q = quiz();
    const item = q.questions[state.index];
    const total = q.questions.length;
    const progress = ((state.index + 1) / total) * 100;
    const current = state.answers[item.id];
    const scaleLabels = q.scale || F.SCALE;
    const scale = scaleLabels
      .map(function (label, i) {
        const value = i + 1;
        const selected = current === value ? "is-selected" : "";
        return (
          '<button type="button" class="scale-btn ' +
          selected +
          '" data-answer="' +
          value +
          '" aria-pressed="' +
          (current === value) +
          '"><span class="scale-dot" aria-hidden="true"></span><span class="scale-label">' +
          escapeHtml(label) +
          "</span></button>"
        );
      })
      .join("");

    return (
      '<section class="screen quiz" aria-labelledby="q-text">' +
      '<header class="quiz-top">' +
      '<button type="button" class="btn text" data-action="prev"' +
      (state.index === 0 ? " disabled" : "") +
      ">上一题</button>" +
      '<div class="progress-wrap"><div class="progress-bar" style="--p:' +
      progress +
      '%"></div><span class="progress-text">' +
      (state.index + 1) +
      " / " +
      total +
      "</span></div></header>" +
      '<div class="quiz-body"><p class="q-kicker">' +
      escapeHtml(q.brand) +
      " · 凭直觉选</p>" +
      '<h2 id="q-text" class="q-text">' +
      escapeHtml(item.text) +
      '</h2><div class="scale" role="group">' +
      scale +
      "</div></div></section>"
    );
  }

  function viewResult() {
    const q = quiz();
    const scored = state.result;
    const r = q.results[scored.key];
    const traits = (r.traits || [])
      .map(function (t) {
        return "<li>" + escapeHtml(t) + "</li>";
      })
      .join("");
    const scoreBlock =
      scored.score > 0
        ? '<p class="score-chip">光谱指数 <strong>' + scored.score + "</strong></p>"
        : "";

    const others = F.list()
      .filter(function (x) {
        return x.id !== q.id;
      })
      .slice(0, 4)
      .map(function (x) {
        return (
          '<li><button type="button" class="linkish" data-open="' +
          escapeHtml(x.id) +
          '">' +
          escapeHtml(x.brand) +
          "</button></li>"
        );
      })
      .join("");

    return (
      '<section class="screen result">' +
      '<header class="result-hero">' +
      '<p class="eyebrow">' +
      escapeHtml(q.brand) +
      " · " +
      escapeHtml(r.tag) +
      "</p>" +
      '<h1 class="result-title">' +
      escapeHtml(r.title) +
      "</h1>" +
      '<p class="result-summary">' +
      escapeHtml(r.summary) +
      "</p>" +
      scoreBlock +
      "</header>" +
      '<section class="panel analysis">' +
      "<h2>解读</h2>" +
      paras(r.analysis) +
      '<ul class="trait-list">' +
      traits +
      "</ul>" +
      '<p class="tip"><strong>小提示</strong> · ' +
      escapeHtml(r.tip) +
      "</p>" +
      '<p class="disclaimer">趣味向自我探索，不构成心理诊断或专业鉴定。</p>' +
      "</section>" +
      '<div class="cta-row">' +
      '<button type="button" class="btn primary" data-action="restart">再测一次</button>' +
      '<button type="button" class="btn ghost" data-action="hub">全部趣测</button>' +
      "</div>" +
      '<aside class="about-panel">' +
      "<h2>再玩几套</h2>" +
      '<ul class="more-list">' +
      others +
      "</ul></aside></section>"
    );
  }

  function bind() {
    document.querySelectorAll("[data-action]").forEach(function (el) {
      el.addEventListener("click", function () {
        const action = el.getAttribute("data-action");
        if (action === "start") startQuiz();
        else if (action === "prev") goPrev();
        else if (action === "hub") goHub();
        else if (action === "restart") startQuiz();
      });
    });

    document.querySelectorAll("[data-open]").forEach(function (el) {
      el.addEventListener("click", function () {
        openQuiz(el.getAttribute("data-open"));
      });
    });

    document.querySelectorAll("[data-answer]").forEach(function (el) {
      el.addEventListener("click", function () {
        const value = Number(el.getAttribute("data-answer"));
        answer(value);
      });
    });
  }

  function openQuiz(id) {
    if (!F.get(id)) return;
    state.quizId = id;
    state.screen = "home";
    state.index = 0;
    state.answers = {};
    state.result = null;
    applyTheme(F.get(id));
    setRoute(id);
    render();
  }

  function goHub() {
    state.quizId = null;
    state.screen = "hub";
    state.index = 0;
    state.answers = {};
    state.result = null;
    clearTheme();
    setRoute(null);
    render();
  }

  function startQuiz() {
    const q = quiz();
    if (!q) return;
    state.screen = "quiz";
    state.index = 0;
    state.answers = {};
    state.result = null;
    render();
  }

  function answer(value) {
    const q = quiz();
    const item = q.questions[state.index];
    state.answers[item.id] = value;
    if (state.index < q.questions.length - 1) {
      state.index += 1;
      render();
    } else {
      state.result = q.score(state.answers, q.questions);
      state.screen = "result";
      render();
    }
  }

  function goPrev() {
    if (state.index === 0) return;
    state.index -= 1;
    render();
  }

  window.addEventListener("popstate", function () {
    parseRoute();
    render();
  });

  parseRoute();
  render();
})();
