// Put Nkem's real WhatsApp number here: country code + number, digits only.
// Example: 2348031234567
const WHATSAPP_NUMBER = "2348000000000";

// Mobile menu
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A" && nav.classList.contains("open")) burger.click();
});

// Header shadow once the page scrolls
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Highlight the menu link for the section on screen
const links = [...nav.querySelectorAll("a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => spy.observe(s));

// Gentle reveal as sections scroll into view
const revealTargets = document.querySelectorAll(".card, .why-item, .step, .about-media, .about-copy, .speaking-copy, .gallery, .faq-list, .form");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

// WhatsApp links
document.querySelectorAll(".js-wa").forEach((a) => {
  a.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  a.target = "_blank";
  a.rel = "noopener";
});

// "Ask about this" links pre-select the topic in the form
const topic = document.getElementById("f-topic");
document.querySelectorAll("[data-topic]").forEach((a) => {
  a.addEventListener("click", () => { topic.value = a.dataset.topic; });
});

// Enquiry form: opens WhatsApp with the message filled in
const form = document.getElementById("enquiry");
const errorBox = document.getElementById("form-error");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["f-name", "f-phone", "f-msg"].map((id) => document.getElementById(id));
  const empty = fields.filter((f) => !f.value.trim());
  fields.forEach((f) => f.setAttribute("aria-invalid", String(empty.includes(f))));
  if (empty.length) {
    errorBox.textContent = "Add your name, a phone number and a few lines about your matter, then send again.";
    errorBox.hidden = false;
    empty[0].focus();
    return;
  }
  errorBox.hidden = true;
  const d = Object.fromEntries(new FormData(form));
  const text =
    `Good day. My name is ${d.name.trim()}.\n` +
    `Topic: ${d.topic}\n\n${d.message.trim()}\n\n` +
    `My number: ${d.phone.trim()}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
