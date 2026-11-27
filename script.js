document.documentElement.classList.add("js-enabled");

// 1. Light / Dark Theme Toggle
const themeToggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
htmlElement.setAttribute("data-theme", savedTheme);

if (themeToggleBtn) {
  const themeIcon = themeToggleBtn.querySelector("i");
  const updateIcon = (theme) => {
    if (!themeIcon) return;
    themeIcon.classList.toggle("fa-sun", theme === "dark");
    themeIcon.classList.toggle("fa-moon", theme !== "dark");
  };

  updateIcon(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const newTheme = htmlElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
    updateIcon(newTheme);
  });
}

// 2. Responsive Mobile Menu Toggle
const menuToggleBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggleBtn && navLinks) {
  menuToggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });
}

// 3. Scroll Reveal Animations
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// 4. Direct Contact Form Submission via Web3Forms
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.className = "form-status";
    formStatus.textContent = "Sending message...";
    submitBtn.disabled = true;

    const formData = new FormData(contactForm);
    const json = JSON.stringify(Object.fromEntries(formData));

    try {
      const response = await fetch("https://web3forms.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: json,
      });

      const result = await response.json();

      if (response.status === 200 && result.success) {
        formStatus.classList.add("success");
        formStatus.textContent = "Thank you! Your message has been sent directly to Akash.";
        contactForm.reset();
      } else {
        formStatus.classList.add("error");
        formStatus.textContent = result.message || "Submission failed. Check your Web3Forms Access Key.";
      }
    } catch {
      formStatus.classList.add("error");
      formStatus.textContent = "Network error. Please check your connection and try again.";
    } finally {
      submitBtn.disabled = false;
    }
  });
}
