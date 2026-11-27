document.addEventListener("DOMContentLoaded", () => {
  const groups = {
    situation: ["birthday", "celebration", "thanks", "seasonal"],
    person: ["women", "men", "family", "business"],
    price: ["bestseller", "under30", "under50", "over50"]
  };
  const recommendations = {
    birthday: ["gold", "truffle?9", "brownie", "biscuit?32"],
    celebration: ["truffle?12", "gold", "baked", "carre"],
    thanks: ["pearl", "gold", "carre", "butters"],
    seasonal: ["page", "baked", "brownie", "cube"],
    women: ["pearl", "butters", "gold", "truffle?6"],
    men: ["tablet", "carre", "brownie", "truffle?9"],
    family: ["page", "brownie", "baked", "biscuit?32"],
    business: ["gold", "carre", "biscuit?32", "truffle?12"],
    bestseller: ["gold", "truffle?6", "biscuit?32", "pearl"]
  };
  const prices = {
    under30: [10000, 30000],
    under50: [30000, 50000],
    over50: [50000, Infinity]
  };
  const picker = document.querySelector(".gift-category");
  const links = [...picker.querySelectorAll("[data-gift-key]")];
  const requested = new URLSearchParams(location.search).get("category");
  const selected = links.find(link => link.dataset.giftKey === requested) || links[0];
  const category = selected.dataset.giftKey;
  const group = Object.keys(groups).find(key => key === category || groups[key].includes(category));
  const groupLink = links.find(link => link.dataset.giftKey === group);
  const title = selected.textContent.trim();
  const heading = group === category ? `${title} 선물` : title;
  document.title = `${heading} | GODIVA GIFT`;
  document.querySelector(".gift-title").textContent = heading;
  document.querySelector(".gift-breadcrumb").textContent = group === category
    ? `GIFT / ${title}`
    : `GIFT / ${groupLink.textContent.trim()} / ${title}`;
  selected.setAttribute("aria-current", "page");

  picker.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !picker.open) return;
    picker.open = false;
    picker.querySelector("summary").focus();
  });
  document.addEventListener("click", event => {
    if (picker.open && !picker.contains(event.target)) picker.open = false;
  });

  const cards = [...document.querySelectorAll("[data-gift-price]")];
  const range = prices[category];
  const choices = recommendations[category] || groups[group].flatMap(key => recommendations[key]);
  for (const card of cards) {
    const price = Number(card.dataset.giftPrice);
    const href = card.querySelector("a").getAttribute("href");
    const sku = href?.replace(/^Rpro_/, "").replace("_phe.html", "").replace("?pack=", "?");
    if (range) {
      card.hidden = !href || price < range[0] || price >= range[1];
      continue;
    }
    if (category === "price") {
      card.hidden = !href;
      continue;
    }
    card.hidden = !choices.includes(sku);
  }
  document.querySelector(".gift-count").textContent = `상품 ${cards.filter(card => !card.hidden).length}개`;
});
