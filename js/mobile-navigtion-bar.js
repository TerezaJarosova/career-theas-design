/* Výběr tlačítka menu a seznamu */
const btn = document.querySelector(".mobile-menu-toggle");
const menu = document.querySelector("nav ul");
const icon = btn.querySelector("img");

/* „změna obrázku na křížek */
const openMenu = () => {
  menu.classList.add("open");
  menu.style.opacity = '0';
  setTimeout(() => menu.style.opacity = '1', 20);
  icon.src = "img/close-icon.png";
};

/* změna obrázku zpět na hamburger */
const closeMenu = () => {
  menu.style.opacity = '0';
  setTimeout(() => {
    menu.classList.remove("open");
    menu.style.opacity = '';
  }, 500);
  icon.src = "img/burger-icon.png";
};

/* Přepínání menu při kliknutí na tlačítko */
btn.addEventListener("click", () => {
  menu.classList.contains("open") ? closeMenu() : openMenu();
});

/* Reset menu při změně velikosti okna nad breakpoint */
window.addEventListener("resize", () => {
  if (window.innerWidth > 840) {
    menu.classList.remove("open");
    menu.style.opacity = '';
    icon.src = "img/burger-icon.png";
  }
});
