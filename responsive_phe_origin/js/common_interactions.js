document.addEventListener("DOMContentLoaded", () => {

  const hero = document.querySelector(".hero");

  const mobileTopHeader = document.querySelector(".top_header-mbtb");
  const mobileScrollHeader = document.querySelector(".scroll_header-mbtb");

  const pcTopHeader = document.querySelector(".headertop");
  const pcScrollHeader = document.querySelector(".gnb");

  const gnbLinks = document.querySelectorAll(".gnb-link");
  const fullmenus = document.querySelectorAll(".fullmenu-wrap");

  function hideAllMenus() {
    fullmenus.forEach((fm) => {
      fm.style.display = "none";
      fm.classList.remove("on");
    });
  }

  function resetSubMenus() {
    fullmenus.forEach((fm) => {
      const subLinks = fm.querySelectorAll(".sub-link");
      const rightLists = fm.querySelectorAll(".product-rightlist");

      subLinks.forEach((link, index) => {
        link.classList.toggle("active", index === 0);
      });

      rightLists.forEach((list, index) => {
        list.style.display = index === 0 ? "flex" : "none";
      });
    });
  }

  function showMenu(category) {
    hideAllMenus();

    const target = document.querySelector(`.fullmenu-wrap[data-category="${category}"]`);

    if (target) {
      target.style.display = "block";
      target.classList.add("on");
    }
  }

  let lastScrollY = window.scrollY;

function changeHeader() {
  if (!hero) return;

  const currentY = window.scrollY;
  const isAfterHero = currentY >= hero.offsetHeight - 10;
  const isScrollDown = currentY > lastScrollY;

  if (isAfterHero) {
    mobileTopHeader?.classList.add("is-hide");
    pcTopHeader?.classList.add("is-hide");

    if (isScrollDown) {
      // 히어로 이후 아래로 스크롤하면 스크롤 헤더 숨김
      mobileScrollHeader?.classList.remove("is-show");
      pcScrollHeader?.classList.remove("on");

      hideAllMenus();
    } else {
      // 히어로 이후 위로 스크롤하면 스크롤 헤더 보임
      mobileScrollHeader?.classList.add("is-show");
      pcScrollHeader?.classList.add("on");
    }
  } else {
    // 히어로 영역 안에서는 기존 상단 헤더
    mobileTopHeader?.classList.remove("is-hide");
    mobileScrollHeader?.classList.remove("is-show");

    pcTopHeader?.classList.remove("is-hide");
    pcScrollHeader?.classList.remove("on");

    hideAllMenus();
    hero.classList.remove("is-leaving");
  }

  lastScrollY = currentY;
}

  gnbLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      const category = this.dataset.menu;

      pcScrollHeader?.classList.add("on");
      showMenu(category);
    });
  });

  document.querySelectorAll(".sub-link").forEach((subLink) => {
    subLink.addEventListener("mouseenter", function () {
      const wrap = this.closest(".fullmenu-wrap");
      const subName = this.dataset.sub;

      if (!wrap || !subName) return;

      wrap.querySelectorAll(".sub-link").forEach((link) => {
        link.classList.remove("active");
      });

      this.classList.add("active");

      wrap.querySelectorAll(".product-rightlist").forEach((list) => {
        list.style.display = list.dataset.sub === subName ? "flex" : "none";
      });
    });
  });

  pcScrollHeader?.addEventListener("mouseleave", () => {
    hideAllMenus();
    resetSubMenus();
  });

  window.addEventListener("scroll", changeHeader);
  window.addEventListener("resize", changeHeader);

  hideAllMenus();
  resetSubMenus();
  changeHeader();

/* ####################검색창 토글##################### */
// PC 검색 토글
const pcSearchBtns = document.querySelectorAll(".headertop .search > a");

pcSearchBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    const searchBox = btn.closest(".search");
    if (!searchBox) return;

    const input = searchBox.querySelector("input");
    if (!input) return;

    searchBox.classList.toggle("is-open");

    if (searchBox.classList.contains("is-open")) {
      input.style.display = "inline-block";
      input.focus();
    } else {
      input.style.display = "none";
      input.value = "";
    }
  });
});


// 모바일/태블릿 검색 오버레이
const mbtbSearchBtns = document.querySelectorAll(".search-open-mbtb, .Subheader-mb .header a .search");
const searchOverlayMbtb = document.querySelector(".search-overlay-mbtb");
const searchInputMbtb = document.querySelector(".search-box-mbtb input");

function isMbtb() {
  return window.innerWidth <= 1919;
}

mbtbSearchBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (!isMbtb()) return;

    e.preventDefault();

    if (!searchOverlayMbtb || !searchInputMbtb) return;

    searchOverlayMbtb.classList.add("is-open");

    setTimeout(() => {
      searchInputMbtb.focus();
    }, 0);
  });
});

searchOverlayMbtb?.addEventListener("click", (e) => {
  if (e.target === searchOverlayMbtb) {
    searchOverlayMbtb.classList.remove("is-open");

    if (searchInputMbtb) {
      searchInputMbtb.value = "";
    }
  }
});

window.addEventListener("resize", () => {
  if (!isMbtb()) {
    searchOverlayMbtb?.classList.remove("is-open");

    if (searchInputMbtb) {
      searchInputMbtb.value = "";
    }
  }
});






  /* ###################### 자동 배너 - 페이드 전환 ########################## */

const banner = document.querySelector(".slide_banner");
const bannerItems = document.querySelectorAll(".slide_banner .autobanner > div");
const prevBtn = document.querySelector(".slide_banner .prev");
const nextBtn = document.querySelector(".slide_banner .next");
const indicators = document.querySelectorAll(".slide_banner .idc a");

let bannerIndex = 0;
let bannerTimer = null;

if (banner && bannerItems.length > 0) {
  const total = bannerItems.length;

  function moveBanner(index) {
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;

    bannerIndex = index;

    bannerItems.forEach((item, i) => {
      item.classList.toggle("banner_on", i === bannerIndex);
    });

    indicators.forEach((idc, i) => {
      idc.classList.toggle("idc_on", i === bannerIndex);
    });
  }

  function stopBannerAuto() {
    if (bannerTimer) {
      clearInterval(bannerTimer);
      bannerTimer = null;
    }
  }

  function startBannerAuto() {
    stopBannerAuto();

    bannerTimer = setInterval(() => {
      moveBanner(bannerIndex + 1);
    }, 3000);
  }

  prevBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    moveBanner(bannerIndex - 1);
    startBannerAuto();
  });

  nextBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    moveBanner(bannerIndex + 1);
    startBannerAuto();
  });

  indicators.forEach((idc, index) => {
    idc.addEventListener("click", (e) => {
      e.preventDefault();
      moveBanner(index);
      startBannerAuto();
    });
  });

  banner.addEventListener("mouseenter", stopBannerAuto);
  banner.addEventListener("mouseleave", startBannerAuto);

  moveBanner(0);
  startBannerAuto();
}



  /* ###################### SIGNATURE ########################## */
const products = [
    {
      title: "Milk Ganache Collection",
      desc: "부드러운 밀크 초콜릿과 크리미한 가나슈가 어우러져 처음 고디바를 즐기는 분에게도 편안하게 다가가는 셀렉션",
      sweetness: 5,
      cacao: 2,
      texture: 3,
      price: "￦29,000",
      href: "Rlist_assort_phe.html",
      pairing: ["Cafe Latte", "Vanilla Tea"],
      gift: ["달콤한 마음을 전하는 데일리 기프트", "Sweet Gift"]
    },
    {
      title: "Dark Chocolate Brownie",
      desc: "초콜릿 본연 진한 맛을 느낄 수 있는 클래식 브라우니와 피칸이 듬뿍 가미되어 고소함까지 더해진 피칸 브라우니 세트",
      sweetness: 3,
      cacao: 4,
      texture: 4,
      price: "￦34,000",
      href: "Rpro_brownie_phe.html",
      pairing: ["Cabernet Sauvignon", "Americano"],
      gift: ["다양한 자리에 어울리는 홈 디저트", "Family Gift"]
    },
    {
      title: "Deep Cacao Truffle Box",
      desc: "묵직한 카카오 풍미와 은은한 쌉싸름함이 길게 남아 깊은 초콜릿 취향을 만족시키는 트러플 셀렉션",
      sweetness: 2,
      cacao: 5,
      texture: 4,
      price: "￦42,000",
      href: "Rlist_truffle_phe.html",
      pairing: ["Espresso", "Black Tea"],
      gift: ["진한 취향을 아는 사람을 위한 선물", "Premium Gift"]
    },
    {
      title: "Intense Dark Chocolate",
      desc: "고함량 다크 초콜릿의 선명한 카카오 향과 깊은 여운이 와인 페어링에 어울리는 고급스러운 다크 셀렉션",
      sweetness: 1,
      cacao: 5,
      texture: 3,
      price: "￦46,000",
      href: "Rlist_tablet_phe.html",
      pairing: ["Merlot", "Red Wine"],
      gift: ["특별한 저녁과 함께하는 무드 기프트", "Wine Pairing Gift"]
    }
  ];

  const tabItems = document.querySelectorAll(".selection .tab > div");
  const imageItems = document.querySelectorAll(".image_tab > div");

  const productTitle = document.querySelector(".recom_txt h2");
  const productDesc = document.querySelector(".recom_txt p");

  const tasteRows = document.querySelectorAll(".taste > div");

  const pairingTexts = document.querySelectorAll(".recom_box > div:first-child p");
  const giftTexts = document.querySelectorAll(".recom_box > div:last-child p");

  const priceText = document.querySelector(".button_line p");
  const detailLink = document.querySelector(".button_line .view");

  function setTaste(rowIndex, activeCount) {
    const tasteBars = tasteRows[rowIndex].querySelectorAll("span");

    tasteBars.forEach((bar, index) => {
      if (index < activeCount) {
        bar.classList.add("active");
      } else {
        bar.classList.remove("active");
      }
    });
  }

  function changeProduct(index) {
    const product = products[index];

    tabItems.forEach((tab) => {
      tab.classList.remove("active");
    });

    imageItems.forEach((image) => {
      image.classList.remove("active");
    });

    tabItems[index].classList.add("active");
    imageItems[index].classList.add("active");

    productTitle.textContent = product.title;
    productDesc.textContent = product.desc;

    setTaste(0, product.sweetness);
    setTaste(1, product.cacao);
    setTaste(2, product.texture);

    pairingTexts[0].textContent = product.pairing[0];
    pairingTexts[1].textContent = product.pairing[1];

    giftTexts[0].textContent = product.gift[0];
    giftTexts[1].textContent = product.gift[1];

    priceText.textContent = product.price;
    if (detailLink) {
      detailLink.href = product.href;
      detailLink.textContent = product.href.startsWith("Rpro_") ? "View Detail" : "View Collection";
    }
  }

  tabItems.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      changeProduct(index);
    });
  });

  if (tabItems[1] && imageItems[1] && productTitle && productDesc && priceText && tasteRows.length >= 3 && pairingTexts.length >= 2 && giftTexts.length >= 2) changeProduct(1);
 



/* ####################푸터 토글##################### */
const footerTitles = document.querySelectorAll("footer .Ftitle > a");

  footerTitles.forEach((title) => {
    title.addEventListener("click", (e) => {
      e.preventDefault();

      const currentTitle = title.parentElement;
      const currentSub = currentTitle.querySelector(".Fsub");
      const currentIcon = title.querySelector("img");

      const isOpen = currentTitle.classList.contains("is-open");

      currentTitle.classList.toggle("is-open");
      currentSub.style.display = isOpen ? "none" : "block";

      if (currentIcon) {
        currentIcon.src = isOpen
          ? currentIcon.src.replace("minus", "plus")
          : currentIcon.src.replace("plus", "minus");
      }
    });
  });

});
