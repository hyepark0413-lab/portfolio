// **컴포넌트 분리**
//1. function 이름() + return() ->필수 기본구조
//2. return 안에 빈태그 또는 div
//3. 빈태그 or div 안에 컴포넌트 이름 맘대로 만들기
//4. 만든 각 컴포넌트 안에 원본 html의 해당 파트 복붙
//5. class -> 전부 className으로 바꾸기
//닫힘 태그 없는 태그들 끝에 / 꼭 입력 (input,img 등)
//맨 하단에 rendering 꼭 써주기


function Boe() {
  React.useEffect(function () {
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
  }, []);

  return (
    <div>
      <Hero />
      <ScrollHeader />
      <Philosophy />
      <Curated />
      <Brand />
      <Designer />
      <Material />
      <Inspire />
      <Showroom />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <>
      <section className="hero">
        <div><img src="img/main_hero.jpg" alt="배경이미지" /></div>
        <h1 className="title">BOE</h1>

        {/* ###상단 고정 내비### */}
        <header className="top_header">
          <nav className="top_left_nav">
            <ul>
              <li><a href="#">BRAND</a></li>
              <li><a href="#">DESIGNER</a></li>
              <li><a href="#">EXHIBITION</a></li>
            </ul>
          </nav>

          <h1><a href="index.html"><img src="img/logo_gold.png" alt="로고" /></a></h1>

          <nav className="top_right_nav">
            <ul>
              <li><a href="#">PRESS</a></li>
              <li><a href="#">CONTACT</a></li>
              <li><a href="#"><img src="img/icon_insta_white.png" alt="SNS 아이콘" /></a></li>
              <li>
                <a href="#"><img src="img/icon_search_white.png" alt="검색" /></a>
                <input type="text" className="search_input" placeholder="search" />
              </li>
            </ul>
          </nav>
        </header>
      </section>
    </>
  );
}

function ScrollHeader() {
  return (
    <>
      <header className="scroll_header">
        <nav className="scroll_left_nav">
          <ul>
            <li><a href="#">BRAND</a></li>
            <li><a href="#">DESIGNER</a></li>
            <li><a href="#">EXHIBITION</a></li>
          </ul>
        </nav>

        <h1><a href="index.html"><img src="img/logo_gold.png" alt="로고" /></a></h1>

        <nav className="scroll_right_nav">
          <ul>
            <li><a href="#">PRESS</a></li>
            <li><a href="#">CONTACT</a></li>
            <li><a href="#"><img src="img/icon_insta_black.png" alt="SNS 아이콘" /></a></li>
            <li>
              <a href="#"><img src="img/icon_search_black.png" alt="검색" /></a>
              <input type="text" className="search_input" placeholder="search" />
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

function Philosophy() {
  return (
    <>
      <section className="philosophy">
        <video autoPlay muted loop playsInline>
          <source src="video/philosophy_video.mp4" type="video/mp4" />
        </video>
        <div className="Ptxt_main">
          <h1>Philosophy</h1>
          <div className="Pdivider"></div>
          <p>A Quiet Point of View</p>
        </div>

        <div className="Ptxt_sub">
          <p>
            We collect forms, materials, and atmospheres that stay with a room. <br />
            Not just furniture, but the temperature of a room. <br />
            The room begins where objects learn to stay quiet..
          </p>
        </div>
      </section>
    </>
  );
}

function Curated() {
  return (
    <>
      <section className="curated_space">
        {/* ### 이미지 autoflow ### */}
        <ul className="autoflow_image">
          <li><a href="#"><img src="img/space_cur09.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur01.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur03.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur12.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur02.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur04.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur05.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur06.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur07.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur08.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur10.jpg" alt="이미지" /></a></li>
          <li><a href="#"><img src="img/space_cur11.jpg" alt="이미지" /></a></li>
        </ul>

        {/* ### 이미지 앞 검정 박스 ### */}
        <div className="front_box">
          <div className="F_txt">
            <h2>Curated Spaces</h2>
            <div className="Fdivider"></div>
            <p>Forms, lighting, and objects quietly composed for the way you live. Each piece is selected to bring balance, texture, and a quiet sense of presence into the room.</p>
          </div>
          <a href="#" className="Cbtn">Sense the Atmosphere</a>
        </div>
      </section>
    </>
  );
}

function Brand() {
  return (
    <>
      <section className="brand">
        <div className="brand_txt">
    <h2>Selected Atmospheres</h2>
    <p>A few names, chosen for the way they change the room, where light, material, and form settle into a quiet atmosphere.</p>
  </div>
        {/* ### 왼쪽 이미지 탭 전체 wrap ### */}
        <div className="brand_left">
          {/* LASVIT */}
          <div className="image_track active" data-brand="lasvit">
            <div className="image_item">
              <img className="default" src="img/lasvit_main01.jpg" alt="이미지" />
              <img className="hover" src="img/lasvit_main01_hover.jpg" alt="이미지" />
            </div>

            <div className="image_item">
              <img className="default" src="img/lasvit_main02.jpg" alt="이미지" />
              <img className="hover" src="img/lasvit_main02_hover.jpg" alt="이미지" />
            </div>

            <div className="image_item">
              <img className="default" src="img/lasvit_main03.jpg" alt="이미지" />
              <img className="hover" src="img/lasvit_main03_hover.jpg" alt="이미지" />
            </div>

            <div className="image_item">
              <img className="default" src="img/lasvit_main04.jpg" alt="이미지" />
              <img className="hover" src="img/lasvit_main04_hover.jpg" alt="이미지" />
            </div>
          </div>

          {/* GLAS */}
          <div className="image_track" data-brand="glas">
            <div className="image_item"><img src="img/glas_main01.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/glas_main02.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/glas_main03.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/glas_main04.png" alt="이미지" /></div>
            <div className="image_item"><img src="img/glas_main05.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/glas_main06.jpg" alt="이미지" /></div>
          </div>

          {/* Desalto */}
          <div className="image_track" data-brand="desalto">
            <div className="image_item"><img src="img/desalto_main01.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/desalto_main02.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/desalto_main03.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/desalto_main04.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/desalto_main05.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/desalto_main06.jpg" alt="이미지" /></div>
            <div className="image_item"><img src="img/desalto_main07.jpg" alt="이미지" /></div>
          </div>

          {/* OFYR */}
          <div className="image_track" data-brand="ofyr">
            <div><img src="img/ofyr_main01.jpg" alt="이미지" /></div>
            <div><img src="img/ofyr_main02.jpg" alt="이미지" /></div>
            <div><img src="img/ofyr_main03.jpg" alt="이미지" /></div>
            <div><img src="img/ofyr_main04.jpg" alt="이미지" /></div>
            <div><img src="img/ofyr_main05.jpg" alt="이미지" /></div>
            <div><img src="img/ofyr_main06.jpg" alt="이미지" /></div>
          </div>

          <div className="arrow">
            <a className="prev"><img src="img/icon_arrow_prev.png" alt="이전" /></a>
            <a className="next"><img src="img/icon_arrow_next.png" alt="다음" /></a>
          </div>
        </div>

        {/* ### 오른쪽 버튼 탭 ### */}
        <ul className="button_area">
          <li className="brand_tab active" data-brand="lasvit">
            <p><span>01</span>Lasvit</p>
            <small>LIGHTS</small>
          </li>

          <li className="brand_tab" data-brand="glas">
            <p><span>02</span>Glas</p>
            <small>GLASS</small>
          </li>

          <li className="brand_tab" data-brand="desalto">
            <p><span>03</span>Desalto</p>
            <small>LIVING</small>
          </li>

          <li className="brand_tab" data-brand="ofyr">
            <p><span>04</span>OFYR</p>
            <small>OUTDOOR</small>
          </li>
        </ul>
      </section>
    </>
  );
}

function Designer() {
  return (
    <>
      <section className="designer">
        <h2>Designers</h2>
        <ul>
          <li>
            <div className="designer_card"><img src="img/designer01.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>Sergio Bicego</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">Saba Italia</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer02.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>Marc Krusin</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">Knoll</p>
              <p className="hover_txt2">Desalto</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer03.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>Ludovica Serafini</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">Poltrona Frau</p>
              <p className="hover_txt2">Artemide</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer04.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>Patricia Urquiola </h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">Lissoni Associati</p>
              <p className="hover_txt2">Glas Italia</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer05.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>967arch</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">Archiproducts</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer06.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>GIL COSTE</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">Saba Italia</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer07.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>Lissoni & Partners</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">Saba Italia</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer08.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>Jaime Hayon</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">Wittman</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer09.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>Bernhard Müller</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">More</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer10.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>Bernhard Müller</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">More</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>

          <li>
            <div className="designer_card"><img src="img/designer11.jpg" alt="이미지" /></div>
            <div className="hoverbox">
              <h3>Magnus Læssøe </h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              <p className="hover_txt2">Mazo</p>
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>
        </ul>
        <input type="range" min="0" max="100" defaultValue="0" className="drag" />
      </section>
    </>
  );
}

function Material() {
  return (
    <>
      <section className="material">
        <h2>Material, Refined</h2>
        <div className="desalto_wrap">
          <h2>DESALTO</h2>
          <div className="desalto_grid">
            <div className="grid1"><img src="img/material_metal02.jpeg" alt="이미지" /></div>
            <p className="grid2">Where metal finds its purest voice. The ultimate expression of metal. Refined soul of metal design. In its polished weight and silent tension, the material becomes a language of clarity, depth, and timeless restraint.</p>
            <p className="grid3"> Desalto&apos;s refined metal craftsmanship gives rise to the Clay Table, a piece of restrained proportion and sculptural refinement. Metal is shaped not only for strength, but for emotion: softened by proportion, sharpened by detail, and elevated through a precise architectural eye.</p>
            <div className="grid4"><img src="img/material_metal01.jpg" alt="이미지" /></div>
            <div className="grid5"><img src="img/material_metal03.jpeg" alt="이미지" /></div>
          </div>
        </div>

        <div className="glas_wrap">
          <h2>GLAS</h2>
          <div className="glas_grid">
            <p className="grid1">
              When imagining the Shimmer Collection, one may first think of the transparent finish, with its intuitive brilliance and vivid reflection of light. It responds to every shift of its color, shadow, and light to pass through the piece like a quiet visual rhythm.
            </p>
            <div className="grid2"><img src="img/material_glass01.jpg" alt="이미지" /></div>
            <div className="grid3"><img src="img/material_glass02.jpg" alt="이미지" /></div>
            <p className="grid4">Yet in high-end spaces that seek true quiet luxury, the opal finish reveals its value by softening direct reflection and diffusing light gently throughout the room.</p>
          </div>
        </div>
      </section>
    </>
  );
}

function Inspire() {
  return (
    <>
      <section className="inspire">
        <h2>Be Inspired</h2>
        <p>Discover complete interiors shaped by furniture, light, and material.</p>

        <ul>
          <li><img src="img/inspired01.jpg" alt="이미지" /></li>
          <li><img src="img/inspired02.jpg" alt="이미지" /></li>
          <li className="active"><img src="img/inspired03.jpeg" alt="이미지" /></li>
          <li><img src="img/inspired04.jpg" alt="이미지" /></li>
          <li><img src="img/inspired05.jpeg" alt="이미지" /></li>
          <li><img src="img/inspired06.jpg" alt="이미지" /></li>
          <li><img src="img/inspired07.png" alt="이미지" /></li>
          <li><img src="img/inspired08.png" alt="이미지" /></li>
        </ul>
      </section>
    </>
  );
}

function Showroom() {
  return (
    <>
      <section className="showroom">
        <div className="showroom_image"><img src="img/showroom.png" alt="이미지" /></div>
        <h2>BOE_COLLECTION</h2>
        <div className="info">
          <h3>With BOE</h3>
          <address>강남구 논현동 95-16, BOE</address>
          <p>FREE VALET SERVICE</p>
          <p>TEL. 02 517 6326</p>
          <a href="#" className="Ibtn">CONTACT</a>
        </div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <>
      <footer>
        <div>
          <h1><img src="img/logo_white.png" alt="로고" /></h1>

          <ul>
            <li>COMPANY 주식회사 보에</li>
            <li>CEO 이신희</li>
            <li>사업자등록번호 767-86-01426</li>
            <li>통신판매신고 제2020-서울강남-02609호</li>
            <li>ADDRESS 서울시 강남구 논현동 95-15</li>
            <li><span>이용약관</span><span>개인정보처리방침</span><span>ABOUT</span></li>
            <li>Copyright ⓒ 2026 bo-e All rights reserved.</li>
          </ul>
        </div>
      </footer>
    </>
  );
}

// 렌더링
ReactDOM.render(
  <Boe />,
  document.getElementById("root")
);