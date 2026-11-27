document.addEventListener("DOMContentLoaded", function () {
  const picWraps = document.querySelectorAll(".pic-wrap");

  picWraps.forEach(function (wrap) {
    const section = wrap.parentElement;
    const bigPics = Array.from(wrap.querySelectorAll(".big-pic"));
    const smallList = wrap.querySelector(".small-pic");
    const allTexts = Array.from(section.querySelectorAll(".list_txt"));

    bigPics.forEach(function (pic, i) {
      pic.classList.remove("hidden");
      pic.style.display = i === 0 ? "block" : "none";
    });

    allTexts.forEach(function (txt, i) {
      txt.classList.remove("hidden");
      txt.style.display = i === 0 ? "block" : "none";
    });

    if (!smallList) return;

    const allItems = Array.from(smallList.querySelectorAll("li"));
    if (allItems.length === 0) return;

    const VISIBLE = 4;

    allItems.forEach(function (li) {
      li.classList.remove("hidden");
      li.style.cursor = "pointer";
    });

    function showItem(index) {
      bigPics.forEach(function (pic, i) {
        pic.style.display = i === index ? "block" : "none";
      });

      allTexts.forEach(function (txt, i) {
        txt.style.display = i === index ? "block" : "none";
      });

      allItems.forEach(function (li, i) {
        li.classList.toggle("active-thumb", i === index);
      });
    }

    function getCurveX(slotIndex, totalItems) {
      const visibleCount = Math.min(totalItems, VISIBLE);

      if (visibleCount <= 1) return "0%";

      const safeIndex = Math.max(0, Math.min(slotIndex, visibleCount - 1));
      const progress = safeIndex / (visibleCount - 1);
      const curve = Math.sin(progress * Math.PI);
      const maxShift = 90;

      return curve * maxShift + "%";
    }

    let LI_GAP, STEP, viewH, maxScroll;
    let topIndex = 0;

    function calcValues() {
      LI_GAP =
        window.innerWidth >= 1920
          ? 150
          : window.innerWidth >= 768
          ? 70
          : 10;

      const LI_H = allItems[0].offsetHeight || 100;
      STEP = LI_H + LI_GAP;
      viewH = STEP * Math.min(VISIBLE, allItems.length);
      maxScroll = Math.max(0, allItems.length - VISIBLE);
    }

    function applyStaticLayout() {
      smallList.style.position = "relative";
      smallList.style.height = "auto";
      smallList.style.overflow = "visible";
      smallList.style.userSelect = "";
      smallList.style.webkitUserSelect = "";
      smallList.style.cursor = "default";

      allItems.forEach(function (li, i) {
        li.style.position = "relative";
        li.style.left = "0";
        li.style.top = "auto";
        li.style.margin = "0 0 10px 0";
        li.style.transition = "transform 0.3s ease";
        li.style.visibility = "visible";
        li.style.transform =
          "translateX(" + getCurveX(i, allItems.length) + ")";
      });
    }

    function applyDragLayout(animate) {
      smallList.style.position = "relative";
      smallList.style.overflow = "hidden";
      smallList.style.height = viewH + "px";
      smallList.style.userSelect = "none";
      smallList.style.webkitUserSelect = "none";
      smallList.style.cursor = "grab";

      topIndex = Math.min(topIndex, maxScroll);

      allItems.forEach(function (li, i) {
        const slotIndex = i - topIndex;
        const topPx = slotIndex * STEP;
        const curveX = getCurveX(slotIndex, VISIBLE);

        li.style.position = "absolute";
        li.style.left = "0";
        li.style.top = topPx + "px";
        li.style.margin = "0";
        li.style.transition = animate
          ? "top 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
          : "none";
        li.style.transform = "translateX(" + curveX + ")";
        li.style.visibility =
          slotIndex >= 0 && slotIndex < VISIBLE ? "visible" : "hidden";
      });
    }

    calcValues();

    if (allItems.length > VISIBLE) {
      applyDragLayout(false);
    } else {
      applyStaticLayout();
    }

    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        calcValues();

        if (allItems.length > VISIBLE) {
          applyDragLayout(false);
        } else {
          applyStaticLayout();
        }
      }, 150);
    });

    let dragOffset = 0;
    let startY = 0;
    let isDragging = false;
    let hasDragged = false;

    function applyDragOffset(offset) {
      allItems.forEach(function (li, i) {
        const slotIndex = i - topIndex;
        const topPx = slotIndex * STEP + offset;
        const curveX = getCurveX(slotIndex, VISIBLE);

        li.style.transition = "none";
        li.style.top = topPx + "px";
        li.style.transform = "translateX(" + curveX + ")";
        li.style.visibility = "visible";
      });
    }

    function onDragEnd() {
      const moved = Math.round(-dragOffset / STEP);
      topIndex = Math.min(maxScroll, Math.max(0, topIndex + moved));
      dragOffset = 0;
      applyDragLayout(true);
    }

    if (allItems.length > VISIBLE) {
      smallList.addEventListener("mousedown", function (e) {
        isDragging = true;
        hasDragged = false;
        startY = e.clientY;
        smallList.style.cursor = "grabbing";
        e.preventDefault();
      });

      document.addEventListener("mousemove", function (e) {
        if (!isDragging) return;
        hasDragged = true;
        dragOffset = e.clientY - startY;
        applyDragOffset(dragOffset);
      });

      document.addEventListener("mouseup", function () {
        if (!isDragging) return;
        isDragging = false;
        smallList.style.cursor = "grab";
        if (hasDragged) onDragEnd();
      });

      smallList.addEventListener(
        "touchstart",
        function (e) {
          isDragging = true;
          hasDragged = false;
          startY = e.touches[0].clientY;
        },
        { passive: true }
      );

      smallList.addEventListener(
        "touchmove",
        function (e) {
          if (!isDragging) return;
          hasDragged = true;
          dragOffset = e.touches[0].clientY - startY;
          applyDragOffset(dragOffset);
        },
        { passive: true }
      );

      smallList.addEventListener("touchend", function () {
        if (!isDragging) return;
        isDragging = false;
        if (hasDragged) onDragEnd();
      });
    }

    allItems.forEach(function (li, i) {
      li.addEventListener("click", function () {
        if (hasDragged) {
          hasDragged = false;
          return;
        }
        showItem(i);
      });
    });

    showItem(0);
  });
});
