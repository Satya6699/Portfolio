(function () {
  const root = document.documentElement;
  const toggleButton = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }

  function syncThemeButton() {
    if (!toggleButton) return;
    const isLight = root.dataset.theme === "light";
    toggleButton.textContent = isLight ? "Dark" : "Light";
    toggleButton.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    toggleButton.title = isLight ? "Switch to dark theme" : "Switch to light theme";
  }

  if (toggleButton) {
    syncThemeButton();
    toggleButton.addEventListener("click", function () {
      const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = nextTheme;
      localStorage.setItem("theme", nextTheme);
      syncThemeButton();
    });
  }

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const name = formData.get("name") || "";
      const email = formData.get("email") || "";
      const message = formData.get("message") || "";
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      window.location.href = `mailto:satyapantham6699@gmail.com?subject=Portfolio%20Contact&body=${encodeURIComponent(body)}`;
    });
  }
})();
