(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- Çeviriler ---------- */
  // Türkçe metinler HTML'in içinde; burada yalnızca İngilizce karşılıkları var.
  var EN = {
    "skip": "Skip to content",
    "role": "Software Engineering · Istinye University",
    "tagline": "I focus on building measurable, reliable software with Python, SQL and data analysis.",
    "email": "Email",
    "nav.about": "About",
    "nav.edu": "Education",
    "nav.skills": "Technical Skills",
    "nav.projects": "Projects",
    "nav.langs": "Languages",
    "nav.clubs": "Clubs",
    "nav.contact": "Contact",
    "about.lead": "I study Software Engineering at Istinye University, with hands-on project experience in Python, SQL, REST APIs and data analysis.",
    "about.body": "In team projects I have taken on evaluation &amp; testing and business analysis roles: comparing retrieval methods with quantitative metrics and clarifying requirements and use cases. I care about showing with data whether a solution actually works.",
    "facts.focus": "Focus areas",
    "facts.focusVal": "Python, SQL, data analysis",
    "facts.edu": "Education",
    "facts.eduVal": "B.Sc. Software Engineering",
    "facts.langs": "Languages",
    "facts.langsVal": "Turkish, English, German",
    "edu.uni.title": "Istinye University",
    "edu.uni.desc": "B.Sc. in Software Engineering (taught in English)",
    "edu.uni.when": "Expected graduation: 2028",
    "edu.hs.title": "Final Anatolian High School",
    "edu.hs.desc": "High School Diploma",
    "skills.prog": "Programming Languages",
    "skills.webVal": "HTML5, CSS3, Bootstrap 5, REST API integration",
    "skills.data": "Data",
    "skills.dataVal": "pandas, Matplotlib, Seaborn, data cleaning, anomaly detection (IQR)",
    "skills.tools": "Tools",
    "skills.concepts": "Concepts",
    "skills.conceptsVal": "Object-Oriented Programming, error handling, problem solving",
    "proj.team": "Team project",
    "proj.repo": "Source code",
    "proj.sb.sub": "LLM-powered resume and job posting matching app",
    "proj.sb.role": "Evaluation &amp; Testing",
    "proj.sb.s1": "labelled resumes",
    "proj.sb.s2": "retrieval methods",
    "proj.sb.s3": "evaluation metrics",
    "proj.sb.b1": "Contributed to a semantic search app that ranks job postings for an uploaded resume and explains each match with matched and missing skills.",
    "proj.sb.b2": "The team's pipeline combines BM25 with dense vector embeddings (all-MiniLM-L6-v2, FAISS), cross-encoder re-ranking and reciprocal rank fusion; explanations are generated with the Gemini API.",
    "proj.sb.b3": "Compared six retrieval methods on 40 labelled resumes using Hit@5, Hit@10, Recall@5, Recall@10, MRR@10, latency and cost per query.",
    "proj.sb.b4": "Wrote the results and limitations sections of the final report.",
    "proj.st.title": "Inventory Tracking Web App",
    "proj.st.sub": "Product, supplier and stock management for small businesses",
    "proj.st.role": "Business Analyst",
    "proj.st.b1": "Contributed to a web app that lets small businesses manage products, suppliers, stock movements, low-stock alerts and purchase orders from a single dashboard.",
    "proj.st.b2": "The app supports barcode/QR stock entry and role-based access (Admin and Staff) with JWT authentication.",
    "proj.st.b3": "Worked on requirements and use cases as part of the Software Systems Analysis and Design course; team deliverables included DFD, UML and ER diagrams, a REST API contract and the database schema.",
    "proj.st.b4": "Worked with a GitHub feature-branch and pull-request workflow.",
    "langs.tr": "Turkish",
    "langs.en": "English",
    "langs.de": "German",
    "langs.native": "Native",
    "contact.lead": "For collaborations, projects or just to connect, reach out by email or on LinkedIn."
  };

  var META = {
    tr: {
      title: "Efe Muhammed Orhan · Yazılım Mühendisliği",
      desc: "Efe Muhammed Orhan: Yazılım mühendisliği, Python, SQL, REST API ve veri analizi üzerine projeler.",
      nav: "Bölümler",
      stats: "Öne çıkanlar"
    },
    en: {
      title: "Efe Muhammed Orhan · Software Engineering",
      desc: "Efe Muhammed Orhan: Software engineering projects in Python, SQL, REST APIs and data analysis.",
      nav: "Sections",
      stats: "Highlights"
    }
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var TR = {};
  nodes.forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (!(k in TR)) TR[k] = el.innerHTML;
  });

  function setLang(lang) {
    var dict = lang === "en" ? EN : TR;
    nodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", META[lang].desc);
    document.querySelector(".toc").setAttribute("aria-label", META[lang].nav);
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    try { localStorage.setItem("lang", lang); } catch (e) { /* gizli mod vb. */ }
  }

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  // Öncelik: ?lang=en  >  kayıtlı tercih  >  tarayıcı dili  >  Türkçe
  var initial = "tr";
  var q = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (q === "en" || q === "tr") initial = q;
  else if (saved === "en" || saved === "tr") initial = saved;
  else if (!/^tr\b/i.test(navigator.language || "tr")) initial = "en";
  if (initial !== "tr") setLang(initial);

  /* ---------- Yıl ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Bölüm görünme + aktif menü ---------- */
  var blocks = document.querySelectorAll(".block");
  var links = {};
  document.querySelectorAll(".toc a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });

  if ("IntersectionObserver" in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    blocks.forEach(function (b) { reveal.observe(b); });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && links[e.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          links[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    blocks.forEach(function (b) { spy.observe(b); });
  } else {
    blocks.forEach(function (b) { b.classList.add("in"); });
  }
})();
