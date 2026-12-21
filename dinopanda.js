/**
 * DinoPanda Portfolio — Vanilla JS
 * Cấu hình nhanh các đường dẫn liên hệ tại CONTACT_CONFIG bên dưới.
 */

(function () {
  'use strict';

  const CONTACT_CONFIG = {
    tiktokProfileUrl: 'https://www.tiktok.com/@dinopanda_placeholder',
    zaloUrl: 'https://zalo.me/0000000000',
    emailAddress: 'booking@dinopanda.example.com'
  };

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navLinks = document.querySelectorAll('.primary-nav a');

  function setMenuState(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
    primaryNav.classList.toggle('is-open', isOpen);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      const isCurrentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuState(!isCurrentlyOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuState(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Project Card Click & Keyboard Navigation (Open TikTok Link)
     ------------------------------------------------------------------------ */
  const projectCards = document.querySelectorAll('.project-card[data-tiktok-url]');

  projectCards.forEach(function (card) {
    const url = card.getAttribute('data-tiktok-url');
    if (!url) return;

    card.addEventListener('click', function (event) {
      // Tránh mở trùng tab nếu người dùng bấm trực tiếp vào thẻ <a> bên trong
      if (event.target.closest('a')) return;
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Pricing Card Interaction & Conversion Flow to Contact
     ------------------------------------------------------------------------ */
  const bookingButtons = document.querySelectorAll('.booking-trigger');
  const pricingCards = document.querySelectorAll('.pricing-card, .bundle-card');
  const selectedBanner = document.getElementById('selectedPackageBanner');
  const selectedNameEl = document.getElementById('selectedPackageName');
  const clearPackageBtn = document.getElementById('clearPackageBtn');
  const ctaEmail = document.getElementById('ctaEmail');
  const contactHero = document.getElementById('hero');
  const contactSection = document.getElementById('contact');

  function updateEmailHref(packageName) {
    if (!ctaEmail) return;
    const subject = packageName
      ? 'Booking DinoPanda - ' + packageName
      : 'Booking Review DinoPanda';
    const body = packageName
      ? 'Chào DinoPanda,\nMình muốn tư vấn booking gói: ' + packageName + '\nTên quán:\nĐịa chỉ:'
      : 'Chào DinoPanda,\nMình muốn tư vấn booking video review cho quán.';

    ctaEmail.setAttribute(
      'href',
      'mailto:' +
        CONTACT_CONFIG.emailAddress +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body)
    );
  }

  bookingButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const packageName = button.getAttribute('data-package-name') || '';

      pricingCards.forEach(function (card) {
        card.classList.remove('is-selected');
      });

      const parentCard = button.closest('.pricing-card, .bundle-card');
      if (parentCard) {
        parentCard.classList.add('is-selected');
      }

      if (selectedBanner && selectedNameEl && packageName) {
        selectedNameEl.textContent = packageName;
        selectedBanner.hidden = false;
      }

      updateEmailHref(packageName);

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if (clearPackageBtn && selectedBanner) {
    clearPackageBtn.addEventListener('click', function () {
      selectedBanner.hidden = true;
      pricingCards.forEach(function (card) {
        card.classList.remove('is-selected');
      });
      updateEmailHref('');
    });
  }

  /* ------------------------------------------------------------------------
     4. Hide Mobile Sticky CTA When Contact Section is Visible
     ------------------------------------------------------------------------ */
  const mobileStickyCta = document.getElementById('mobileStickyCta');

  if (mobileStickyCta && contactSection && contactHero && 'IntersectionObserver' in window) {
    const stickyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          mobileStickyCta.classList.toggle('is-hidden', entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    stickyObserver.observe(contactSection);
    stickyObserver.observe(contactHero);
  }

  /* ------------------------------------------------------------------------
     5. Subtle Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     6. Image Fallback Handler (SVG Placeholder if URL fails)
     ------------------------------------------------------------------------ */
  function buildFallbackSvg(label) {
    const safeLabel = (label || 'DinoPanda').replace(/[<>&"']/g, '');
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">' +
      '<rect width="600" height="800" fill="#EAEAEA"/>' +
      '<rect x="220" y="310" width="160" height="160" rx="24" fill="#FFB800"/>' +
      '<text x="300" y="405" text-anchor="middle" font-family="sans-serif" font-size="36" font-weight="700" fill="#222222">DP</text>' +
      '<text x="300" y="520" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="600" fill="#555555">' +
      safeLabel +
      '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  const allImages = document.querySelectorAll('img');
  allImages.forEach(function (img) {
    img.addEventListener('error', function () {
      if (img.dataset.fallbackApplied === 'true') return;
      img.dataset.fallbackApplied = 'true';
      const label = img.getAttribute('data-fallback-label') || img.alt || 'DinoPanda';
      img.src = buildFallbackSvg(label);
    });
  });

  /* ------------------------------------------------------------------------
     7. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();



document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".project-tab");
  const projects = document.querySelectorAll(".project-card");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;

      // Cập nhật trạng thái tab
      tabs.forEach(item => {
        const isActive = item === tab;

        item.classList.toggle("active", isActive);
        item.setAttribute("aria-selected", isActive);
      });

      // Lọc dự án
      projects.forEach(project => {
        const category = project.dataset.category;

        const isVisible =
          filter === "all" || category === filter;

        project.hidden = !isVisible;
      });
    });
  });
});



document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".project-tab");
  const projects = Array.from(document.querySelectorAll(".project-card"));
  const moreBtn = document.querySelector("#projectMoreBtn");

  const MAX_VISIBLE = 4;

  let currentFilter = "all";
  let isExpanded = false;

  function updateProjects() {
    // Lấy các dự án thuộc tab đang chọn
    const filteredProjects = projects.filter(project => {
      return currentFilter === "all" ||
        project.dataset.category === currentFilter;
    });

    // Ẩn/hiện dự án
    projects.forEach(project => {
      const index = filteredProjects.indexOf(project);

      const isVisible =
        index !== -1 && (isExpanded || index < MAX_VISIBLE);

      project.hidden = !isVisible;
    });

    // Hiển thị nút khi có hơn 4 dự án
    if (moreBtn) {
      const hasMore = filteredProjects.length > MAX_VISIBLE;

      moreBtn.hidden = !hasMore;
      moreBtn.textContent = isExpanded
        ? "Thu gọn"
        : "Xem thêm dự án";
    }
  }

  // Xử lý chuyển tab
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      currentFilter = tab.dataset.filter;
      isExpanded = false;

      tabs.forEach(item => {
        const isActive = item === tab;

        item.classList.toggle("active", isActive);
        item.setAttribute("aria-selected", String(isActive));
      });

      updateProjects();
    });
  });

  // Xử lý nút xem thêm / thu gọn
  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      isExpanded = !isExpanded;
      updateProjects();
    });
  }

  // Khởi tạo
  updateProjects();
});


document.addEventListener("DOMContentLoaded", () => {
  const modal = document.querySelector("#referenceModal");
  const projectList = document.querySelector("#referenceProjectList");
  const projectSection = document.querySelector("#projects");

  if (!modal || !projectList || !projectSection) return;

  const projectCards = Array.from(
    projectSection.querySelectorAll(".project-card")
  );

  const tabs = modal.querySelectorAll(".reference-tab");

  const groupConfig = {
    video: {
      title: "Video",
      category: "video"
    },
    mix: {
      title: "Carousel mix",
      category: "mix"
    },
    exclusive: {
      title: "Carousel độc quyền",
      category: "exclusive"
    }
  };

  let allowedGroups = [];
  let lastFocusedElement = null;

  function renderProjects(groupKey) {
    const config = groupConfig[groupKey];
    if (!config) return;

    projectList.innerHTML = "";

    const matchingProjects = projectCards.filter(card =>
      card.dataset.category === config.category
    );

    if (matchingProjects.length === 0) {
      projectList.innerHTML = `
        <p class="reference-empty">
          Dự án thuộc danh mục này đang được cập nhật.
        </p>
      `;
      return;
    }

    const grid = document.createElement("div");
    grid.className = "projects-grid";

    matchingProjects.forEach(card => {
      const clone = card.cloneNode(true);

      clone.hidden = false;
      clone.classList.remove("reveal");
      clone.removeAttribute("style");

      grid.appendChild(clone);
    });

    projectList.appendChild(grid);
  }

  function updateTabs() {
    tabs.forEach(tab => {
      const key = tab.dataset.referenceTab;
      const isAllowed = allowedGroups.includes(key);
      const isActive = isAllowed && tab.classList.contains("active");

      tab.hidden = !isAllowed;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
  }

  function openModal(groups) {
    allowedGroups = groups.filter(key => groupConfig[key]);

    if (!allowedGroups.length) return;

    lastFocusedElement = document.activeElement;

    tabs.forEach(tab => {
      const isActive =
        tab.dataset.referenceTab === allowedGroups[0];

      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    updateTabs();
    renderProjects(allowedGroups[0]);

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    modal.querySelector(".reference-modal-close")?.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  // Mở popup từ nút Tham khảo
  document.querySelectorAll(".reference-trigger").forEach(button => {
    button.addEventListener("click", () => {
      const groups = button.dataset.referenceGroups
        .split(",")
        .map(item => item.trim());

      openModal(groups);
    });
  });

  // Chuyển đổi 3 thẻ trong popup
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.referenceTab;

      if (!allowedGroups.includes(key)) return;

      tabs.forEach(item => {
        const isActive = item === tab;

        item.classList.toggle("active", isActive);
        item.setAttribute("aria-selected", String(isActive));
      });

      renderProjects(key);
    });
  });

  // Đóng popup
  modal.querySelectorAll("[data-close-modal]").forEach(element => {
    element.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", event => {
    if (
      event.key === "Escape" &&
      modal.classList.contains("is-open")
    ) {
      closeModal();
    }
  });
});


