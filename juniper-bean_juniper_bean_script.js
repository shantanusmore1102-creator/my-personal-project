// JUNIPER & BEAN - WEBSITE JAVASCRIPT
// 1. Keep the copyright year up to date.
const yearElement = document.querySelector("[data-current-year]");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// 2. Highlight the navigation link for the page being viewed.
const currentPage = window.location.pathname.split("/").pop() || "index.html";
const navigationLinks = document.querySelectorAll("nav a");
navigationLinks.forEach((link) => {
  const linkPage = link.getAttribute("href").split("#")[0];
  if (linkPage === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

// 3. Give menu cards a small accessible interaction.
// Cards can use the class "menu-card" in the HTML.
const menuCards = document.querySelectorAll(".menu-card");
menuCards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("selected");
  });
});
