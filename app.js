(function () {
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Graceful image fallback
  document.querySelectorAll(".hero-media img").forEach((img) => {
    img.addEventListener("error", () => {
      img.closest(".hero-media")?.classList.add("is-broken");
    });
  });

  // Plan modal (ready to swap for Paddle.Checkout.open(...) once live Price ID is set)
  const modal = document.getElementById("subscribe-modal");
  const modalTitle = document.getElementById("subscribe-modal-title");
  const modalDesc = document.getElementById("subscribe-modal-desc");
  const modalPlanLabel = document.getElementById("subscribe-modal-plan");
  const modalPlanPrice = document.getElementById("subscribe-modal-price");
  const openTriggers = document.querySelectorAll("[data-open-subscribe]");
  const closeTriggers = document.querySelectorAll("[data-close-subscribe]");
  let lastFocused = null;

  const openModal = (plan) => {
    if (!modal) return;
    lastFocused = document.activeElement;
    if (plan === "free") {
      if (modalTitle) modalTitle.textContent = "Flow AutoGen Free";
      if (modalDesc) {
        modalDesc.textContent =
          "The Free plan includes 10 prompts per day across Normal mode, Agent mode, or both combined. Email support if you need the latest Chrome installation link.";
      }
      if (modalPlanLabel) modalPlanLabel.textContent = "10 prompts / day";
      if (modalPlanPrice) modalPlanPrice.textContent = "$0.00";
    } else {
      if (modalTitle) modalTitle.textContent = "Flow AutoGen Pro";
      if (modalDesc) {
        modalDesc.textContent =
          "Unlimited prompts per day across Normal and Agent modes, billed monthly through Paddle.com. Online checkout is launching soon—email us anytime for launch updates or questions.";
      }
      if (modalPlanLabel) modalPlanLabel.textContent = "Unlimited prompts · Monthly";
      if (modalPlanPrice) modalPlanPrice.textContent = "$2.00 USD / mo";
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    const firstBtn = modal.querySelector("a, button");
    if (firstBtn) firstBtn.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  openTriggers.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(btn.getAttribute("data-plan") || "pro");
    });
  });

  closeTriggers.forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && modal.classList.contains("is-open")) closeModal();
      if (lightbox && lightbox.classList.contains("is-open")) closeLightbox();
    }
  });

  // Screenshot lightbox
  const lightbox = document.getElementById("shot-lightbox");
  const lightboxImg = document.getElementById("shot-lightbox-img");
  const lightboxCaption = document.getElementById("shot-lightbox-caption");
  const shotTriggers = document.querySelectorAll("[data-shot-src]");
  const lightboxClosers = document.querySelectorAll("[data-close-lightbox]");
  let lastShotFocus = null;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lastShotFocus && typeof lastShotFocus.focus === "function") {
      lastShotFocus.focus();
    }
  };

  shotTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lastShotFocus = btn;
      lightboxImg.src = btn.getAttribute("data-shot-src") || "";
      lightboxImg.alt = btn.getAttribute("data-shot-alt") || "Flow AutoGen screenshot";
      if (lightboxCaption) {
        lightboxCaption.textContent = btn.getAttribute("data-shot-caption") || "";
      }
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      const closeBtn = lightbox.querySelector("button");
      if (closeBtn) closeBtn.focus();
    });
  });

  lightboxClosers.forEach((btn) => btn.addEventListener("click", closeLightbox));

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
})();
