document.addEventListener("DOMContentLoaded", () => {
  const list = document.querySelector(".cart_list");
  const content = document.querySelector(".cart_content");
  const empty = document.querySelector(".cart_empty");
  const status = document.querySelector(".cart_status");

  // 장바구니 목록과 합계 표시
  function render(items = godivaCart.read()) {
    content.hidden = items.length === 0;
    empty.hidden = items.length > 0;
    list.replaceChildren();

    let count = 0;
    let total = 0;

    items.forEach(item => {
      const row = document.createElement("div");
      row.className = "cart_item";
      row.dataset.id = item.id;
      row.innerHTML = '<a class="cart_photo"><img alt=""></a><div class="cart_info"><h2><a></a></h2><p></p><div class="cart_controls"><div class="cart_qty"><button type="button" data-action="minus">−</button><span></span><button type="button" data-action="plus">+</button></div><button type="button" class="cart_remove" data-action="remove">삭제</button></div></div><div class="cart_price"><strong></strong><p></p></div>';

      if (item.product) {
        const productLink = item.product + (/^\d+$/.test(item.pack || "") ? "?pack=" + item.pack : "");
        row.querySelectorAll("a").forEach(link => { link.href = productLink; });
        row.querySelector(".cart_photo").setAttribute("aria-label", item.name + " 상세");
      }
      row.querySelector("h2 a").textContent = item.name;
      row.querySelector("img").src = godivaCart.photo(item);
      row.querySelector(".cart_info p").textContent = item.option;
      row.querySelector(".cart_qty span").textContent = item.quantity;
      row.querySelector('[data-action="minus"]').setAttribute("aria-label", item.name + " 수량 줄이기");
      row.querySelector('[data-action="plus"]').setAttribute("aria-label", item.name + " 수량 늘리기");
      row.querySelector('[data-action="remove"]').setAttribute("aria-label", item.name + " 삭제");
      row.querySelector('[data-action="minus"]').disabled = item.quantity === 1;

      // 항목별 금액과 전체 합계를 같은 단가와 수량으로 계산
      const subtotal = item.price * item.quantity;
      row.querySelector(".cart_price strong").textContent = godivaCart.money(subtotal);
      row.querySelector(".cart_price p").textContent = "단가 " + godivaCart.money(item.price);
      count += item.quantity;
      total += subtotal;
      list.append(row);
    });

    document.querySelector(".cart_types").textContent = items.length ? "상품 " + items.length + "종" : "";
    document.querySelector(".cart_total_qty").textContent = count + "개";
    document.querySelector(".cart_total_price").textContent = godivaCart.money(total);
  }

  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const items = godivaCart.read();
    const index = items.findIndex(item => item.id === button.closest(".cart_item").dataset.id);
    if (index < 0) return;

    const action = button.dataset.action;
    const item = items[index];
    if (action === "remove") items.splice(index, 1);
    else item.quantity = Math.max(1, item.quantity + (action === "plus" ? 1 : -1));

    if (!godivaCart.save(items)) {
      status.textContent = "변경 내용을 저장하지 못했어요. 브라우저 저장 설정을 확인해 주세요.";
      return;
    }
    render(items);
    status.textContent = action === "remove" ? item.name + " 상품을 삭제했어요." : item.name + " 수량 " + item.quantity + "개";
    // 목록을 다시 그린 뒤 키보드 초점을 원래 위치 근처로 돌려주기
    const row = list.children[Math.min(index, items.length - 1)];
    const next = row?.querySelector('[data-action="' + action + '"]:enabled') || row?.querySelector('[data-action="plus"]');
    (next || empty.querySelector("a")).focus();
  });

  window.addEventListener("pageshow", () => render());
  window.addEventListener("storage", event => {
    if (event.key === godivaCart.storageKey || event.key === null) render();
  });
  render();
});
