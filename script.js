// LOADER
window.addEventListener("load", () =>
  setTimeout(
    () => document.getElementById("loader").classList.add("hidden"),
    1800,
  ),
);

// CURSOR
const cursor = document.getElementById("cursor"),
  ring = document.getElementById("cursor-ring");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
});
(function tick() {
  cursor.style.left = mx + "px";
  cursor.style.top = my + "px";
  rx += (mx - rx) * 0.13;
  ry += (my - ry) * 0.13;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(tick);
})();

// NAV
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () =>
  navbar.classList.toggle("scrolled", window.scrollY > 80),
);

// PARTICLES
const pc = document.getElementById("particles");
for (let i = 0; i < 24; i++) {
  const p = document.createElement("div");
  p.className = "particle";
  p.style.cssText = `left:${Math.random() * 100}%;bottom:${Math.random() * 30}%;animation-duration:${9 + Math.random() * 14}s;animation-delay:${Math.random() * 12}s;width:${1 + Math.random() * 2}px;height:${1 + Math.random() * 2}px;`;
  pc.appendChild(p);
}

// REVEAL
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

// ===== MODAL =====
const overlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");

function openModal() {
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

// Open on all .open-modal buttons
document
  .querySelectorAll(".open-modal")
  .forEach((btn) => btn.addEventListener("click", openModal));
modalClose.addEventListener("click", closeModal);
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ===== FORM SUBMIT =====
const WHATSAPP_NUMBER = "254790225063";

document
  .getElementById("commissionForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const btn = document.getElementById("submitBtn");
    const txt = document.getElementById("submitText");
    btn.disabled = true;
    txt.textContent = "Sending...";

    const name = document.getElementById("clientName").value;
    const phone = document.getElementById("clientPhone").value;
    const email = document.getElementById("clientEmail").value;
    const service = document.getElementById("serviceType").value;
    const occasion = document.getElementById("occasion").value;
    const story = document.getElementById("theirStory").value;
    const deadline = document.getElementById("deadline").value;

    // 1. Send via Formspree (email to you)
    try {
      const formData = new FormData(this);
      await fetch(this.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
    } catch (err) {
      console.log("Formspree error", err);
    }

    // 2. Open WhatsApp with pre-filled message
    const waMsg = `Hello Ember & Ink! 🖋️\n\n*New Commission Request*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n*Service:* ${service}\n*Occasion:* ${occasion}\n*Deadline:* ${deadline || "Not specified"}\n\n*Their story:*\n${story}`;
    const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;
    setTimeout(() => window.open(waURL, "_blank"), 600);

    // 3. Show success
    document.getElementById("formFields").style.display = "none";
    document.getElementById("formSuccess").classList.add("show");
  });
