import { getCartCount } from "./sepet.js";

const themeButton = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.documentElement.dataset.theme = "dark";
}

function changeTheme() {
  const currentTheme = document.documentElement.dataset.theme;

  if (currentTheme === "dark") {
    document.documentElement.dataset.theme = "light";
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("theme", "dark");
  }
}

if (themeButton) {
  themeButton.addEventListener("click", changeTheme);
}

const yearElement = document.querySelector("[data-current-year]");

if (yearElement) {
  const currentYear = new Date().getFullYear();
  yearElement.textContent = String(currentYear);
}

function updateCartBadge() {
  const badges = document.querySelectorAll("[data-cart-count]");
  const itemCount = getCartCount();

  for (let index = 0; index < badges.length; index++) {
    badges[index].textContent = String(itemCount);
  }
}

updateCartBadge();
window.addEventListener("storage", updateCartBadge);
