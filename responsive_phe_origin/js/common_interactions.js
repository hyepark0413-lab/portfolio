document.addEventListener("DOMContentLoaded", () => {

  const hero = document.querySelector(".hero");

  const mobileTopHeader = document.querySelector(".top_header-mbtb");
  const mobileScrollHeader = document.querySelector(".scroll_header-mbtb");

  const pcTopHeader = document.querySelector(".headertop");
  const pcScrollHeader = document.querySelector(".gnb");

  const gnbLinks = document.querySelectorAll(".gnb-link");
  const fullmenus = document.querySelectorAll(".fullmenu-wrap");
  const hasDestination = panel => [...panel.querySelectorAll("a[href]")]
    .some(link => !["", "#"].includes(link.getAttribute("href").trim()));

  // PC 메뉴 패널 닫기
  function hideAllMenus() {
    fullmenus.forEach((fm) => {
      fm.style.display = "none";
      fm.classList.remove("on");
    });
  }

  // PC 하위 메뉴 초기 상태
  function resetSubMenus() {
    fullmenus.forEach((fm) => {
      const subLinks = fm.querySelectorAll(".sub-link");
      const panels = fm.querySelectorAll(".product-menu-panel[data-sub]");

      const firstPanel = [...panels].find(hasDestination);
      subLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.sub === firstPanel?.dataset.sub);
      });

      panels.forEach(panel => {
        panel.hidden = panel !== firstPanel;
      });
    });
  }

  // PC 분류에 해당하는 메뉴 표시
  function showMenu(category) {
    hideAllMenus();

    const target = document.querySelector(`.fullmenu-wrap[data-category="${category}"]`);

    if (target && [...target.querySelectorAll(".product-menu-panel")].some(hasDestination)) {
      target.style.display = "block";
      target.classList.add("on");
    }
  }

  let lastScrollY = window.scrollY;
  let isScrollUp = lastScrollY > 0;

  // 스크롤 위치에 따라 헤더 전환
  function changeHeader() {
    if (!hero) return;

    const currentY = window.scrollY;
    if (currentY !== lastScrollY) isScrollUp = currentY < lastScrollY;

    const isAfterHero = currentY >= hero.offsetHeight - 10;
    const showScrollHeader = currentY > 0 && isScrollUp;
    const hideTopHeader = isAfterHero || showScrollHeader;

    mobileTopHeader?.classList.toggle("is-hide", hideTopHeader);
    pcTopHeader?.classList.toggle("is-hide", hideTopHeader);
    mobileScrollHeader?.classList.toggle("is-show", showScrollHeader);
    pcScrollHeader?.classList.toggle("on", showScrollHeader);

    if (!showScrollHeader) hideAllMenus();
    if (!isAfterHero) hero.classList.remove("is-leaving");

    lastScrollY = currentY;
  }

  gnbLinks.forEach((link) => {
    const menu = [...fullmenus].find(item => item.dataset.category === link.dataset.menu);
    if (menu && ![...menu.querySelectorAll(".product-menu-panel")].some(hasDestination)) {
      link.setAttribute("aria-disabled", "true");
      link.addEventListener("click", event => event.preventDefault());
    }
    link.addEventListener("mouseenter", function () {
      const category = this.dataset.menu;

      pcScrollHeader?.classList.add("on");
      showMenu(category);
    });
  });

  document.querySelectorAll(".sub-link").forEach((subLink) => {
    const wrap = subLink.closest(".fullmenu-wrap");
    const panels = [...(wrap?.querySelectorAll(".product-menu-panel[data-sub]") || [])];
    const activePanel = panels.find(panel => panel.dataset.sub === subLink.dataset.sub && hasDestination(panel));
    if (!activePanel && subLink.getAttribute("href") === "#") {
      subLink.setAttribute("aria-disabled", "true");
      subLink.addEventListener("click", event => event.preventDefault());
    }
    subLink.addEventListener("mouseenter", function () {
      if (!activePanel) return;

      wrap.querySelectorAll(".sub-link").forEach((link) => {
        link.classList.remove("active");
      });

      this.classList.add("active");

      panels.forEach(panel => {
        panel.hidden = panel !== activePanel;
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

/* 상품 검색: 목록의 검색 결과로 이동 */
function submitProductSearch(input) {
  const query = input.value.trim();
  if (!query) {
    input.focus();
    return;
  }
  location.href = "Rlist_all_phe.html?" + new URLSearchParams({ q: query });
}

// 검색창 키보드 제출 연결
function bindSearchInput(input) {
  input.setAttribute("aria-label", "상품 검색");
  input.addEventListener("keydown", event => {
    if (event.key !== "Enter" || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    submitProductSearch(input);
  });
}

document.querySelectorAll(".headertop .search > a").forEach(button => {
  const box = button.closest(".search");
  const input = box?.querySelector("input");
  if (!input) return;
  bindSearchInput(input);
  button.setAttribute("aria-expanded", "false");
  function close() {
    box.classList.remove("is-open");
    input.style.display = "none";
    button.setAttribute("aria-expanded", "false");
  }
  button.addEventListener("click", event => {
    event.preventDefault();
    if (box.classList.contains("is-open")) {
      if (input.value.trim()) submitProductSearch(input);
      else close();
      return;
    }
    box.classList.add("is-open");
    input.style.display = "inline-block";
    button.setAttribute("aria-expanded", "true");
    input.focus();
  });
  input.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    close();
    button.focus();
  });
});

// 모바일·태블릿 검색창
const searchOverlay = document.querySelector(".search-overlay-mbtb");
const searchBox = searchOverlay?.querySelector(".search-box-mbtb");
const searchInput = searchBox?.querySelector("input");
if (searchInput) {
  bindSearchInput(searchInput);
  const searchTriggers = [...document.querySelectorAll(".search-open-mbtb, .Subheader-mb .header a:has(.search)")];
  let searchTrigger;
  searchOverlay.id ||= "godiva-search";
  searchBox.innerHTML = '<form class="product_search_form"><button type="submit">검색</button><button type="button" class="product_search_close" aria-label="검색 닫기">×</button></form>';
  const form = searchBox.querySelector("form");
  form.prepend(searchInput);
  form.addEventListener("submit", event => {
    event.preventDefault();
    submitProductSearch(searchInput);
  });

  // 검색창 닫기와 포커스 복귀
  function closeSearch(restoreFocus = true) {
    searchOverlay.classList.remove("is-open");
    searchTrigger?.setAttribute("aria-expanded", "false");
    if (restoreFocus) searchTrigger?.focus({ preventScroll: true });
  }

  searchTriggers.forEach(button => {
    button.setAttribute("aria-controls", searchOverlay.id);
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", event => {
      event.preventDefault();
      searchTrigger = button;
      button.setAttribute("aria-expanded", "true");
      searchOverlay.classList.add("is-open");
      searchInput.focus();
    });
  });
  form.querySelector(".product_search_close").addEventListener("click", () => closeSearch());
  searchOverlay.addEventListener("click", event => {
    if (event.target === searchOverlay) closeSearch();
  });
  searchOverlay.addEventListener("keydown", event => {
    if (event.key === "Escape") closeSearch();
  });
  window.addEventListener("resize", () => {
    if (searchOverlay.classList.contains("is-open") && !searchTrigger?.getClientRects().length) closeSearch(false);
  });
}







  /* 자동 배너 - 페이드 전환 */

const banner = document.querySelector(".slide_banner");
const bannerItems = document.querySelectorAll(".slide_banner .autobanner > div");
const prevBtn = document.querySelector(".slide_banner .prev");
const nextBtn = document.querySelector(".slide_banner .next");
const indicators = document.querySelectorAll(".slide_banner .idc a");

let bannerIndex = 0;
let bannerTimer = null;

if (banner && bannerItems.length > 0) {
  const total = bannerItems.length;

  // 슬라이드 배너 전환
  function moveBanner(index) {
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;

    bannerIndex = index;

    bannerItems.forEach((item, i) => {
      const active = i === bannerIndex;
      item.classList.toggle("banner_on", active);
      const link = item.querySelector("a");
      if (link) link.tabIndex = active ? 0 : -1;
    });

    indicators.forEach((idc, i) => {
      idc.classList.toggle("idc_on", i === bannerIndex);
    });
  }

  // 배너 자동 전환 중지
  function stopBannerAuto() {
    if (bannerTimer) {
      clearInterval(bannerTimer);
      bannerTimer = null;
    }
  }

  // 배너 자동 전환 시작
  function startBannerAuto() {
    stopBannerAuto();

    if (banner.contains(document.activeElement)) return;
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
  banner.addEventListener("mouseleave", () => {
    if (!banner.contains(document.activeElement)) startBannerAuto();
  });
  banner.addEventListener("focusin", stopBannerAuto);
  banner.addEventListener("focusout", (event) => {
    if (!banner.contains(event.relatedTarget) && !banner.matches(":hover")) startBannerAuto();
  });

  moveBanner(0);
  startBannerAuto();
}



  /* SIGNATURE */
const products = [
    {
      title: "Milk Ganache Collection",
      desc: "부드러운 밀크 초콜릿과 크리미한 가나슈가 어우러져 처음 고디바를 즐기는 분에게도 편안하게 다가가는 셀렉션",
      sweetness: 5,
      cacao: 2,
      texture: 3,
      price: "￦57,000",
      detailHref: "Rpro_truffle_phe.html?pack=9",
      productsHref: "Rlist_truffle_phe.html",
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
      detailHref: "Rpro_brownie_phe.html",
      productsHref: "Rlist_dessert_brownie_phe.html",
      pairing: ["Cabernet Sauvignon", "Americano"],
      gift: ["다양한 자리에 어울리는 홈 디저트", "Family Gift"]
    },
    {
      title: "Deep Cacao Truffle Box",
      desc: "묵직한 카카오 풍미와 은은한 쌉싸름함이 길게 남아 깊은 초콜릿 취향을 만족시키는 트러플 셀렉션",
      sweetness: 2,
      cacao: 5,
      texture: 4,
      price: "￦40,000",
      detailHref: "Rpro_truffle_phe.html",
      productsHref: "Rlist_truffle_phe.html",
      pairing: ["Espresso", "Black Tea"],
      gift: ["진한 취향을 아는 사람을 위한 선물", "Premium Gift"]
    },
    {
      title: "Intense Dark Chocolate",
      desc: "고함량 다크 초콜릿의 선명한 카카오 향과 깊은 여운이 와인 페어링에 어울리는 고급스러운 다크 셀렉션",
      sweetness: 1,
      cacao: 5,
      texture: 3,
      price: "￦13,000",
      detailHref: "Rpro_cube_phe.html",
      productsHref: "Rlist_cube_phe.html",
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
  const productsLink = document.querySelector(".button_line .products");

  // 시그니처 상품의 맛 정보 표시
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

  // 시그니처 상품 탭에 맞는 내용 표시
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
    if (detailLink) detailLink.href = product.detailHref;
    if (productsLink) productsLink.href = product.productsHref;
  }

  tabItems.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      changeProduct(index);
    });
  });

  if (tabItems[1] && imageItems[1] && productTitle && productDesc && priceText && tasteRows.length >= 3 && pairingTexts.length >= 2 && giftTexts.length >= 2) changeProduct(1);
 



const storeFinder = document.querySelector(".store_finder");
storeFinder?.addEventListener("submit", () => {
  const area = storeFinder.querySelector("#store-search").value.trim();
  storeFinder.elements.query.value = [area, "고디바"].filter(Boolean).join(" ");
});

/* 푸터 토글 */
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
