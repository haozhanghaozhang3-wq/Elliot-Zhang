(() => {
  const data = window.ARCHIVE_DATA || { interests: [], projects: [], journal: [] };

  /* 1. Mobile Navigation Toggle */
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.textContent = isOpen ? "CLOSE" : "MENU";
    });
  }

  /* 2. Preserved Home "Say Hello" Interaction */
  const greetBtn = document.getElementById("greet-btn");
  const statusMsg = document.getElementById("status-msg");
  let hasGreeted = false;

  if (greetBtn && statusMsg) {
    greetBtn.addEventListener("click", () => {
      hasGreeted = !hasGreeted;
      if (hasGreeted) {
        statusMsg.textContent = "> Welcome to the archive. Feel free to explore.";
        statusMsg.classList.add("is-visible");
        greetBtn.classList.add("is-active");
        greetBtn.textContent = "Reset";
      } else {
        statusMsg.textContent = "";
        statusMsg.classList.remove("is-visible");
        greetBtn.classList.remove("is-active");
        greetBtn.textContent = "Say Hello";
      }
    });
  }

  /* 3. Helper to Build Media / Placeholder Block */
  function createMediaBlock(item, aspectClass, isCinema = false) {
    const media = document.createElement("div");
    media.className = `card-media ${aspectClass}`;

    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title;
      img.loading = "lazy";
      media.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = isCinema ? "media-placeholder is-cinema" : "media-placeholder";

      const code = document.createElement("span");
      code.className = "placeholder-code";
      code.textContent = `${item.id} // ${item.categoryLabel}`;

      const title = document.createElement("span");
      title.className = "placeholder-title";
      title.textContent = item.title;

      placeholder.append(code, title);
      media.appendChild(placeholder);
    }

    return media;
  }

  /* 4. Render Interest Cards */
  function renderInterests(container, items) {
    if (!container) return;
    container.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "card-sub";
      empty.textContent = "No entries in this category yet.";
      container.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "archive-card";

      const aspectMap = {
        wide: "aspect-wide",
        portrait: "aspect-portrait",
        square: "aspect-square"
      };
      const aspectClass = aspectMap[item.aspect] || "aspect-portrait";
      const media = createMediaBlock(item, aspectClass, item.category === "cinema");

      const body = document.createElement("div");
      body.className = "card-body";

      const meta = document.createElement("div");
      meta.className = "card-meta";
      meta.innerHTML = `<span>${item.id}</span><span class="card-tag">${item.categoryLabel}</span>`;

      const title = document.createElement("h3");
      title.className = "card-title";
      title.textContent = item.title;

      const creator = document.createElement("p");
      creator.className = "card-sub";
      creator.textContent = item.creator;

      const note = document.createElement("p");
      note.className = "card-note";
      note.textContent = item.note;

      body.append(meta, title, creator, note);
      card.append(media, body);
      container.appendChild(card);
    });
  }

  /* 5. Render Project Cards */
  function renderProjects(container, items) {
    if (!container) return;
    container.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "card-sub";
      empty.textContent = "No projects in this category yet.";
      container.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "archive-card";

      const media = createMediaBlock(item, "aspect-project", false);
      const body = document.createElement("div");
      body.className = "card-body";

      const meta = document.createElement("div");
      meta.className = "card-meta";
      meta.innerHTML = `<span>${item.id} · ${item.year}</span><span class="card-tag">${item.categoryLabel}</span>`;

      const title = document.createElement("h3");
      title.className = "card-title";
      title.textContent = item.title;

      const summary = document.createElement("p");
      summary.className = "card-note";
      summary.textContent = item.summary;

      const stackList = document.createElement("div");
      stackList.className = "tag-list";
      item.stack.forEach((tech) => {
        const pill = document.createElement("span");
        pill.className = "pill";
        pill.textContent = tech;
        stackList.appendChild(pill);
      });

      const links = document.createElement("div");
      links.className = "card-links";
      if (item.repoUrl) {
        const repoLink = document.createElement("a");
        repoLink.href = item.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.textContent = "Source →";
        links.appendChild(repoLink);
      }
      if (item.liveUrl) {
        const liveLink = document.createElement("a");
        liveLink.href = item.liveUrl;
        liveLink.textContent = "View →";
        links.appendChild(liveLink);
      }

      body.append(meta, title, summary, stackList);
      if (links.children.length > 0) {
        body.appendChild(links);
      }
      card.append(media, body);
      container.appendChild(card);
    });
  }

  /* 6. Render Journal List & Modal */
  const modal = document.getElementById("journal-modal");
  const modalMeta = document.getElementById("modal-meta");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function openJournalModal(entry) {
    if (!modal || !modalMeta || !modalTitle || !modalBody) return;
    modalMeta.textContent = `${entry.id} · ${entry.date} · ${entry.categoryLabel}`;
    modalTitle.textContent = entry.title;
    modalBody.innerHTML = "";
    entry.content.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      modalBody.appendChild(p);
    });
    modal.classList.add("is-open");
  }

  function closeJournalModal() {
    if (modal) {
      modal.classList.remove("is-open");
    }
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeJournalModal);
  }
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeJournalModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeJournalModal();
      }
    });
  }

  function renderJournal(container, items, linkToPage = false) {
    if (!container) return;
    container.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "card-sub";
      empty.textContent = "No journal entries in this category yet.";
      container.appendChild(empty);
      return;
    }

    items.forEach((entry) => {
      const row = document.createElement("article");
      row.className = "journal-item";
      row.tabIndex = 0;

      const date = document.createElement("span");
      date.className = "journal-date";
      date.textContent = entry.date;

      const cat = document.createElement("span");
      cat.className = "journal-cat";
      cat.textContent = entry.categoryLabel;

      const main = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "journal-title";
      title.textContent = entry.title;
      const excerpt = document.createElement("p");
      excerpt.className = "journal-excerpt";
      excerpt.textContent = entry.excerpt;
      main.append(title, excerpt);

      const id = document.createElement("span");
      id.className = "journal-id";
      id.textContent = entry.id;

      row.append(date, cat, main, id);

      const handleOpen = () => {
        if (linkToPage) {
          window.location.href = "journal.html";
        } else {
          openJournalModal(entry);
        }
      };

      row.addEventListener("click", handleOpen);
      row.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpen();
        }
      });

      container.appendChild(row);
    });
  }

  /* 7. Filter Bar Wiring */
  function setupFilterBar(onFilter) {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        onFilter(btn.dataset.filter || "all");
      });
    });
  }

  /* 8. Page Initialization */
  const page = document.body.dataset.page;

  if (page === "home") {
    renderInterests(document.getElementById("home-interests-grid"), data.interests.slice(0, 3));
    renderProjects(document.getElementById("home-projects-grid"), data.projects.slice(0, 2));
    renderJournal(document.getElementById("home-journal-list"), data.journal.slice(0, 2), true);
  }

  if (page === "interests") {
    const grid = document.getElementById("interests-grid");
    renderInterests(grid, data.interests);
    setupFilterBar((filter) => {
      const filtered = filter === "all"
        ? data.interests
        : data.interests.filter((item) => item.category === filter);
      renderInterests(grid, filtered);
    });
  }

  if (page === "projects") {
    const grid = document.getElementById("projects-grid");
    renderProjects(grid, data.projects);
    setupFilterBar((filter) => {
      const filtered = filter === "all"
        ? data.projects
        : data.projects.filter((item) => item.category === filter);
      renderProjects(grid, filtered);
    });
  }

  if (page === "journal") {
    const list = document.getElementById("journal-list");
    renderJournal(list, data.journal, false);
    setupFilterBar((filter) => {
      const filtered = filter === "all"
        ? data.journal
        : data.journal.filter((item) => item.category === filter);
      renderJournal(list, filtered, false);
    });
  }
})();
