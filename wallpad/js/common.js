$(function () {
  function getPageName(href) {
    return (href || "")
      .split("/")
      .pop()
      .split("?")[0]
      .split("#")[0]
      .toLowerCase();
  }

  function changePanel($menu) {
    $(".left_panel li").each(function () {
      const $item = $(this);
      const $icon = $item.find("img");
      const iconSrc = $icon.attr("src");

      $item
        .removeClass("panel_active")
        .attr("aria-selected", "false");

      if (iconSrc) {
        $icon.attr(
          "src",
          iconSrc.replace(
            "icon_tab_active_",
            "icon_tab_"
          )
        );
      }
    });

    const $activeIcon = $menu.find("img");
    let activeIconSrc = $activeIcon.attr("src");

    $menu
      .addClass("panel_active")
      .attr("aria-selected", "true");

    if (activeIconSrc) {
      activeIconSrc = activeIconSrc.replace(
        "icon_tab_active_",
        "icon_tab_"
      );

      $activeIcon.attr(
        "src",
        activeIconSrc.replace(
          "icon_tab_",
          "icon_tab_active_"
        )
      );
    }
  }

  const currentPage = getPageName(window.location.pathname) || "home.html";
  const $currentMenu = $(".left_panel li").filter(function () {
    return getPageName($(this).find("a").attr("href")) === currentPage;
  }).first();

  if ($currentMenu.length) {
    changePanel($currentMenu);
  }

  $(".left_panel li")
    .attr({
      role: "button",
      tabindex: "0"
    })
    .on("click", function (event) {
      const href = $(this).find("a").attr("href");
      const targetPage = getPageName(href);

      event.preventDefault();

      if (!href) {
        return;
      }

      if (targetPage === currentPage) {
        changePanel($(this));
        return;
      }

      window.location.href = href;
    })
    .on("keydown", function (event) {
      if (event.which === 13 || event.which === 32) {
        event.preventDefault();
        $(this).trigger("click");
      }
    });
});
