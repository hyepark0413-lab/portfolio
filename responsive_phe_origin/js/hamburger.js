document.addEventListener("DOMContentLoaded", function () {

  const menu = document.querySelector(".hammenu-panel");
  const hamButtons = document.querySelectorAll(".hammenu");
  const closeBtn = document.querySelector(".cross");

  function openMenu(e) {
    e.preventDefault();
    menu.classList.add("open");
    bottomNav.classList.remove("show"); //
  }

  function closeMenu() {
    menu.classList.remove("open");
  }

  hamButtons.forEach(btn => {
    btn.addEventListener("click", openMenu);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeMenu);
  }

});