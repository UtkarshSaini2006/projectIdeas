(() => {
  "use strict";

  const ALL_GAMES = Array.isArray(window.GAMES_DATA) ? window.GAMES_DATA : [];
  const DIFF_RANK = { Beginner: 1, Intermediate: 2, Advanced: 3 };
  const STORAGE_BOOKMARKS = "atlas2d_bookmarks_v1";
  const STORAGE_THEME = "atlas2d_theme_v2";

  const state = {
    search: "",
    category: "All",
    difficulty: "All",
    sort: "number",
    pageSize: "all",
    page: 1,
    view: "grid",
    onlySaved: false,
    bookmarks: new Set(loadBookmarks()),
    filtered: [...ALL_GAMES],
    modalIndex: -1,
    embedActive: false,
  };

  const el = {
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    difficultyFilter: document.getElementById("difficultyFilter"),
    sortSelect: document.getElementById("sortSelect"),
    pageSizeSelect: document.getElementById("pageSizeSelect"),
    gridViewBtn: document.getElementById("gridViewBtn"),
    listViewBtn: document.getElementById("listViewBtn"),
    categoryPills: document.getElementById("categoryPills"),
    gamesContainer: document.getElementById("gamesContainer"),
    emptyState: document.getElementById("emptyState"),
    resultsCount: document.getElementById("resultsCount"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    paginationBar: document.getElementById("paginationBar"),
    randomBtn: document.getElementById("randomBtn"),
    savedFilterBtn: document.getElementById("savedFilterBtn"),
    savedCount: document.getElementById("savedCount"),
    themeToggle: document.getElementById("themeToggle"),
    themeLabel: document.getElementById("themeLabel"),
    // Modal
    modal: document.getElementById("gameModal"),
    modalDialog: document.querySelector("#gameModal .modal-dialog"),
    modalMeta: document.getElementById("modalMeta"),
    modalTitle: document.getElementById("modalTitle"),
    modalDescription: document.getElementById("modalDescription"),
    modalMechanics: document.getElementById("modalMechanics"),
    modalRules: document.getElementById("modalRules"),
    modalHowToPlay: document.getElementById("modalHowToPlay"),
    modalImage: document.getElementById("modalImage"),
    modalIframeWrap: document.getElementById("modalIframeWrap"),
    modalIframe: document.getElementById("modalIframe"),
    modalPlayLink: document.getElementById("modalPlayLink"),
    modalEmbedBtn: document.getElementById("modalEmbedBtn"),
    modalCopyBtn: document.getElementById("modalCopyBtn"),
    modalBookmarkBtn: document.getElementById("modalBookmarkBtn"),
    modalPrevBtn: document.getElementById("modalPrevBtn"),
    modalNextBtn: document.getElementById("modalNextBtn"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
  };

  function loadBookmarks() {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookmarks() {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify([...state.bookmarks]));
    } catch {
      // Ignore storage errors
    }
    el.savedCount.textContent = String(state.bookmarks.size);
  }

  function initTheme() {
    let theme = "light";
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      if (saved === "light" || saved === "dark") theme = saved;
    } catch {
      // Ignore
    }
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    el.themeLabel.textContent = theme === "light" ? "Dark" : "Light";
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignore
    }
  }

  function formatNum(num) {
    return String(num).padStart(3, "0");
  }

  function buildCategoryTabs() {
    const counts = new Map();
    for (const g of ALL_GAMES) {
      counts.set(g.category, (counts.get(g.category) || 0) + 1);
    }
    const categories = ["All", ...Array.from(counts.keys()).sort()];

    el.categoryPills.innerHTML = "";
    for (const cat of categories) {
      const count = cat === "All" ? ALL_GAMES.length : counts.get(cat);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (state.category === cat ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === cat));
      btn.dataset.category = cat;
      btn.textContent = `${cat} (${count})`;
      btn.addEventListener("click", () => {
        state.category = cat;
        state.page = 1;
        updateCategoryTabUI();
        applyFiltersAndRender();
      });
      el.categoryPills.appendChild(btn);
    }
  }

  function updateCategoryTabUI() {
    for (const btn of el.categoryPills.querySelectorAll(".tab-btn")) {
      const active = btn.dataset.category === state.category;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    }
  }

  function applyFiltersAndRender() {
    const q = state.search.trim().toLowerCase();
    const list = ALL_GAMES.filter((g) => {
      if (state.onlySaved && !state.bookmarks.has(g.id)) return false;
      if (state.category !== "All" && g.category !== state.category) return false;
      if (state.difficulty !== "All" && g.difficulty !== state.difficulty) return false;
      if (!q) return true;
      const haystack = [
        g.title,
        g.category,
        g.difficulty,
        g.description,
        g.howToPlay,
        ...(g.mechanics || []),
        ...(g.rules || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    list.sort((a, b) => {
      switch (state.sort) {
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        case "diff-asc":
          return (DIFF_RANK[a.difficulty] || 0) - (DIFF_RANK[b.difficulty] || 0) || a.number - b.number;
        case "diff-desc":
          return (DIFF_RANK[b.difficulty] || 0) - (DIFF_RANK[a.difficulty] || 0) || a.number - b.number;
        default:
          return a.number - b.number;
      }
    });

    state.filtered = list;
    renderList();
  }

  function renderList() {
    const total = state.filtered.length;
    const isAll = state.pageSize === "all";
    const perPage = isAll ? Math.max(total, 1) : Number(state.pageSize);
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    if (state.page > totalPages) state.page = totalPages;

    const start = isAll ? 0 : (state.page - 1) * perPage;
    const end = isAll ? total : Math.min(start + perPage, total);
    const visible = state.filtered.slice(start, end);

    const hasActiveFilter =
      state.search.trim() !== "" ||
      state.category !== "All" ||
      state.difficulty !== "All" ||
      state.onlySaved;

    el.resetFiltersBtn.hidden = !hasActiveFilter;
    el.clearSearchBtn.hidden = state.search.length === 0;

    if (total === 0) {
      el.resultsCount.textContent = `0 of ${ALL_GAMES.length} games`;
      el.gamesContainer.innerHTML = "";
      el.emptyState.hidden = false;
      el.paginationBar.hidden = true;
      return;
    }

    el.emptyState.hidden = true;
    el.resultsCount.textContent = isAll
      ? `${total} of ${ALL_GAMES.length} games`
      : `${start + 1}–${end} of ${total} matching games`;

    el.gamesContainer.classList.toggle("list-view", state.view === "list");

    const frag = document.createDocumentFragment();
    visible.forEach((game, i) => {
      frag.appendChild(createCard(game, start + i));
    });

    el.gamesContainer.innerHTML = "";
    el.gamesContainer.appendChild(frag);
    renderPagination(totalPages, isAll);
  }

  function createCard(game, filteredIdx) {
    const card = document.createElement("article");
    card.className = "game-card";

    // Image
    const media = document.createElement("div");
    media.className = "card-media";
    media.title = `Play ${game.title}`;
    media.addEventListener("click", () => openModal(filteredIdx, true));

    const img = document.createElement("img");
    img.src = game.image;
    img.alt = `${game.title} preview`;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => {
      if (img.src !== game.fallbackImage && game.fallbackImage) {
        img.src = game.fallbackImage;
      }
    });
    media.appendChild(img);

    // Body
    const body = document.createElement("div");
    body.className = "card-body";

    const topMeta = document.createElement("div");
    topMeta.className = "card-top-meta";

    const metaText = document.createElement("span");
    metaText.textContent = `${formatNum(game.number)} · ${game.category} · ${game.difficulty}`;

    const isSaved = state.bookmarks.has(game.id);
    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "save-text-btn" + (isSaved ? " saved" : "");
    saveBtn.textContent = isSaved ? "Saved" : "Save";
    saveBtn.addEventListener("click", () => toggleBookmark(game.id));

    topMeta.append(metaText, saveBtn);

    const title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = game.title;

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = game.description;

    // Rules
    const rulesBlock = document.createElement("div");
    rulesBlock.className = "card-block";
    const rulesLabel = document.createElement("div");
    rulesLabel.className = "block-label";
    rulesLabel.textContent = "Rules";
    const rulesUl = document.createElement("ul");
    rulesUl.className = "rules-list";
    for (const r of game.rules || []) {
      const li = document.createElement("li");
      li.textContent = r;
      rulesUl.appendChild(li);
    }
    rulesBlock.append(rulesLabel, rulesUl);

    // How to play
    const howBlock = document.createElement("div");
    howBlock.className = "card-block";
    const howLabel = document.createElement("div");
    howLabel.className = "block-label";
    howLabel.textContent = "How to play";
    const howP = document.createElement("p");
    howP.className = "how-text";
    howP.textContent = game.howToPlay;
    howBlock.append(howLabel, howP);

    // Footer
    const footer = document.createElement("div");
    footer.className = "card-footer";

    const playHereBtn = document.createElement("button");
    playHereBtn.type = "button";
    playHereBtn.className = "proto-link";
    playHereBtn.style.background = "none";
    playHereBtn.style.border = "none";
    playHereBtn.style.padding = "0";
    playHereBtn.style.cursor = "pointer";
    playHereBtn.textContent = "Play now";
    playHereBtn.addEventListener("click", () => openModal(filteredIdx, true));

    const footerActions = document.createElement("div");
    footerActions.style.display = "flex";
    footerActions.style.gap = "0.45rem";
    footerActions.style.alignItems = "center";

    const newTabLink = document.createElement("a");
    newTabLink.className = "details-btn";
    newTabLink.href = game.prototypeUrl;
    newTabLink.target = "_blank";
    newTabLink.rel = "noopener noreferrer";
    newTabLink.textContent = "New tab ↗";

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "details-btn";
    detailsBtn.textContent = "Rules";
    detailsBtn.addEventListener("click", () => openModal(filteredIdx, false));

    footerActions.append(detailsBtn, newTabLink);
    footer.append(playHereBtn, footerActions);
    body.append(topMeta, title, desc, rulesBlock, howBlock, footer);
    card.append(media, body);
    return card;
  }

  function renderPagination(totalPages, isAll) {
    if (isAll || totalPages <= 1) {
      el.paginationBar.hidden = true;
      el.paginationBar.innerHTML = "";
      return;
    }

    el.paginationBar.hidden = false;
    el.paginationBar.innerHTML = "";

    const makeBtn = (label, targetPage, disabled = false, active = false) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "page-btn" + (active ? " active" : "");
      b.textContent = label;
      b.disabled = disabled;
      b.addEventListener("click", () => {
        state.page = targetPage;
        renderList();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      return b;
    };

    el.paginationBar.appendChild(makeBtn("Prev", state.page - 1, state.page === 1));
    for (let p = 1; p <= totalPages; p++) {
      el.paginationBar.appendChild(makeBtn(String(p), p, false, p === state.page));
    }
    el.paginationBar.appendChild(makeBtn("Next", state.page + 1, state.page === totalPages));
  }

  function toggleBookmark(id) {
    if (state.bookmarks.has(id)) {
      state.bookmarks.delete(id);
    } else {
      state.bookmarks.add(id);
    }
    saveBookmarks();
    if (state.onlySaved) {
      applyFiltersAndRender();
    } else {
      renderList();
    }
    if (!el.modal.hidden && state.modalIndex >= 0 && state.filtered[state.modalIndex]) {
      updateModalBookmarkBtn(state.filtered[state.modalIndex]);
    }
  }

  function updateModalBookmarkBtn(game) {
    const saved = state.bookmarks.has(game.id);
    el.modalBookmarkBtn.textContent = saved ? "Saved" : "Save";
    el.modalBookmarkBtn.setAttribute("aria-pressed", String(saved));
  }

  function setEmbedState(active, game) {
    state.embedActive = active;
    el.modalDialog.classList.toggle("playing", active);
    if (active && game) {
      el.modalImage.hidden = true;
      el.modalIframeWrap.hidden = false;
      el.modalIframe.src = game.prototypeUrl;
      el.modalEmbedBtn.textContent = "Show artwork";
      el.modalIframe.onload = () => {
        try {
          el.modalIframe.contentWindow.focus();
        } catch {
          // Ignore cross-origin focus
        }
      };
    } else {
      el.modalIframe.src = "about:blank";
      el.modalIframeWrap.hidden = true;
      el.modalImage.hidden = false;
      el.modalEmbedBtn.textContent = "Play here";
    }
  }

  function openModal(filteredIdx, autoPlay = false) {
    const game = state.filtered[filteredIdx];
    if (!game) return;
    state.modalIndex = filteredIdx;

    el.modalMeta.textContent = `${formatNum(game.number)} · ${game.category} · ${game.difficulty}`;
    el.modalTitle.textContent = game.title;
    el.modalDescription.textContent = game.description;
    el.modalHowToPlay.textContent = game.howToPlay;
    el.modalMechanics.textContent = (game.mechanics || []).join(" · ");
    el.modalPlayLink.href = game.prototypeUrl;

    el.modalImage.src = game.image;
    el.modalImage.alt = `${game.title} preview`;
    el.modalImage.onerror = () => {
      if (el.modalImage.src !== game.fallbackImage && game.fallbackImage) {
        el.modalImage.src = game.fallbackImage;
      }
    };

    el.modalRules.innerHTML = "";
    for (const r of game.rules || []) {
      const li = document.createElement("li");
      li.textContent = r;
      el.modalRules.appendChild(li);
    }

    updateModalBookmarkBtn(game);
    el.modalPrevBtn.disabled = filteredIdx <= 0;
    el.modalNextBtn.disabled = filteredIdx >= state.filtered.length - 1;
    el.modal.hidden = false;
    document.body.style.overflow = "hidden";
    setEmbedState(autoPlay, game);
    if (!autoPlay) el.modalCloseBtn.focus();
  }

  function closeModal() {
    el.modal.hidden = true;
    setEmbedState(false, null);
    state.modalIndex = -1;
    document.body.style.overflow = "";
  }

  function resetAllFilters() {
    state.search = "";
    state.category = "All";
    state.difficulty = "All";
    state.onlySaved = false;
    state.page = 1;
    el.searchInput.value = "";
    el.difficultyFilter.value = "All";
    el.savedFilterBtn.setAttribute("aria-pressed", "false");
    updateCategoryTabUI();
    applyFiltersAndRender();
  }

  // Events
  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    state.page = 1;
    applyFiltersAndRender();
  });

  el.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    state.page = 1;
    applyFiltersAndRender();
    el.searchInput.focus();
  });

  el.difficultyFilter.addEventListener("change", (e) => {
    state.difficulty = e.target.value;
    state.page = 1;
    applyFiltersAndRender();
  });

  el.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    state.page = 1;
    applyFiltersAndRender();
  });

  el.pageSizeSelect.addEventListener("change", (e) => {
    state.pageSize = e.target.value;
    state.page = 1;
    renderList();
  });

  el.gridViewBtn.addEventListener("click", () => {
    state.view = "grid";
    el.gridViewBtn.classList.add("active");
    el.listViewBtn.classList.remove("active");
    el.gridViewBtn.setAttribute("aria-pressed", "true");
    el.listViewBtn.setAttribute("aria-pressed", "false");
    renderList();
  });

  el.listViewBtn.addEventListener("click", () => {
    state.view = "list";
    el.listViewBtn.classList.add("active");
    el.gridViewBtn.classList.remove("active");
    el.listViewBtn.setAttribute("aria-pressed", "true");
    el.gridViewBtn.setAttribute("aria-pressed", "false");
    renderList();
  });

  el.savedFilterBtn.addEventListener("click", () => {
    state.onlySaved = !state.onlySaved;
    el.savedFilterBtn.setAttribute("aria-pressed", String(state.onlySaved));
    state.page = 1;
    applyFiltersAndRender();
  });

  el.randomBtn.addEventListener("click", () => {
    const pool = state.filtered.length ? state.filtered : ALL_GAMES;
    if (!pool.length) return;
    if (!state.filtered.length) resetAllFilters();
    const idx = Math.floor(Math.random() * state.filtered.length);
    openModal(idx);
  });

  el.themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "light" ? "dark" : "light");
  });

  el.resetFiltersBtn.addEventListener("click", resetAllFilters);
  el.emptyResetBtn.addEventListener("click", resetAllFilters);

  el.modalCloseBtn.addEventListener("click", closeModal);
  el.modal.addEventListener("click", (e) => {
    if (e.target === el.modal) closeModal();
  });

  el.modalPrevBtn.addEventListener("click", () => {
    if (state.modalIndex > 0) openModal(state.modalIndex - 1);
  });

  el.modalNextBtn.addEventListener("click", () => {
    if (state.modalIndex < state.filtered.length - 1) openModal(state.modalIndex + 1);
  });

  el.modalBookmarkBtn.addEventListener("click", () => {
    const g = state.filtered[state.modalIndex];
    if (g) toggleBookmark(g.id);
  });

  el.modalEmbedBtn.addEventListener("click", () => {
    const g = state.filtered[state.modalIndex];
    if (!g) return;
    setEmbedState(!state.embedActive, g);
  });

  el.modalCopyBtn.addEventListener("click", async () => {
    const g = state.filtered[state.modalIndex];
    if (!g) return;
    const spec = [
      `${g.title} (${g.category}, ${g.difficulty})`,
      g.description,
      `Rules:\n${g.rules.map((r) => `- ${r}`).join("\n")}`,
      `How to play: ${g.howToPlay}`,
      `Prototype: ${g.prototypeUrl}`,
    ].join("\n\n");
    try {
      await navigator.clipboard.writeText(spec);
      el.modalCopyBtn.textContent = "Copied";
      setTimeout(() => (el.modalCopyBtn.textContent = "Copy notes"), 1400);
    } catch {
      el.modalCopyBtn.textContent = "Copy failed";
      setTimeout(() => (el.modalCopyBtn.textContent = "Copy notes"), 1400);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!el.modal.hidden) {
      if (e.key === "Escape") closeModal();
      else if (!state.embedActive && e.key === "ArrowLeft" && state.modalIndex > 0) openModal(state.modalIndex - 1);
      else if (!state.embedActive && e.key === "ArrowRight" && state.modalIndex < state.filtered.length - 1) openModal(state.modalIndex + 1);
      return;
    }
    if (e.key === "/" && document.activeElement !== el.searchInput) {
      e.preventDefault();
      el.searchInput.focus();
    }
  });

  initTheme();
  saveBookmarks();
  buildCategoryTabs();
  applyFiltersAndRender();
})();
