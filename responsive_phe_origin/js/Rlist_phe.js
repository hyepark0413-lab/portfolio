document.addEventListener("DOMContentLoaded", () => {
  const IMG_BASE = "img/";
  const SHOW_COUNT = 8;

  let defaultProducts = [
    { img: "pearl_list01.jpg", name: "펄 밀크 초콜릿", price: 13000, href: "Rpro_pearl_phe.html" },
    { img: "product_list02.jpg", name: "까레 다크 초콜릿 50% 16개입", price: 26000 },
    { img: "760032-represent.jpg", name: "프레스티지 비스킷 컬렉션 32개입", price: 57000, href: "Rpro_biscuit_phe.html?pack=32" },
    { img: "product_list04.jpg", name: "까레 다크 초콜릿", price: 35000 },
    { img: "tablet_list03.jpg", name: "까레 밀크 어쏘트먼트 16개입", price: 35000, href: "Rpro_carre_phe.html" },
    { img: "product_list06.jpg", name: "까레 어쏘트먼트 밀크 & 다크 24개입", price: 49000 },
    { img: "product_list07.jpg", name: "까레 다크 초콜릿 9개입", price: 52000 },
    { img: "assort_list01.jpg", name: "클래식골드 8개입", price: 32000, href: "Rpro_gold_phe.html" },
    { img: "product_list09.jpg", name: "클래식 골드 컬렉션 12개입", price: 42000, href: "Rpro_gold_phe.html?pack=12" },
    { img: "cube_list01.jpg", name: "지큐브 어쏘트먼트 12개입", price: 13000, href: "Rpro_cube_phe.html" },
    { img: "product_list11.jpg", name: "다크 초콜릿 가나슈", price: 82000 },
    { img: "product_list12.jpg", name: "밀크 초콜릿 프랄린", price: 89000 },
    { img: "product_list13.jpg", name: "헤이즐넛 초콜릿 돔", price: 23000 },
    { img: "product_list14.jpg", name: "솔티드 카라멜 초콜릿", price: 33000 },
    { img: "product_list15.jpg", name: "화이트 초콜릿 바닐라", price: 43000 },
    { img: "product_list16.jpg", name: "크리스피 헤이즐넛 비스킷", price: 53000 },
    { img: "product_list17.jpg", name: "카라멜 밀크 트러플", price: 63000 },
    { img: "product_list18.jpg", name: "라즈베리 다크 초콜릿", price: 73000 },
    { img: "product_list19.jpg", name: "시즌 한정 다크 셀렉션", price: 83000 },
    { img: "tablet_list01.jpg", name: "태블릿 밀크 카카오 37%", price: 12000, href: "Rpro_tablet_phe.html" }
  ];

  const extraProducts = [
    { img: "assort_list01.jpg", name: "클래식골드 8개입", price: 32000, href: "Rpro_gold_phe.html" },
    { img: "product_list09.jpg", name: "클래식 골드 컬렉션 12개입", price: 42000, href: "Rpro_gold_phe.html?pack=12" },
    { img: "tablet_list01.jpg", name: "태블릿 밀크 카카오 37%", price: 12000, href: "Rpro_tablet_phe.html" },
    { img: "tablet_list02.jpg", name: "밀크 초콜릿 태블릿", price: 12000 },
    { img: "truffle_list01.jpg", name: "레전데어 트뤼프 12개입", price: 72000, href: "Rpro_truffle_phe.html?pack=12" },
    { img: "cube_list01.jpg", name: "지큐브 어쏘트먼트 12개입", price: 13000, href: "Rpro_cube_phe.html" },
    { img: "biscuit_list01.jpg", name: "밀크 초콜릿 비스킷", price: 12000 },
    { img: "pearl_list01.jpg", name: "펄 밀크 초콜릿", price: 13000, href: "Rpro_pearl_phe.html" },
    { img: "cube_list02.jpg", name: "지 큐브 다크 초콜릿", price: 17000 },
    { img: "biscuit_list02.jpg", name: "다크 초콜릿 비스킷", price: 14000 },
    { img: "pearl_list02.jpg", name: "펄 다크 초콜릿", price: 15000 },
    { img: "truffle_list02.jpg", name: "레전데어 트뤼프 9개입", price: 57000, href: "Rpro_truffle_phe.html?pack=9" },
    { img: "tablet_list03.jpg", name: "까레 밀크 어쏘트먼트 16개입", price: 35000, href: "Rpro_carre_phe.html" },
    { img: "assort_list03.jpg", name: "골드 어쏘트먼트 박스", price: 32000 },
    { img: "cube_list03.jpg", name: "지 큐브 헤이즐넛", price: 19000 },
    { img: "biscuit_list03.jpg", name: "헤이즐넛 초콜릿 비스킷", price: 18000 },
    { img: "truffle_list03.jpg", name: "레전데어 트뤼프 6개입", price: 40000, href: "Rpro_truffle_phe.html?pack=6" },
    { img: "bestseller_tb.png", name: "다크 초콜릿 브라우니 세트", price: 34000, href: "Rpro_brownie_phe.html" }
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
  const moreBtn = productList.querySelector(":scope > .Lbtn");
  const isAllProducts = location.pathname.endsWith("/Rlist_all_phe.html");
  const searchQuery = isAllProducts ? (new URLSearchParams(location.search).get("q") || "").trim() : "";
  const searchStatus = searchQuery ? document.createElement("div") : null;
  let searchProducts = [];
  let searchLoading = Boolean(searchQuery);
  let filtersApplied = false;
  let suggestedPrice = null;
  const filterStatus = document.createElement("div");
  filterStatus.className = "product_filter_status";
  filterStatus.hidden = true;

  const suggestedRangeButton = document.createElement("button");
  suggestedRangeButton.type = "button";
  suggestedRangeButton.hidden = true;
  filterStatus.append(suggestedRangeButton);
  productList.prepend(filterStatus);
  if (searchStatus) {
    searchStatus.className = "product_search_status";
    searchStatus.innerHTML = '<h2></h2><p role="status"></p><a href="Rlist_all_phe.html">전체 상품 보기</a>';
    searchStatus.querySelector("h2").textContent = "“" + searchQuery + "” 검색 결과";
    searchStatus.querySelector("p").textContent = "상품을 불러오는 중입니다.";
    productList.prepend(searchStatus);
  }

  // 상품 카드에서 필터에 필요한 정보 읽기
  function readCard(card) {
    const img = card.querySelector("img");
    const name = card.querySelector(".Ltitle");
    const price = card.querySelector(".Lprice");
    if (!img || !name || !price) return null;
    return {
      img: img.getAttribute("src").replace(/^img\//, ""),
      name: name.textContent.trim(),
      price: Number(price.textContent.replace(/[^0-9]/g, "")),
      href: card.querySelector("a")?.getAttribute("href")
    };
  }
  if (!isAllProducts) {
    defaultProducts = productCards.map(readCard).filter(Boolean);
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

  // 가격 레이블 표시 형식
  function formatWon(value) {
    return `￦${Number(value).toLocaleString("ko-KR")}`;
  }

  let filterTrigger;

  // 필터 열기와 닫기
  function openFilter(event) {
    filterTrigger = event.currentTarget;
    filterBox.classList.add("active");
    overlay.classList.add("active");
    document.body.classList.add("filter-open");
    filterTrigger.setAttribute("aria-expanded", "true");
    closeBtn?.focus();
  }

  // 상품 필터 닫기
  function closeFilter() {
    filterBox.classList.remove("active");
    overlay.classList.remove("active");
    document.body.classList.remove("filter-open");
    filterTrigger?.setAttribute("aria-expanded", "false");
    filterTrigger?.focus({ preventScroll: true });
  }

  // 최소·최대 가격 슬라이더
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

  // 상품 카드의 이미지·가격·링크 채우기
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

  // 검색·필터 결과 렌더링
  function renderProducts(list) {
    if (searchStatus) {
      searchStatus.querySelector("p").textContent = searchLoading ? "상품을 불러오는 중입니다."
        : list.length ? list.length + "개 상품" : "검색 결과가 없습니다.";
    }
    filterStatus.hidden = !filtersApplied || suggestedPrice === null;
    suggestedRangeButton.hidden = filterStatus.hidden;
    if (!suggestedRangeButton.hidden) {
      suggestedRangeButton.textContent = formatWon(suggestedPrice) + " 상품이 있는 가격대로 변경";
    }
    while (productCards.length < Math.min(list.length, visibleCount)) {
      const card = productCards[0].cloneNode(true);
      productCards[0].parentElement.append(card);
      productCards.push(card);
    }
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
        visibleCount < list.length
          ? "block"
          : "none";
    }
  }

  // 선택한 필터 항목의 분류 확인
  function getOptionGroup(item) {
    if (item.closest(".occasion")) return item.closest(".occasion");
    if (item.closest(".recipient")) return item.closest(".recipient");
    return item.closest(".ft_flavor, .ft_texture, .ft_quantity, .ft_gift, .ft_type");
  }

  // 상품명과 구성으로 포트폴리오 필터 분류
  function productTags(product) {
    const name = product.name;
    const tags = new Set();
    const patterns = {
      milk: /밀크|우유/, white: /화이트|바닐라/, dark: /다크|가나슈|브라우니/,
      hazelnut: /헤이즐넛|견과|피칸/, caramel: /카라멜|캐러멜/, fruit: /라즈베리|딸기|체리|오렌지|과일/,
      assorted: /어쏘트먼트|골드|컬렉션|기프트/, tablet: /태블릿/, truffle: /트러플|트뤼프/,
      pearl: /펄/, cube: /큐브/, biscuit: /비스킷/, carre: /까레/,
      crispy: /바삭|크리스피|비스킷|태블릿|까레|펄/, chewy: /카라멜|캐러멜|브라우니/,
      soft: /가나슈|트러플|트뤼프|프랄린|돔|어쏘트먼트|골드|큐브/, seasonal: /시즌|한정/
    };

    for (const [tag, pattern] of Object.entries(patterns)) {
      if (pattern.test(name)) tags.add(tag);
    }

    const pieces = Number(name.match(/(\d+)\s*개입/)?.[1] || (/브라우니/.test(name) ? 5 : 0));
    if (pieces >= 4 && pieces <= 6) tags.add("4-6");
    if (pieces >= 8 && pieces <= 12) tags.add("8-12");
    if (pieces >= 16 && pieces <= 24) tags.add("16-24");
    if (pieces >= 24) tags.add("24plus");

    if (tags.has("assorted") || pieces >= 8) {
      ["birthday", "celebration", "woman", "man", "family"].forEach(tag => tags.add(tag));
      if (product.price >= 30000) tags.add("business");
    }
    return tags;
  }

  function filterProducts() {
    const minPrice = minRange ? Number(minRange.value) : 0;
    const maxPrice = maxRange ? Number(maxRange.value) : Infinity;
    const selected = [...filterOptions].filter(item => item.classList.contains("active") && item.dataset.tag);
    let products = searchQuery ? searchProducts : defaultProducts;
    if (isAllProducts && !searchQuery) {
      const unique = new Map();
      for (const product of [...defaultProducts, ...extraProducts]) {
        const key = product.name + ":" + product.price;
        if (!unique.has(key)) unique.set(key, product);
      }
      products = [...unique.values()];
    }
    suggestedPrice = null;
    if (searchLoading) return [];

    const withinPrice = products.filter(product => product.price >= minPrice && product.price <= maxPrice);
    if (!withinPrice.length) {
      if (products.length && minRange && maxRange) {
        const distance = price => Math.max(minPrice - price, price - maxPrice, 0);
        suggestedPrice = products.reduce((nearest, { price }) =>
          distance(price) < distance(nearest) ? price : nearest, products[0].price);
      }
      return [];
    }

    if (!selected.length) return withinPrice;
    const scored = withinPrice.map(product => {
      const tags = productTags(product);
      return { product, matches: selected.filter(item => tags.has(item.dataset.tag)).length };
    });
    const best = Math.max(...scored.map(item => item.matches));
    return scored.filter(item => item.matches === best).map(item => item.product);
  }

  // 가격 범위와 선택 상태 초기화
  function resetFilter() {
    filterOptions.forEach((item) => {
      item.classList.remove("active");
      (item.querySelector("button[aria-pressed]") || item.closest("[aria-pressed]"))?.setAttribute("aria-pressed", "false");
    });

    if (minRange && maxRange) {
      minRange.value = minRange.min;
      maxRange.value = maxRange.max;
    }

    visibleCount = SHOW_COUNT;
    filtersApplied = false;
    currentProducts = searchQuery ? searchProducts : defaultProducts;

    updateRange();
    renderProducts(currentProducts);
  }

  // 필터 버튼의 클릭·키보드 동작 연결
  function bindFilterButton(button, label, action) {
    button.setAttribute("role", "button");
    button.setAttribute("tabindex", "0");
    button.setAttribute("aria-label", label);
    button.addEventListener("click", action);
    button.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      action(event);
    });
  }

  openBtns.forEach(button => {
    button.setAttribute("aria-expanded", "false");
    bindFilterButton(button, "Filter products", openFilter);
  });

  if (closeBtn) bindFilterButton(closeBtn, "Close filters", closeFilter);
  overlay.addEventListener("click", closeFilter);

  if (resetBtn) {
    bindFilterButton(resetBtn, "Reset filters", resetFilter);
  }
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && filterBox.classList.contains("active")) closeFilter();
  });

  filterOptions.forEach((item) => {
    const control = item.querySelector("button") || item;
    if (control === item && item.dataset.tag) {
      control.setAttribute("role", "button");
      control.tabIndex = 0;
      control.addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        item.click();
      });
    }
    if (item.dataset.tag) control.setAttribute("aria-pressed", "false");
    item.addEventListener("click", () => {
      const group = getOptionGroup(item);
      const wasActive = item.classList.contains("active");

      if (group) {
        group.querySelectorAll("li").forEach((li) => {
          li.classList.remove("active");
          (li.querySelector("button[aria-pressed]") || li.closest("[aria-pressed]"))?.setAttribute("aria-pressed", "false");
        });
      }

      if (!wasActive) {
        item.classList.add("active");
        if (item.dataset.tag) control.setAttribute("aria-pressed", "true");
      }
    });
  });

  if (minRange) minRange.addEventListener("input", updateRange);
  if (maxRange) maxRange.addEventListener("input", updateRange);

  function applyFilters() {
    visibleCount = SHOW_COUNT;
    filtersApplied = true;
    currentProducts = filterProducts();
    renderProducts(currentProducts);
  }

  resultBtn?.addEventListener("click", () => {
    applyFilters();
    closeFilter();
  });

  // 사용자가 선택했을 때만 가격 범위를 변경
  suggestedRangeButton.addEventListener("click", () => {
    if (suggestedPrice === null || !minRange || !maxRange) return;
    const step = Number(minRange.step) || 1000;
    const limit = Number(maxRange.max);
    const upperLimit = Math.max(limit, Math.ceil(suggestedPrice / step) * step);
    minRange.max = maxRange.max = upperLimit;
    const lowerPrice = Math.min(Math.floor(suggestedPrice / step) * step, upperLimit - step);
    minRange.value = lowerPrice;
    maxRange.value = lowerPrice + step;
    updateRange();
    applyFilters();
    productCards.find(card => card.style.display !== "none")?.querySelector(".addCart")?.focus({ preventScroll: true });
  });

  if (moreBtn) {
    moreBtn.addEventListener("click", (e) => {
      e.preventDefault();
      visibleCount += SHOW_COUNT;
      renderProducts(currentProducts);
    });
  }

  if (minRange && maxRange) {
    minRange.value = minRange.min;
    maxRange.value = maxRange.max;
  }
  updateRange();
  if (!searchQuery) {
    renderProducts(currentProducts);
    return;
  }

  renderProducts([]);
  searchStatus.scrollIntoView({ block: "start" });
  // 검색할 때만 카테고리 목록을 읽어 기존 상품 정보와 링크를 함께 사용
  const catalogPages = [
    "assort", "biscuit", "cube", "pearl", "tablet", "truffle", "gift", "dessert",
    "dessert_baked", "dessert_brownie", "dessert_butters", "dessert_icecream_bar"
  ];
  const normalize = text => text.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]/gu, "");
  Promise.allSettled(catalogPages.map(async category => {
    const response = await fetch("Rlist_" + category + "_phe.html");
    if (!response.ok) throw new Error("상품 목록을 불러올 수 없습니다.");
    const page = new DOMParser().parseFromString(await response.text(), "text/html");
    return [...page.querySelectorAll(".product_list ul > li")].map(readCard).filter(Boolean);
  })).then(results => {
    const catalog = new Map();
    const terms = searchQuery.split(/\s+/).map(normalize).filter(Boolean);
    const products = [...defaultProducts, ...extraProducts, ...results.flatMap(result => result.value || [])];
    products.forEach(product => {
      if (!terms.length || !terms.every(term => normalize(product.name).includes(term))) return;
      const key = normalize(product.name) + ":" + product.price;
      const previous = catalog.get(key);
      if (!previous || (!previous.href && product.href)) catalog.set(key, product);
    });
    searchProducts = [...catalog.values()];
    searchLoading = false;
    currentProducts = filtersApplied ? filterProducts() : searchProducts;
    renderProducts(currentProducts);
    searchStatus.scrollIntoView({ block: "start" });
  });
});
