/*
 * The Daily Case: case player.
 *
 * Routes (all served by /daily-case/index.html, see public/_redirects). Scripts and styles live in
 * /daily-case-assets/ because Cloudflare applies the /daily-case/* rewrite even to files that exist.
 *   /daily-case            first visit: intro page; returning players resume their next unfinished case
 *   /daily-case/how-to-play  the intro page, any time
 *   /daily-case/cases      case list
 *   /daily-case/<case-id>  a case (or its reveal, once a choice is locked in)
 *
 * Case sets (for A/B tests): set A lives at /daily-case/..., set B at /daily-case/b/... with the same
 * routes underneath. /daily-case/a/... is an alias for set A. Each set has its own case data,
 * saved progress and analytics label, so a tester only ever sees the set their link points to.
 *
 * Progress lives in localStorage ("dailycase.v1" for set A, "dailycase.b.v1" for set B), per case:
 *   opened       evidence IDs opened in the current run, in order
 *   choice       choice ID locked in for the current run (null while investigating)
 *   first        { choiceId, opened, at }: the first submitted call. Replays never change it.
 *   completedAt  time of the first submitted call
 *   replays      how many times the player restarted the case after finishing it
 *   startedAt    when the player first saw the case (for time-to-decide)
 *
 * Analytics: anonymous events go to POST /api/dc (functions/api/dc.js). No IDs of any kind.
 *   intro   first-visit intro shown          start   a case seen for the first time
 *   finish  first call locked in             next    "Play next case" tapped
 *   replay  a finished case restarted
 */
(function () {
  "use strict";

  var SETS = {
    a: {
      id: "a", base: "/daily-case", key: "dailycase.v1", cases: window.DAILY_CASES || [],
      pitch: "like a buyer at your door, a surprise text or a too-good price"
    },
    b: {
      id: "b", base: "/daily-case/b", key: "dailycase.b.v1", cases: window.DAILY_CASES_B || [], large: true,
      pitch: "like a phone call from family, a warning on your computer or a text from your bank"
    }
  };

  // Pick the set from the address once, at load. Links inside the page stay within it.
  var SET = (function () {
    var m = location.pathname.match(/^\/daily-case\/(a|b)(?=\/|$)/);
    if (m && m[1] === "a") history.replaceState(null, "", location.pathname.replace(/^\/daily-case\/a/, "/daily-case") + location.search);
    return m && m[1] === "b" ? SETS.b : SETS.a;
  })();
  var CASES = SET.cases;
  var BASE = SET.base;
  var STORE_KEY = SET.key;
  if (SET.large) document.documentElement.classList.add("large");
  document.querySelectorAll("[data-href]").forEach(function (a) { a.setAttribute("href", BASE + a.getAttribute("data-href")); });
  var app = document.getElementById("app");
  var live = document.getElementById("live");

  // ---------- storage ----------

  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && s.cases) return s;
    } catch { /* private mode or bad JSON: start fresh */ }
    return { v: 1, cases: {} };
  }
  var store = load();

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* storage full or blocked */ }
  }

  function rec(id) {
    if (!store.cases[id]) store.cases[id] = { opened: [], choice: null, first: null, completedAt: null, replays: 0 };
    return store.cases[id];
  }

  function peek(id) { return store.cases[id] || null; }

  // ---------- analytics ----------

  var SRC = (function () {
    var q = new URLSearchParams(location.search).get("src");
    if (q) return q;
    try { return document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch { return ""; }
  })();

  function track(event, c, idx, extra) {
    var local = /^(localhost|127\.|\[::1\]|0\.0\.0\.0)/.test(location.hostname);
    if (local && !window.dailyCaseAnalyticsForce) return;
    var body = { e: event, set: SET.id };
    if (c) { body.c = c.id; body.n = idx + 1; }
    if (SRC && (event === "intro" || event === "start")) body.src = SRC;
    for (var k in extra) body[k] = extra[k];
    try {
      fetch("/api/dc", { method: "POST", body: JSON.stringify(body), keepalive: true, headers: { "content-type": "application/json" } })
        .catch(function () {});
    } catch { /* old browser: skip */ }
  }

  // ---------- helpers ----------

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Escape, then allow **bold**.
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }

  function findCase(id) {
    for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) return i;
    return -1;
  }

  function choiceById(c, id) {
    for (var i = 0; i < c.choices.length; i++) if (c.choices[i].id === id) return c.choices[i];
    return null;
  }

  function evidenceById(c, id) {
    for (var i = 0; i < c.evidence.length; i++) if (c.evidence[i].id === id) return c.evidence[i];
    return null;
  }

  function paragraphs(x) {
    var list = Array.isArray(x) ? x : [x];
    return list.map(function (p) { return "<p>" + fmt(p) + "</p>"; }).join("");
  }

  var ICONS = {
    receipt: "🧾", account: "📱", message: "💬", email: "✉️", web: "🔎"
  };

  function renderBody(body) {
    var blocks = Array.isArray(body) ? body : [body];
    return blocks.map(function (b) {
      if (typeof b === "string") return "<p>" + fmt(b) + "</p>";
      if (b.heading) return '<p class="blk-h">' + fmt(b.heading) + "</p>";
      if (b.note) return '<p class="blk-note">' + fmt(b.note) + "</p>";
      if (b.rows) {
        return '<dl class="rows">' + b.rows.map(function (r) {
          return '<div class="row' + (r.total ? " total" : "") + '"><dt>' + fmt(r.label) + "</dt><dd>" + fmt(r.value) + "</dd></div>";
        }).join("") + "</dl>";
      }
      if (b.chat) {
        return '<ol class="chat">' + b.chat.map(function (m) {
          var who = m.from === "you" ? "You" : (m.name || "Them");
          return '<li class="msg ' + (m.from === "you" ? "you" : "them") + '">' +
            '<span class="meta">' + esc(who) + (m.time ? " · " + esc(m.time) : "") + "</span>" +
            '<span class="bubble">' + fmt(m.text) + "</span></li>";
        }).join("") + "</ol>";
      }
      return "";
    }).join("");
  }

  function announce(msg) {
    live.textContent = "";
    setTimeout(function () { live.textContent = msg; }, 30);
  }

  function focusHeading() {
    var h = app.querySelector("h1");
    window.scrollTo(0, 0);
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  // ---------- routing ----------

  function pathFor(id) { return BASE + "/" + id; }

  function go(path, replace) {
    if (replace) history.replaceState(null, "", path); else history.pushState(null, "", path);
    route(true);
  }

  function nextUnfinished() {
    for (var i = 0; i < CASES.length; i++) {
      var r = peek(CASES[i].id);
      if (!r || !r.first) return i;
    }
    return -1;
  }

  function route(moveFocus) {
    var path = location.pathname.replace(/\/+$/, "");
    var slug = path.indexOf(BASE) === 0 ? path.slice(BASE.length).replace(/^\//, "") : "";
    slug = decodeURIComponent(slug.split("/")[0] || "");

    if (!slug || slug === "index.html") {
      if (Object.keys(store.cases).length === 0) { renderIntro(); track("intro"); return after(moveFocus, "Welcome"); }
      var n = nextUnfinished();
      if (n === -1) return go(BASE + "/cases", true);
      return go(pathFor(CASES[n].id), true);
    }
    if (slug === "how-to-play") { renderIntro(); return after(moveFocus, "How to play"); }
    if (slug === "cases") { renderList(); return after(moveFocus, "All cases"); }

    var idx = findCase(slug);
    if (idx === -1) { renderList("We couldn’t find that case. Here are all the cases."); return after(moveFocus, "Case not found"); }

    var r = peek(CASES[idx].id);
    if (r && r.choice) renderReveal(idx); else renderCase(idx);
    after(moveFocus, CASES[idx].title);
  }

  function after(moveFocus, title) {
    document.title = title + " · The Daily Case";
    if (moveFocus) focusHeading();
  }

  // Same-site links marked data-nav stay in the app.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-nav]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(a.getAttribute("href"));
  });
  window.addEventListener("popstate", function () { route(true); });

  // ---------- case screen ----------

  function renderCase(idx) {
    var c = CASES[idx];
    if (!peek(c.id)) {
      rec(c.id).startedAt = Date.now();
      save();
      track("start", c, idx);
    }
    var r = peek(c.id);
    var opened = r.opened || [];

    var ev = c.evidence.map(function (e) {
      var isOpen = opened.indexOf(e.id) !== -1;
      return '<li class="ev' + (isOpen ? " is-opened" : "") + '" data-ev="' + esc(e.id) + '">' +
        '<h3 class="ev-h"><button type="button" class="ev-btn" aria-expanded="' + isOpen + '" aria-controls="ev-' + esc(e.id) + '">' +
          '<span class="ev-icon" aria-hidden="true">' + (ICONS[e.kind] || "📄") + "</span>" +
          '<span class="ev-text"><span class="ev-label">' + fmt(e.label) + "</span>" +
            (e.summary ? '<span class="ev-sum">' + fmt(e.summary) + "</span>" : "") +
            '<span class="ev-state">' + (isOpen ? "✓ Opened" : "Tap to open") + "</span></span>" +
          '<span class="ev-chev" aria-hidden="true"></span>' +
        "</button></h3>" +
        '<div class="ev-body" id="ev-' + esc(e.id) + '"' + (isOpen ? "" : " hidden") + ">" + renderBody(e.body) + "</div>" +
      "</li>";
    }).join("");

    var choices = c.choices.map(function (ch) {
      return '<label class="choice"><input type="radio" name="call" value="' + esc(ch.id) + '"><span>' + fmt(ch.label) + "</span></label>";
    }).join("");

    var first = r.first ? choiceById(c, r.first.choiceId) : null;

    app.innerHTML =
      '<article class="wrap case">' +
        '<p class="kicker">Case ' + (idx + 1) + " of " + CASES.length + "</p>" +
        "<h1>" + fmt(c.title) + "</h1>" +
        (first ? '<p class="replay-note">Replay. Your first call stays on record: “' + fmt(first.label) + "”</p>" : "") +
        '<p class="headline">' + fmt(c.headline) + "</p>" +
        '<div class="opening">' + paragraphs(c.opening) + "</div>" +

        '<section class="evidence" aria-labelledby="ev-title">' +
          '<h2 id="ev-title">Evidence</h2>' +
          '<p class="ev-count" id="ev-count"></p>' +
          '<ul class="ev-list">' + ev + "</ul>" +
        "</section>" +

        '<section class="decide" aria-labelledby="call-title">' +
          '<h2 id="call-title">Make the call</h2>' +
          '<form id="call-form" novalidate>' +
            '<fieldset><legend class="prompt">' + fmt(c.decisionPrompt) + "</legend>" + choices + "</fieldset>" +
            '<button type="submit" class="btn primary" id="lock" disabled>Lock in my call</button>' +
            '<p class="hint" id="lock-hint">Pick one to continue. You can make the call whenever you’re ready.</p>' +
          "</form>" +
        "</section>" +
      "</article>";

    updateCount(c);

    app.querySelectorAll(".ev-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var li = btn.closest(".ev");
        var id = li.getAttribute("data-ev");
        var body = li.querySelector(".ev-body");
        var expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        body.hidden = expanded;
        if (!expanded) {
          var rr = rec(c.id);
          if (rr.opened.indexOf(id) === -1) {
            rr.opened.push(id);
            save();
            li.classList.add("is-opened");
            updateCount(c);
            announce(evidenceById(c, id).label + " opened.");
          }
        }
        li.querySelector(".ev-state").textContent = expanded ? "✓ Opened · tap to show" : "✓ Opened · tap to hide";
      });
      // Restore the label for already-open cards.
      if (btn.getAttribute("aria-expanded") === "true") btn.querySelector(".ev-state").textContent = "✓ Opened · tap to hide";
    });

    var form = app.querySelector("#call-form");
    var lock = app.querySelector("#lock");
    var hint = app.querySelector("#lock-hint");
    form.addEventListener("change", function () {
      lock.disabled = !form.call.value;
      hint.textContent = form.call.value ? "You can still open more evidence first." : hint.textContent;
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var choiceId = form.call.value;
      if (!choiceId) return;
      var rr = rec(c.id);
      rr.choice = choiceId;
      if (!rr.first) {
        rr.first = { choiceId: choiceId, opened: rr.opened.slice(), at: Date.now() };
        rr.completedAt = rr.first.at;
        track("finish", c, idx, {
          best: choiceId === c.bestChoiceId ? 1 : 0,
          choice: choiceId,
          clues: rr.opened.length,
          decisive: c.decisiveEvidenceIds.every(function (id) { return rr.opened.indexOf(id) !== -1; }) ? 1 : 0,
          secs: rr.startedAt ? Math.round((rr.first.at - rr.startedAt) / 1000) : null
        });
      }
      save();
      renderReveal(idx);
      after(true, c.title);
    });
  }

  function updateCount(c) {
    var r = peek(c.id);
    var n = r ? r.opened.length : 0;
    var el = app.querySelector("#ev-count");
    if (el) el.textContent = n + " of " + c.evidence.length + " opened. Open as many as you like, in any order. There’s no penalty.";
  }

  // ---------- reveal screen ----------

  function renderReveal(idx) {
    var c = CASES[idx];
    var r = peek(c.id);
    var chosen = choiceById(c, r.choice);
    var best = choiceById(c, c.bestChoiceId);
    var isBest = r.choice === c.bestChoiceId;
    var isReplay = r.replays > 0 && r.first;
    var firstChoice = r.first ? choiceById(c, r.first.choiceId) : null;

    var decisive = c.decisiveEvidenceIds.map(function (id) {
      var e = evidenceById(c, id);
      if (!e) return "";
      var saw = r.opened.indexOf(id) !== -1;
      return '<li class="ev is-opened decisive">' +
        '<p class="ev-h static"><span class="ev-icon" aria-hidden="true">' + (ICONS[e.kind] || "📄") + "</span>" +
          '<span class="ev-text"><span class="ev-label">' + fmt(e.label) + "</span></span></p>" +
        '<p class="saw ' + (saw ? "yes" : "no") + '">' + (saw ? "✓ You opened this before deciding." : "✗ You didn’t open this before deciding. Here’s what it showed.") + "</p>" +
        '<div class="ev-body">' + renderBody(e.body) + "</div>" +
      "</li>";
    }).join("");

    var others = c.choices.filter(function (ch) { return ch.id !== r.choice; }).map(function (ch) {
      return '<li><p class="other-label">' + (ch.id === c.bestChoiceId ? "★ Best call: " : "") + fmt(ch.label) + "</p><p>" + fmt(ch.feedback) + "</p></li>";
    }).join("");

    var allEvidence = c.evidence.map(function (e) {
      return '<li class="ev is-opened"><p class="ev-h static"><span class="ev-icon" aria-hidden="true">' + (ICONS[e.kind] || "📄") + "</span>" +
        '<span class="ev-text"><span class="ev-label">' + fmt(e.label) + "</span></span></p>" +
        '<div class="ev-body">' + renderBody(e.body) + "</div></li>";
    }).join("");

    var next = CASES[idx + 1];
    var nextHtml = next
      ? '<section class="next" aria-labelledby="next-title">' +
          '<p class="kicker">Up next · Case ' + (idx + 2) + "</p>" +
          '<h2 id="next-title">' + fmt(next.title) + "</h2>" +
          "<p>" + fmt(next.teaser) + "</p>" +
          '<a class="btn primary" id="play-next" href="' + pathFor(next.id) + '" data-nav>Play next case</a>' +
        "</section>"
      : '<section class="next" aria-labelledby="next-title">' +
          '<h2 id="next-title">That’s every case for now</h2>' +
          "<p>Thanks for playing. You can revisit any case from the list.</p>" +
          '<a class="btn primary" href="' + BASE + '/cases" data-nav>See all cases</a>' +
        "</section>";

    app.innerHTML =
      '<article class="wrap reveal">' +
        '<p class="kicker">Case ' + (idx + 1) + " of " + CASES.length + " · What happened</p>" +
        "<h1>" + fmt(c.title) + "</h1>" +

        '<div class="verdict ' + (isBest ? "best" : "miss") + '">' +
          '<p class="verdict-tag"><span aria-hidden="true">' + (isBest ? "★" : "◆") + "</span> " + (isBest ? "Best call" : "Not the best call") + "</p>" +
          '<p class="your-call"><span class="lbl">Your call:</span> ' + fmt(chosen.label) + "</p>" +
          "<p>" + fmt(chosen.feedback) + "</p>" +
          (isBest ? "" : '<p class="best-was"><span class="lbl">Best call:</span> ' + fmt(best.label) + "</p>") +
        "</div>" +

        (isReplay ? '<p class="replay-note">This was a replay. Your first call stays on record: “' + fmt(firstChoice.label) + "”" +
          (r.first.choiceId === c.bestChoiceId ? " (best call)." : ".") + "</p>" : "") +

        "<h2>What happened</h2>" + paragraphs(c.outcome) +

        '<h2>The evidence that settles it</h2>' +
        "<p>" + fmt(c.whyDecisive) + "</p>" +
        '<ul class="ev-list">' + decisive + "</ul>" +

        '<div class="takeaway"><h2>Remember</h2><p>' + fmt(c.takeaway) + "</p></div>" +

        '<details class="more"><summary>Why the other choices fell short</summary><ul class="others">' + others + "</ul></details>" +
        '<details class="more"><summary>Review all the evidence</summary><ul class="ev-list">' + allEvidence + "</ul></details>" +

        nextHtml +

        '<p class="secondary">' +
          '<button type="button" class="btn ghost" id="replay">Replay this case</button>' +
          '<a class="btn ghost" href="' + BASE + '/cases" data-nav>All cases</a>' +
        "</p>" +
      "</article>";

    var nextBtn = app.querySelector("#play-next");
    if (nextBtn) nextBtn.addEventListener("click", function () { track("next", c, idx); });

    app.querySelector("#replay").addEventListener("click", function () {
      track("replay", c, idx);
      var rr = rec(c.id);
      rr.opened = [];
      rr.choice = null;
      rr.replays = (rr.replays || 0) + 1;
      save();
      renderCase(idx);
      after(true, c.title);
      announce("Replay started. Your first call stays on record.");
    });
  }

  // ---------- intro ----------

  function renderIntro() {
    var n = nextUnfinished();
    var started = Object.keys(store.cases).length > 0;
    var target = n === -1 ? BASE + "/cases" : pathFor(CASES[n].id);
    var cta = !started ? "Start case 1" : n === -1 ? "See all cases" : "Continue with case " + (n + 1);

    app.innerHTML =
      '<article class="wrap intro">' +
        '<p class="kicker">A short mystery game from Btown Labs</p>' +
        "<h1>Investigate. Decide. Find out.</h1>" +
        '<p class="lede">Each case drops you into an everyday situation, ' + esc(SET.pitch) + '. ' +
          "Look at the evidence, make the call, and see what really happened.</p>" +
        '<a class="btn primary big" href="' + target + '" data-nav>' + cta + "</a>" +
        '<p class="facts"><span>' + CASES.length + " cases</span><span>About a minute each</span><span>Free, no sign-up</span></p>" +

        '<h2 id="how">How to play</h2>' +
        '<ol class="steps">' +
          '<li><span class="step-n" aria-hidden="true">1</span><div><p class="step-t">Read the situation</p><p>A short scene and a decision you need to make.</p></div></li>' +
          '<li><span class="step-n" aria-hidden="true">2</span><div><p class="step-t">Open the evidence</p><p>Tap a receipt, a message or an account screen to look inside. Open any of them, in any order.</p></div></li>' +
          '<li><span class="step-n" aria-hidden="true">3</span><div><p class="step-t">Make the call</p><p>Pick one of three actions whenever you’re ready, then lock it in.</p></div></li>' +
          '<li><span class="step-n" aria-hidden="true">4</span><div><p class="step-t">See what happened</p><p>Find out how it played out, which clue settled it, and one thing worth remembering.</p></div></li>' +
        "</ol>" +

        "<h2>Good to know</h2>" +
        '<ul class="notes">' +
          "<li><strong>Clues are free.</strong> Opening evidence never costs you anything. The challenge is judging what it means.</li>" +
          "<li><strong>Your first call counts.</strong> You can replay any case to try another route, but your first answer stays on record.</li>" +
          "<li><strong>Progress stays on this device.</strong> There’s no account. Close the page and pick up where you left off.</li>" +
        "</ul>" +

        '<a class="btn primary" href="' + target + '" data-nav>' + cta + "</a>" +
        '<p class="secondary-link"><a href="' + BASE + '/cases" data-nav>See all cases</a></p>' +
      "</article>";
  }

  // ---------- case list ----------

  function status(c) {
    var r = peek(c.id);
    if (!r || (!r.first && r.opened.length === 0 && !r.choice)) return { text: r ? "Opened, no clues yet" : "Not started", cls: r ? "progress" : "new" };
    if (!r.first) return { text: "In progress · " + r.opened.length + " of " + c.evidence.length + " clues opened", cls: "progress" };
    var best = r.first.choiceId === c.bestChoiceId;
    return { text: best ? "✓ Solved · first call was the best call" : "✓ Solved · first call wasn’t the best call", cls: "done" };
  }

  function renderList(notice) {
    var items = CASES.map(function (c, i) {
      var s = status(c);
      return '<li class="case-item ' + s.cls + '"><a href="' + pathFor(c.id) + '" data-nav>' +
        '<span class="num">Case ' + (i + 1) + "</span>" +
        '<span class="t">' + fmt(c.title) + "</span>" +
        '<span class="teaser">' + fmt(c.teaser) + "</span>" +
        '<span class="st">' + esc(s.text) + "</span>" +
      "</a></li>";
    }).join("");

    app.innerHTML =
      '<article class="wrap list">' +
        (notice ? '<p class="notice" role="status">' + esc(notice) + "</p>" : "") +
        "<h1>All cases</h1>" +
        "<p>Investigate an everyday situation, make the call, and find out what happened. Each case takes about a minute. " +
          '<a href="' + BASE + '/how-to-play" data-nav>How to play</a></p>' +
        '<ol class="cases">' + items + "</ol>" +
        '<div class="reset">' +
          '<button type="button" class="btn ghost small" id="reset">Clear progress on this device</button>' +
          '<p class="hint" id="reset-hint" hidden>This erases every case’s saved progress and first calls on this device. ' +
            '<button type="button" class="btn danger small" id="reset-yes">Yes, clear it</button> ' +
            '<button type="button" class="btn ghost small" id="reset-no">Keep it</button></p>' +
        "</div>" +
      "</article>";

    var hint = app.querySelector("#reset-hint");
    app.querySelector("#reset").addEventListener("click", function () { hint.hidden = false; app.querySelector("#reset-no").focus(); });
    app.querySelector("#reset-no").addEventListener("click", function () { hint.hidden = true; app.querySelector("#reset").focus(); });
    app.querySelector("#reset-yes").addEventListener("click", function () {
      store = { v: 1, cases: {} };
      save();
      renderList("Progress cleared. Case 1 is ready for a new player.");
      focusHeading();
    });
  }

  route(false);
})();
