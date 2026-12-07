const $ = (selector) => document.querySelector(selector);
const menuToggle = $("#menuToggle");
const nav = $("#nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("sanjay-portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light");
function updateThemeButton() {
  const light = document.body.classList.contains("light");
  themeToggle.textContent = light ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeButton();
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("sanjay-portfolio-theme", document.body.classList.contains("light") ? "light" : "dark");
  updateThemeButton();
});

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  $("#scrollProgress").style.width = `${progress}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
$("#year").textContent = new Date().getFullYear();

$("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name")).trim();
  const email = String(form.get("email")).trim();
  const message = String(form.get("message")).trim();
  if (!name || !email || !message) return;
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Hi Sanjay,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`);
  // No email address was provided, so the mail app opens with the recipient left blank.
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
  $("#formHint").textContent = "Your email app should open with the message prepared. Add Sanjay's email address as the recipient and send it.";
});
