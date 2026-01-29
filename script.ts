type CategoryKey =
  | "business"
  | "finance"
  | "technology"
  | "economy"
  | "society"
  | "energy"
  | "health"
  | "latest"
  | "trending"
  | "home"
  | "about";

interface Category {
  key: string;
  label: string;
}

interface Post {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  dateISO: string;
  minutes: number;
  tags: string[];
  hero: { a: string; b: string };
  image?: string;
  content: string;
}

interface Ad {
  kind: "image" | "html";
  href: string;
  alt?: string;
  src?: string;
  html?: string;
}

// Global declarations for variables in posts.js
declare const ADS: Ad[];
declare const CATEGORIES: Category[];
declare const POSTS: Post[];

(() => {
  const THEME_KEY = "dash_theme";

  function $(sel: string, root: ParentNode = document): any {
    return root.querySelector(sel);
  }

  function getTheme(): "light" | "dark" {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme: "light" | "dark"): void {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }

  function loadTheme(): "light" | "dark" {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === "dark" || stored === "light") return stored;
    } catch {
      return "light";
    }
    return "light";
  }

  function saveTheme(theme: "light" | "dark"): void {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      return;
    }
  }

  function updateThemeToggleUI(): void {
    const theme = getTheme();
    const label = theme === "dark" ? "Light" : "Dark";
    const btn = $("#theme-toggle");
    const btnMobile = $("#theme-toggle-mobile");
    if (btn) {
      btn.textContent = label;
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
    if (btnMobile) {
      btnMobile.textContent = label;
      btnMobile.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  function escapeHtml(str: string): string {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function params(): Record<string, string> {
    const p = new URLSearchParams(location.search);
    const o: Record<string, string> = {};
    for (const [k, v] of p.entries()) o[k] = v;
    return o;
  }

  function formatDate(dateISO: string): string {
    const d = new Date(dateISO + "T00:00:00");
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }

  function getCategoryLabel(key: string): string {
    if (key === "latest") return "Latest";
    if (key === "trending") return "Trending";
    const found = CATEGORIES.find((c) => c.key === key);
    return found ? found.label : "Stories";
  }

  async function loadSharedLayout(): Promise<void> {
    const page = document.body ? document.body.getAttribute("data-page") : "";
    if (page === "home") return;

    try {
      const resp = await fetch("index.html");
      const html = await resp.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      const sharedHeader = doc.querySelector(".site-header");
      const sharedFooter = doc.querySelector(".site-footer");

      if (sharedHeader) {
        const placeholder = $("#site-header-placeholder") || $("#site-header");
        if (placeholder) placeholder.replaceWith(sharedHeader);
      }

      if (sharedFooter) {
        const placeholder = $("#site-footer-placeholder") || $("#site-footer");
        if (placeholder) placeholder.replaceWith(sharedFooter);
      }
    } catch (err) {
      console.error("Failed to load shared layout:", err);
    }
  }

  function setupHeader(activeKey?: string): void {
    const toggle = $("#theme-toggle");
    const toggleMobile = $("#theme-toggle-mobile");
    function onToggleTheme() {
      const next = getTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
      updateThemeToggleUI();
    }
    if (toggle) toggle.addEventListener("click", onToggleTheme);
    if (toggleMobile) toggleMobile.addEventListener("click", onToggleTheme);
    updateThemeToggleUI();

    const moreBtn = $("#more-btn");
    const moreMenu = $("#more-menu");
    if (moreBtn && moreMenu) {
      moreBtn.addEventListener("click", (e: Event) => {
        e.preventDefault();
        const expanded = moreBtn.getAttribute("aria-expanded") === "true";
        moreBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
        moreMenu.classList.toggle("open", !expanded);
      });
      document.addEventListener("click", (e: Event) => {
        const t = e.target;
        if (!(t instanceof Node)) return;
        if (!moreMenu.contains(t) && t !== moreBtn) {
          moreBtn.setAttribute("aria-expanded", "false");
          moreMenu.classList.remove("open");
        }
      });
    }

    const burger = $("#burger");
    const mobileLink = $("#mobile-nav");
    if (burger && mobileLink) {
      burger.addEventListener("click", () => {
        const expanded = burger.getAttribute("aria-expanded") === "true";
        burger.setAttribute("aria-expanded", expanded ? "false" : "true");
        mobileLink.hidden = expanded;
      });
    }

    const adEl = $("#ad-rotator");
    if (adEl) {
      let idx = 0;
      const renderAd = () => {
        const ad = ADS[idx % ADS.length];
        if (!ad) return;
        if (ad.kind === "image") {
          adEl.setAttribute("href", ad.href || "#");
          adEl.innerHTML = `<img src="${ad.src}" alt="${escapeHtml(ad.alt || "Advertisement")}" />`;
        } else {
          adEl.setAttribute("href", ad.href || "#");
          adEl.innerHTML = ad.html || "";
        }
        adEl.classList.remove("ad-swap");
        void adEl.offsetWidth;
        adEl.classList.add("ad-swap");
      };
      renderAd();
      setInterval(() => { idx++; renderAd(); }, 5000);
    }

    if (activeKey) {
      const links = document.querySelectorAll(".cat-link, .menu-link");
      links.forEach((l: any) => {
        const href = l.getAttribute("href");
        if (href === `category.html?c=${activeKey}`) {
          l.classList.add("is-active");
        } else if (activeKey === "home" && href === "index.html") {
          l.classList.add("is-active");
        } else {
          l.classList.remove("is-active");
        }
      });
    }
  }

  function postUrl(id: string): string {
    return `post.html?id=${encodeURIComponent(id)}`;
  }

  function card(post: Post, opts: { compact?: boolean } = {}): string {
    const compact = !!opts.compact;
    const gradient = `linear-gradient(135deg, ${post.hero.a}, ${post.hero.b})`;
    const mediaContent = post.image
      ? `<img src="${post.image}" alt="${escapeHtml(post.title)}" style="width:100%; height:100%; object-fit:cover; display:block;" />`
      : "";

    return `
      <article class="card${compact ? " card-compact" : ""}">
        <a class="card-media" href="${postUrl(post.id)}" style="background:${gradient}">
          ${mediaContent}
          <span class="tag">${escapeHtml(getCategoryLabel(post.category))}</span>
        </a>
        <div class="card-body">
          <a class="card-title" href="${postUrl(post.id)}">${escapeHtml(post.title)}</a>
          <p class="card-excerpt">${escapeHtml(post.excerpt)}</p>
          <div class="meta">
            <span>${escapeHtml(post.author)}</span>
            <span class="dot">•</span>
            <span>${escapeHtml(formatDate(post.dateISO))}</span>
            <span class="dot">•</span>
            <span>${post.minutes} min</span>
          </div>
        </div>
      </article>
    `;
  }

  function miniItem(post: Post): string {
    return `
      <a class="mini-item" href="${postUrl(post.id)}">
        <div class="mini-dot" style="background:linear-gradient(135deg, ${post.hero.a}, ${post.hero.b})"></div>
        <div>
          <div class="mini-title">${escapeHtml(post.title)}</div>
          <div class="mini-meta">${escapeHtml(getCategoryLabel(post.category))} · ${escapeHtml(formatDate(post.dateISO))}</div>
        </div>
      </a>
    `;
  }

  function trendingList(posts: Post[]): string {
    return posts
      .slice(0, 6)
      .map((p) => `
        <li>
          <a href="${postUrl(p.id)}">${escapeHtml(p.title)}</a>
          <br><span class="muted">${escapeHtml(getCategoryLabel(p.category))}</span>
        </li>
      `)
      .join("");
  }

  function chips(activeKey: string): string {
    const list: any[] = [
      { key: "latest", label: "Latest" },
      { key: "trending", label: "Trending" },
      ...CATEGORIES,
    ];
    return list
      .map((c) => {
        const active = c.key === activeKey ? " is-active" : "";
        return `<a class="chip${active}" href="category.html?c=${encodeURIComponent(c.key)}">${escapeHtml(c.label)}</a>`;
      })
      .join("");
  }

  function sortNewest(a: Post, b: Post): number {
    return new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime();
  }

  function getTrending(): Post[] {
    return [...POSTS].sort(sortNewest);
  }

  function getLatest(): Post[] {
    return [...POSTS].sort(sortNewest);
  }

  function renderHome(): void {
    const latest = getLatest();
    const trending = getTrending();

    const track = $("#carousel-track");
    const dotsContainer = $("#carousel-dots");
    const secondary = $("#featured-secondary");
    const latestFeed = $("#latest-feed");
    const trendingOl = $("#trending-list");

    if (track) {
      const carouselPosts = latest.slice(0, 5);
      track.innerHTML = carouselPosts.map((p, i) => `
        <div class="carousel-slide ${i === 0 ? "is-active" : ""}" data-index="${i}">
          ${card(p, { compact: false })}
        </div>
      `).join("");
      if (dotsContainer) {
        dotsContainer.innerHTML = carouselPosts.map((_, i) => `<button class="dot-btn ${i === 0 ? "is-active" : ""}" data-index="${i}" aria-label="Go to slide ${i + 1}"></button>`).join("");
      }
      initHeroCarousel();
    }

    if (secondary) {
      secondary.innerHTML = latest
        .slice(1, 4)
        .map((p) => `<div class="featured-side">${card(p, { compact: true })}</div>`)
        .join("");
    }

    if (latestFeed) {
      latestFeed.innerHTML = latest.slice(0, 6).map((p) => card(p)).join("");
    }

    if (trendingOl) {
      trendingOl.innerHTML = trendingList(trending);
    }

    const newsletterForm = $("#newsletter-form");
    const newsletterStatus = $("#newsletter-status");
    if (newsletterForm) {
      newsletterForm.addEventListener("submit", (e: Event) => {
        e.preventDefault();
        const email = $("#newsletter-email");
        const val = email && "value" in email ? String(email.value).trim() : "";
        if (!val) return;
        try {
          localStorage.setItem("dash_newsletter", val);
          if (newsletterStatus) newsletterStatus.textContent = "Subscribed. Check your inbox for a confirmation email.";
          newsletterForm.reset();
        } catch {
          if (newsletterStatus) newsletterStatus.textContent = "Subscription saved in this session.";
        }
      });
    }
  }

  function initHeroCarousel(): void {
    const carousel = $("#hero-carousel");
    const track = $("#carousel-track");
    if (!carousel || !track) return;

    const slides = Array.from(carousel.querySelectorAll(".carousel-slide")) as HTMLElement[];
    const dots = Array.from(carousel.querySelectorAll(".dot-btn")) as HTMLElement[];
    const prevBtn = $("#carousel-prev");
    const nextBtn = $("#carousel-next");

    if (slides.length === 0) return;

    let currentIndex = 0;
    let intervalId: any = null;

    const update = (index: number) => {
      currentIndex = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === currentIndex));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === currentIndex));
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    };

    const next = () => update(currentIndex + 1);
    const prev = () => update(currentIndex - 1);

    const startAuto = () => { stopAuto(); intervalId = setInterval(next, 5000); };
    const stopAuto = () => { if (intervalId) clearInterval(intervalId); };

    if (prevBtn) prevBtn.onclick = () => { prev(); startAuto(); };
    if (nextBtn) nextBtn.onclick = () => { next(); startAuto(); };

    dots.forEach((dot, i) => {
      dot.onclick = () => { update(i); startAuto(); };
    });

    carousel.onmouseenter = stopAuto;
    carousel.onmouseleave = startAuto;
    startAuto();
  }

  function renderCategory(): void {
    const { c } = params();
    const key = (c || "latest").toLowerCase();

    setupHeader(key);

    const title = $("#category-title");
    const kicker = $("#category-kicker");
    const subtitle = $("#category-subtitle");
    const chipsEl = $("#category-chips");
    const feed = $("#category-feed");
    const count = $("#category-count");
    const top = $("#category-top");
    const pager = $("#category-pager");

    if (chipsEl) chipsEl.innerHTML = chips(key);

    if (title) title.textContent = getCategoryLabel(key);
    if (kicker) kicker.textContent = "Category";
    if (subtitle) subtitle.textContent = "Latest stories and analysis.";

    const base = key === "latest" || key === "trending" ? getLatest() : getLatest().filter((p) => p.category === key);
    const list = key === "trending" ? getTrending() : base;

    const pageSize = 6;
    const page = Math.max(1, parseInt(params().page || "1", 10) || 1);
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    const slice = list.slice(start, start + pageSize);

    if (feed) feed.innerHTML = slice.map((p) => card(p)).join("");
    if (count) count.textContent = `${list.length} stories`;
    if (top) top.innerHTML = list.slice(0, 5).map(miniItem).join("");

    if (pager) {
      const prevPage = safePage > 1 ? safePage - 1 : 1;
      const nextPage = safePage < totalPages ? safePage + 1 : totalPages;
      pager.innerHTML = `
        <a class="btn btn-ghost" href="category.html?c=${encodeURIComponent(key)}&page=${prevPage}" aria-disabled="${safePage === 1}">Prev</a>
        <span class="muted">Page ${safePage} of ${totalPages}</span>
        <a class="btn btn-ghost" href="category.html?c=${encodeURIComponent(key)}&page=${nextPage}" aria-disabled="${safePage === totalPages}">Next</a>
      `;
    }

    document.title = `Dash News - ${getCategoryLabel(key)}`;
  }

  function renderPost(): void {
    const { id } = params();
    const post = POSTS.find((p) => p.id === id) || POSTS[0];

    setupHeader(post.category);

    const crumbs = $("#post-breadcrumbs");
    if (crumbs) {
      crumbs.innerHTML = `
        <a href="index.html">Home</a>
        <span class="dot">•</span>
        <a href="category.html?c=${encodeURIComponent(post.category)}">${escapeHtml(getCategoryLabel(post.category))}</a>
        <span class="dot">•</span>
        <span class="muted">${escapeHtml(post.title)}</span>
      `;
    }

    const cat = $("#post-category");
    const title = $("#post-title");
    const excerpt = $("#post-excerpt");
    const meta = $("#post-meta");
    const hero = $("#post-hero-img");
    const content = $("#post-content");
    const tags = $("#post-tags");

    if (cat) cat.textContent = getCategoryLabel(post.category);
    if (title) title.textContent = post.title;
    if (excerpt) excerpt.textContent = post.excerpt;
    if (meta) meta.innerHTML = `<span>${escapeHtml(post.author)}</span> <span class="dot">•</span> <span>${escapeHtml(formatDate(post.dateISO))}</span> <span class="dot">•</span> <span>${post.minutes} min read</span>`;
    if (hero) hero.style.background = `linear-gradient(135deg, ${post.hero.a}, ${post.hero.b})`;
    if (content) content.innerHTML = post.content;
    if (tags) tags.innerHTML = post.tags.map((t) => `<a class="chip" href="search.html?q=${encodeURIComponent(t)}">#${escapeHtml(t)}</a>`).join("");

    const related = $("#post-related");
    if (related) {
      const rel = getLatest().filter((p) => p.category === post.category && p.id !== post.id).slice(0, 5);
      related.innerHTML = rel.length ? rel.map(miniItem).join("") : `<p class="muted">No related stories yet.</p>`;
    }

    const tr = $("#post-trending");
    if (tr) tr.innerHTML = trendingList(getTrending());

    document.title = `Dash News - ${post.title}`;
  }

  function renderSearch(): void {
    setupHeader(undefined);

    const { q } = params();
    const query = (q || "").trim();

    const input = $("#search-input");
    if (input && "value" in input) input.value = query;

    const title = $("#search-title");
    const count = $("#search-count");
    const results = $("#search-results");
    const chipsEl = $("#search-chips");

    if (chipsEl) {
      chipsEl.innerHTML = CATEGORIES.slice(0, 7)
        .map((c) => `<a class="chip" href="category.html?c=${encodeURIComponent(c.key)}">${escapeHtml(c.label)}</a>`)
        .join("");
    }

    const list = query ? getLatest().filter((p) => {
      const hay = `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase();
      return hay.includes(query.toLowerCase());
    }) : [];

    if (title) title.textContent = query ? `Results for “${query}”` : "Results";
    if (count) count.textContent = query ? `${list.length} matches` : "Enter a search term.";

    if (results) {
      results.innerHTML = query ? list.map((p) => card(p)).join("") || `<p class="muted">No matches. Try a different keyword.</p>` : `<p class="muted">Search for topics like inflation, startups, cybersecurity.</p>`;
    }

    document.title = query ? `Dash News - Search: ${query}` : "Dash News - Search";
  }

  function renderContact(): void {
    setupHeader(undefined);
    const form = $("#contact-form");
    const status = $("#contact-status");
    if (form) {
      form.addEventListener("submit", (e: Event) => {
        e.preventDefault();
        if (status) status.textContent = "Thanks—your message is ready. (This demo stores no submissions.)";
        form.reset();
      });
    }
  }

  function renderAbout(): void {
    setupHeader("about");
  }

  async function init(): Promise<void> {
    applyTheme(loadTheme());
    await loadSharedLayout();

    const page = document.body ? document.body.getAttribute("data-page") : "";

    if (page === "home") {
      setupHeader("home");
      renderHome();
    } else if (page === "category") {
      renderCategory();
    } else if (page === "post") {
      renderPost();
    } else if (page === "search") {
      renderSearch();
    } else if (page === "contact") {
      renderContact();
    } else if (page === "about") {
      renderAbout();
    } else {
      setupHeader(undefined);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
