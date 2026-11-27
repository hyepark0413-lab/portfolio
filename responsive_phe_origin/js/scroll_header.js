document.addEventListener("DOMContentLoaded", function () {

  // ===== 햄버거 메뉴 =====
  const menu = document.querySelector(".hammenu-panel");
  const hamButtons = document.querySelectorAll(".hammenu");
  const closeBtn = document.querySelector(".cross");
  const bottomNav = document.querySelector(".bottomNav");

  function openMenu(e) {
    e.preventDefault();
    menu.classList.add("open");
    bottomNav.classList.add("show");
  }

  function closeMenu() {
    menu.classList.remove("open");
    bottomNav.classList.remove("show");
  }

  hamButtons.forEach(btn => {
    btn.addEventListener("click", openMenu);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeMenu);
  }

  // ===== 서브메뉴 토글 =====
  const mainLinks = document.querySelectorAll(".hammenu-panel .main > a");

  mainLinks.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const main = this.closest(".main");
      const sub = main.querySelector(".sub");
      const plus = main.querySelector(".plus");
      sub.classList.toggle("active");

      if (sub.classList.contains("active")) {
        plus.src = "img/icon_minus_ham.png";
        plus.classList.add("on");
      } else {
        plus.src = "img/icon_plus_ham.png";
        plus.classList.remove("on");
      }
    });
  });

});