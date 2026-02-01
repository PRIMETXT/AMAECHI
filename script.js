window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("splash").style.display = "none";
    document.getElementById("main-content").style.display = "block";
  }, 3000); // 3 seconds
});

/* MOBILE NAV */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.onclick = () => navLinks.classList.toggle("show");

/* DARK MODE */
const toggle = document.getElementById("themeToggle");
toggle.onclick = () => document.body.classList.toggle("dark");

/* TYPING EFFECT */
const text = "Uzochukwu Goodluck";
let i = 0;
function type() {
  if (i < text.length) {
    document.getElementById("typing").textContent += text[i];
    i++;
    setTimeout(type, 100);
  }
}
type();

/* SCROLL ANIMATION */
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add("active");
    }
  });
});

/* CONTACT FORM */
document.getElementById("contactForm").onsubmit = e => {
  e.preventDefault();
  alert("Message sent (demo)");
};
