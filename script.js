// ===== Scroll to Top Button =====
let scrollTopBtn = document.getElementById("scrollTopBtn");

window.onscroll = function() { scrollFunction() };

function scrollFunction() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
}

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Active Link Highlight on Scroll =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav .right a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// ===== Form Validation =====
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill out all fields before sending!");
    return;
  }

  if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
    alert("Please enter a valid email address!");
    return;
  }

  alert("✅ Message sent successfully!");
  form.reset();
});

// ===== Dark/Light Mode Toggle =====
const toggleButton = document.createElement("button");
toggleButton.textContent = "🌙";
toggleButton.style.position = "fixed";
toggleButton.style.left = "30px";
toggleButton.style.bottom = "30px";
toggleButton.style.backgroundColor = "#8fe2f3";
toggleButton.style.border = "none";
toggleButton.style.borderRadius = "50%";
toggleButton.style.width = "45px";
toggleButton.style.height = "45px";
toggleButton.style.cursor = "pointer";
toggleButton.style.fontSize = "20px";
toggleButton.style.boxShadow = "0 5px 10px rgba(0,0,0,0.3)";
document.body.appendChild(toggleButton);

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  toggleButton.textContent = document.body.classList.contains("light-mode") ? "☀️" : "🌙";
});

// ===== Scroll Reveal Animation =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show");
    }
  });
}, { threshold: 0.2 });

const hiddenElements = document.querySelectorAll(".hidden");
hiddenElements.forEach(el => observer.observe(el));