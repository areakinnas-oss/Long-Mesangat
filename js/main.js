/**
 * Interaktivitas Utama — Website Profil Kecamatan Long Mesangat
 * Pure Vanilla JavaScript (tanpa library eksternal berat).
 */

(() => {
  "use strict";

  const ICON_ARROW = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
    </svg>`;

  const ICON_EXT = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
    </svg>`;

  /* ------------------------------------------------------------------
     1. Sticky Header Scroll State & Mobile Drawer
     ------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  const openDrawer = () => {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", openDrawer);
    drawerClose?.addEventListener("click", closeDrawer);
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer) closeDrawer();
    });
    mobileDrawer.querySelectorAll(".mobile-drawer-link").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  /* ------------------------------------------------------------------
     2. Render 7 Desa + Filter + Search + Detail Modal
     ------------------------------------------------------------------ */
  const villagesGrid = document.getElementById("villages-grid");
  const villageSearch = document.getElementById("village-search");
  const villageTabs = document.querySelectorAll("[data-village-filter]");
  const villageModal = document.getElementById("village-modal");
  const villageModalClose = document.getElementById("village-modal-close");

  let currentVillageFilter = "all";
  let currentVillageQuery = "";

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const renderVillages = () => {
    if (!villagesGrid) return;
    const q = currentVillageQuery.trim().toLowerCase();
    const filtered = VILLAGES.filter((v) => {
      const matchCat =
        currentVillageFilter === "all" || v.category.includes(currentVillageFilter);
      const matchQuery =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.origin.toLowerCase().includes(q) ||
        v.summary.toLowerCase().includes(q) ||
        v.head.toLowerCase().includes(q) ||
        v.code.includes(q);
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      villagesGrid.dataset.count = "0";
      villagesGrid.innerHTML = `<div class="empty-state">Tidak ditemukan desa yang cocok dengan pencarian "<strong>${escapeHtml(q)}</strong>".</div>`;
      return;
    }

    villagesGrid.dataset.count = String(filtered.length);
    const showFeaturedOrigin =
      currentVillageFilter === "all" && !q && filtered.length === 7;

    villagesGrid.innerHTML = filtered
      .map((v) => {
        const isFeatured = showFeaturedOrigin && v.isOrigin;
        return `
      <article class="village-card ${isFeatured ? "village-card--featured" : ""} reveal is-visible">
        <div class="village-card-body">
          <div class="village-card-top">
            <span class="village-code">${escapeHtml(v.code)}</span>
            <span class="village-tag ${v.isOrigin ? "village-tag--origin" : ""}">${v.isOrigin ? "Desa Induk" : "Eks-UPT"}</span>
          </div>
          <h3 class="village-name">${escapeHtml(v.name)}</h3>
          <p class="village-status">${escapeHtml(v.origin)}</p>
          <p class="village-summary">${escapeHtml(v.summary)}</p>
        </div>
        <div class="village-card-side">
          <div class="village-meta">
            <span>Kepala Desa: <strong>${escapeHtml(v.head)}</strong></span>
            <span>Catatan: ${escapeHtml(v.populationNote)}</span>
          </div>
          <div class="village-actions">
            <button type="button" class="link-arrow" data-open-village="${escapeHtml(v.id)}">
              Detail desa ${ICON_ARROW}
            </button>
            <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="link-muted" title="Buka portal resmi ${escapeHtml(v.name)}">
              Portal resmi ${ICON_EXT}
            </a>
          </div>
        </div>
      </article>`;
      })
      .join("");

    villagesGrid.querySelectorAll("[data-open-village]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const village = VILLAGES.find((v) => v.id === btn.dataset.openVillage);
        if (village) openVillageModal(village);
      });
    });
  };

  const openVillageModal = (v) => {
    if (!villageModal) return;
    const vmTag = document.getElementById("vm-tag");
    vmTag.textContent = v.origin;
    vmTag.className = v.isOrigin ? "village-tag village-tag--origin" : "village-tag";
    document.getElementById("vm-title").textContent = v.name;
    document.getElementById("vm-subtitle").textContent = `Kecamatan Long Mesangat · Kabupaten Kutai Timur`;
    document.getElementById("vm-code").textContent = v.code;
    document.getElementById("vm-head").textContent = v.head;
    document.getElementById("vm-pop").textContent = v.populationNote;
    document.getElementById("vm-address").textContent = v.address;
    document.getElementById("vm-details").textContent = v.details;
    document.getElementById("vm-highlights").innerHTML = v.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    const vmLink = document.getElementById("vm-portal-link");
    vmLink.href = v.url;
    vmLink.setAttribute("aria-label", `Kunjungi portal resmi ${v.name}`);

    villageModal.classList.add("is-open");
    villageModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    villageModalClose?.focus();
  };

  const closeVillageModal = () => {
    if (!villageModal) return;
    villageModal.classList.remove("is-open");
    villageModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  villageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      villageTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      currentVillageFilter = tab.dataset.villageFilter;
      renderVillages();
    });
  });

  villageSearch?.addEventListener("input", (e) => {
    currentVillageQuery = e.target.value;
    renderVillages();
  });

  villageModalClose?.addEventListener("click", closeVillageModal);
  villageModal?.addEventListener("click", (e) => {
    if (e.target === villageModal) closeVillageModal();
  });

  renderVillages();

  /* ------------------------------------------------------------------
     3. Render Berita 2026 + Category Filter
     ------------------------------------------------------------------ */
  const newsGrid = document.getElementById("news-grid");
  const newsTabs = document.querySelectorAll("[data-news-filter]");
  let currentNewsFilter = "all";

  const renderNews = () => {
    if (!newsGrid) return;
    const filtered = NEWS_ITEMS.filter(
      (n) => currentNewsFilter === "all" || n.category === currentNewsFilter
    );
    newsGrid.dataset.count = String(filtered.length);
    newsGrid.innerHTML = filtered
      .map(
        (n) => `
      <article class="news-card reveal is-visible">
        <div class="news-meta">
          <span class="news-cat">${escapeHtml(n.category)}</span>
          <time>${escapeHtml(n.date)}</time>
        </div>
        <h3 class="news-title">${escapeHtml(n.title)}</h3>
        <p class="news-excerpt">${escapeHtml(n.excerpt)}</p>
        <div class="news-footer">
          <span>${escapeHtml(n.source)}</span>
          <a href="${escapeHtml(n.url)}" target="_blank" rel="noopener noreferrer" class="link-arrow">
            Baca ${ICON_EXT}
          </a>
        </div>
      </article>`
      )
      .join("");
  };

  newsTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      newsTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      currentNewsFilter = tab.dataset.newsFilter;
      renderNews();
    });
  });

  renderNews();

  /* ------------------------------------------------------------------
     4. Render Galeri Foto + Lightbox (keyboard support)
     ------------------------------------------------------------------ */
  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let lightboxIndex = 0;

  const updateLightboxContent = () => {
    const item = GALLERY_ITEMS[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = `${item.title} (${lightboxIndex + 1}/${GALLERY_ITEMS.length})`;
    lightboxDesc.textContent = item.caption;
  };

  const openLightbox = (index) => {
    lightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const stepLightbox = (delta) => {
    lightboxIndex = (lightboxIndex + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateLightboxContent();
  };

  if (galleryGrid) {
    galleryGrid.innerHTML = GALLERY_ITEMS.map(
      (item, idx) => `
      <button type="button" class="gallery-item ${item.wide ? "gallery-item--wide" : ""}" data-gallery-idx="${idx}" aria-label="Perbesar foto: ${escapeHtml(item.title)}">
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" decoding="async" />
        <span class="gallery-overlay">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.caption)}</span>
        </span>
      </button>`
    ).join("");

    galleryGrid.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.galleryIdx)));
    });
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
  lightboxNext?.addEventListener("click", () => stepLightbox(1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* Keyboard shortcuts for modals & drawer */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (villageModal?.classList.contains("is-open")) closeVillageModal();
      else if (mobileDrawer?.classList.contains("is-open")) closeDrawer();
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });

  /* ------------------------------------------------------------------
     5. Copy-to-Clipboard Controls
     ------------------------------------------------------------------ */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Tersalin";
      } catch {
        btn.textContent = "Salin manual";
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });

  /* ------------------------------------------------------------------
     6. Formulir Aspirasi / Kritik & Saran (validasi sisi klien + mailto)
     ------------------------------------------------------------------ */
  const feedbackForm = document.getElementById("aspirasi-form");
  const formFeedback = document.getElementById("form-feedback");

  if (feedbackForm && formFeedback) {
    feedbackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = feedbackForm.nama.value.trim();
      const email = feedbackForm.email.value.trim();
      const topik = feedbackForm.topik.value.trim();
      const pesan = feedbackForm.pesan.value.trim();

      if (!nama || !topik || !pesan) {
        formFeedback.className = "form-feedback is-visible form-feedback--error";
        formFeedback.textContent = "Mohon lengkapi nama, topik, dan isi pesan sebelum mengirim.";
        return;
      }

      const subject = encodeURIComponent(`[Aspirasi Website] ${topik} — ${nama}`);
      const body = encodeURIComponent(
        `Nama: ${nama}\nKontak/Email: ${email || "-"}\nTopik: ${topik}\n\nPesan:\n${pesan}`
      );
      const mailtoUrl = `mailto:kantorcamatlongmesangat@gmail.com?subject=${subject}&body=${body}`;

      formFeedback.className = "form-feedback is-visible form-feedback--success";
      formFeedback.innerHTML = `Terima kasih, <strong>${escapeHtml(nama)}</strong>. Pesan Anda telah siap dikirim. <a href="${mailtoUrl}" class="form-feedback-link">Klik di sini untuk mengirim via aplikasi email</a> atau sampaikan langsung melalui portal resmi kecamatan.`;
      feedbackForm.reset();
    });
  }

  /* ------------------------------------------------------------------
     7. Scroll Reveal Intersection Observer
     ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
