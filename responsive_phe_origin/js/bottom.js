document.addEventListener("DOMContentLoaded", () => {
  const panel = document.querySelector(".hammenu-panel");
  if (!panel) return;

  const triggers = [...document.querySelectorAll(".hammenu")];
  const close = panel.querySelector(".cross");
  const tabs = panel.querySelector(".bottomNav");
  let trigger;

  panel.id ||= "godiva-menu";
  panel.inert = true;

  // 메뉴 닫기와 포커스 복귀
  function closeMenu(restoreFocus = true) {
    panel.classList.remove("open");
    panel.inert = true;
    document.documentElement.classList.remove("godiva-menu-open");
    triggers.forEach(button => button.setAttribute("aria-expanded", "false"));
    if (restoreFocus) trigger?.focus({ preventScroll: true });
  }

  triggers.forEach(button => {
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", event => {
      event.preventDefault();
      trigger = button;
      panel.classList.add("open");
      panel.inert = false;
      document.documentElement.classList.add("godiva-menu-open");
      button.setAttribute("aria-expanded", "true");
      close?.focus({ preventScroll: true });
    });
  });

  if (close) {
    close.setAttribute("role", "button");
    close.setAttribute("aria-label", "메뉴 닫기");
    close.tabIndex = 0;
    close.addEventListener("click", () => closeMenu());
    close.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      closeMenu();
    });
  }

  // 하위 메뉴 펼치기
  panel.querySelectorAll(".main > a").forEach((link, index) => {
    const item = link.closest(".main");
    const sub = item.querySelector(".sub");
    const icon = item.querySelector(".plus");
    if (!sub) return;
    sub.id ||= "godiva-submenu-" + index;
    link.setAttribute("aria-controls", sub.id);
    link.setAttribute("aria-expanded", String(sub.classList.contains("active")));
    link.addEventListener("click", event => {
      event.preventDefault();
      const expanded = sub.classList.toggle("active");
      link.setAttribute("aria-expanded", String(expanded));
      if (icon) {
        icon.src = expanded ? "img/icon_minus_ham.png" : "img/icon_plus_ham.png";
        icon.classList.toggle("on", expanded);
      }
    });
  });

  tabs?.querySelectorAll("a").forEach(link => {
    const icon = link.querySelector("img");
    if (icon) icon.alt = "";
    if (link.getAttribute("href") !== "#") return;
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", event => event.preventDefault());
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && panel.classList.contains("open")) closeMenu();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) closeMenu(false);
  });
  window.addEventListener("resize", () => {
    if (panel.classList.contains("open") && !trigger?.getClientRects().length) closeMenu(false);
  });
});
