const godivaCart = (() => {
  const storageKey = "godiva-cart";
  const formatter = new Intl.NumberFormat("ko-KR");
  // 상세 화면의 누끼 사진 대신 Cart에서 보여줄 기존 상품 사진
  const cartPhotos = {
    "img/baked-hero-cutout.png": "img/dessert3.png",
    "img/biscuit-hero.png": "img/760032-add1.jpg",
    "img/butters-hero-cutout.png": "img/dessert1.png",
    "img/carre-hero-cutout.png": "img/9210016-add1.jpg",
    "img/cube-hero-cutout.png": "img/7124412-add1.jpg",
    "img/classic-gold-chocolates-hero.png": "img/classic-gold-8-chocolates.jpg",
    "img/icecreambar.png": "img/icecream_thum01.jpg",
    "img/pearl-milk-hero-v2.png": "img/136023-add1.jpg",
    "img/tablet-hero-cutout.png": "img/209404-add1.jpg",
    "img/5261106-represent.jpg": "img/5261106-add1.jpg",
    "img/5261109-represent.jpg": "img/5261109-add1.jpg",
    "img/5261115-represent.jpg": "img/5261115-add1.jpg"
  };

  // 같은 사이트의 상품 상세와 Cart에서 이 목록을 같이 사용
  function read() {
    try {
      const items = JSON.parse(localStorage.getItem(storageKey));
      return Array.isArray(items) ? items.filter(item =>
        item && typeof item.id === "string" && typeof item.name === "string" &&
        (item.product === "" || /^Rpro_\w+\.html$/.test(item.product)) && /^img\/[\w./ %-]+$/i.test(item.image) &&
        Number.isSafeInteger(item.price) && item.price >= 0 &&
        Number.isSafeInteger(item.quantity) && item.quantity > 0) : [];
    } catch {
      return [];
    }
  }

  function totalQuantity(items = read()) {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }

  function updateCount(items = read()) {
    const count = totalQuantity(items);
    document.querySelectorAll(".cart_link").forEach(link => {
      let badge = link.querySelector(".cart_count");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "cart_count";
        badge.setAttribute("aria-hidden", "true");
        link.append(badge);
      }
      badge.hidden = count === 0;
      badge.textContent = count > 99 ? "99+" : String(count);
      link.setAttribute("aria-label", "Cart, 상품 " + count + "개");
    });
  }

  function save(items) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      return false;
    }
    updateCount(items);
    return true;
  }

  function add(product) {
    const items = read();
    // 상품과 구성이 모두 같으면 기존 줄의 수량만 늘리기
    const item = items.find(item => item.id === product.id);
    if (item) item.quantity += product.quantity;
    else items.push(product);
    return save(items);
  }

  function money(amount) {
    return formatter.format(amount) + "원";
  }

  function photo(item) {
    if (item.product === "Rpro_brownie_phe.html") return "img/bestseller_tb.png";
    if (item.product === "Rpro_gold_phe.html" && item.option === "8개입") {
      return "img/classic-gold-8-package.jpg";
    }
    return cartPhotos[item.image] || item.image;
  }

  function showListCartMessage(message) {
    let popup = document.querySelector(".cart_message");
    if (!popup) {
      popup = document.createElement("dialog");
      popup.className = "cart_message";
      popup.setAttribute("aria-labelledby", "cart_message_text");
      popup.innerHTML = '<p id="cart_message_text"></p><form method="dialog"><button type="submit" autofocus>확인</button></form>';
      document.body.append(popup);
    }
    popup.querySelector("p").textContent = message;
    if (!popup.open) popup.showModal();
  }

  // 필터나 더 보기로 카드 내용이 바뀌어도 지금 보이는 상품을 담기
  document.addEventListener("click", event => {
    const button = event.target.closest(".product_list .addCart");
    const card = button?.closest("li");
    if (!card) return;

    const title = card.querySelector(".Ltitle");
    const image = card.querySelector(".img_wrap img");
    const href = card.querySelector("a[href]")?.getAttribute("href") || "";
    const detail = /^(Rpro_(\w+)_phe\.html)(?:\?pack=(\d+))?$/.exec(href);
    const options = {
      gold: "8개입", page: "8개입", brownie: "1세트", butters: "1세트", baked: "1세트",
      biscuit: "32개입", carre: "16개입", cube: "12개입", pearl: "1개", tablet: "1개"
    };
    const name = title?.textContent.trim();
    const source = image?.getAttribute("src");
    const priceText = button.textContent.replace(/[^0-9]/g, "");
    if (!name || !source || !priceText) return;

    const product = detail?.[1] || "";
    const key = detail?.[2];
    const pack = detail?.[3];
    const option = pack ? pack + "개입" : options[key] || "";
    const variant = key === "truffle" ? pack : option;
    const price = Number(priceText);
    const id = product && variant ? product + ":" + variant : "list:" + name + ":" + price;
    const saved = add({ id, product, pack, option, name, image: source, price, quantity: 1 });
    showListCartMessage(saved ? "장바구니에 담겼습니다." : "장바구니에 담지 못했습니다.");
  });

  document.addEventListener("DOMContentLoaded", () => updateCount());
  window.addEventListener("pageshow", () => updateCount());
  window.addEventListener("storage", event => {
    if (event.key === storageKey || event.key === null) updateCount();
  });

  return { read, save, add, money, photo, updateCount, totalQuantity, storageKey };
})();
