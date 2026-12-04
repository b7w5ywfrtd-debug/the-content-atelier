// Set this to the studio's preferred inbox before publishing.
const CONTACT_EMAIL = "";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("open");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const hint = document.querySelector("#form-hint");
  if (!CONTACT_EMAIL) {
    hint.textContent = "Add the studio’s email address in script.js to activate this form before publishing.";
    hint.setAttribute("role", "alert");
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website enquiry from ${data.get("name")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nInterested in: ${data.get("interest") || "Not specified"}\n\n${data.get("message")}`
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  hint.textContent = "Your email app is opening with your note ready to send.";
});
