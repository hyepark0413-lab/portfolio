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

  // ===== PC 헤더 =====
  const headertop = document.querySelector(".gnb-list-wrap");
  const gnb = document.querySelector(".gnb");
  const gnbLinks = document.querySelectorAll(".gnb-link");
  const fullmenus = document.querySelectorAll(".fullmenu-wrap");

  if (gnb) {

    fullmenus.forEach(fm => {
      fm.removeAttribute("style");
      fm.style.display = "none";
    });

    function hideAllMenus() {
      fullmenus.forEach(fm => fm.style.display = "none");
    }

    function closeGnb() {
      hideAllMenus();

      fullmenus.forEach(fm => {
        const subLinks = fm.querySelectorAll(".sub-link");
        subLinks.forEach((l, i) => {
          l.classList.toggle("active", i === 0);
        });
        const rightLists = fm.querySelectorAll(".product-rightlist");
        rightLists.forEach((list, i) => {
          list.style.display = i === 0 ? "flex" : "none";
        });
      });
    }

    function showMenu(category) {
      hideAllMenus();
      const target = document.querySelector(`.fullmenu-wrap[data-category="${category}"]`);
      if (target) target.style.display = "block";
    }

    // gnb-link 호버 → 해당 풀메뉴 등장
    gnbLinks.forEach(link => {
      link.addEventListener("mouseenter", function() {
        const category = this.dataset.menu;
        showMenu(category);
      });
    });

    // 왼쪽 탭 호버 → 오른쪽 리스트 전환
    document.querySelectorAll(".sub-link").forEach(subLink => {
      subLink.addEventListener("mouseenter", function() {
        const wrap = this.closest(".fullmenu-wrap");
        const subName = this.dataset.sub;

        wrap.querySelectorAll(".sub-link").forEach(l => l.classList.remove("active"));
        this.classList.add("active");

        wrap.querySelectorAll(".product-rightlist").forEach(list => {
          list.style.display = list.dataset.sub === subName ? "flex" : "none";
        });
      });
    });

    // gnb-list-wrap에서 마우스 나가면 닫기
    if (headertop) {
      headertop.addEventListener("mouseleave", function(e) {
        if (gnb.contains(e.relatedTarget)) return;
        closeGnb();
      });
    }

    // gnb에서 마우스 나가면 닫기
    gnb.addEventListener("mouseleave", function(e) {
      if (headertop && headertop.contains(e.relatedTarget)) return;
      closeGnb();
    });
  }

});