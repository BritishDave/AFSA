document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("#primary-navigation");
  const currentPage = document.body.dataset.page;

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === currentPage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const filterButtons = document.querySelectorAll("[data-filter]");
  const catCards = document.querySelectorAll(".cat-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");
      const filter = button.dataset.filter;

      catCards.forEach((card) => {
        const match = filter === "todos" || card.dataset.status === filter;
        card.hidden = !match;
      });
    });
  });

  const reportForm = document.querySelector("#report-form");
  const reportSuccess = document.querySelector("#report-success");

  if (reportForm && reportSuccess) {
    reportForm.addEventListener("submit", (event) => {
      event.preventDefault();
      reportForm.hidden = true;
      reportSuccess.hidden = false;
      reportSuccess.focus();
    });
  }

  document.querySelectorAll("form[data-mailto]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent(form.dataset.subject || "Mensaje desde la web");
      const body = encodeURIComponent(
        Array.from(data.entries())
          .map(([key, value]) => `${key}: ${value}`)
          .join("\n")
      );
      window.location.href = `mailto:info@felinasantaana.org?subject=${subject}&body=${body}`;
    });
  });
});
