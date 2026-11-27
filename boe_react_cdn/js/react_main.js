document.addEventListener("DOMContentLoaded", function () {
  /* ================= 1. hero 벗어나면 scroll header 등장 ================= */
  const hero = document.querySelector(".hero");
  const scrollHeader = document.querySelector(".scroll_header");

  if (hero && scrollHeader) {
  scrollHeader.style.display = "flex";

  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", function () {
    const currentScrollY = window.scrollY;
    const heroBottom = hero.offsetTop + hero.offsetHeight;
    const passedHero = currentScrollY > heroBottom - 80;
    const scrollingUp = currentScrollY < lastScrollY;

    if (!passedHero) {
      scrollHeader.classList.remove("show");
    } else if (scrollingUp) {
      scrollHeader.classList.add("show");
    } else {
      scrollHeader.classList.remove("show");
    }

    lastScrollY = currentScrollY;
  });
}

  /* ================= 2. 휠 한 번에 섹션 이동 ================= */
  const pageSections = Array.from(document.querySelectorAll(
    ".hero, .philosophy, .curated_space, .brand, .designer, .material, .inspire, .showroom, footer"
  ));

  let sectionScrollLock = false;

  function getPageY(element) {
    return element.getBoundingClientRect().top + window.scrollY;
  }

  function getNearestSectionIndex() {
    const currentY = window.scrollY;
    let nearestIndex = 0;
    let nearestDistance = Infinity;

    pageSections.forEach(function (section, index) {
      const sectionTop = getPageY(section);
      const distance = Math.abs(currentY - sectionTop);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    return nearestIndex;
  }

  function smoothScrollTo(targetY, duration) {
    const startY = window.scrollY;
    const distance = targetY - startY;
    const startTime = performance.now();

    function easeInOutCubic(t) {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener("wheel", function (e) {
  if (sectionScrollLock) {
    e.preventDefault();
    return;
  }

  if (e.deltaY < 0) {
  return;
}
  const target = e.target;

  if (
    target.closest(".designer") ||
    target.closest(".material")
  ) {
    return;
  }

  let currentSectionIndex = getNearestSectionIndex();
  const currentSection = pageSections[currentSectionIndex];

  let nextSectionIndex = currentSectionIndex;

  if (e.deltaY > 0) {
    nextSectionIndex += 1;
  } else {
    nextSectionIndex -= 1;
  }

  nextSectionIndex = Math.max(
    0,
    Math.min(nextSectionIndex, pageSections.length - 1)
  );

  const nextSection = pageSections[nextSectionIndex];

  if (!nextSection) return;

  const blockWheelPairs = [
    [".curated_space", ".brand"],
    [".designer", ".material"],
    [".brand", ".designer"],
    [".material", ".inspire"],
    [".showroom", "footer"],
    [".inspire", ".showroom"]
  ];

  const shouldBlockWheelMove = blockWheelPairs.some(function (pair) {
    const fromSelector = pair[0];
    const toSelector = pair[1];

    return (
      currentSection.matches(fromSelector) &&
      nextSection.matches(toSelector)
    );
  });

  if (shouldBlockWheelMove) {
    return;
  }

  e.preventDefault();

  sectionScrollLock = true;

  smoothScrollTo(getPageY(nextSection), 1050);

  setTimeout(function () {
    sectionScrollLock = false;
  }, 1150);
}, { passive: false });

  /* ================= 3. 검색 아이콘 클릭 시 input 토글 ================= */
  const searchIcons = document.querySelectorAll('img[alt="검색"]');

  searchIcons.forEach(function (icon) {
    icon.parentElement.addEventListener("click", function (e) {
      e.preventDefault();

      const header = icon.closest("header");
      const input = header.querySelector(".search_input");

      input.classList.toggle("open");

      if (input.classList.contains("open")) {
        input.focus();
      }
    });
  });

  /* ================= 4. Minotti style scroll motion ================= */
  // Material is taller than the viewport; its cards use their own reveal observer.
  const motionSections = document.querySelectorAll(
    ".philosophy, .curated_space, .brand, .designer, .inspire"
  );

  motionSections.forEach(function (section) {
    section.classList.add("motion_section");

    let motionItems = [];

    if (section.classList.contains("philosophy")) {
      motionItems = section.querySelectorAll(".Ptxt_main, .Ptxt_sub");
    }

    if (section.classList.contains("curated_space")) {
      motionItems = section.querySelectorAll(".autoflow_image, .front_box");
    }

    if (section.classList.contains("brand")) {
      motionItems = section.querySelectorAll(".brand_txt, .brand_left, .button_area");
    }

    if (section.classList.contains("designer")) {
      motionItems = section.querySelectorAll(".designer > h2, .designer > ul, .designer .drag");
    }

    if (section.classList.contains("inspire")) {
      motionItems = section.querySelectorAll(".inspire > h2, .inspire > p, .inspire > ul");
    }

    if (section.classList.contains("showroom")) {
      motionItems = section.querySelectorAll(".showroom_image, .showroom .info");
    }

    motionItems.forEach(function (item, index) {
      item.classList.add("motion_item");
      item.style.transitionDelay = Math.min(index * 0.14, 0.42) + "s";
    });
  });

  const motionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("motion_on");
      } else {
        entry.target.classList.remove("motion_on");
      }
    });
  }, {
    threshold: 0.18
  });

  motionSections.forEach(function (section) {
    motionObserver.observe(section);
  });

  /* ================= Philosophy 등장 효과 ================= */
  const philosophySection = document.querySelector(".philosophy");

  if (philosophySection) {
    const phItems = philosophySection.querySelectorAll(
      ".Ptxt_main h1, .Pdivider, .Ptxt_main p, .Ptxt_sub"
    );

    phItems.forEach(function (item, index) {
      item.classList.remove("reveal", "show", "left", "right");

      item.classList.add("ph_item");
      item.style.transitionDelay = index * 0.14 + "s";
    });

    function showPhilosophy() {
      const rect = philosophySection.getBoundingClientRect();

      if (rect.top < window.innerHeight * 0.75) {
        phItems.forEach(function (item) {
          item.classList.add("ph_show");
        });
      }
    }

    window.addEventListener("scroll", showPhilosophy);
    window.addEventListener("resize", showPhilosophy);
    showPhilosophy();
  }

  /* ================= 5. Curated Space 무한 자동 흐름 + 부드러운 드래그 ================= */
  const autoTrack = document.querySelector(".autoflow_image");

  if (autoTrack) {
    const originalItems = Array.from(autoTrack.children);

    originalItems.forEach(function (item) {
      autoTrack.appendChild(item.cloneNode(true));
    });

    let autoX = 0;
    let autoSpeed = 0.35;
    let isDragging = false;
    let startX = 0;
    let startAutoX = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0;

    autoTrack.querySelectorAll("img, a").forEach(function (el) {
      el.draggable = false;

      el.addEventListener("dragstart", function (e) {
        e.preventDefault();
      });
    });

    autoTrack.style.width = "max-content";
    autoTrack.style.userSelect = "none";
    autoTrack.style.cursor = "grab";
    autoTrack.style.willChange = "transform";
    autoTrack.style.touchAction = "pan-y";

    function getLoopWidth() {
      return autoTrack.scrollWidth / 2;
    }

    function setAutoPosition() {
      const loopWidth = getLoopWidth();

      if (autoX <= -loopWidth) {
        autoX += loopWidth;
      }

      if (autoX > 0) {
        autoX -= loopWidth;
      }

      autoTrack.style.transform = `translate3d(${autoX}px, 0, 0)`;
    }

    function autoFlow() {
      if (!isDragging) {
        if (Math.abs(velocity) > 0.02) {
          autoX += velocity;
          velocity *= 0.94;
        } else {
          autoX -= autoSpeed;
        }

        setAutoPosition();
      }

      requestAnimationFrame(autoFlow);
    }

    autoFlow();

    autoTrack.addEventListener("pointerdown", function (e) {
      isDragging = true;
      startX = e.clientX;
      startAutoX = autoX;
      lastX = e.clientX;
      lastTime = performance.now();
      velocity = 0;

      autoTrack.style.cursor = "grabbing";
      autoTrack.setPointerCapture(e.pointerId);
    });

    autoTrack.addEventListener("pointermove", function (e) {
      if (!isDragging) return;

      const now = performance.now();
      const diffX = e.clientX - lastX;
      const diffTime = Math.max(now - lastTime, 16);

      velocity = diffX / diffTime * 16;
      autoX = startAutoX + (e.clientX - startX);

      lastX = e.clientX;
      lastTime = now;

      setAutoPosition();
    });

    function endAutoDrag() {
      isDragging = false;
      autoTrack.style.cursor = "grab";
    }

    autoTrack.addEventListener("pointerup", endAutoDrag);
    autoTrack.addEventListener("pointercancel", endAutoDrag);
    autoTrack.addEventListener("pointerleave", function () {
      if (isDragging) endAutoDrag();
    });
  }

  /* ================= Brand 영역 ================= */
  const brandLeft = document.querySelector(".brand_left");
  const tracks = document.querySelectorAll(".image_track");
  const tabs = document.querySelectorAll(".brand_tab");
  const prevBtn = document.querySelector(".brand .prev");
  const nextBtn = document.querySelector(".brand .next");

  let currentBrand = "lasvit";
  const brandIndex = {};

  if (brandLeft && tracks.length) {
    const fx = document.createElement("div");
    fx.className = "brand_fx";
    brandLeft.appendChild(fx);

    tracks.forEach(function (track) {
      const brand = track.dataset.brand;
      brandIndex[brand] = 0;
      track.style.transition = "transform 0.45s ease";

      if (brand === "lasvit") {
        track.querySelectorAll(".image_item").forEach(function (item) {
          const defaultImg = item.querySelector(".default");
          const hoverImg = item.querySelector(".hover");

          if (!defaultImg || !hoverImg) return;

          defaultImg.style.display = "block";
          hoverImg.style.display = "none";

          item.addEventListener("mouseenter", function () {
            defaultImg.style.display = "none";
            hoverImg.style.display = "block";
          });

          item.addEventListener("mouseleave", function () {
            defaultImg.style.display = "block";
            hoverImg.style.display = "none";
          });
        });
      }
    });

    function realBrand(name) {
      if (name === "living") return "desalto";
      return name;
    }

    function showBrand(brandName) {
      currentBrand = realBrand(brandName);

      tracks.forEach(function (track) {
        const isActive = track.dataset.brand === currentBrand;
        track.classList.toggle("active", isActive);

        if (isActive) {
          brandIndex[currentBrand] = 0;
          track.style.transform = "translateX(0)";
        }
      });

      tabs.forEach(function (tab) {
        tab.classList.toggle("active", realBrand(tab.dataset.brand) === currentBrand);
      });
    }

    function moveImage(direction) {
      const activeTrack = document.querySelector(`.image_track[data-brand="${currentBrand}"]`);
      if (!activeTrack) return;

      const total = activeTrack.children.length;

      brandIndex[currentBrand] += direction;

      if (brandIndex[currentBrand] < 0) {
        brandIndex[currentBrand] = total - 1;
      }

      if (brandIndex[currentBrand] >= total) {
        brandIndex[currentBrand] = 0;
      }

      activeTrack.style.transform = `translateX(-${brandIndex[currentBrand] * 100}%)`;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        showBrand(tab.dataset.brand);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function (e) {
        e.preventDefault();
        moveImage(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function (e) {
        e.preventDefault();
        moveImage(1);
      });
    }

    brandLeft.addEventListener("mousemove", function (e) {
      const rect = brandLeft.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      fx.style.setProperty("--x", x + "%");
      fx.style.setProperty("--y", y + "%");

      fx.className = "brand_fx on";

      if (currentBrand === "lasvit") fx.classList.add("lasvit");
      if (currentBrand === "glas") fx.classList.add("glas");
      if (currentBrand === "desalto") fx.classList.add("desalto");

      if (currentBrand === "ofyr" && brandIndex.ofyr === 0) {
        fx.classList.add("ofyr");
      }
    });

    brandLeft.addEventListener("mouseleave", function () {
      fx.className = "brand_fx";
    });

    showBrand(currentBrand);
  }

  /* ================= Designer range + 마우스휠 가로 슬라이드 ================= */
  const designerSection = document.querySelector(".designer");
  const designerSlider = document.querySelector(".designer ul");
  const designerRange = document.querySelector(".designer .drag");

  if (designerSection && designerSlider && designerRange) {
    let current = 0;

    function getMaxMove() {
      return Math.max(0, designerSlider.scrollWidth - designerSection.clientWidth);
    }

    function moveDesigner(next) {
      const max = getMaxMove();

      current = Math.min(Math.max(next, 0), max);

      designerSlider.style.transform = `translateX(${-current}px)`;
      designerRange.value = max > 0 ? (current / max) * 100 : 0;
    }

    designerSlider.addEventListener("wheel", function (e) {
      const max = getMaxMove();
      if (max <= 0) return;

      e.preventDefault();

      moveDesigner(current + e.deltaY);
    }, { passive: false });

    designerRange.addEventListener("input", function () {
      const max = getMaxMove();
      moveDesigner(max * (designerRange.value / 100));
    });

    designerSlider.querySelectorAll("img").forEach(function (img) {
      img.draggable = false;
    });

    window.addEventListener("resize", function () {
      moveDesigner(current);
    });
  }

  /* ================= Material 등장 효과 ================= */
  const materialItems = document.querySelectorAll(
    ".desalto_grid > *, .glas_grid > *"
  );

  materialItems.forEach(function (item, index) {
    item.classList.add("reveal");

    if (index % 3 === 0) {
      item.classList.add("left");
    } else if (index % 3 === 1) {
      item.classList.add("right");
    }

    item.style.transitionDelay = (index % 4) * 0.1 + "s";
  });

  const materialObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, {
    threshold: 0.18
  });

  materialItems.forEach(function (item) {
    materialObserver.observe(item);
  });

  /* ================= Be Inspired 무한 슬라이드 + 클릭 중앙 이동 ================= */
  const inspire = document.querySelector(".inspire");
  const inspireTrack = document.querySelector(".inspire ul");

  if (inspire && inspireTrack) {
    const originalItems = Array.from(inspireTrack.children);
    const originalLength = originalItems.length;

    originalItems.forEach(function (item) {
      inspireTrack.appendChild(item.cloneNode(true));
    });

    originalItems.slice().reverse().forEach(function (item) {
      inspireTrack.insertBefore(item.cloneNode(true), inspireTrack.firstChild);
    });

    let inspireItems = Array.from(inspireTrack.children);

    let currentIndex = originalLength + 2;
    let currentX = 0;

    let isDragging = false;
    let startX = 0;
    let startMoveX = 0;
    let downItem = null;

    inspireTrack.querySelectorAll("img").forEach(function (img) {
      img.draggable = false;
    });

    function setActive(index) {
      inspireItems.forEach(function (item) {
        item.classList.remove("active");
      });

      inspireItems[index].classList.add("active");
    }

    function moveToIndex(index, animate) {
      const target = inspireItems[index];
      if (!target) return;

      currentIndex = index;

      inspireTrack.style.transition = animate ? "transform 0.45s ease" : "none";

      const sectionCenter = inspire.clientWidth / 2;
      const itemCenter = target.offsetLeft + target.offsetWidth / 2;

      currentX = sectionCenter - itemCenter;
      inspireTrack.style.transform = `translateX(${currentX}px)`;

      setActive(currentIndex);
    }

    function findClosestIndex() {
      const centerPoint = inspire.clientWidth / 2 - currentX;
      let closestIndex = currentIndex;
      let closestDistance = Infinity;

      inspireItems.forEach(function (item, index) {
        const itemCenter = item.offsetLeft + item.offsetWidth / 2;
        const distance = Math.abs(centerPoint - itemCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex;
    }

    function resetLoop() {
      if (currentIndex < originalLength) {
        currentIndex += originalLength;
        moveToIndex(currentIndex, false);
      }

      if (currentIndex >= originalLength * 2) {
        currentIndex -= originalLength;
        moveToIndex(currentIndex, false);
      }
    }

    inspireTrack.addEventListener("pointerdown", function (e) {
      isDragging = true;
      startX = e.clientX;
      startMoveX = currentX;
      downItem = e.target.closest("li");

      inspireTrack.classList.add("dragging");
      inspireTrack.style.transition = "none";
      inspireTrack.setPointerCapture(e.pointerId);
    });

    inspireTrack.addEventListener("pointermove", function (e) {
      if (!isDragging) return;

      currentX = startMoveX + (e.clientX - startX);
      inspireTrack.style.transform = `translateX(${currentX}px)`;
    });

    inspireTrack.addEventListener("pointerup", function (e) {
      if (!isDragging) return;

      isDragging = false;
      inspireTrack.classList.remove("dragging");

      const moveDistance = Math.abs(e.clientX - startX);
      const targetEl = document.elementFromPoint(e.clientX, e.clientY);
      const upItem = targetEl ? targetEl.closest("li") : null;

      if (moveDistance < 6 && downItem && downItem === upItem) {
        const clickedIndex = inspireItems.indexOf(upItem);
        moveToIndex(clickedIndex, true);
        return;
      }

      moveToIndex(findClosestIndex(), true);
    });

    inspireTrack.addEventListener("transitionend", function () {
      resetLoop();
    });

    window.addEventListener("load", function () {
      moveToIndex(currentIndex, false);
    });

    window.addEventListener("resize", function () {
      moveToIndex(currentIndex, false);
    });

    moveToIndex(currentIndex, false);
  }
});