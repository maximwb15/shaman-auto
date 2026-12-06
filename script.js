(() => {
  // 1. Before / After Interactive Slider + Case Switcher
  const stage = document.getElementById("ba-stage");
  const range = document.getElementById("ba-range");
  const beforeImg = document.getElementById("ba-before-img");
  const afterImg = document.getElementById("ba-after-img");
  const caption = document.getElementById("ba-caption");
  const badge = document.getElementById("ba-tag");

  const cases = {
    outlander: {
      before: "assets/img/ba-outlander-before.jpg",
      after: "assets/img/ba-outlander-after.jpg",
      beforeAlt: "Глубокий залом на крышке багажника до ремонта",
      afterAlt: "Крышка багажника Mitsubishi Outlander после выправления без покраски",
      caption: "Mitsubishi Outlander — острый залом под номерной рамкой выведен в ноль без шпаклёвки и покраски.",
      tag: "Заводской окрас сохранён"
    },
    bumper: {
      before: "assets/img/ba-bumper-before.jpg",
      after: "assets/img/ba-bumper-after.jpg",
      beforeAlt: "Глубокая притёртость на тёмном кузовном элементе до работы",
      afterAlt: "Зеркальная поверхность элемента после восстановления в ShamanAuto",
      caption: "Устранение глубокой парковочной притёртости с восстановлением чистого зеркального блика.",
      tag: "Чистый зеркальный блик"
    }
  };

  function setSliderPos(val) {
    const clamped = Math.max(0, Math.min(100, Number(val)));
    if (stage) stage.style.setProperty("--pos", `${clamped}%`);
    if (range) range.value = String(clamped);
  }

  if (range) {
    range.addEventListener("input", (e) => setSliderPos(e.target.value));
  }

  document.querySelectorAll("[data-ba-set]").forEach((btn) => {
    btn.addEventListener("click", () => setSliderPos(btn.dataset.baSet));
  });

  const tabs = Array.from(document.querySelectorAll("[data-ba-case]"));
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.baCase;
      const data = cases[key];
      if (!data) return;

      tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      if (beforeImg) {
        beforeImg.src = data.before;
        beforeImg.alt = data.beforeAlt;
      }
      if (afterImg) {
        afterImg.src = data.after;
        afterImg.alt = data.afterAlt;
      }
      if (caption) caption.textContent = data.caption;
      if (badge) badge.textContent = data.tag;
      setSliderPos(50);
    });
  });

  // 2. Accessible Native <dialog> Modals (Estimate, Mobile Menu, Case Lightbox)
  let lastTrigger = null;

  function openDialog(dialog, trigger) {
    if (!dialog || typeof dialog.showModal !== "function") return;
    lastTrigger = trigger || document.activeElement;
    dialog.showModal();
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    dialog.close();
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  const estimateModal = document.getElementById("estimate-modal");
  const menuModal = document.getElementById("menu-modal");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");

  document.querySelectorAll("[data-open-estimate]").forEach((btn) => {
    btn.addEventListener("click", () => openDialog(estimateModal, btn));
  });

  document.querySelectorAll("[data-open-menu]").forEach((btn) => {
    btn.addEventListener("click", () => openDialog(menuModal, btn));
  });

  document.querySelectorAll("[data-lightbox-src]").forEach((card) => {
    card.addEventListener("click", () => {
      if (lightboxImg) {
        lightboxImg.src = card.dataset.lightboxSrc;
        const innerImg = card.querySelector("img");
        lightboxImg.alt = innerImg ? innerImg.alt : "";
      }
      if (lightboxTitle) {
        lightboxTitle.textContent = card.dataset.lightboxTitle || "Пример работы";
      }
      openDialog(lightboxModal, card);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeDialog(btn.closest("dialog")));
  });

  document.querySelectorAll("[data-nav-close]").forEach((link) => {
    link.addEventListener("click", () => closeDialog(link.closest("dialog")));
  });

  document.querySelectorAll("dialog.modal").forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeDialog(dialog);
    });
  });
})();
