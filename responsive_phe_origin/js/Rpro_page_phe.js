document.addEventListener("DOMContentLoaded", () => {
  const desktopQuery = window.matchMedia("(min-width: 1440px)");

  /* 1. PC header: initial hidden, reveal only while scrolling upward */
  const pcHeader = document.querySelector(".gnb");
  let lastScrollY = window.scrollY;
  let ticking = false;

  function updatePcHeader() {
    if (!pcHeader) return;

    if (!desktopQuery.matches) {
      pcHeader.classList.remove("is-visible");
      lastScrollY = window.scrollY;
      return;
    }

    const currentY = window.scrollY;
    const scrollingUp = currentY < lastScrollY;

    if (scrollingUp && currentY > 20) {
      pcHeader.classList.add("is-visible");
    } else {
      pcHeader.classList.remove("is-visible");
    }

    lastScrollY = Math.max(0, currentY);
  }

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updatePcHeader();
      ticking = false;
    });
  }, { passive: true });

  desktopQuery.addEventListener?.("change", updatePcHeader);
  updatePcHeader();

  /* 2. Product thumbnail overlay and drag/swipe slider */
  const openThumb = document.querySelector(".icecream_image > div:first-child");
  const thumbOverlay = document.querySelector(".thumb");
  const thumbSlides = thumbOverlay ? [...thumbOverlay.children] : [];
  let slideIndex = 0;
  let dragStartX = 0;
  let dragging = false;

  if (thumbOverlay && thumbSlides.length) {
    // Move outside the transformed product wrapper so fixed fills the viewport.
    document.body.append(thumbOverlay);
    thumbOverlay.setAttribute("role", "dialog");
    thumbOverlay.setAttribute("aria-modal", "true");
    thumbOverlay.setAttribute("aria-hidden", "true");

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "thumb_close";
    closeButton.setAttribute("aria-label", "이미지 보기 닫기");
    closeButton.textContent = "×";

    const prevButton = document.createElement("button");
    prevButton.type = "button";
    prevButton.className = "thumb_prev";
    prevButton.setAttribute("aria-label", "이전 이미지");
    prevButton.textContent = "‹";

    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.className = "thumb_next";
    nextButton.setAttribute("aria-label", "다음 이미지");
    nextButton.textContent = "›";

    const dots = document.createElement("div");
    dots.className = "thumb_dots";
    thumbSlides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `${index + 1}번째 이미지`);
      dot.addEventListener("click", () => showSlide(index));
      dots.append(dot);
    });

    thumbOverlay.append(closeButton, prevButton, nextButton, dots);

    function showSlide(index) {
      const count = thumbOverlay.classList.contains("single-photo") ? 1 : thumbSlides.length;
      slideIndex = (index + count) % count;
      thumbSlides.forEach((slide, slideNumber) => {
        slide.classList.toggle("is-active", slideNumber === slideIndex);
      });
      [...dots.children].forEach((dot, dotNumber) => {
        dot.classList.toggle("is-active", dotNumber === slideIndex);
      });
    }

    function openGallery() {
      showSlide(0);
      thumbOverlay.classList.add("is-open");
      thumbOverlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("gallery-open");
      closeButton.focus();
    }

    function closeGallery() {
      thumbOverlay.classList.remove("is-open");
      thumbOverlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("gallery-open");
      openThumb?.focus();
    }

    openThumb?.setAttribute("role", "button");
    openThumb?.setAttribute("tabindex", "0");
    openThumb?.addEventListener("click", openGallery);
    openThumb?.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openGallery();
      }
    });

    closeButton.addEventListener("click", closeGallery);
    prevButton.addEventListener("click", () => showSlide(slideIndex - 1));
    nextButton.addEventListener("click", () => showSlide(slideIndex + 1));

    thumbOverlay.addEventListener("click", (event) => {
      if (event.target === thumbOverlay) closeGallery();
    });

    thumbOverlay.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      dragging = true;
      dragStartX = event.clientX;
      thumbOverlay.setPointerCapture?.(event.pointerId);
    });

    thumbOverlay.addEventListener("pointerup", (event) => {
      if (!dragging) return;
      dragging = false;
      const distance = event.clientX - dragStartX;
      if (Math.abs(distance) < 45) return;
      showSlide(slideIndex + (distance < 0 ? 1 : -1));
    });

    document.addEventListener("keydown", (event) => {
      if (!thumbOverlay.classList.contains("is-open")) return;
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowLeft") showSlide(slideIndex - 1);
      if (event.key === "ArrowRight") showSlide(slideIndex + 1);
    });

    showSlide(0);
  }

  /* 3. Accordion: all closed initially, one or more may be opened */
  const accordion = document.querySelector(".accordian");

  if (accordion) {
    const reviewPanel = accordion.querySelector(".review");
    if (reviewPanel && !accordion.querySelector(".review_btn")) {
      const reviewButton = document.createElement("div");
      reviewButton.className = "review_btn";
      reviewButton.innerHTML = `
        <button type="button">REVIEW</button>
        <img src="img/icon_plus_gold.png" alt="펼치기">
      `;
      reviewPanel.before(reviewButton);
    }

    const accordionItems = [
      [accordion.querySelector(".nut_btn"), accordion.querySelector(".nutrition_info")],
      [accordion.querySelector(".deli_btn"), accordion.querySelector(".notice")],
      [accordion.querySelector(".cont_btn"), accordion.querySelector(".cont_info")],
      [accordion.querySelector(".review_btn"), accordion.querySelector(".review")]
    ];

    accordionItems.forEach(([header, panel], index) => {
      if (!header || !panel) return;
      const button = header.querySelector("button");
      const icon = header.querySelector("img");
      const panelId = `product-accordion-${index + 1}`;

      header.classList.add("accordion-toggle");
      panel.classList.add("accordion-panel");
      panel.id = panelId;
      button.type = "button";
      button.setAttribute("aria-controls", panelId);
      button.setAttribute("aria-expanded", "false");
      icon.src = "img/icon_plus_gold.png";

      header.addEventListener("click", () => {
        const willOpen = !header.classList.contains("is-open");
        header.classList.toggle("is-open", willOpen);
        panel.classList.toggle("is-open", willOpen);
        button.setAttribute("aria-expanded", String(willOpen));
        icon.src = willOpen
          ? "img/icon_minus_gold.png"
          : "img/icon_plus_gold.png";
      });
    });
  }

  /* 4. Package, quantity and total price */
  const packButtons = [...document.querySelectorAll(".pack-btn")];
  const minusButton = document.querySelector(".minus-btn");
  const plusButton = document.querySelector(".plus-btn");
  const quantityText = document.querySelector(".qty-num");
  const totalText = document.querySelector(".total");
  let quantity = 1;
  let unitPrice = Number(document.querySelector(".pack-btn.active, .pack-label")?.dataset.price || 32500);

  // 수량 선택과 합계 표시
  function renderTotal() {
    if (quantityText) quantityText.textContent = String(quantity);
    if (totalText) totalText.textContent = `₩${(unitPrice * quantity).toLocaleString("ko-KR")}`;
  }

  packButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.classList.contains("active")));
    button.addEventListener("click", () => {
      packButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      unitPrice = Number(button.dataset.price);
      renderTotal();
    });
  });

  minusButton?.addEventListener("click", () => {
    quantity = Math.max(1, quantity - 1);
    renderTotal();
  });

  plusButton?.addEventListener("click", () => {
    quantity += 1;
    renderTotal();
  });

  renderTotal();

  /* 5. Purchase, wishlist and cart alerts */
  const buyNow = document.querySelector(".Pbuy");
  const loginButton = document.querySelector(".Plog");
  const heartButton = document.querySelector(".hoverbox > div:first-child");
  const cartButton = document.querySelector(".hoverbox > div:last-child");

  function loginAlert(event) {
    event?.preventDefault();
    alert("로그인이 필요합니다.");
  }

  buyNow?.addEventListener("click", loginAlert);
  loginButton?.addEventListener("click", loginAlert);
  heartButton?.setAttribute("role", "button");
  heartButton?.setAttribute("tabindex", "0");
  heartButton?.addEventListener("click", loginAlert);
  if (cartButton && typeof godivaCart !== "undefined") {
    const cartActions = document.createElement("div");
    cartActions.className = "product_cart";
    cartActions.innerHTML = '<div class="product_cart_buttons"><button type="button">Cart에 담기</button><a href="Rcart_phe.html">Cart 보기 <span aria-hidden="true">→</span></a></div><p class="product_cart_result" role="status"></p>';
    document.querySelector(".product_right .option").append(cartActions);
    const addButton = cartActions.querySelector("button");
    const status = cartActions.querySelector('[role="status"]');
    const imageArea = cartButton.closest(".icecream_image");

    function addToCart() {
      // 상세 페이지에서 선택한 구성과 수량 그대로 저장
      const pack = document.querySelector(".pack-btn.active, .pack-label");
      const name = pack?.dataset.productName || document.querySelector(".product_info h2")?.textContent.trim();
      const image = pack?.dataset.front || document.querySelector(".icecream_image > div:nth-child(2) img")?.getAttribute("src");
      const product = location.pathname.split("/").pop();
      if (!pack || !name || !image || !product) return;
      const option = pack.textContent.trim();
      const saved = godivaCart.add({
        id: product + ":" + (pack.dataset.pack || option),
        product, pack: pack.dataset.pack, option, name, image, price: Number(pack.dataset.price), quantity
      });
      status.classList.toggle("is-added", saved);
      status.classList.toggle("is-error", !saved);
      status.textContent = saved
        ? quantity + "개 담았어요 · Cart 총 " + godivaCart.totalQuantity() + "개"
        : "Cart에 담지 못했어요. 브라우저 저장 설정을 확인해 주세요.";
      return saved;
    }

    function addFromPhoto() {
      if (!addToCart()) return;
      if (document.activeElement === cartButton) addButton.focus({ preventScroll: true });
      imageArea.classList.add("cart_photo_added");
    }

    addButton.addEventListener("click", addToCart);
    cartButton.setAttribute("role", "button");
    cartButton.setAttribute("tabindex", "0");
    cartButton.setAttribute("aria-label", "Cart에 담기");
    cartButton.addEventListener("click", addFromPhoto);
    cartButton.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      addFromPhoto();
    });
    imageArea.addEventListener("pointerleave", event => {
      if (event.pointerType === "mouse") imageArea.classList.remove("cart_photo_added");
    });
    imageArea.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse") imageArea.classList.remove("cart_photo_added");
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const image = document.querySelector("[data-hero] .icecream_image");
  const panel = document.querySelector("[data-hero] .product_left");
  const options = document.querySelector("[data-hero] .option");
  const title = panel?.querySelector(".product_title");
  const actions = panel?.querySelector(".product_btn");
  if (!image || !panel || !options || !title || !actions) return;
  const leftContent = [title, ...actions.querySelectorAll("button")];

  function positionImage() {
    const panelBox = panel.getBoundingClientRect();
    if (window.innerWidth < 1440) {
      image.style.removeProperty("left");
      image.style.removeProperty("--hero-space");
      panel.style.removeProperty("--product-action-top");
      const imageStyle = getComputedStyle(image);
      const heroBottom = panelBox.bottom - parseFloat(imageStyle.bottom);
      const controlsBottom = Math.max(title.getBoundingClientRect().bottom, actions.getBoundingClientRect().bottom);
      const availableHeight = Math.max(0, heroBottom - controlsBottom - 30);
      const aspect = Number(imageStyle.getPropertyValue("--hero-aspect"));
      image.style.setProperty("--hero-stack-space", `${availableHeight * aspect}px`);
      return;
    }

    image.style.removeProperty("--hero-stack-space");
    const rightLimit = options.getBoundingClientRect().left - 20;
    const leftLimit = Math.max(...leftContent.map(element => element.getBoundingClientRect().right)) + 20;
    image.style.setProperty("--hero-space", `${Math.max(0, rightLimit - leftLimit)}px`);
    panel.style.setProperty("--product-action-top", `${title.getBoundingClientRect().bottom - panelBox.top + 24}px`);
    const halfWidth = image.offsetWidth / 2;
    const center = Math.max(leftLimit + halfWidth, Math.min(panelBox.right, rightLimit - halfWidth));
    image.style.left = `${center - panelBox.left}px`;
  }

  positionImage();
  window.addEventListener("resize", positionImage);
  document.fonts.ready.then(positionImage);
});

document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector(".collection-product, .gold-product")) return;
  const buttons = [...document.querySelectorAll(".pack-btn")];
  function showProduct(button) {
    const name = document.querySelector("[data-product-name]:not(button)");
    const packageImage = document.querySelector("[data-package-image]");
    const frontImage = document.querySelector("[data-front-image]");
    const productImage = document.querySelector("[data-product-image]");
    const galleryImages = document.querySelectorAll(".thumb > div > img");
    const extraPackage = document.querySelector("[data-gold-extra-package]");
    const gallery = document.querySelector(".thumb");
    const gold12 = extraPackage && button.textContent.trim() === "12개입";
    if (name) name.textContent = button.dataset.productName;
    if (extraPackage) {
      extraPackage.hidden = gold12;
      gallery?.classList.toggle("single-photo", gold12);
      if (galleryImages[0]) {
        galleryImages[0].src = gold12 ? button.dataset.package : galleryImages[0].dataset.defaultSrc;
        galleryImages[0].alt = gold12 ? "클래식 골드 12개입 패키지와 전체 구성" : "클래식 골드 8개입 패키지와 전체 구성";
      }
    }
    if (packageImage) packageImage.src = button.dataset.package;
    if (frontImage) frontImage.src = button.dataset.front;
    if (!extraPackage && galleryImages[0]) galleryImages[0].src = button.dataset.front;
    if (!extraPackage && galleryImages[1]) galleryImages[1].src = button.dataset.package;
    if (productImage && button.dataset.detailImage) productImage.src = button.dataset.detailImage;
    if (!extraPackage && galleryImages[2] && button.dataset.detailImage) galleryImages[2].src = button.dataset.detailImage;
  }
  buttons.forEach(button => button.addEventListener("click", () => showProduct(button)));
  const requested = new URLSearchParams(location.search).get("pack");
  const initial = buttons.find(button => (button.dataset.pack || button.textContent.trim().replace(/개입$/, "")) === requested) || buttons[0];
  if (initial) initial.click();
});
