(() => {
  const root = document.documentElement;
  root.classList.add("js-enabled");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Reading progress, sticky header and back-to-top.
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
  if (backToTop) backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  // Mobile navigation.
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

  // Split-text reveal. Words remain accessible as a single labelled phrase.
  document.querySelectorAll("[data-split]").forEach(element => {
    const phrase = element.textContent.trim();
    if (!phrase) return;
    element.setAttribute("aria-label", phrase);
    element.innerHTML = phrase.split(/\s+/).map(word =>
      '<span class="split-word" aria-hidden="true">' + word + '</span>'
    ).join(" ");
  });

  // Scroll reveals and staggered entrances.
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: "0px 0px 100px 0px" });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Short typewriter accent. Essential information remains static.
  const typewriter = document.querySelector("[data-typewriter]");
  if (typewriter && !reduceMotion) {
    let words = [];
    try { words = JSON.parse(typewriter.dataset.words || "[]"); } catch { words = []; }
    if (words.length) {
      let wordIndex = 0;
      let charIndex = words[0].length;
      let deleting = true;
      const tick = () => {
        const word = words[wordIndex];
        if (deleting) {
          charIndex = Math.max(0, charIndex - 1);
          typewriter.textContent = word.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
          }
        } else {
          const nextWord = words[wordIndex];
          charIndex = Math.min(nextWord.length, charIndex + 1);
          typewriter.textContent = nextWord.slice(0, charIndex);
          if (charIndex === nextWord.length) {
            deleting = true;
            window.setTimeout(tick, 1500);
            return;
          }
        }
        window.setTimeout(tick, deleting ? 38 : 62);
      };
      window.setTimeout(tick, 1700);
    }
  }

  // Gentle magnetic response on desktop buttons.
  if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".button").forEach(button => {
      button.addEventListener("pointermove", event => {
        const rect = button.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        button.style.setProperty("--mag-x", (dx * 0.09).toFixed(1) + "px");
        button.style.setProperty("--mag-y", (dy * 0.09).toFixed(1) + "px");
      });
      button.addEventListener("pointerleave", () => {
        button.style.setProperty("--mag-x", "0px");
        button.style.setProperty("--mag-y", "0px");
      });
    });
  }

  // Custom cursor and short trail, only for fine-pointer devices.
  if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    const orb = document.createElement("span");
    orb.className = "cursor-orb";
    orb.setAttribute("aria-hidden", "true");
    document.body.appendChild(orb);
    const trails = Array.from({ length: 5 }, (_, index) => {
      const node = document.createElement("span");
      node.className = "cursor-trail";
      node.style.setProperty("--trail-index", index);
      node.setAttribute("aria-hidden", "true");
      document.body.appendChild(node);
      return { node, x: -100, y: -100 };
    });
    let mouseX = -100;
    let mouseY = -100;
    let raf = 0;
    const animateCursor = () => {
      orb.style.transform = "translate3d(" + mouseX + "px," + mouseY + "px,0) translate(-50%,-50%)";
      let targetX = mouseX;
      let targetY = mouseY;
      trails.forEach((trail, index) => {
        const ease = 0.34 - index * 0.045;
        trail.x += (targetX - trail.x) * ease;
        trail.y += (targetY - trail.y) * ease;
        trail.node.style.transform = "translate3d(" + trail.x + "px," + trail.y + "px,0) translate(-50%,-50%)";
        targetX = trail.x;
        targetY = trail.y;
      });
      const stillMoving = trails.some(trail => Math.abs(mouseX - trail.x) > 0.25 || Math.abs(mouseY - trail.y) > 0.25);
      raf = stillMoving ? window.requestAnimationFrame(animateCursor) : 0;
    };
    document.addEventListener("pointermove", event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!raf) raf = window.requestAnimationFrame(animateCursor);
    }, { passive: true });
    document.addEventListener("pointerover", event => {
      const target = event.target.closest("a,button,[role='button']");
      orb.classList.toggle("is-hovering", Boolean(target));
    });
    document.addEventListener("pointerdown", () => orb.classList.add("is-down"));
    document.addEventListener("pointerup", () => orb.classList.remove("is-down"));
    document.addEventListener("pointerleave", () => orb.classList.add("is-hidden"));
    document.addEventListener("pointerenter", () => orb.classList.remove("is-hidden"));
    document.body.classList.add("has-custom-cursor");
  }

  // Skeleton placeholders fade away when image assets finish loading.
  document.querySelectorAll("img").forEach(image => {
    const host = image.parentElement;
    if (!host) return;
    host.classList.add("media-skeleton");
    const overlay = document.createElement("span");
    overlay.className = "media-skeleton-overlay";
    overlay.setAttribute("aria-hidden", "true");
    host.appendChild(overlay);
    const markLoaded = () => host.classList.add("media-ready");
    if (image.complete && image.naturalWidth > 0) markLoaded();
    else {
      image.addEventListener("load", markLoaded, { once: true });
      image.addEventListener("error", markLoaded, { once: true });
    }
  });

  // Gallery filters include local and externally sourced media cards.
  const filterButtons = document.querySelectorAll("[data-filter]");
  const mediaItems = document.querySelectorAll(".gallery-item, .video-card, .online-media-item");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("is-selected", item === button));
    mediaItems.forEach(item => { item.hidden = filter !== "all" && item.dataset.kind !== filter; });
  }));

  // Shared-element transition for the image lightbox.
  const lightbox = document.querySelector("#image-lightbox");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const lightboxClose = document.querySelector("[data-lightbox-close]");
  let activeThumb = null;
  document.querySelectorAll("[data-lightbox]").forEach(trigger => {
    trigger.addEventListener("click", () => {
      if (!lightbox || !lightboxImage) return;
      activeThumb = trigger.querySelector("img");
      if (activeThumb) activeThumb.style.viewTransitionName = "shared-media";
      lightboxImage.src = trigger.dataset.src;
      lightboxImage.alt = trigger.dataset.alt || "";
      lightboxImage.style.viewTransitionName = "shared-media";
      const open = () => lightbox.showModal();
      if (document.startViewTransition && !reduceMotion) document.startViewTransition(open);
      else open();
    });
  });
  const closeLightbox = () => {
    if (!lightbox || !lightbox.open) return;
    const close = () => lightbox.close();
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(close);
    else close();
  };
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
    lightbox.addEventListener("close", () => {
      lightboxImage.style.viewTransitionName = "";
      if (activeThumb) activeThumb.style.viewTransitionName = "";
      activeThumb = null;
      lightboxImage.src = "";
    });
  }

  // Keep only one local video playing at a time.
  document.querySelectorAll("video").forEach(video => {
    video.addEventListener("play", () => {
      document.querySelectorAll("video").forEach(other => { if (other !== video) other.pause(); });
    });
  });
})();