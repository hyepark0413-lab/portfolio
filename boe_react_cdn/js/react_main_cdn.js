const curatedImages = [
  "space_cur09.jpg",
  "space_cur01.jpg",
  "space_cur03.jpg",
  "space_cur12.jpg",
  "space_cur02.jpg",
  "space_cur04.jpg",
  "space_cur05.jpg",
  "space_cur06.jpg",
  "space_cur07.jpg",
  "space_cur08.jpg",
  "space_cur10.jpg",
  "space_cur11.jpg"
];

const navBrands = [
  ["lasvit","Lasvit","LIGHTS"],
  ["glas","Glas","GLASS"],
  ["desalto","Desalto","LIVING"],
  ["ofyr","OFYR","OUTDOOR"]
];

const brandImages = [
  [
    ["lasvit_main01.jpg","lasvit_main01_hover.jpg"],
    ["lasvit_main02.jpg","lasvit_main02_hover.jpg"],
    ["lasvit_main03.jpg","lasvit_main03_hover.jpg"],
    ["lasvit_main04.jpg","lasvit_main04_hover.jpg"]
  ],
  [
    ["glas_main01.jpg"],
    ["glas_main02.jpg"],
    ["glas_main03.jpg"],
    ["glas_main04.png"],
    ["glas_main05.jpg"],
    ["glas_main06.jpg"]
  ],
  [
    ["desalto_main01.jpg"],
    ["desalto_main02.jpg"],
    ["desalto_main03.jpg"],
    ["desalto_main04.jpg"],
    ["desalto_main05.jpg"],
    ["desalto_main06.jpg"],
    ["desalto_main07.jpg"]
  ],
  [
    ["ofyr_main01.jpg"],
    ["ofyr_main02.jpg"],
    ["ofyr_main03.jpg"],
    ["ofyr_main04.jpg"],
    ["ofyr_main05.jpg"],
    ["ofyr_main06.jpg"]
  ]
];

const designers = [
  ["designer01.jpg","Sergio Bicego",["Saba Italia"]],
  ["designer02.jpg","Marc Krusin",["Knoll","Desalto"]],
  ["designer03.jpg","Ludovica Serafini",["Poltrona Frau","Artemide"]],
  ["designer04.jpg","Patricia Urquiola",["Lissoni Associati","Glas Italia"]],
  ["designer05.jpg","967arch",["Archiproducts"]],
  ["designer06.jpg","GIL COSTE",["Saba Italia"]],
  ["designer07.jpg","Lissoni & Partners",["Saba Italia"]],
  ["designer08.jpg","Jaime Hayon",["Wittman"]],
  ["designer09.jpg","Bernhard Müller",["More"]],
  ["designer10.jpg","Bernhard Müller",["More"]],
  ["designer11.jpg","Magnus Læssøe",["Mazo"]]
];

const inspireImages = [
  "inspired01.jpg",
  "inspired02.jpg",
  "inspired03.jpeg",
  "inspired04.jpg",
  "inspired05.jpeg",
  "inspired06.jpg",
  "inspired07.png",
  "inspired08.png"
];

function watchScrollHeader(root, listen) {
  const hero = root.querySelector(".hero");
  const scrollHeader = root.querySelector(".scroll_header");

  if (!hero || !scrollHeader) return;

  let lastScrollY = window.scrollY;

  listen(window, "scroll", function () {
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

function enableSectionScroll(root, listen) {
  const pageSections = Array.from(root.querySelectorAll(
    ".hero, .philosophy, .curated_space, .brand, .designer, .material, .inspire, .showroom, footer"
  ));

  let sectionScrollLock = false;
  let frameId;
  let unlockTimer;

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
        frameId = requestAnimationFrame(animate);
      }
    }

    frameId = requestAnimationFrame(animate);
  }

  listen(window, "wheel", function (e) {
    if (e.deltaY <= 0 || Math.abs(e.deltaX) > e.deltaY) return;

    if (sectionScrollLock) {
      e.preventDefault();
      return;
    }

    if (e.target.closest?.(".designer, .material")) {
      return;
    }

    const currentSectionIndex = getNearestSectionIndex();
    const currentSection = pageSections[currentSectionIndex];
    const nextSection = pageSections[currentSectionIndex + 1];

    if (!nextSection || !currentSection.matches(".hero, .philosophy")) return;

    e.preventDefault();

    sectionScrollLock = true;

    smoothScrollTo(getPageY(nextSection), 1050);

    unlockTimer = setTimeout(function () {
      sectionScrollLock = false;
    }, 1150);
  }, { passive: false });
  return () => {
    cancelAnimationFrame(frameId);
    clearTimeout(unlockTimer);
  };
}

function observeSectionMotion(root) {
  const itemsBySection = {
    ".philosophy": ".Ptxt_main, .Ptxt_sub",
    ".curated_space": ".autoflow_image, .front_box",
    ".brand": ".brand_txt, .brand_left, .button_area",
    ".designer": ":scope > h2, :scope > ul, .drag",
    ".inspire": ":scope > h2, :scope > p, :scope > ul"
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      target.classList.toggle("motion_on", isIntersecting);
    });
  }, { threshold: 0.18 });

  Object.entries(itemsBySection).forEach(([selector, itemSelector]) => {
    const section = root.querySelector(selector);
    if (!section) return;

    section.classList.add("motion_section");
    section.querySelectorAll(itemSelector).forEach((item, index) => {
      item.classList.add("motion_item");
      item.style.transitionDelay = Math.min(index * 0.14, 0.42) + "s";
    });
    observer.observe(section);
  });

  return () => observer.disconnect();
}

function revealPhilosophy(root, listen) {
  const philosophySection = root.querySelector(".philosophy");

  if (philosophySection) {
    const phItems = philosophySection.querySelectorAll(
      ".Ptxt_main h1, .Pdivider, .Ptxt_main p, .Ptxt_sub"
    );

    phItems.forEach(function (item, index) {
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

    listen(window, "scroll", showPhilosophy);
    listen(window, "resize", showPhilosophy);
    showPhilosophy();
  }
}

function animateCurated(root, listen) {
  const autoTrack = root.querySelector(".autoflow_image");

  if (autoTrack) {
    const originalItems = Array.from(autoTrack.children);

    const copies = originalItems.map(cloneSlide);
    autoTrack.append(...copies);
    let frameId;
    let autoX = 0;
    const autoSpeed = 0.35;
    let isDragging = false;
    let startX = 0;
    let startAutoX = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0;

    autoTrack.querySelectorAll("img, a").forEach(function (el) {
      el.draggable = false;

      listen(el, "dragstart", function (e) {
        e.preventDefault();
      });
    });

    function getLoopWidth() {
      return copies[0].offsetLeft - originalItems[0].offsetLeft;
    }

    function setAutoPosition() {
      const loopWidth = getLoopWidth();

      if (loopWidth <= 0) return;
      autoX = ((autoX % loopWidth) - loopWidth) % loopWidth;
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

      frameId = requestAnimationFrame(autoFlow);
    }

    autoFlow();

    listen(autoTrack, "pointerdown", function (e) {
      isDragging = true;
      startX = e.clientX;
      startAutoX = autoX;
      lastX = e.clientX;
      lastTime = performance.now();
      velocity = 0;

      autoTrack.style.cursor = "grabbing";
      autoTrack.setPointerCapture(e.pointerId);
    });

    listen(autoTrack, "pointermove", function (e) {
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

    listen(autoTrack, "pointerup", endAutoDrag);
    listen(autoTrack, "pointercancel", endAutoDrag);
    listen(autoTrack, "lostpointercapture", endAutoDrag);

    return () => {
      cancelAnimationFrame(frameId);
      copies.forEach((item) => item.remove());
      autoTrack.style.transform = "";
      endAutoDrag();
    };
  }
}

function scrollDesigners(root, listen) {
  const designerSection = root.querySelector(".designer");
  const designerSlider = root.querySelector(".designer ul");
  const designerRange = root.querySelector(".designer .drag");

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

    listen(designerSlider, "wheel", function (e) {
      const max = getMaxMove();
      if (max <= 0) return;

      e.preventDefault();

      moveDesigner(current + e.deltaY);
    }, { passive: false });

    listen(designerRange, "input", function () {
      const max = getMaxMove();
      moveDesigner(max * (designerRange.value / 100));
    });

    designerSlider.querySelectorAll("img").forEach(function (img) {
      img.draggable = false;
    });

    listen(window, "resize", function () {
      moveDesigner(current);
    });
  }
}

function revealMaterials(root) {
  const materialItems = root.querySelectorAll(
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
  return () => materialObserver.disconnect();
}

function slideInspiration(root, listen) {
  const inspire = root.querySelector(".inspire");
  const inspireTrack = root.querySelector(".inspire ul");

  if (inspire && inspireTrack) {
    const originalItems = Array.from(inspireTrack.children);
    const originalLength = originalItems.length;

    const leadingCopies = originalItems.map(cloneSlide);
    const trailingCopies = originalItems.map(cloneSlide);
    inspireTrack.prepend(...leadingCopies);
    inspireTrack.append(...trailingCopies);
    const inspireItems = [...leadingCopies, ...originalItems, ...trailingCopies];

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

    listen(inspireTrack, "pointerdown", function (e) {
      isDragging = true;
      startX = e.clientX;
      startMoveX = currentX;
      downItem = e.target.closest("li");

      inspireTrack.classList.add("dragging");
      inspireTrack.style.transition = "none";
      inspireTrack.setPointerCapture(e.pointerId);
    });

    listen(inspireTrack, "pointermove", function (e) {
      if (!isDragging) return;

      currentX = startMoveX + (e.clientX - startX);
      inspireTrack.style.transform = `translateX(${currentX}px)`;
    });

    listen(inspireTrack, "pointerup", function (e) {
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

    function cancelDrag() {
      if (!isDragging) return;
      isDragging = false;
      inspireTrack.classList.remove("dragging");
      moveToIndex(findClosestIndex(), true);
    }

    listen(inspireTrack, "pointercancel", cancelDrag);
    listen(inspireTrack, "lostpointercapture", cancelDrag);
    listen(inspireTrack, "transitionend", function (event) {
      if (event.target === inspireTrack && event.propertyName === "transform") resetLoop();
    });

    listen(window, "load", function () {
      moveToIndex(currentIndex, false);
    });

    listen(window, "resize", function () {
      moveToIndex(currentIndex, false);
    });

    moveToIndex(currentIndex, false);

    return () => {
      [...leadingCopies, ...trailingCopies].forEach((item) => item.remove());
      inspireTrack.classList.remove("dragging");
      inspireTrack.style.transition = "";
      inspireTrack.style.transform = "";
    };
  }
}

function cloneSlide(item) {
  const copy = item.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  copy.querySelectorAll("a").forEach((link) => { link.tabIndex = -1; });
  return copy;
}

function Boe() {
  const root = React.useRef(null);

  React.useEffect(() => {
    const controller = new AbortController();
    const listen = (element, event, handler, options) => {
      element.addEventListener(event, handler, { ...options, signal: controller.signal });
    };
    const cleanups = [
      watchScrollHeader(root.current, listen),
      enableSectionScroll(root.current, listen),
      observeSectionMotion(root.current),
      revealPhilosophy(root.current, listen),
      animateCurated(root.current, listen),
      scrollDesigners(root.current, listen),
      revealMaterials(root.current),
      slideInspiration(root.current, listen),
    ];

    return () => {
      controller.abort();
      cleanups.forEach((cleanup) => cleanup?.());
    };
  }, []);

  return (
    <div ref={root}>
      <Hero />
      <Header scroll />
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

function Header({ scroll = false }) {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const searchInput = React.useRef(null);
  const searchId = React.useId();
  const iconColor = scroll ? "black" : "white";

  React.useEffect(() => {
    if (searchOpen) searchInput.current.focus();
  }, [searchOpen]);

  return (
    <header className={scroll ? "site_header scroll_header" : "site_header top_header"}>
      <nav className="left_nav">
        <ul>
          {["BRAND", "DESIGNER", "EXHIBITION"].map((label) => (
            <li key={label}><a href="#">{label}</a></li>
          ))}
        </ul>
      </nav>
      <div className="header_logo"><a href="index.html"><img src="img/logo_gold.png" alt="BOE" /></a></div>
      <nav className="right_nav">
        <ul>
          <li><a href="#">PRESS</a></li>
          <li><a href="#">CONTACT</a></li>
          <li><a href="#"><img src={"img/icon_insta_" + iconColor + ".png"} alt="SNS 아이콘" /></a></li>
          <li>
            <button type="button" className="search_toggle" aria-label="검색" aria-expanded={searchOpen}
              aria-controls={searchId} onClick={() => setSearchOpen(!searchOpen)}>
              <img src={"img/icon_search_" + iconColor + ".png"} alt="" />
            </button>
            <input type="search" id={searchId} ref={searchInput} aria-label="검색어" placeholder="search"
              className={searchOpen ? "search_input open" : "search_input"} tabIndex={searchOpen ? 0 : -1} />
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero_image"><img src="img/main_hero.jpg" alt="배경이미지" /></div>
      <h1 className="title">BOE</h1>
      <Header />
    </section>
  );
}

function Philosophy() {
  return (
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
          The room begins where objects learn to stay quiet.
        </p>
      </div>
    </section>
  );
}

function Curated() {
  return (
    <section className="curated_space">
      {/* ### 이미지 autoflow ### */}
      <ul className="autoflow_image">
        {curatedImages.map((image) => (
          <li key={image}><a href="#"><img src={"img/" + image} alt="이미지" /></a></li>
        ))}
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
  );
}

function Brand() {
  const [brand, setBrand] = React.useState(0);
  const [slide, setSlide] = React.useState(0);
  const [effectVisible, setEffectVisible] = React.useState(false);
  const effectsLayer = React.useRef(null);
  const brandId = navBrands[brand][0];
  const effectClass = effectVisible
    ? " on" + (brandId !== "ofyr" || slide === 0 ? " " + brandId : "")
    : "";

  function moveSlide(direction) {
    const total = brandImages[brand].length;
    setSlide((index) => (index + direction + total) % total);
  }

  function moveEffect(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    effectsLayer.current.style.setProperty("--x", ((event.clientX - rect.left) / rect.width) * 100 + "%");
    effectsLayer.current.style.setProperty("--y", ((event.clientY - rect.top) / rect.height) * 100 + "%");
    setEffectVisible(true);
  }

  return (
    <section className="brand">
      <div className="brand_txt">
        <h2>Selected Atmospheres</h2>
        <p>A few names, chosen for the way they change the room, where light, material, and form settle into a quiet atmosphere.</p>
      </div>
      <div className="brand_left" onMouseMove={moveEffect} onMouseLeave={() => setEffectVisible(false)}>
        <div key={brandId} className="image_track active" data-brand={brandId}
          style={{ transform: "translateX(" + (-slide * 100) + "%)" }}>
          {brandImages[brand].map(([image, hoverImage]) => (
            <div key={image} className="image_item">
              <img className="default" src={"img/" + image} alt="이미지" />
              {hoverImage && <img className="hover" src={"img/" + hoverImage} alt="" />}
            </div>
          ))}
        </div>
        <div className="arrow">
          <button type="button" className="prev" aria-label="이전 이미지" onClick={() => moveSlide(-1)}>
            <img src="img/icon_arrow_prev.png" alt="" />
          </button>
          <button type="button" className="next" aria-label="다음 이미지" onClick={() => moveSlide(1)}>
            <img src="img/icon_arrow_next.png" alt="" />
          </button>
        </div>
        <div ref={effectsLayer} className={"brand_fx" + effectClass} aria-hidden="true" />
      </div>
      <ul className="button_area">
        {navBrands.map(([id, name, category], index) => (
          <li key={id}>
            <button type="button" className={index === brand ? "brand_tab active" : "brand_tab"}
              aria-pressed={index === brand} onClick={() => { setBrand(index); setSlide(0); }}>
              <span className="brand_name"><span>{String(index + 1).padStart(2, "0")}</span>{name}</span>
              <small>{category}</small>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Designer() {
  return (
    <section className="designer">
      <h2>Designers</h2>
      <ul>
        {designers.map(([image, name, brands]) => (
          <li key={image}>
            <div className="designer_card"><img src={"img/" + image} alt={name} /></div>
            <div className="hoverbox">
              <h3>{name}</h3>
              <p className="hover_txt1">Brand</p>
              <div className="Hdivider"></div>
              {brands.map((brand) => <p key={brand} className="hover_txt2">{brand}</p>)}
              <a href="#" className="Hbtn">View the Piece</a>
            </div>
          </li>
        ))}
      </ul>
      <input type="range" min="0" max="100" defaultValue="0" className="drag" />
    </section>
  );
}

function Material() {
  return (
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
  );
}

function Inspire() {
  return (
    <section className="inspire">
      <h2>Be Inspired</h2>
      <p>Discover complete interiors shaped by furniture, light, and material.</p>

      <ul>
        {inspireImages.map((image, index) => (
          <li key={image} className={index === 2 ? "active" : undefined}>
            <img src={"img/" + image} alt="이미지" />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Showroom() {
  return (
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
  );
}

function Footer() {
  return (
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
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Boe />);
