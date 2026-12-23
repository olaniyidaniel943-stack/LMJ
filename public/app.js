(() => {
  const root = document.documentElement;
  root.classList.add("js-enabled");

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const header = document.querySelector("[data-header]");
  const progress = document.querySelector("[data-progress]");
  const backToTop = document.querySelector("[data-back-to-top]");
  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = percent + "%";
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 500);
  };
  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  if (backToTop) backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const menuButton = document.querySelector(".menu-toggle");
  const navPanel = document.querySelector("#site-navigation");
  const closeMenu = () => {
    if (!menuButton || !navPanel) return;
    navPanel.classList.remove("is-open");
    menuButton.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  };
  if (menuButton && navPanel) {
    menuButton.addEventListener("click", () => {
      const open = !navPanel.classList.contains("is-open");
      navPanel.classList.toggle("is-open", open);
      menuButton.classList.toggle("is-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    navPanel.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
    document.addEventListener("click", event => {
      if (!navPanel.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const mediaItems = document.querySelectorAll(".gallery-item, .video-card");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("is-selected", item === button));
    mediaItems.forEach(item => {
      const visible = filter === "all" || item.dataset.kind === filter;
      item.hidden = !visible;
    });
  }));

  const lightbox = document.querySelector("#image-lightbox");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const lightboxClose = document.querySelector("[data-lightbox-close]");
  document.querySelectorAll("[data-lightbox]").forEach(trigger => {
    trigger.addEventListener("click", () => {
      if (!lightbox || !lightboxImage) return;
      lightboxImage.src = trigger.dataset.src;
      lightboxImage.alt = trigger.dataset.alt || "";
      if (typeof lightbox.showModal === "function") lightbox.showModal();
    });
  });
  const closeLightbox = () => { if (lightbox && lightbox.open) lightbox.close(); };
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
    lightbox.addEventListener("close", () => { if (lightboxImage) lightboxImage.src = ""; });
  }

  document.querySelectorAll("video").forEach(video => {
    video.addEventListener("play", () => {
      document.querySelectorAll("video").forEach(other => { if (other !== video) other.pause(); });
    });
  });
})();