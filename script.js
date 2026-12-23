(function () {
  "use strict";

  var root = document.documentElement;
  var titles = { en: document.title, ko: root.getAttribute("data-title-ko") || document.title };

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: choice lasts for this page only */ }
  }
  function pair(en, ko) {
    return '<span class="i18n"><span lang="en">' + en + '</span><span lang="ko">' + ko + "</span></span>";
  }

  /* ---- Header and footer ---- */
  var NAV = [
    ["about", "about.html", "About", "소개"],
    ["publications", "publications.html", "Publications", "논문"],
    ["projects", "projects.html", "Projects", "프로젝트"]
  ];
  var CONTACT = [
    ["https://github.com/Nagnero", "GitHub"],
    ["https://www.linkedin.com/in/sunwoo-yeon/", "LinkedIn"],
    ["https://scholar.google.com/citations?user=vTkGUPUAAAAJ", "Google Scholar"],
    ["https://bcml.kw.ac.kr/", pair("Lab", "연구실")],
    ["mailto:davidyeon123@naver.com", pair("Email", "이메일")]
  ];

  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<div class="wrap">' +
        '<a class="brand" href="about.html">' + pair("Sunwoo Yeon", "연선우") + "</a>" +
        '<nav class="links">' +
          NAV.map(function (n) {
            var current = n[0] === document.body.getAttribute("data-page") ? ' aria-current="page"' : "";
            return '<a href="' + n[1] + '"' + current + ">" + pair(n[2], n[3]) + "</a>";
          }).join("") +
        "</nav>" +
        '<div class="tools" data-stable>' +
          '<div class="seg" role="group">' +
            '<button type="button" data-set="en" lang="en">English</button>' +
            '<button type="button" data-set="ko" lang="ko">한국어</button>' +
          "</div>" +
          '<button class="icon-btn" type="button">' +
            '<svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
            '<svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
          "</button>" +
        "</div>" +
      "</div>";
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    var year = new Date().getFullYear();
    footer.innerHTML =
      '<div class="wrap">' +
        '<nav class="foot-links">' +
          CONTACT.map(function (c) {
            var external = c[0].indexOf("http") === 0 ? ' target="_blank" rel="noreferrer"' : "";
            return '<a href="' + c[0] + '"' + external + ">" + c[1] + "</a>";
          }).join("") +
        "</nav>" +
        '<p class="copy i18n"><span lang="en">© ' + year + ' Sunwoo Yeon</span><span lang="ko">© ' + year + " 연선우</span></p>" +
      "</div>";
  }

  /* ---- State shown in labels and ARIA ---- */
  var langButtons = Array.prototype.slice.call(document.querySelectorAll(".seg button"));
  var themeButton = document.querySelector(".icon-btn");

  function label(selector, text) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute("aria-label", text);
  }
  function sync() {
    var ko = root.getAttribute("data-lang") === "ko";
    var dark = root.getAttribute("data-theme") === "dark";
    document.title = ko ? titles.ko : titles.en;
    langButtons.forEach(function (b) {
      b.setAttribute("aria-pressed", String((b.getAttribute("data-set") === "ko") === ko));
    });
    label(".links", ko ? "주 메뉴" : "Main");
    label(".seg", ko ? "언어" : "Language");
    label(".foot-links", ko ? "연락처" : "Contact");
    label(".icon-btn", ko
      ? (dark ? "라이트 모드로 전환" : "다크 모드로 전환")
      : (dark ? "Switch to light mode" : "Switch to dark mode"));
  }

  /* A choice made on the page replaces ?lang= / ?theme= in the address, so a reload keeps it. */
  function dropParam(name) {
    try {
      var url = new URL(location.href);
      if (!url.searchParams.has(name)) return;
      url.searchParams.delete(name);
      history.replaceState(history.state, "", url.href);
    } catch (e) { /* not allowed on some file:// setups */ }
  }

  /* ---- Language switch ----
     The two languages differ in height, so the block at the top of the view is pinned:
     remember where it is, swap, scroll by however far it moved. */
  var BLOCKS = "h1, h2, h3, h4, p, li, .chips, .btns, .photo, .tile";

  /* The same block in the other language: same position inside the paired [lang] element. */
  function counterpart(el, lang) {
    var own = el.closest("[lang]");
    if (own === root) return el;
    var pair = own.parentElement;
    var other = pair.querySelector(':scope > [lang="' + lang + '"]');
    if (!other) return pair;
    var i = Array.prototype.indexOf.call(own.querySelectorAll(BLOCKS), el);
    return i < 0 ? other : other.querySelectorAll(BLOCKS)[i] || other;
  }
  function findAnchor() {
    if (window.scrollY <= 0) return null;
    var line = header ? header.getBoundingClientRect().bottom : 0;
    /* In the two-column hero the text is centred against the photo and the rest stays still. */
    var skip = window.matchMedia("(min-width: 901px)").matches ? ".hero-grid *" : null;
    var below = null, above = null;
    document.querySelector("main").querySelectorAll(BLOCKS).forEach(function (el) {
      if (!el.getClientRects().length || (skip && el.matches(skip))) return;
      var y = el.getBoundingClientRect().top;
      if (y >= line) { if (!below || y < below.y) below = { el: el, y: y }; }
      else if (!above || y > above.y) above = { el: el, y: y };
    });
    return below && below.y < window.innerHeight ? below : above;
  }
  function swap(lang) {
    var anchor = findAnchor();
    var target = anchor && counterpart(anchor.el, lang);
    root.setAttribute("data-lang", lang);
    root.lang = lang;
    sync();
    if (target) window.scrollBy({ top: target.getBoundingClientRect().top - anchor.y, behavior: "instant" });
  }

  var FADE_MS = 50; /* one half of the fade; matches the opacity transition in styles.css */
  var swapTimer = 0;
  function setLang(lang) {
    save("portfolio-lang", lang);
    dropParam("lang");
    clearTimeout(swapTimer);
    if (lang === root.getAttribute("data-lang") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("lang-swap");
      if (lang !== root.getAttribute("data-lang")) swap(lang);
      return;
    }
    root.classList.add("lang-swap");
    swapTimer = setTimeout(function () {
      swap(lang);
      root.classList.remove("lang-swap");
    }, FADE_MS);
  }

  langButtons.forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set")); });
  });
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", theme);
      save("portfolio-theme", theme);
      dropParam("theme");
      sync();
    });
  }

  /* A shared ?lang=ko / ?theme=dark link keeps its setting on the next page too. */
  var query = new URLSearchParams(location.search);
  if (/^(en|ko)$/.test(query.get("lang"))) save("portfolio-lang", query.get("lang"));
  if (/^(light|dark)$/.test(query.get("theme"))) save("portfolio-theme", query.get("theme"));

  sync();
})();
