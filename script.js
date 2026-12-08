// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Theme switch (dark mode is the default)
const themeToggle = document.getElementById("themeToggle");
function applyTheme(theme) {
  document.body.classList.toggle("light-mode", theme === "light");
  themeToggle.textContent = theme === "light" ? "🌙" : "☀️";
  themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
}
applyTheme(localStorage.getItem("funmiTheme") || "dark");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
  localStorage.setItem("funmiTheme", nextTheme);
  applyTheme(nextTheme);
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Typing headline
const words = ["Aspiring Software Developer", "Computer Science Student", "Tech Enthusiast", "Creative Learner"];
const typingText = document.getElementById("typingText");
let wordIndex = 0, letterIndex = 0, deleting = false;

function typeEffect() {
  const word = words[wordIndex];
  if (!deleting) {
    letterIndex++;
    typingText.textContent = word.slice(0, letterIndex);
    if (letterIndex === word.length) {
      deleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    letterIndex--;
    typingText.textContent = word.slice(0, letterIndex);
    if (letterIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  setTimeout(typeEffect, deleting ? 45 : 85);
}
typeEffect();

// Reveal sections as they enter the screen
const revealElements = document.querySelectorAll(
  ".section-heading, .about-box, .info-card, .education-card, .skill-card, .project-card, .goals-box, .contact-box"
);
if ("IntersectionObserver" in window) {
  revealElements.forEach(element => element.classList.add("reveal"));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

console.log("Funmilola's portfolio is ready!");


// Contact form: prepares an email in the visitor's email application.
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();

  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(
    "Name: " + name + "\\nEmail: " + email + "\\n\\nMessage:\\n" + message
  );
  window.location.href = "mailto:moyinfunmilola@gmail.com?subject=" + subject + "&body=" + body;
});
