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
    let gesture;

    if (allItems.length > VISIBLE) {
      const browser = document.createElement("div");
      browser.className = "thumb-browser";
      smallList.parentNode.insertBefore(browser, smallList);
      browser.appendChild(smallList);
      smallList.tabIndex = 0;
      smallList.setAttribute("aria-label", "음료 선택 목록");
      gesture = document.createElement("span");
      gesture.className = "drag-gesture";
      gesture.setAttribute("aria-hidden", "true");
      gesture.innerHTML = '<svg viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 11L10 5L16 11M4 19L10 13L16 19" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      browser.appendChild(gesture);
    }

    function calcValues() {
      LI_GAP = window.innerWidth >= 768 ? 56 : 8;
      const LI_H = allItems[0].offsetHeight || 100;
      STEP = LI_H + LI_GAP;
      viewH = STEP * Math.min(VISIBLE, allItems.length);
      maxScroll = Math.max(0, allItems.length - VISIBLE);
      if (gesture) {
        gesture.style.left = Math.max(0, allItems[0].offsetWidth / 2 - 10) + "px";
        gesture.style.top = STEP * (VISIBLE - 1) + LI_H + 10 + "px";
      }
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
      gesture.classList.toggle("is-at-end", topIndex === maxScroll);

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

    Promise.all(allItems.map(function (li) {
      const image = li.querySelector("img");
      return image && image.decode ? image.decode().catch(function () {}) : Promise.resolve();
    })).then(function () {
      calcValues();
      if (allItems.length > VISIBLE) {
        applyDragLayout(false);
      } else {
        applyStaticLayout();
      }
    });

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
    let activePointer = null;
    let suppressClickUntil = 0;

    function applyDragOffset(offset) {
      allItems.forEach(function (li, i) {
        const slotIndex = i - topIndex;
        li.style.transition = "none";
        li.style.top = slotIndex * STEP + offset + "px";
        li.style.transform = "translateX(" + getCurveX(slotIndex, VISIBLE) + ")";
        li.style.visibility = "visible";
      });
    }

    function finishDrag(cancelled) {
      if (activePointer === null) return;
      if (isDragging) {
        if (!cancelled) {
          topIndex = Math.min(maxScroll, Math.max(0, topIndex + Math.round(-dragOffset / STEP)));
        }
        suppressClickUntil = performance.now() + 350;
      }
      activePointer = null;
      isDragging = false;
      dragOffset = 0;
      smallList.classList.remove("is-dragging");
      applyDragLayout(true);
    }

    if (allItems.length > VISIBLE) {
      smallList.addEventListener("pointerdown", function (event) {
        if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
        activePointer = event.pointerId;
        startY = event.clientY;
        dragOffset = 0;
        isDragging = false;
      });
      smallList.addEventListener("pointermove", function (event) {
        if (event.pointerId !== activePointer) return;
        const distance = event.clientY - startY;
        if (!isDragging && Math.abs(distance) < 5) return;
        if (!isDragging) {
          isDragging = true;
          smallList.setPointerCapture(event.pointerId);
          smallList.classList.add("is-dragging");
        }
        event.preventDefault();
        dragOffset = Math.max(-(maxScroll - topIndex) * STEP, Math.min(topIndex * STEP, distance));
        applyDragOffset(dragOffset);
      });
      smallList.addEventListener("pointerup", function (event) {
        if (event.pointerId === activePointer) finishDrag(false);
      });
      smallList.addEventListener("pointercancel", function (event) {
        if (event.pointerId === activePointer) finishDrag(true);
      });
      smallList.addEventListener("lostpointercapture", function (event) {
        // 터치한 이미지에서 목록으로 캡처가 넘어갈 때 자식의 해제 이벤트는 무시한다.
        if (event.target !== smallList) return;
        if (event.pointerId === activePointer) finishDrag(true);
      });
      smallList.addEventListener("dragstart", function (event) { event.preventDefault(); });
      smallList.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        topIndex = Math.min(maxScroll, Math.max(0, topIndex + (event.key === "ArrowDown" ? 1 : -1)));
        applyDragLayout(true);
      });
    }

    allItems.forEach(function (li, index) {
      li.addEventListener("click", function () {
        if (performance.now() < suppressClickUntil) return;
        showItem(index);
      });
    });

    showItem(0);
  });
});

