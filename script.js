document.getElementById("year").textContent = new Date().getFullYear();
const form = document.getElementById("contactForm");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = document.getElementById("msg");
  msg.textContent = "Danke! Ohne Backend wurde nichts versendet. Aktiviere später E-Mail/Forms.";
});