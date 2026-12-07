/* Bits Docs progressive interactions — zero dependencies, works cleanly offline. */
(function () {
  var root = document.documentElement;

  /* 1. Theme toggle */
  var themeBtn = document.querySelector("[data-theme-toggle]");
  function syncThemeLabel() {
    if (!themeBtn) return;
    var isDark = root.classList.contains("dark");
    themeBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }
  syncThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var nextDark = !root.classList.contains("dark");
      root.classList.toggle("dark", nextDark);
      syncThemeLabel();
      try {
        localStorage.setItem("bits-docs-theme", nextDark ? "dark" : "light");
      } catch (e) {
        /* ignore unavailable storage */
      }
    });
  }

  /* 2. Platform keyboard hint (⌘ K on Apple, Ctrl K elsewhere) */
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || "");
  if (isMac) {
    document.querySelectorAll("[data-search-kbd]").forEach(function (el) {
      el.textContent = "\u2318 K";
    });
  }

  /* 3. Mobile navigation drawer */
  var drawer = document.getElementById("bd-mobile-nav");
  var backdrop = document.querySelector(".bd-drawer-backdrop");
  var openBtn = document.querySelector("[data-drawer-open]");
  function setDrawer(open) {
    if (!drawer || !backdrop) return;
    drawer.hidden = !open;
    backdrop.hidden = !open;
    if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      var closeBtn = drawer.querySelector("[data-drawer-close]");
      if (closeBtn) closeBtn.focus();
    }
  }
  if (openBtn) {
    openBtn.addEventListener("click", function () {
      setDrawer(drawer && drawer.hidden);
    });
  }
  document.querySelectorAll("[data-drawer-close]").forEach(function (el) {
    el.addEventListener("click", function () {
      setDrawer(false);
    });
  });
  document.querySelectorAll("[data-drawer-link]").forEach(function (el) {
    el.addEventListener("click", function () {
      setDrawer(false);
    });
  });

  /* 4. Full-text search over /search.json (modal + standalone /search/ page) */
  var searchIndex = null;
  var searchLoading = null;
  function loadIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    if (searchLoading) return searchLoading;
    searchLoading = fetch("/search.json")
      .then(function (r) {
        return r.ok ? r.json() : [];
      })
      .then(function (data) {
        searchIndex = Array.isArray(data) ? data : [];
        return searchIndex;
      })
      .catch(function () {
        searchIndex = [];
        return searchIndex;
      });
    return searchLoading;
  }

  function scorePage(page, words) {
    var title = (page.title || "").toLowerCase();
    var headings = (page.headings || []).join(" ").toLowerCase();
    var tags = (page.tags || []).join(" ").toLowerCase();
    var body = ((page.excerpt || "") + " " + (page.body || "")).toLowerCase();
    var hay = title + " " + headings + " " + tags + " " + body;
    for (var i = 0; i < words.length; i++) {
      if (hay.indexOf(words[i]) === -1) return 0;
    }
    var score = 1;
    for (var j = 0; j < words.length; j++) {
      var w = words[j];
      if (title.indexOf(w) !== -1) score += 10;
      if (headings.indexOf(w) !== -1) score += 5;
      if (tags.indexOf(w) !== -1) score += 3;
    }
    return score;
  }

  function makeSnippet(page, words) {
    var src = page.body || page.excerpt || "";
    if (!src) return "";
    var lower = src.toLowerCase();
    var pos = -1;
    for (var i = 0; i < words.length; i++) {
      var idx = lower.indexOf(words[i]);
      if (idx !== -1 && (pos === -1 || idx < pos)) pos = idx;
    }
    if (pos === -1) return src.slice(0, 140);
    var start = Math.max(0, pos - 40);
    var text = src.slice(start, start + 140).trim();
    return (start > 0 ? "..." : "") + text + (start + 140 < src.length ? "..." : "");
  }

  function queryPages(pages, rawQuery) {
    var words = rawQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return pages
      .map(function (page) {
        return { page: page, score: scorePage(page, words), snippet: makeSnippet(page, words) };
      })
      .filter(function (entry) {
        return entry.score > 0;
      })
      .sort(function (a, b) {
        return b.score - a.score;
      })
      .slice(0, 12);
  }

  function renderResultList(listEl, hits, selectedIdx) {
    listEl.innerHTML = "";
    hits.forEach(function (entry, idx) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = entry.page.url;
      a.className = "bd-search-result-link" + (idx === selectedIdx ? " is-selected" : "");
      var title = document.createElement("span");
      title.className = "bd-search-result-title";
      title.textContent = entry.page.title;
      a.appendChild(title);
      if (entry.snippet) {
        var snip = document.createElement("span");
        snip.className = "bd-search-result-snippet";
        snip.textContent = entry.snippet;
        a.appendChild(snip);
      }
      li.appendChild(a);
      listEl.appendChild(li);
    });
  }

  var dialog = document.getElementById("bd-search-dialog");
  var modalInput = document.getElementById("bd-search-input");
  var modalResults = document.getElementById("bd-search-results");
  var modalEmpty = document.getElementById("bd-search-empty");
  var activeHits = [];
  var selectedIndex = -1;

  function openSearch() {
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    if (modalInput) {
      modalInput.focus();
      modalInput.select();
    }
    loadIndex();
  }

  function closeSearch() {
    if (dialog && dialog.open) dialog.close();
  }

  document.querySelectorAll("[data-search-open]").forEach(function (el) {
    el.addEventListener("click", openSearch);
  });
  document.querySelectorAll("[data-search-close]").forEach(function (el) {
    el.addEventListener("click", closeSearch);
  });
  if (dialog) {
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeSearch();
    });
  }

  if (modalInput && modalResults && modalEmpty) {
    var timer = null;
    modalInput.addEventListener("input", function () {
      clearTimeout(timer);
      var q = modalInput.value;
      timer = setTimeout(function () {
        if (!q.trim()) {
          activeHits = [];
          selectedIndex = -1;
          modalResults.innerHTML = "";
          modalEmpty.textContent = "Start typing to search every page.";
          modalEmpty.hidden = false;
          return;
        }
        loadIndex().then(function (pages) {
          activeHits = queryPages(pages, q);
          selectedIndex = activeHits.length > 0 ? 0 : -1;
          if (!activeHits.length) {
            modalResults.innerHTML = "";
            modalEmpty.textContent = 'No results for "' + q.trim() + '".';
            modalEmpty.hidden = false;
            return;
          }
          modalEmpty.hidden = true;
          renderResultList(modalResults, activeHits, selectedIndex);
        });
      }, 90);
    });

    modalInput.addEventListener("keydown", function (e) {
      if (!activeHits.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % activeHits.length;
        renderResultList(modalResults, activeHits, selectedIndex);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + activeHits.length) % activeHits.length;
        renderResultList(modalResults, activeHits, selectedIndex);
      } else if (e.key === "Enter" && selectedIndex >= 0) {
        e.preventDefault();
        window.location.href = activeHits[selectedIndex].page.url;
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer && !drawer.hidden) {
      setDrawer(false);
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog && dialog.open) closeSearch();
      else openSearch();
      return;
    }
    if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        openSearch();
      }
    }
  });

  /* Standalone /search/ page */
  var pageInput = document.getElementById("bd-page-search-input");
  var pageResults = document.getElementById("bd-page-search-results");
  if (pageInput && pageResults) {
    function runPageSearch(q) {
      if (!q.trim()) {
        pageResults.innerHTML = "";
        return;
      }
      loadIndex().then(function (pages) {
        var hits = queryPages(pages, q);
        if (!hits.length) {
          pageResults.innerHTML = '<li class="bd-search-hint">No pages match.</li>';
          return;
        }
        renderResultList(pageResults, hits, -1);
      });
    }
    var preset = new URLSearchParams(window.location.search).get("q");
    if (preset) {
      pageInput.value = preset;
      runPageSearch(preset);
    }
    pageInput.addEventListener("input", function () {
      runPageSearch(pageInput.value);
    });
  }

  /* 5. Table of contents scroll-spy (matches TableOfContents.astro) */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll("[data-toc-link]"));
  if (tocLinks.length > 0 && "IntersectionObserver" in window) {
    var byId = new Map();
    tocLinks.forEach(function (link) {
      byId.set(decodeURIComponent(link.hash.slice(1)), link);
    });
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (l) {
            l.classList.remove("is-active");
          });
          var match = byId.get(entry.target.id);
          if (match) match.classList.add("is-active");
        });
      },
      { rootMargin: "-80px 0px -75% 0px", threshold: 0 }
    );
    byId.forEach(function (_link, id) {
      var heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    });
  }

  /* 6. Code block copy buttons */
  document.querySelectorAll(".prose-docs .code-block").forEach(function (block) {
    var code = block.querySelector("pre code");
    if (!code) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bd-copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(code.textContent || "").then(function () {
        btn.textContent = "Copied";
        setTimeout(function () {
          btn.textContent = "Copy";
        }, 1500);
      });
    });
    block.appendChild(btn);
  });

  /* 7. Responsive table scroll wrapper */
  document.querySelectorAll(".prose-docs > table").forEach(function (table) {
    var wrapper = document.createElement("div");
    wrapper.className = "table-wrapper";
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });

  /* 8. Accessible :::tabs with cross-page localStorage sync */
  function activateTab(tabsEl, label) {
    var buttons = Array.prototype.slice.call(tabsEl.querySelectorAll(".tab-btn"));
    var panels = Array.prototype.slice.call(tabsEl.querySelectorAll(".tab-panel"));
    var index = buttons.findIndex(function (b) {
      return (b.getAttribute("data-tab-label") || b.textContent.trim()) === label;
    });
    if (index === -1) return;
    buttons.forEach(function (b, i) {
      var active = i === index;
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.setAttribute("tabindex", active ? "0" : "-1");
    });
    panels.forEach(function (p, i) {
      p.hidden = i !== index;
    });
  }

  document.querySelectorAll(".tabs").forEach(function (tabsEl) {
    var group = tabsEl.getAttribute("data-tab-group");
    var buttons = Array.prototype.slice.call(tabsEl.querySelectorAll(".tab-btn"));
    if (group) {
      try {
        var saved = localStorage.getItem("bits-docs-tab:" + group);
        if (saved) activateTab(tabsEl, saved);
      } catch (e) {
        /* ignore */
      }
    }
    buttons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        var label = btn.getAttribute("data-tab-label") || btn.textContent.trim();
        activateTab(tabsEl, label);
        if (group) {
          try {
            localStorage.setItem("bits-docs-tab:" + group, label);
          } catch (e) {
            /* ignore */
          }
          document.querySelectorAll('.tabs[data-tab-group="' + group + '"]').forEach(function (other) {
            if (other !== tabsEl) activateTab(other, label);
          });
        }
      });
      btn.addEventListener("keydown", function (e) {
        var next = -1;
        if (e.key === "ArrowRight") next = (idx + 1) % buttons.length;
        else if (e.key === "ArrowLeft") next = (idx - 1 + buttons.length) % buttons.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = buttons.length - 1;
        if (next >= 0) {
          e.preventDefault();
          buttons[next].focus();
          buttons[next].click();
        }
      });
    });
  });
})();
