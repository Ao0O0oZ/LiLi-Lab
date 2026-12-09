const menuControl = document.querySelector("#menu");
const menu = document.querySelector("#navigation");

function closeMenu() {
  menu.removeAttribute("data-open");
  menuControl.setAttribute("aria-expanded", "false");
}
menuControl.addEventListener("click", () => {
  if (menu.hasAttribute("data-open")) {
    closeMenu();
  } else {
    menu.setAttribute("data-open", "");
    menuControl.setAttribute("aria-expanded", "true");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.hasAttribute("data-open")) {
    closeMenu();
    menuControl.focus();
  }
});
