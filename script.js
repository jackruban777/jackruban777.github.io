/* ---------- 1. Dark / light mode ---------- */
const themeButton = document.getElementById("theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
  if (theme === "dark") {
    root.setAttribute("data-theme", "dark");
  } else {
    root.removeAttribute("data-theme");
  }
  const isDark = theme === "dark";
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", String(isDark));
  try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked: ignore */ }
}

themeButton.addEventListener("click", function () {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

try {
  if (localStorage.getItem("theme") === "dark") setTheme("dark");
} catch (e) { /* ignore */ }

/* ---------- 2. Contact form email check ---------- */
const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const formStatus = document.getElementById("form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(message) {
  emailError.textContent = message;
  emailInput.classList.add("invalid");
  emailInput.setAttribute("aria-invalid", "true");
}

function clearError() {
  emailError.textContent = "";
  emailInput.classList.remove("invalid");
  emailInput.removeAttribute("aria-invalid");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();               // stop the page from reloading
  formStatus.textContent = "";
  const email = emailInput.value.trim();

  if (email === "") {
    showError("Please enter your email address.");
    emailInput.focus();
  } else if (!emailPattern.test(email)) {
    showError("That email looks wrong. Use the format name@example.com.");
    emailInput.focus();
  } else {
    clearError();
    formStatus.textContent = "Thanks! Your email looks good and the form is ready to send.";
    form.reset();
  }
});

emailInput.addEventListener("input", clearError);   // remove error as the user types

/* ---------- 3. Back-to-top button ---------- */
const topButton = document.getElementById("back-to-top");

function toggleTopButton() {
  topButton.classList.toggle("visible", window.scrollY > 300);
}

window.addEventListener("scroll", toggleTopButton);
toggleTopButton();                       // set the correct state on page load

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
