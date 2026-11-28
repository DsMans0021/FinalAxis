(() => {
  const CREDITS = {
    name: "DsMans0021",
    github: "https://github.com/DsMans0021",
    linktree: "https://linktr.ee/dsmans0021",
    site: "https://dsmans0021.com"
  };

  const SUBJECTS = {
    physics: {
      id: "physics",
      name: "Physics",
      ar: "الفيزياء",
      subtitle: "Properties of Matter & Heat",
      arSub: "خواص المادة والحرارة",
      icon: "Φ",
      category: "sciences",
      pages: [
        { file: "index.html", en: "Overview", ar: "نظرة عامة", id: "home" },
        { file: "units.html", en: "Units & Dimensions", ar: "الوحدات والأبعاد", id: "units", topic: true },
        { file: "fluids.html", en: "Fluid Statics", ar: "الموائع الساكنة", id: "fluids", topic: true },
        { file: "surface-tension.html", en: "Surface Tension", ar: "التوتر السطحي", id: "surface", topic: true },
        { file: "hydrodynamics.html", en: "Hydrodynamics", ar: "ديناميكا الموائع", id: "hydro", topic: true },
        { file: "viscosity.html", en: "Viscosity", ar: "اللزوجة", id: "viscosity", topic: true },
        { file: "deformation.html", en: "Deformation", ar: "التشوه والمرونة", id: "deformation", topic: true },
        { file: "gravitation.html", en: "Gravitation", ar: "الجاذبية", id: "gravitation", topic: true },
        { file: "oscillations.html", en: "Oscillations", ar: "الاهتزازات", id: "oscillations", topic: true },
        { file: "waves.html", en: "Waves", ar: "الموجات", id: "waves", topic: true },
        { file: "temperature.html", en: "Temperature", ar: "الحرارة", id: "temperature", topic: true },
        { file: "thermal-energy.html", en: "Thermal Energy", ar: "الطاقة الحرارية", id: "thermal", topic: true },
        { file: "expansion.html", en: "Thermal Expansion", ar: "التمدد الحراري", id: "expansion", topic: true },
        { file: "ideal-gas.html", en: "Ideal Gas", ar: "الغاز المثالي", id: "gas", topic: true },
        { file: "thermodynamics.html", en: "First Law", ar: "القانون الأول", id: "thermo", topic: true },
        { file: "formulas.html", en: "Formula Vault", ar: "بنك القوانين", id: "formulas" },
        { file: "final-exam.html", en: "Final Exam 1", ar: "نموذج 1", id: "exam" },
        { file: "final-exam-2.html", en: "Final Exam 2", ar: "نموذج 2", id: "exam2" },
        { file: "final-exam-3.html", en: "Final Exam 3", ar: "نموذج 3", id: "exam3" }
      ]
    },
    chemistry: {
      id: "chemistry",
      name: "Chemistry",
      ar: "الكيمياء",
      subtitle: "Engineering Chemistry",
      arSub: "الكيمياء الهندسية",
      icon: "Ch",
      category: "sciences",
      pages: [
        { file: "index.html", en: "Overview", ar: "نظرة عامة", id: "home" },
        { file: "gases.html", en: "Gases", ar: "الغازات", id: "gases", topic: true },
        { file: "material-balance.html", en: "Material Balance", ar: "الموازنة المادية", id: "balance", topic: true },
        { file: "solutions.html", en: "Solutions", ar: "المحاليل", id: "solutions", topic: true },
        { file: "electrochemistry.html", en: "Electrochemistry & Corrosion", ar: "الكيمياء الكهربية والتآكل", id: "electro", topic: true },
        { file: "industries.html", en: "Chemical Industries", ar: "الصناعات الكيميائية", id: "industries", topic: true },
        { file: "pollution.html", en: "Pollution", ar: "التلوث", id: "pollution", topic: true },
        { file: "water-treatment.html", en: "Water Treatment", ar: "معالجة المياه", id: "water", topic: true },
        { file: "fertilizers.html", en: "Fertilizers", ar: "الأسمدة", id: "fertilizers", topic: true },
        { file: "formulas.html", en: "Formula Vault", ar: "بنك القوانين", id: "formulas" },
        { file: "final-exam.html", en: "Final Exam 1", ar: "نموذج 1", id: "exam" },
        { file: "final-exam-2.html", en: "Final Exam 2", ar: "نموذج 2", id: "exam2" },
        { file: "final-exam-3.html", en: "Final Exam 3", ar: "نموذج 3", id: "exam3" }
      ]
    },
    algebra: {
      id: "algebra",
      name: "Algebra",
      ar: "الجبر",
      subtitle: "Algebra & Analytic Geometry",
      arSub: "الجبر والهندسة التحليلية",
      icon: "∑",
      category: "math",
      pages: [
        { file: "index.html", en: "Overview", ar: "نظرة عامة", id: "home" },
        { file: "complex-numbers.html", en: "Complex Numbers", ar: "الأعداد المركبة", id: "complex", topic: true },
        { file: "theory-of-equations.html", en: "Theory of Equations", ar: "نظرية المعادلات", id: "equations", topic: true },
        { file: "numerical-analysis.html", en: "Numerical Analysis", ar: "التحليل العددي", id: "numerical", topic: true },
        { file: "gauss-method.html", en: "Linear Algebra & Gauss", ar: "الجبر الخطي وجاوس", id: "gauss", topic: true },
        { file: "conic-sections.html", en: "Conic Sections", ar: "القطاعات المخروطية", id: "conic", topic: true },
        { file: "formulas.html", en: "Formula Vault", ar: "بنك القوانين", id: "formulas" },
        { file: "final-exam.html", en: "Final Exam 1", ar: "نموذج 1", id: "exam" },
        { file: "final-exam-2.html", en: "Final Exam 2", ar: "نموذج 2", id: "exam2" },
        { file: "final-exam-3.html", en: "Final Exam 3", ar: "نموذج 3", id: "exam3" }
      ]
    },
    mechanics: {
      id: "mechanics",
      name: "Mechanics",
      ar: "الميكانيكا",
      subtitle: "Engineering Mechanics",
      arSub: "الميكانيكا الهندسية",
      icon: "M",
      category: "engineering",
      pages: [
        { file: "index.html", en: "Overview", ar: "نظرة عامة", id: "home" },
        { file: "vectors.html", en: "Vectors", ar: "المتجهات", id: "vectors", topic: true },
        { file: "forces.html", en: "Forces & Resultants", ar: "القوى والمحصلة", id: "forces", topic: true },
        { file: "moments.html", en: "Moments & Couples", ar: "العزوم والأزواج", id: "moments", topic: true },
        { file: "equilibrium.html", en: "Equilibrium", ar: "الاتزان", id: "equilibrium", topic: true },
        { file: "wrench.html", en: "Wrench & Resultant Systems", ar: "المفتاح وأنظمة المحصلة", id: "wrench", topic: true },
        { file: "friction.html", en: "Friction", ar: "الاحتكاك", id: "friction", topic: true },
        { file: "centroids.html", en: "Centroids & Centers", ar: "مراكز الثقل", id: "centroids", topic: true },
        { file: "moment-of-inertia.html", en: "Moment of Inertia", ar: "عزم القصور الذاتي", id: "inertia", topic: true },
        { file: "structures.html", en: "Trusses & Structures", ar: "الهياكل والفرمالات", id: "structures", topic: true },
        { file: "formulas.html", en: "Formula Vault", ar: "بنك القوانين", id: "formulas" },
        { file: "final-exam.html", en: "Final Exam 1", ar: "نموذج 1", id: "exam" },
        { file: "final-exam-2.html", en: "Final Exam 2", ar: "نموذج 2", id: "exam2" },
        { file: "final-exam-3.html", en: "Final Exam 3", ar: "نموذج 3", id: "exam3" }
      ]
    }
  };

  const CATEGORIES = {
    sciences: { en: "Sciences", ar: "العلوم", desc: "Physics and chemistry — the core science subjects." },
    math: { en: "Mathematics", ar: "الرياضيات", desc: "Algebra, complex numbers, equations, numerical methods and Gauss." },
    engineering: { en: "Engineering", ar: "الهندسة", desc: "Statics — vectors, forces, moments, equilibrium and friction." }
  };

  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const subjectId = document.body.dataset.subject || "home";
  const isHome = subjectId === "home";
  const subject = SUBJECTS[subjectId] || null;
  const langKey = "ml-lang";
  const lastKey = "ml-last";

  const readJSON = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
    catch { return fallback; }
  };
  const writeJSON = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  };

  function doneKey(id) { return "ml-done-" + id; }

  function getDone(id) {
    let list = readJSON(doneKey(id), []);
    if (!Array.isArray(list)) list = [];
    if (id === "physics" && list.length === 0) {
      const legacy = readJSON("pmh-done", []);
      if (Array.isArray(legacy) && legacy.length) {
        list = legacy;
        writeJSON(doneKey(id), list);
      }
    }
    return list;
  }
  const setDone = (id, list) => writeJSON(doneKey(id), list);

  function topicPages(s) {
    return s.pages.filter(p => p.topic);
  }

  function pageUrl(s, file) {
    return isHome ? `${s.id}/${file}` : file;
  }

  function navLabel(p) {
    return `${p.en} · ${p.ar}`;
  }

  function buildHeader() {
    const el = document.querySelector("[data-site-header]");
    if (!el) return;

    const homeHref = isHome ? "index.html" : "../index.html";
    const mark = isHome ? "FA" : subject.icon;
    const title = isHome ? "FinalAxis" : subject.name;
    const sub = isHome ? "ALL SUBJECTS · FINAL 2027" : `${subject.subtitle} · ${subject.arSub}`;

    let links = "";
    if (isHome) {
      links = Object.values(SUBJECTS).map(s =>
        `<a href="${s.id}/index.html" data-en="${s.name}" data-ar="${s.ar}">${s.name} · ${s.ar}</a>`
      ).join("") + `<a href="#credits" data-en="Credits" data-ar="المطور">Credits · المطور</a>`;
    } else {
      links = `<a href="../index.html" class="home-link" data-en="All subjects" data-ar="كل المواد">All subjects · كل المواد</a>` +
        subject.pages.map(p => {
          const active = current === p.file.toLowerCase() ? " active" : "";
          return `<a href="${p.file}" class="${active.trim()}" data-en="${p.en}" data-ar="${p.ar}">${p.en} · ${p.ar}</a>`;
        }).join("");
    }

    el.innerHTML = `
      <div class="topbar">
        <div class="container nav">
          <a class="logo" href="${homeHref}" aria-label="FinalAxis home">
            <span class="mark">${mark}</span>
            <span>${title}<small>${sub}</small></span>
          </a>
          <nav class="navlinks" aria-label="Main navigation">${links}</nav>
          <div class="tools">
            <a class="btn ghost" href="${isHome ? 'formulas.html' : '../formulas.html'}" title="بنك القوانين السريع">∑ قوانين</a>
            <button class="btn themebtn" id="themeToggle" type="button" aria-label="تبديل الوضع الفاتح والداكن" title="تبديل الوضع الفاتح والداكن">◐</button>
            <button class="btn themebtn" id="searchToggle" type="button" aria-label="بحث سريع" title="بحث سريع">⌕</button>
            <button class="btn langbtn" id="langToggle" type="button" title="Change language">AR + EN</button>
            <button class="btn ghost" id="printBtn" type="button" onclick="window.print()" aria-label="طباعة الصفحة" title="Print this page">⎙</button>
          </div>
        </div>
      </div>`;

    const active = el.querySelector(".navlinks a.active");
    const linksBox = el.querySelector(".navlinks");
    if (active && linksBox) linksBox.scrollLeft = Math.max(0, active.offsetLeft - 48);
  }

  function creditsHTML() {
    return `
      <div class="credit-line">
        <span>من إعداد · Built by <a href="${CREDITS.github}" target="_blank" rel="noopener"><b>${CREDITS.name}</b></a></span>
        <span class="credit-links">
          <a href="${CREDITS.github}" target="_blank" rel="noopener">GitHub</a>
          <a href="${CREDITS.linktree}" target="_blank" rel="noopener">Linktree</a>
          <a href="${CREDITS.site}" target="_blank" rel="noopener">dsmans0021.com</a>
        </span>
      </div>`;
  }

  function buildFooter() {
    const el = document.querySelector("[data-site-footer]");
    if (!el) return;

    const subjectLinks = Object.values(SUBJECTS).map(s =>
      `<a href="${isHome ? "" : "../"}${s.id}/index.html">${s.name} · ${s.ar}</a>`
    ).join("");

    const localLinks = subject ? subject.pages
      .filter(p => ["formulas.html", "reference.html", "final-exam.html"].includes(p.file))
      .map(p => `<a href="${p.file}">${p.en} · ${p.ar}</a>`).join("") : "";

    el.innerHTML = `
      <footer>
        <div class="container foot">
          <div class="foot-brand">
            <b>FinalAxis · محور الفاينال</b><br>
            <span>First term 2027 · مراجعة شاملة لكل المنهج — شرح عربي + English، قوانين، أمثلة محلولة، وأسئلة تفاعلية.</span><br>
            <span>آخر تحديث: نوفمبر 2026 · مراجعة شاملة للفاينال، مش بديل عن المحاضرات.</span>
            ${creditsHTML()}
          </div>
          <div class="footlinks">
            ${isHome ? subjectLinks : `<a href="../index.html">All subjects · كل المواد</a>${localLinks}`}
          </div>
        </div>
      </footer>`;
  }

  function applyLang(mode, btn) {
    document.body.classList.remove("lang-both", "lang-en", "lang-ar");
    document.body.classList.add("lang-" + mode);
    if (btn) btn.textContent = mode === "both" ? "AR + EN" : mode === "en" ? "English" : "العربية";
    document.documentElement.lang = mode === "ar" ? "ar" : "en";
    try { localStorage.setItem(langKey, mode); } catch {}
    document.querySelectorAll(".navlinks a[data-en]").forEach(a => {
      a.textContent = mode === "ar" ? a.dataset.ar : mode === "en" ? a.dataset.en : `${a.dataset.en} · ${a.dataset.ar}`;
    });
  }

  function initLang() {
    const btn = document.getElementById("langToggle");
    let mode = "both";
    try { mode = localStorage.getItem(langKey) || "both"; } catch {}
    if (!["both", "en", "ar"].includes(mode)) mode = "both";
    applyLang(mode, btn);
    if (btn) btn.addEventListener("click", () => {
      const order = ["both", "en", "ar"];
      const now = document.body.classList.contains("lang-en") ? "en" : document.body.classList.contains("lang-ar") ? "ar" : "both";
      applyLang(order[(order.indexOf(now) + 1) % 3], btn);
    });
  }

  function initTheme() {
    const root = document.documentElement;
    const mq = matchMedia("(prefers-color-scheme: light)");
    const stored = (() => { try { return localStorage.getItem("ml-theme"); } catch { return null; } })();
    const apply = (theme, save) => {
      root.dataset.theme = theme;
      if (save) { try { localStorage.setItem("ml-theme", theme); } catch {} }
      const btn = document.getElementById("themeToggle");
      if (btn) {
        btn.textContent = theme === "light" ? "☾" : "☀";
        btn.setAttribute("aria-label", theme === "light" ? "الوضع الداكن" : "الوضع الفاتح");
        btn.title = theme === "light" ? "الوضع الداكن" : "الوضع الفاتح";
      }
    };
    apply(stored === "light" || stored === "dark" ? stored : (mq.matches ? "light" : "dark"), false);
    if (!stored) mq.addEventListener("change", e => apply(e.matches ? "light" : "dark", false));
    const btn = document.getElementById("themeToggle");
    if (btn) btn.addEventListener("click", () => {
      apply(root.dataset.theme === "light" ? "dark" : "light", true);
    });
  }

  function normalizeSearch(text) {
    return (text || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }

  function initSearch() {
    let index = null;
    let loading = false;
    const modal = document.createElement("div");
    modal.className = "search-modal";
    modal.id = "searchModal";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="search-panel" role="dialog" aria-modal="true" aria-labelledby="searchTitle">
        <div class="search-top">
          <b id="searchTitle">بحث سريع · Quick search</b>
          <button class="btn ghost search-close" type="button" aria-label="إغلاق البحث">×</button>
        </div>
        <input class="search-input" id="searchInput" type="search" placeholder="اكتب اسم موضوع، قانون، أو مادة…" autocomplete="off">
        <div class="search-results" id="searchResults" aria-live="polite"><p class="muted">اكتب حاجة تبدأ منها.</p></div>
      </div>`;
    document.body.appendChild(modal);
    const input = modal.querySelector("#searchInput");
    const results = modal.querySelector("#searchResults");
    const toggle = document.getElementById("searchToggle");
    const close = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove("search-open");
      if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    };
    const open = async () => {
      modal.hidden = false;
      document.body.classList.add("search-open");
      if (toggle) toggle.setAttribute("aria-expanded", "true");
      input.focus();
      if (index || loading) return;
      loading = true;
      results.innerHTML = '<p class="muted">جاري التحميل…</p>';
      try {
        const res = await fetch(isHome ? "assets/search-index.json" : "../assets/search-index.json");
        index = await res.json();
        results.innerHTML = '<p class="muted">اكتب حاجة تبدأ منها.</p>';
      } catch {
        results.innerHTML = '<p class="muted">البحث مش متاح دلوقتي.</p>';
      } finally { loading = false; }
    };
    const render = q => {
      if (!index) return;
      const terms = normalizeSearch(q).split(" ").filter(Boolean);
      if (!terms.length) { results.innerHTML = '<p class="muted">اكتب حاجة تبدأ منها.</p>'; return; }
      const hits = index
        .map(item => {
          const tt=normalizeSearch(item.t), ta=normalizeSearch(item.ta), ts=normalizeSearch(item.s), tsa=normalizeSearch(item.sa);
          const hay = normalizeSearch(`${item.t} ${item.ta} ${item.s} ${item.sa} ${item.d} ${item.k || ""}`);
          let score = 0, matched=0;
          terms.forEach(t => {
            let ts_ = 0;
            if(tt===t||ta===t) ts_=12;
            else if(tt.startsWith(t)||ta.startsWith(t)) ts_=8;
            else if(tt.includes(t)||ta.includes(t)) ts_=6;
            else if(ts.includes(t)||tsa.includes(t)) ts_=4;
            else if(normalizeSearch(item.k||'').includes(t)) ts_=3;
            else if(hay.includes(t)) ts_=1;
            if(ts_>0){score+=ts_; matched++;}
          });
          if(matched===terms.length && terms.length>1) score+=6;
          return { item, score };
        })
        .filter(x => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8);
      if (!hits.length) { results.innerHTML = '<p class="muted">مفيش نتائج. جرّب كلمة تانية.</p>'; return; }
      results.innerHTML = hits.map(({ item }) => `
        <a class="search-hit" href="${isHome ? "" : "../"}${item.u}">
          <span class="search-hit-sub">${item.s} · ${item.sa}</span>
          <b>${item.t} · ${item.ta}</b>
          <small>${item.d}</small>
        </a>`).join("");
    };
    input.addEventListener("input", () => render(input.value));
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    modal.querySelector(".search-close").addEventListener("click", close);
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.addEventListener("click", open);
    }
    addEventListener("keydown", e => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault(); open();
      }
      if (e.key === "Escape") close();
    });
  }

  function initPWA() {
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
    addEventListener("load", () => {
      navigator.serviceWorker.register(isHome ? "sw.js" : "../sw.js").catch(() => {});
    });
  }

  function setupQuestion(q, index, state) {
    const reveal = q.querySelector(".reveal");
    const answer = q.querySelector(".answer");
    const inputs = [...q.querySelectorAll('input[type="radio"]')];
    const hasCorrect = inputs.some(i => i.dataset.correct === "true");
    if (!reveal || !answer) return;
    const defaultLabel = reveal.textContent;
    reveal.dataset.defaultLabel = defaultLabel;
    let note = null;
    if (hasCorrect) {
      note = document.createElement("div");
      note.className = "verdict";
      note.style.cssText = "font-size:12px;font-weight:800;margin-top:6px;color:var(--muted)";
      answer.appendChild(note);
    }
    const evaluate = () => {
      if (!hasCorrect || !state) return;
      const picked = inputs.find(i => i.checked);
      if (!picked) {
        if (note) note.textContent = "اختر إجابة أولاً · Choose an answer first";
        return;
      }
      const wasCorrect = picked.dataset.correct === "true";
      state.answered.add(index);
      if (wasCorrect) state.correct.add(index); else state.correct.delete(index);
      q.classList.toggle("answered", true);
      q.classList.toggle("is-correct", wasCorrect);
      q.classList.toggle("is-wrong", !wasCorrect);
      state.score.querySelector(".scoreval").textContent = `${state.correct.size} / ${state.total}`;
      if (note) note.textContent = wasCorrect ? "✓ Correct · إجابة صحيحة" : "✗ Not quite — read the explanation · راجع الشرح";
    };
    reveal.addEventListener("click", () => {
      answer.classList.toggle("show");
      if (!answer.classList.contains("show")) {
        reveal.textContent = defaultLabel;
        return;
      }
      reveal.textContent = "إخفاء الإجابة · Hide answer";
      evaluate();
    });
    inputs.forEach(i => i.addEventListener("change", () => {
      q.classList.remove("is-correct", "is-wrong");
      if (note) note.textContent = "";
      if (answer.classList.contains("show")) evaluate();
    }));
  }

  function initQuiz() {
    document.querySelectorAll(".quiz").forEach(quiz => {
      const questions = [...quiz.querySelectorAll(".q")];
      const score = document.createElement("div");
      score.className = "scorebar";
      score.innerHTML = `<span>Quiz score · نتيجة الاختبار:</span><b class="scoreval">0 / ${questions.length}</b><span class="muted">— اضغط "تحقق" بعد اختيار إجابتك</span>`;
      quiz.prepend(score);
      const state = { answered: new Set(), correct: new Set(), score, total: questions.length };
      questions.forEach((q, index) => setupQuestion(q, index, state));
    });

    document.querySelectorAll(".q").forEach(q => {
      if (q.closest(".quiz")) return;
      setupQuestion(q, null, null);
    });
  }

  function drawSubjectProgress() {
    document.querySelectorAll("[data-progress-subject]").forEach(box => {
      const id = box.dataset.progressSubject;
      const s = SUBJECTS[id];
      if (!s) return;
      const topics = topicPages(s);
      const done = getDone(id).filter(x => topics.some(p => p.file === x));
      const pct = topics.length ? Math.round(done.length / topics.length * 100) : 0;
      box.innerHTML = `
        <div class="progress-meta"><span>${done.length} / ${topics.length} topics</span><b>${pct}%</b></div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>`;
    });
  }

  function initProgress() {
    const page = current;
    const done = subject ? getDone(subject.id) : [];
    const topics = subject ? topicPages(subject) : [];

    if (subject && page !== "index.html") {
      const hero = document.querySelector(".page-hero .container");
      const isTopic = topics.some(p => p.file === page);
      if (hero && isTopic) {
        const wrap = document.createElement("div");
        wrap.className = "topic-progress";
        const isDone = done.includes(page);
        wrap.innerHTML = `<button class="btn ${isDone ? "primary" : ""}" id="completeBtn">${isDone ? "✓ تمت المذاكرة — Completed" : "علّم كـ تمت المذاكرة · Mark as studied"}</button><span class="badge">${done.filter(x => topics.some(p => p.file === x)).length} / ${topics.length} topics</span>`;
        hero.appendChild(wrap);
        wrap.querySelector("#completeBtn").addEventListener("click", () => {
          let list = getDone(subject.id);
          if (list.includes(page)) list = list.filter(x => x !== page); else list.push(page);
          setDone(subject.id, list);
          const nowDone = list.includes(page);
          const btn = wrap.querySelector("#completeBtn");
          btn.textContent = nowDone ? "✓ تمت المذاكرة — Completed" : "علّم كـ تمت المذاكرة · Mark as studied";
          btn.classList.toggle("primary", nowDone);
          wrap.querySelector(".badge").textContent = `${list.filter(x => topics.some(p => p.file === x)).length} / ${topics.length} topics`;
          drawRing();
          drawSubjectProgress();
          if (window.updateRoadmap) window.updateRoadmap();
        });
      }
    }

    const side = document.querySelector(".sidebar");
    if (side && subject) {
      const card = document.createElement("div");
      card.className = "sidecard";
      card.innerHTML = `<h4>Progress · التقدم</h4><div class="progress-ring" id="progRing"><span id="progPct">0%</span></div><div class="mini-nav" id="miniProgress"></div>`;
      side.appendChild(card);
    }

    function drawRing() {
      if (!subject) return;
      const list = getDone(subject.id).filter(x => topics.some(p => p.file === x));
      const pct = topics.length ? Math.round(list.length / topics.length * 100) : 0;
      const ring = document.getElementById("progRing");
      const pctEl = document.getElementById("progPct");
      const mini = document.getElementById("miniProgress");
      if (ring) { ring.style.setProperty("--p", pct); pctEl.textContent = pct + "%"; }
      if (mini) mini.innerHTML = topics.map(p => `<a href="${p.file}"><span class="dot ${list.includes(p.file) ? "" : "blue"}"></span>${list.includes(p.file) ? "✓ " : ""}${p.en} · ${p.ar}</a>`).join("");
    }
    drawRing();
    window.drawProgress = drawRing;
  }

  function initContinue() {
    const slot = document.getElementById("continueSlot");
    if (!slot) return;
    const last = readJSON(lastKey, null);
    if (!last || !SUBJECTS[last.subject]) { slot.remove(); return; }
    const s = SUBJECTS[last.subject];
    const p = s.pages.find(x => x.file === last.file);
    if (!p) { slot.remove(); return; }
    slot.innerHTML = `
      <div class="continue-card">
        <div class="continue-mark">${s.icon}</div>
        <div class="continue-copy">
          <span class="kicker">Continue where you left off · كمّل من حيث توقفت</span>
          <b>${s.name} · ${s.ar} — ${p.en} · ${p.ar}</b>
        </div>
        <a class="btn primary" href="${s.id}/${p.file}">كمّل → Continue</a>
      </div>`;
  }

  function initLastVisited() {
    if (!subject || current === "index.html") return;
    const p = subject.pages.find(x => x.file === current);
    if (!p) return;
    writeJSON(lastKey, { subject: subject.id, file: p.file });
  }

  function initScrollProgress() {
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);
    addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (h > 0 ? (scrollY / h * 100) : 0) + "%";
    }, { passive: true });
  }

  function initAnchorSidebar() {
    document.querySelectorAll(".sidebar .mini-nav a[href^='#']").forEach(a => {
      a.addEventListener("click", e => {
        const t = document.querySelector(a.getAttribute("href"));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth", block: "start" }); }
      });
    });
  }

  function initRoadmap() {
    if (!document.getElementById("roadmap") || !subject) return;
    const done = getDone(subject.id);
    const items = subject.pages.filter(p => p.topic || ["formulas.html", "reference.html", "final-exam.html"].includes(p.file));
    const mount = document.getElementById("roadmap");
    mount.innerHTML = items.map((p, i) => {
      const isResource = !p.topic;
      const isDone = !isResource && done.includes(p.file);
      return `
      <div class="step-card ${isDone ? "done" : ""} ${isResource ? "resource" : ""}">
        <div class="n">${isResource ? "★" : isDone ? "✓" : String(i + 1).padStart(2, "0")}</div>
        <div><h3>${p.en} · ${p.ar}</h3><p>${p.id === "formulas" || p.id === "reference" ? "راجع كل القوانين قبل الامتحان." : p.id === "exam" ? "اختبر نفسك في امتحان شامل بالإجابات." : "شرح + قوانين + أمثلة + أسئلة تفاعلية."}</p></div>
        <a class="btn ${isDone || isResource ? "primary" : ""}" href="${p.file}">${isResource || isDone ? "راجع" : "ابدأ"} →</a>
      </div>`;
    }).join("");
    const progressTopics = subject.pages.filter(p => p.topic);
    const pct = progressTopics.length ? Math.round(done.filter(x => progressTopics.some(i => i.file === x)).length / progressTopics.length * 100) : 0;
    const bar = document.getElementById("roadmapProgress");
    if (bar) { bar.style.width = pct + "%"; document.getElementById("roadmapPct").textContent = pct + "%"; }
  }
  window.updateRoadmap = initRoadmap;

  function initLooseReveals() {
    document.querySelectorAll(".reveal").forEach(reveal => {
      if (reveal.closest(".q")) return;
      const answer = reveal.parentElement.querySelector(".answer");
      if (!answer) return;
      const defaultLabel = reveal.textContent;
      reveal.dataset.defaultLabel = defaultLabel;
      reveal.addEventListener("click", () => {
        answer.classList.toggle("show");
        reveal.textContent = answer.classList.contains("show")
          ? "إخفاء الإجابة · Hide answer"
          : defaultLabel;
      });
    });
  }

  function initRevealAll() {
    document.querySelectorAll("[data-answers]").forEach(btn => {
      btn.addEventListener("click", () => {
        const show = btn.dataset.answers === "show";
        document.querySelectorAll(".answer").forEach(a => a.classList.toggle("show", show));
        document.querySelectorAll(".reveal").forEach(r => {
          r.textContent = show ? "إخفاء الإجابة · Hide answer" : (r.dataset.defaultLabel || "تحقق · Check answer");
        });
        if (!show) document.querySelectorAll(".q").forEach(q => q.classList.remove("is-correct", "is-wrong"));
      });
    });
  }

  function initBackToTop() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "to-top";
    btn.setAttribute("aria-label", "العودة لأعلى · Back to top");
    btn.textContent = "↑";
    document.body.appendChild(btn);
    const onScroll = () => btn.classList.toggle("show", scrollY > 500);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    btn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  }

  function initHomeStats() {
    document.querySelectorAll("[data-total-topics]").forEach(el => {
      el.textContent = Object.values(SUBJECTS).reduce((n, s) => n + topicPages(s).length, 0);
    });
    document.querySelectorAll("[data-total-subjects]").forEach(el => el.textContent = Object.keys(SUBJECTS).length);
  }

  function initMobileBar() {
    if (document.querySelector('.mobile-bar')) return;
    const bar = document.createElement('nav');
    bar.className = 'mobile-bar';
    bar.setAttribute('aria-label', 'التنقل السريع');
    const home = isHome ? 'index.html' : '../index.html';
    const sub = isHome ? '#subjects' : 'index.html';
    bar.innerHTML = `
      <a href="${home}" class="${isHome?'active':''}"><span style="font-size:18px">⌂</span><span>الرئيسية</span></a>
      <a href="${sub}"><span style="font-size:18px">▦</span><span>المواد</span></a>
      <button type="button" id="mobileSearch"><span style="font-size:18px">⌕</span><span>بحث</span></button>
      <button type="button" id="mobileTimer"><span style="font-size:18px">⏱</span><span>مؤقت</span></button>
      <a href="${isHome ? 'formulas.html' : '../formulas.html'}"><span style="font-size:18px">∑</span><span>قوانين</span></a>`;
    document.body.appendChild(bar);
    bar.querySelector('#mobileSearch').addEventListener('click', ()=> document.getElementById('searchToggle')?.click());
    bar.querySelector('#mobileTimer').addEventListener('click', ()=> window.toggleStudyTimer && window.toggleStudyTimer());
    
  }

  function initStudyTools(){
    // timer
    let timerEl=document.querySelector('.study-timer');
    if(!timerEl){
      timerEl=document.createElement('div'); timerEl.className='study-timer'; timerEl.hidden=true;
      timerEl.innerHTML=`<div class="study-timer-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><b>⏱ مؤقت المذاكرة</b><button class="btn ghost" id="timerClose">×</button></div><div class="timer-display" id="timerDisplay">25:00</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" id="timerStart">ابدأ</button><button class="btn" id="timerReset">إعادة</button><button class="btn" id="timerMode">استراحة 5د</button></div><p class="muted" style="margin:10px 0 0;font-size:12px">Pomodoro بسيط: 25 دقيقة تركيز ثم 5 دقائق راحة.</p></div>`;
      document.body.appendChild(timerEl);
    }
    let secs=25*60, running=false, iv=null, breakMode=false;
    const disp=timerEl.querySelector('#timerDisplay');
    const fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
    const render=()=>disp.textContent=fmt(secs);
    const stop=()=>{running=false;clearInterval(iv);iv=null;timerEl.querySelector('#timerStart').textContent='ابدأ';};
    timerEl.querySelector('#timerClose').onclick=()=>{timerEl.hidden=true;};
    timerEl.querySelector('#timerStart').onclick=()=>{ if(running){stop();return;} running=true; timerEl.querySelector('#timerStart').textContent='إيقاف'; iv=setInterval(()=>{ if(secs>0){secs--;render();} else {stop(); try{navigator.vibrate&&navigator.vibrate([200,100,200]);}catch{} alert(breakMode?'انتهت الاستراحة!':'انتهت جلسة التركيز!'); } },1000); };
    timerEl.querySelector('#timerReset').onclick=()=>{stop(); secs=breakMode?5*60:25*60; render();};
    timerEl.querySelector('#timerMode').onclick=(e)=>{stop(); breakMode=!breakMode; secs=breakMode?5*60:25*60; e.target.textContent=breakMode?'تركيز 25د':'استراحة 5د'; render();};
    window.toggleStudyTimer=()=>{timerEl.hidden=!timerEl.hidden;};
    render();

    // random question jump
    const qs=[...document.querySelectorAll('.q')];
    if(qs.length && !document.querySelector('#randomQBtn')){
      const btn=document.createElement('button'); btn.id='randomQBtn'; btn.className='btn gold'; btn.type='button'; btn.textContent='🎲 سؤال عشوائي';
      btn.style.margin='10px 0';
      const firstQuiz=document.querySelector('.quiz');
      if(firstQuiz) firstQuiz.parentElement.insertBefore(btn, firstQuiz);
      btn.onclick=()=>{ const q=qs[Math.floor(Math.random()*qs.length)]; q.scrollIntoView({behavior:'smooth',block:'center'}); q.style.outline='2px solid var(--brand)'; setTimeout(()=>q.style.outline='',1400); };
    }

    // progress dashboard on home
    const slot=document.getElementById('continueSlot');
    if(isHome && slot && !document.querySelector('.home-progress-dash')){
      const wrap=document.createElement('div'); wrap.className='home-progress-dash card mt-2';
      const rows=Object.values(SUBJECTS).map(s=>{ const topics=topicPages(s); const done=getDone(s.id).filter(x=>topics.some(p=>p.file===x)); const pct=topics.length?Math.round(done.length/topics.length*100):0; return `<div style="display:grid;grid-template-columns:120px 1fr 52px;gap:10px;align-items:center;margin:8px 0"><b style="font-size:13px">${s.name}</b><div style="height:10px;background:rgba(255,255,255,.08);border-radius:999px;overflow:hidden"><div style="width:${pct}%;height:100%;background:linear-gradient(90deg,var(--brand),var(--brand2))"></div></div><span style="font-size:12px;color:var(--muted)">${pct}%</span></div>`; }).join('');
      wrap.innerHTML=`<div class="kicker">Dashboard · لوحة التقدم</div><h3 class="mt-1">تقدمك في كل المواد</h3>${rows}`;
      slot.after(wrap);
    }
  }

  function initSansAssistant(){
    if(document.querySelector('.sans-fab')) return;
    const fab=document.createElement('button'); fab.className='sans-fab'; fab.type='button'; fab.title='مساعد FinalAxis'; fab.setAttribute('aria-label','افتح مساعد FinalAxis');
    fab.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z"/><path d="M19 14l.9 2.1 2.1.9-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14z"/><path d="M5 14l.7 1.6L7.3 16l-1.6.7L5 18.3l-.7-1.6L2.7 16l1.6-.4L5 14z"/></svg>`;
    const panel=document.createElement('div'); panel.className='sans-panel'; panel.hidden=true;
    panel.innerHTML=`<div class="sans-head"><img src="${isHome?'assets/sans.png':'../assets/sans.png'}" alt=""><div style="flex:1"><b>Sans Helper</b><small>مساعد FinalAxis الذكي</small></div><button class="btn ghost" id="sansClose" style="padding:6px 10px">×</button></div><div class="sans-body" id="sansBody"></div><div class="sans-quick" id="sansQuick"></div><form class="sans-input" id="sansForm"><input id="sansInput" type="text" placeholder="اسأل عن قانون، موضوع، امتحان..." autocomplete="off"><button type="submit">اسأل</button></form>`;
    document.body.appendChild(fab); document.body.appendChild(panel);
    const body=panel.querySelector('#sansBody'); const input=panel.querySelector('#sansInput');
    const add=(html,who='bot')=>{const d=document.createElement('div'); d.className='sans-msg '+who; d.innerHTML=html; body.appendChild(d); body.scrollTop=body.scrollHeight; return d;};
    add('أهلاً! أنا <b>Sans</b> 👋 مساعدك الذكي داخل FinalAxis. أقدر أدورلك على قوانين، مواضيع، امتحانات، وأقولك تذاكر إيه بعد كده. اكتب سؤالك أو اختار اقتراح.');
    const quicks=['إيه اللي تقدر تعمله؟','بنك القوانين','أذاكر إيه دلوقتي؟','تقدمي','بياناتي الشخصية'];
    const qwrap=panel.querySelector('#sansQuick');
    let index=null;
    let personalData=null;
    let personalLoading=false;
    async function ensureIndex(){ if(index) return index; try{ const r=await fetch(isHome?'assets/search-index.json':'../assets/search-index.json'); index=await r.json(); }catch(e){ index=[]; } return index; }
    function norm(t){return (t||'').toLowerCase().replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
    function detectSubj(nq){
      if(nq.includes('فيز')||nq.includes('physics')) return 'physics';
      if(nq.includes('كيم')||nq.includes('chem')) return 'chemistry';
      if(nq.includes('جبر')||nq.includes('algebra')||nq.includes('math')||nq.includes('رياض')) return 'algebra';
      if(nq.includes('ميكان')||nq.includes('mechan')||nq.includes('استاتيك')) return 'mechanics';
      return null;
    }
    function link(u){ return isHome?u:'../'+u; }
    function progressRows(){ return Object.values(SUBJECTS).map(s=>{const topics=topicPages(s); const done=getDone(s.id).filter(x=>topics.some(p=>p.file===x)); const pct=topics.length?Math.round(done.length/topics.length*100):0; return {s,topics,done,pct};}); }

    function detectDevice(){
      const ua=navigator.userAgent||'';
      if(/tablet|ipad|playbook|silk/i.test(ua) || (navigator.maxTouchPoints>1 && /Macintosh/i.test(ua))) return 'Tablet';
      if(/Mobile|Android|iPhone|iPod|IEMobile|BlackBerry/i.test(ua)) return 'Mobile';
      return 'Desktop';
    }
    function detectOS(){
      const ua=navigator.userAgent||''; const p=navigator.platform||'';
      if(/Android/i.test(ua)) return 'Android';
      if(/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
      if(/Win/i.test(p)||/Windows/i.test(ua)) return 'Windows';
      if(/Mac/i.test(p)||/Macintosh/i.test(ua)) return 'macOS';
      if(/Linux/i.test(p)||/Linux/i.test(ua)) return 'Linux';
      return 'Unknown OS';
    }
    function detectBrowser(){
      const ua=navigator.userAgent||'';
      if(/Edg\//.test(ua)) return 'Microsoft Edge';
      if(/OPR\//.test(ua)||/Opera/.test(ua)) return 'Opera';
      if(/Chrome\//.test(ua) && !/Edg\//.test(ua)) return 'Chrome';
      if(/Firefox\//.test(ua)) return 'Firefox';
      if(/Safari\//.test(ua) && !/Chrome\//.test(ua)) return 'Safari';
      return 'Unknown Browser';
    }
    async function getPersonalData(){
      if(personalData) return personalData;
      const conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
      const d={
        ip:'جاري الكشف...', place:'جاري الكشف...', isp:'جاري الكشف...',
        device:detectDevice(), os:detectOS(), browser:detectBrowser(),
        ua:(navigator.userAgent||'').slice(0,120),
        screen:`${screen.width} × ${screen.height}`,
        viewport:`${window.innerWidth} × ${window.innerHeight}`,
        dpr:String(window.devicePixelRatio||1),
        lang:navigator.language||'unknown',
        langs:(navigator.languages||[navigator.language||'unknown']).join(', '),
        platform:navigator.platform||'unknown',
        cores:navigator.hardwareConcurrency?`${navigator.hardwareConcurrency} cores`:'unknown',
        memory:navigator.deviceMemory?`${navigator.deviceMemory} GB`:'غير متاح',
        touch:navigator.maxTouchPoints>0?`نعم (${navigator.maxTouchPoints} نقاط)`:'لا',
        cookies:navigator.cookieEnabled?'مفعّلة':'مقفولة',
        dnt:(navigator.doNotTrack==='1'||window.doNotTrack==='1')?'مفعّل':'غير مفعّل',
        online:navigator.onLine===false?'أوفلاين':'أونلاين',
        webdriver:navigator.webdriver?'محتمل 🤖':'لا يظهر',
        theme:window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'Dark':'Light',
        motion:window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?'Reduced':'Full',
        tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'unknown',
        localTime:new Date().toLocaleString(),
        referrer:document.referrer?document.referrer.slice(0,80):'مباشر / بدون referrer',
        page:location.pathname||'/',
        connection:conn?`${conn.effectiveType||'unknown'}${typeof conn.downlink==='number'?' · ~'+conn.downlink+' Mbps':''}${conn.saveData?' · Data Saver':''}`:'غير متاح',
        battery:'جاري الكشف...', storage:'جاري الكشف...',
        gpu:'جاري الكشف...',
        phone:'المتصفح مش بيسمحلي أشوفه... لسه.',
        colorDepth:`${screen.colorDepth}-bit`,
        pixelDepth:`${screen.pixelDepth}-bit`,
        historyLen:String(history.length||0),
        vendor:navigator.vendor||'unknown',
        pdf:navigator.pdfViewerEnabled?'مفعّل':'غير متاح/مقفول',
        perms:'جاري الكشف...',
        media:'جاري الكشف...'
      };
      try{
        const canvas=document.createElement('canvas');
        const gl=canvas.getContext('webgl')||canvas.getContext('experimental-webgl');
        if(gl){ const dbg=gl.getExtension('WEBGL_debug_renderer_info'); d.gpu=dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)||'unknown'; }
        else d.gpu='غير متاح';
      }catch(e){ d.gpu='غير متاح'; }
      if(navigator.getBattery){ try{ const b=await navigator.getBattery(); d.battery=`${Math.round((b.level||0)*100)}% ${b.charging?'(بيشحن ⚡)':'(على البطارية)'}`; }catch(e){ d.battery='غير متاح'; } } else d.battery='غير متاح';
      if(navigator.storage&&navigator.storage.estimate){ try{ const e=await navigator.storage.estimate(); d.storage=e.quota?(e.quota/(1024**3)).toFixed(2)+' GB متاحة تقريبًا':'غير متاح'; }catch(e){ d.storage='غير متاح'; } } else d.storage='غير متاح';
      try{
        if(navigator.permissions && navigator.permissions.query){
          const names=['geolocation','notifications','camera','microphone','clipboard-read'];
          const results=await Promise.all(names.map(async n=>{ try{ const s=await navigator.permissions.query({name:n}); return `${n}: ${s.state}`; }catch(_){ return null; } }));
          d.perms=results.filter(Boolean).join(' · ')||'غير متاح';
        } else d.perms='غير متاح';
      }catch(e){ d.perms='غير متاح'; }
      try{
        if(navigator.mediaDevices && navigator.mediaDevices.enumerateDevices){
          const devs=await navigator.mediaDevices.enumerateDevices();
          const counts={}; devs.forEach(x=>{counts[x.kind]=(counts[x.kind]||0)+1;});
          d.media=Object.keys(counts).length?Object.entries(counts).map(([k,v])=>`${k}:${v}`).join(' · '):'0';
        } else d.media='غير متاح';
      }catch(e){ d.media='غير متاح'; }
      try{
        const r=await fetch('https://ipwho.is/',{cache:'no-store'});
        const j=await r.json();
        if(j && j.success!==false){
          d.ip=j.ip||d.ip; d.place=[j.city,j.region,j.country].filter(Boolean).join(', ')||d.place; d.isp=(j.connection&&j.connection.isp)||d.isp; d.tz=(j.timezone&&j.timezone.id)||d.tz;
        } else throw 0;
      }catch(e){
        try{ const r2=await fetch('https://api.ipify.org?format=json',{cache:'no-store'}); const j2=await r2.json(); d.ip=j2.ip||'مخفي'; }catch(_){ d.ip='مخفي (محاولة حلوة)'; }
        if(d.place==='جاري الكشف...') d.place='غير معروف';
        if(d.isp==='جاري الكشف...') d.isp='غير معروف';
      }
      personalData=d; return d;
    }

    async function showPersonalData(){
      if(personalLoading) return;
      personalLoading=true;
      const msg=add('<span class="creepy">بستجمع بياناتك... استنى ثانية 👁️</span>');
      try{
        const d=await getPersonalData();
        msg.innerHTML = `<div class="creepy" style="font-size:14px;margin-bottom:8px">👁️ أنا شايفك... وعارف عنك حاجات كتير</div>
        <div style="display:grid;gap:4px;font-size:12.5px">
        <div><b>🌐 IP:</b> ${d.ip}</div>
        <div><b>📍 الموقع التقريبي:</b> ${d.place}</div>
        <div><b>🏢 مزود الخدمة:</b> ${d.isp}</div>
        <div><b>🕒 الوقت/المنطقة:</b> ${d.localTime} — ${d.tz}</div>
        <div><b>📱 الجهاز:</b> ${d.device} / ${d.os} / ${d.browser}</div>
        <div><b>🧠 المعالج/الرام:</b> ${d.cores} / ${d.memory}</div>
        <div><b>🎮 GPU:</b> ${d.gpu}</div>
        <div><b>🖥️ الشاشة:</b> ${d.screen} · DPR ${d.dpr} · ${d.colorDepth}</div>
        <div><b>🪟 النافذة:</b> ${d.viewport}</div>
        <div><b>🔋 البطارية:</b> ${d.battery}</div>
        <div><b>💾 التخزين المتاح:</b> ${d.storage}</div>
        <div><b>📶 الاتصال:</b> ${d.connection} · ${d.online}</div>
        <div><b>🗣️ اللغة:</b> ${d.langs}</div>
        <div><b>👆 لمس:</b> ${d.touch} · كوكيز: ${d.cookies} · DNT: ${d.dnt}</div>
        <div><b>🌗 الثيم/الحركة:</b> ${d.theme} / ${d.motion}</div>
        <div><b>🤖 WebDriver:</b> ${d.webdriver}</div>
        <div><b>🔐 الأذونات:</b> <span style="color:var(--muted)">${d.perms}</span></div>
        <div><b>🎙️ أجهزة الميديا:</b> <span style="color:var(--muted)">${d.media}</span></div>
        <div><b>📜 تاريخ الجلسة:</b> ${d.historyLen} صفحة · PDF Viewer: ${d.pdf}</div>
        <div><b>🏷️ Vendor/Platform:</b> ${d.vendor} / ${d.platform}</div>
        <div><b>🔗 جاي من:</b> ${d.referrer}</div>
        <div><b>🧾 User Agent:</b> <span style="color:var(--muted);font-size:11px">${d.ua}</span></div>
        </div>`;
      }catch(e){
        msg.innerHTML='<span class="creepy">حصل خطأ وأنا بجمع البيانات... يمكن أنت محظوظ المرة دي.</span>';
      }
      personalLoading=false;
    }

    async function handle(q){
      add(q,'user'); input.value='';
      const nq=norm(q);
      if(!nq){add('اكتب سؤالك وأنا أدورلك.'); return;}

      if(nq.includes('بياناتي')||nq.includes('بيانات الشخصيه')||nq.includes('الخاصه')||nq.includes('شخصيه')||nq.includes('personal data')||nq.includes('my data')||nq.includes('هويتي')){
        await showPersonalData(); return;
      }

      if(nq.includes('تقدر تعمل')||nq.includes('قدرات')||nq.includes('help')||nq.includes('ازاي تستخدم')){
        add(`<b>أقدر أساعدك في:</b><br>• 🔎 البحث عن أي موضوع/قانون/صفحة<br>• ∑ فتح بنك القوانين لمادة معينة<br>• 📝 فتح نماذج الامتحانات (1/2/3)<br>• 📊 عرض تقدمك في المواد<br>• 🎯 اقتراح "أذاكر إيه دلوقتي؟" بناءً على تقدمك<br>• 🎲 فتح سؤال عشوائي من الصفحة الحالية<br>• 🧭 الوصول السريع لمادة أو موضوع بالاسم<br><br><span style="color:var(--muted)">اكتب مثلاً: "قوانين الميكانيكا" أو "امتحان الفيزياء نموذج 2" أو "بياناتي الشخصية"</span>`);
        return;
      }

      if(nq.includes('تقدم')||nq.includes('progress')||nq.includes('انجزت')||nq.includes('خلصت')){
        const rows=progressRows();
        add('<b>تقدمك الحالي:</b><br>'+rows.map(r=>`${r.s.ar}: <b>${r.pct}%</b> (${r.done.length}/${r.topics.length})`).join('<br>'));
        return;
      }

      if(nq.includes('اذاكر ايه')||nq.includes('اذاكر اي')||nq.includes('ابدأ منين')||nq.includes('ابدا منين')||nq.includes('next')||nq.includes('المفروض اذاكر')){
        const rows=progressRows();
        let target=null;
        for(const r of rows){
          const next=r.topics.find(p=>!r.done.includes(p.file));
          if(next){ target={r,next}; break; }
        }
        if(!target){ add('ممتاز! أنت خلصت كل المواضيع المتعلمة. راجع بنوك القوانين وادخل على نماذج الامتحانات. <a href="'+link('formulas.html')+'">افتح بنك القوانين</a>'); return; }
        add(`أقترح تبدأ بـ <b>${target.next.ar||target.next.en}</b> في <b>${target.r.s.ar}</b> (تقدم المادة ${target.r.pct}%).<br><a href="${link(target.r.s.id+'/'+target.next.file)}">افتح الموضوع</a>`);
        return;
      }

      if(nq.includes('سوال عشوائي')||nq.includes('سؤال عشوائي')||nq.includes('اختبرني')||nq.includes('random')){
        const qs=[...document.querySelectorAll('.q')];
        if(qs.length){ panel.hidden=true; const qEl=qs[Math.floor(Math.random()*qs.length)]; qEl.scrollIntoView({behavior:'smooth',block:'center'}); qEl.style.outline='2px solid var(--brand)'; setTimeout(()=>qEl.style.outline='',1600); return; }
        add('الصفحة دي مفيهاش أسئلة تفاعلية دلوقتي. افتح أي موضوع أو نموذج امتحان وهختبرك. <a href="'+link('physics/final-exam.html')+'">مثال: امتحان الفيزياء</a>');
        return;
      }

      if(nq.includes('قانون')||nq.includes('formulas')||nq.includes('formula')||nq.includes('معادله')||nq.includes('معادلة')){
        const map={physics:'physics/formulas.html',chemistry:'chemistry/formulas.html',algebra:'algebra/formulas.html',mechanics:'mechanics/formulas.html'};
        const subj=detectSubj(nq);
        if(subj){ add(`تفضل بنك قوانين ${SUBJECTS[subj].ar}: <a href="${link(map[subj])}">افتح الآن</a>`); return; }
        add(`تفضل بنك القوانين السريع لكل المواد: <a href="${link('formulas.html')}">افتح Formula Hub</a><br><span style="color:var(--muted)">تقدر تحدد المادة: "قوانين الفيزياء" مثلاً.</span>`);
        return;
      }

      if(nq.includes('امتحان')||nq.includes('exam')||nq.includes('نموذج')||nq.includes('اختبار')){
        const subj=detectSubj(nq);
        if(subj){
          const base=subj+'/';
          add(`نماذج امتحان ${SUBJECTS[subj].ar}:<br>• <a href="${link(base+'final-exam.html')}">نموذج 1</a><br>• <a href="${link(base+'final-exam-2.html')}">نموذج 2</a><br>• <a href="${link(base+'final-exam-3.html')}">نموذج 3</a>`);
          return;
        }
        add('حدد المادة اللي عايز امتحانها: فيزياء، كيمياء، جبر، أو ميكانيكا؟');
        return;
      }

      const idx=await ensureIndex();
      const terms=nq.split(' ').filter(t=>t.length>1);
      const scoreItem=(item)=>{
        const tt=norm(item.t), ta=norm(item.ta), ts=norm(item.s), tsa=norm(item.sa);
        const hay=norm([item.t,item.ta,item.s,item.sa,item.d,item.k,item.u].join(' '));
        let score=0, matched=0;
        terms.forEach(t=>{
          let termScore=0;
          if(tt===t||ta===t) termScore=12;
          else if(tt.startsWith(t)||ta.startsWith(t)) termScore=8;
          else if(tt.includes(t)||ta.includes(t)) termScore=6;
          else if(ts.includes(t)||tsa.includes(t)) termScore=4;
          else if(norm(item.k||'').includes(t)) termScore=4;
          else if(norm(item.d||'').includes(t)) termScore=2;
          else if(hay.includes(t)) termScore=1;
          if(termScore>0){score+=termScore; matched++;}
        });
        if(matched===terms.length && terms.length>1) score+=6;
        if(item.u.includes('formulas') && nq.includes('قانون')) score+=4;
        if(item.u.includes('final-exam') && (nq.includes('امتحان')||nq.includes('نموذج'))) score+=4;
        return {item,score,matched};
      };
      const hits=idx.map(scoreItem).filter(x=>x.score>0).sort((a,b)=>b.score-a.score|| (b.matched-a.matched)).slice(0,6);
      if(!hits.length){
        add('مش لاقي حاجة بالاسم ده. جرّب كلمة أبسط زي اسم المادة، القانون، أو الموضوع. تقدر كمان تفتح <a href="'+link('formulas.html')+'">بنك القوانين</a> أو تستخدم البحث فوق.');
        return;
      }
      const top=hits[0].item;
      const head=`لقيت <b>${hits.length}</b> نتيجة${hits.length>1?'':''} عن "<b>${q.replace(/</g,'&lt;')}</b>". أحسن نتيجة: <b>${top.t}${top.ta?' · '+top.ta:''}</b> (${top.sa||top.s}).`;
      const list=hits.map(({item},i)=>`<div style="padding:8px 0;${i?'border-top:1px solid var(--line);':''}"><a href="${link(item.u)}" style="font-weight:800;display:block">${item.t}${item.ta?' · '+item.ta:''}</a><div style="font-size:11px;color:var(--muted);margin:2px 0">${item.sa||item.s}${item.d?' — '+item.d:''}</div></div>`).join('');
      add(head + '<div style="margin-top:8px">'+list+'</div>');
    }
    quicks.forEach(q=>{const b=document.createElement('button'); b.type='button'; b.textContent=q; b.onclick=()=>handle(q); qwrap.appendChild(b);});
    fab.onclick=()=>{panel.hidden=!panel.hidden; if(!panel.hidden){input.focus(); ensureIndex();}};
    setTimeout(()=>{try{ensureIndex();}catch(e){}},1500);
    panel.querySelector('#sansClose').onclick=()=>panel.hidden=true;
    panel.querySelector('#sansForm').onsubmit=(e)=>{e.preventDefault(); handle(input.value);};
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (subject) document.body.classList.add("subject-" + subject.id);
    else document.body.classList.add("subject-home");
    buildHeader();
    buildFooter();
    initTheme();
    initSearch();
    initPWA();
    initLang();
    initQuiz();
    initLooseReveals();
    initRevealAll();
    initProgress();
    initContinue();
    initLastVisited();
    initScrollProgress();
    initAnchorSidebar();
    initRoadmap();
    initBackToTop();
    drawSubjectProgress();
    initHomeStats();
    initMobileBar();
    initStudyTools();
    initSansAssistant();
  });
})();
