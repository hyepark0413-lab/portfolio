document.addEventListener("DOMContentLoaded", () => {
  const IMG_BASE = "img/";
  const SHOW_COUNT = 8;

  let defaultProducts = [
    { img: "product_list01.jpg", name: "까레 밀크 초콜릿", price: 20000 },
    { img: "product_list02.jpg", name: "까레 다크 초콜릿 50% 16개입", price: 26000 },
    { img: "760032-represent.jpg", name: "프레스티지 비스킷 컬렉션 32개입", price: 57000, href: "Rpro_biscuit_phe.html?pack=32" },
    { img: "product_list04.jpg", name: "까레 다크 초콜릿", price: 35000 },
    { img: "product_list05.jpg", name: "까레 어쏘트먼트 16개입", price: 42000 },
    { img: "product_list06.jpg", name: "까레 어쏘트먼트 밀크 & 다크 24개입", price: 49000 },
    { img: "product_list07.jpg", name: "까레 다크 초콜릿 9개입", price: 52000 },
    { img: "assort_list01.jpg", name: "클래식골드 8개입", price: 32000, href: "Rpro_gold_phe.html" },
    { img: "product_list09.jpg", name: "골드 컬렉션 12개입", price: 69000 },
    { img: "product_list10.jpg", name: "지 큐브 어쏘트먼트 12개입", price: 75000 },
    { img: "product_list11.jpg", name: "다크 초콜릿 가나슈", price: 82000 },
    { img: "product_list12.jpg", name: "밀크 초콜릿 프랄린", price: 89000 },
    { img: "product_list13.jpg", name: "헤이즐넛 초콜릿 돔", price: 23000 },
    { img: "product_list14.jpg", name: "솔티드 카라멜 초콜릿", price: 33000 },
    { img: "product_list15.jpg", name: "화이트 초콜릿 바닐라", price: 43000 },
    { img: "product_list16.jpg", name: "크리스피 헤이즐넛 비스킷", price: 53000 },
    { img: "product_list17.jpg", name: "카라멜 밀크 트러플", price: 63000 },
    { img: "product_list18.jpg", name: "라즈베리 다크 초콜릿", price: 73000 },
    { img: "product_list19.jpg", name: "시즌 한정 다크 셀렉션", price: 83000 },
    { img: "product_list20.jpg", name: "비즈니스 기프트 컬렉션", price: 93000 }
  ];

  const filteredProducts = [
    { img: "assort_list01.jpg", name: "클래식골드 8개입", price: 32000, href: "Rpro_gold_phe.html" },
    { img: "assort_list02.jpg", name: "어쏘트먼트 초콜릿 박스 12개입", price: 24000 },
    { img: "tablet_list01.jpg", name: "다크 초콜릿 태블릿", price: 10000 },
    { img: "tablet_list02.jpg", name: "밀크 초콜릿 태블릿", price: 12000 },
    { img: "truffle_list01.jpg", name: "다크 초콜릿 트러플", price: 27000 },
    { img: "cube_list01.jpg", name: "지 큐브 밀크 초콜릿", price: 15000 },
    { img: "biscuit_list01.jpg", name: "밀크 초콜릿 비스킷", price: 12000 },
    { img: "pearl_list01.jpg", name: "펄 밀크 초콜릿", price: 13000, href: "Rpro_pearl_phe.html" },
    { img: "cube_list02.jpg", name: "지 큐브 다크 초콜릿", price: 17000 },
    { img: "biscuit_list02.jpg", name: "다크 초콜릿 비스킷", price: 14000 },
    { img: "pearl_list02.jpg", name: "펄 다크 초콜릿", price: 15000 },
    { img: "truffle_list02.jpg", name: "밀크 초콜릿 트러플", price: 31000 },
    { img: "tablet_list03.jpg", name: "화이트 초콜릿 태블릿", price: 14000 },
    { img: "assort_list03.jpg", name: "골드 어쏘트먼트 박스", price: 32000 },
    { img: "cube_list03.jpg", name: "지 큐브 헤이즐넛", price: 19000 },
    { img: "biscuit_list03.jpg", name: "헤이즐넛 초콜릿 비스킷", price: 18000 }
  ];

  const filterBox = document.querySelector(".filter_box");
  const openBtns = document.querySelectorAll(".filter .filter_icon");
  const closeBtn = document.querySelector(".filter_box .cross");
  const resetBtn = document.querySelector(".filter_box .reset");
  const resultBtn = document.querySelector(".ftBtn");

  const productList = [...document.querySelectorAll(".product_list")]
    .find((list) => list.querySelectorAll("ul > li").length > 0);

  if (!filterBox || !productList) return;

  const productCards = [...productList.querySelectorAll("ul > li")];
  const emptyMessage = productList.querySelector(".empty-products");
  const moreBtn = productList.querySelector(":scope > .Lbtn");
  const isAllProducts = location.pathname.endsWith("/Rlist_all_phe.html");

  if (!isAllProducts) {
    defaultProducts = productCards.map(card => ({
      img: card.querySelector("img").getAttribute("src").replace(/^img\//, ""),
      name: card.querySelector(".Ltitle").textContent.trim(),
      price: Number(card.querySelector(".Lprice").textContent.replace(/[^0-9]/g, "")),
      href: card.querySelector("a").getAttribute("href"),
      category: card.dataset.category
    }));
  }

  const filterOptions = document.querySelectorAll(
    ".ft_flavor li, .ft_texture li, .ft_quantity li, .ft_gift li, .ft_type li"
  );

  const minRange = document.querySelector("#minRange");
  const maxRange = document.querySelector("#maxRange");
  const minText = document.querySelector(".price_value .min");
  const maxText = document.querySelector(".price_value .max");
  const rangeSelected = document.querySelector(".range_selected");

  let currentProducts = defaultProducts;
  let visibleCount = SHOW_COUNT;

  const overlay = document.createElement("div");
  overlay.className = "filter_overlay";
  document.body.appendChild(overlay);

  function isPc() {
    return window.matchMedia("(min-width: 1024px)").matches;
  }

  function formatWon(value) {
    return `￦${Number(value).toLocaleString("ko-KR")}`;
  }

  function openFilter() {
  filterBox.classList.add("active");
  overlay.classList.add("active");

  if (isPc()) {
    document.body.classList.add("filter-open");
  }
}

  function closeFilter() {
    filterBox.classList.remove("active");
    overlay.classList.remove("active");
    document.body.classList.remove("filter-open");
  }

  function updateRange() {
    if (!minRange || !maxRange || !minText || !maxText || !rangeSelected) return;

    let minValue = Number(minRange.value);
    let maxValue = Number(maxRange.value);

    if (minValue > maxValue - 1000) {
      minValue = maxValue - 1000;
      minRange.value = minValue;
    }

    if (maxValue < minValue + 1000) {
      maxValue = minValue + 1000;
      maxRange.value = maxValue;
    }

    const maxLimit = Number(maxRange.max);
    const minPercent = (minValue / maxLimit) * 100;
    const maxPercent = (maxValue / maxLimit) * 100;

    minText.textContent = formatWon(minValue);
    maxText.textContent = formatWon(maxValue);

    rangeSelected.style.left = `${minPercent}%`;
    rangeSelected.style.right = `${100 - maxPercent}%`;
  }

  function setCard(card, product) {
    const img = card.querySelector("img");
    const title = card.querySelector(".Ltitle");
    const price = card.querySelector(".Lprice");
    const link = card.querySelector("a");
    if (link) {
      if (product.href) link.setAttribute("href", product.href);
      else link.removeAttribute("href");
    }

    if (img) {
      img.src = IMG_BASE + product.img;
      img.alt = product.name;
    }

    if (title) {
      title.textContent = product.name;
    }

    if (price) {
      price.textContent = `ADD | ${formatWon(product.price)}`;
    }
  }

  function renderProducts(list) {
    if (emptyMessage) emptyMessage.hidden = list.length !== 0;
    productCards.forEach((card, index) => {
      const product = list[index];

      if (product && index < visibleCount) {
        setCard(card, product);
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });

    if (moreBtn) {
      moreBtn.style.display =
        visibleCount < Math.min(list.length, productCards.length)
          ? "block"
          : "none";
    }
  }

  function getOptionGroup(item) {
    if (item.closest(".occasion")) return item.closest(".occasion");
    if (item.closest(".recipient")) return item.closest(".recipient");
    return item.closest(".ft_flavor, .ft_texture, .ft_quantity, .ft_gift, .ft_type");
  }

  function resetFilter() {
    filterOptions.forEach((item) => {
      item.classList.remove("active");
      item.querySelector("button[aria-pressed]")?.setAttribute("aria-pressed", "false");
    });

    if (minRange && maxRange) {
      minRange.value = 10000;
      maxRange.value = 50000;
    }

    visibleCount = SHOW_COUNT;
    currentProducts = defaultProducts;

    updateRange();
    renderProducts(currentProducts);
  }

  openBtns.forEach((btn) => {
    btn.addEventListener("click", openFilter);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeFilter);
  }

  overlay.addEventListener("click", closeFilter);

  if (resetBtn) {
    resetBtn.addEventListener("click", resetFilter);
  }

  filterOptions.forEach((item) => {
    item.addEventListener("click", () => {
      const group = getOptionGroup(item);
      const wasActive = item.classList.contains("active");

      if (group) {
        group.querySelectorAll("li").forEach((li) => {
          li.classList.remove("active");
          li.querySelector("button[aria-pressed]")?.setAttribute("aria-pressed", "false");
        });
      }

      if (!wasActive) {
        item.classList.add("active");
        item.querySelector("button[aria-pressed]")?.setAttribute("aria-pressed", "true");
      }
    });
  });

  if (minRange) minRange.addEventListener("input", updateRange);
  if (maxRange) maxRange.addEventListener("input", updateRange);

  if (resultBtn) {
    resultBtn.addEventListener("click", () => {
      visibleCount = SHOW_COUNT;
      const minPrice = Number(minRange?.value || 0);
      const maxPrice = Number(maxRange?.value || Infinity);
      const category = filterBox.querySelector("[data-dessert-category].active")?.dataset.dessertCategory;
      currentProducts = isAllProducts
        ? filteredProducts
        : defaultProducts.filter(product => product.price >= minPrice && product.price <= maxPrice
          && (!category || product.category === category));
      renderProducts(currentProducts);
      closeFilter();
    });
  }

  if (moreBtn) {
    moreBtn.addEventListener("click", (e) => {
      e.preventDefault();
      visibleCount += SHOW_COUNT;
      renderProducts(currentProducts);
    });
  }

  updateRange();
  renderProducts(currentProducts);
});
