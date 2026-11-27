$(function () {
  const STORAGE_KEY = "wallPadModeRoutines";
  const ACTIVE_MODE_KEY = "wallPadActiveMode";

  const modeOrder = ["home", "sleep", "away", "movie"];

  const modeColors = {
    home: "#95C991",
    sleep: "#C3C4C8",
    away: "#F6C76B",
    movie: "#86C5AE"
  };

  const defaultRoutines = {
    home: {
      title: "Home",
      image: "img/mode_home.png",
      lights: 70,
      temp: 24,
      door: "Locked",
      curtain: "Open",
      air: "Auto"
    },
    sleep: {
      title: "Sleep",
      image: "img/mode_sleep.png",
      lights: 10,
      temp: 22,
      door: "Locked",
      curtain: "Closed",
      air: "Auto"
    },
    away: {
      title: "Away",
      image: "img/mode_away.png",
      lights: 0,
      temp: 26,
      door: "Locked",
      curtain: "Closed",
      air: "Auto"
    },
    movie: {
      title: "Movie",
      image: "img/mode_movie.png",
      lights: 0,
      temp: 23,
      door: "Locked",
      curtain: "Closed",
      air: "Auto"
    }
  };

  function loadRoutines() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

      if (!saved) {
        return $.extend(true, {}, defaultRoutines);
      }

      return $.extend(true, {}, defaultRoutines, saved);
    } catch (error) {
      return $.extend(true, {}, defaultRoutines);
    }
  }

  const routines = loadRoutines();
  let selectedMode = "home";
  let draftRoutine = null;

  const $modeBoxes = $(".mode_box");
  const $titleBox = $(".routine_title_box");
  const $functionEdits = $(".routine_setting .function_edit");

  const $lightControl = $functionEdits.eq(0).find(".function_edit_control");
  const $tempControl = $functionEdits.eq(1).find(".function_edit_control");

  const $lightValue = $lightControl.find("span");
  const $tempValue = $tempControl.find("span");
  const $doorValue = $functionEdits.eq(2).children("span");
  const $curtainValue = $functionEdits.eq(3).children("span");
  const $airValue = $functionEdits.eq(4).children("span");

  function cloneRoutine(routine) {
    return $.extend(true, {}, routine);
  }

  function formatLights(value) {
    return value === 0 ? "Off" : value + "%";
  }

  function formatTemp(value) {
    return value + "℃";
  }

  function setDisabledState($button, disabled) {
    $button
      .toggleClass("control_disabled", disabled)
      .attr("aria-disabled", disabled ? "true" : "false");
  }

  function updateControlLimits() {
    setDisabledState(
      $lightControl.find("img:first"),
      draftRoutine.lights <= 0
    );

    setDisabledState(
      $lightControl.find("img:last"),
      draftRoutine.lights >= 100
    );

    setDisabledState(
      $tempControl.find("img:first"),
      draftRoutine.temp <= 18
    );

    setDisabledState(
      $tempControl.find("img:last"),
      draftRoutine.temp >= 30
    );
  }

  function renderRoutineEditor() {
    $titleBox.find("img").attr({
      src: draftRoutine.image,
      alt: draftRoutine.title + " 모드"
    });

    $titleBox
      .find("p")
      .text(draftRoutine.title)
      .css("color", modeColors[selectedMode]);
    $titleBox.find("span").text("선택한 모드 설정");

    $lightValue.text(formatLights(draftRoutine.lights));
    $tempValue.text(formatTemp(draftRoutine.temp));
    $doorValue.text(draftRoutine.door);
    $curtainValue.text(draftRoutine.curtain);
    $airValue.text(draftRoutine.air);

    updateControlLimits();
  }

  function selectMode(modeName) {
    if (!routines[modeName]) {
      return;
    }

    selectedMode = modeName;
    draftRoutine = cloneRoutine(routines[modeName]);

    renderRoutineEditor();
  }

  function updateModeCard(modeName) {
    const modeIndex = modeOrder.indexOf(modeName);
    const $card = $modeBoxes.eq(modeIndex);
    const routine = routines[modeName];

    const $mainItems = $card.find(".function > li");

    $mainItems.eq(0).children("span").text(
      formatLights(routine.lights)
    );

    $mainItems.eq(1).children("span").text(
      formatTemp(routine.temp)
    );

    $mainItems.eq(2).children("span").text(
      routine.door
    );

    const $separateItems = $mainItems
      .eq(3)
      .find("> ul > li");

    $separateItems.eq(0).children("span").text(
      routine.curtain
    );

    $separateItems.eq(1).children("span").text(
      routine.air
    );
  }

  $modeBoxes.each(function (index) {
    const modeName = modeOrder[index];
    const $radio = $(this).find('input[type="radio"]');

    $radio.val(modeName);

    $radio.on("change", function () {
      if (this.checked) {
        selectMode(modeName);
      }
    });
  });

  // 조명: 10% 단위, 0%일 때 Off
  $lightControl.find("img:first").on("click", function () {
    draftRoutine.lights = Math.max(
      0,
      draftRoutine.lights - 10
    );

    renderRoutineEditor();
  });

  $lightControl.find("img:last").on("click", function () {
    draftRoutine.lights = Math.min(
      100,
      draftRoutine.lights + 10
    );

    renderRoutineEditor();
  });

  // 에어컨 설정온도: 18~30℃
  $tempControl.find("img:first").on("click", function () {
    draftRoutine.temp = Math.max(
      18,
      draftRoutine.temp - 1
    );

    renderRoutineEditor();
  });

  $tempControl.find("img:last").on("click", function () {
    draftRoutine.temp = Math.min(
      30,
      draftRoutine.temp + 1
    );

    renderRoutineEditor();
  });

  // 도어락: 잠금/잠금 해제
  $doorValue.on("click", function () {
    draftRoutine.door =
      draftRoutine.door === "Locked"
        ? "Unlocked"
        : "Locked";

    renderRoutineEditor();
  });

  // 커튼: 열림/닫힘
  $curtainValue.on("click", function () {
    draftRoutine.curtain =
      draftRoutine.curtain === "Open"
        ? "Closed"
        : "Open";

    renderRoutineEditor();
  });

  // 공기청정기: 자동/켜짐/꺼짐
  $airValue.on("click", function () {
    const airStates = ["Auto", "On", "Off"];
    const currentIndex = airStates.indexOf(draftRoutine.air);
    const nextIndex = (currentIndex + 1) % airStates.length;

    draftRoutine.air = airStates[nextIndex];
    renderRoutineEditor();
  });

  // 선택한 모드에 설정 적용
  $(".routine_setting > button").on("click", function () {
    routines[selectedMode] = cloneRoutine(draftRoutine);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(routines)
    );

    localStorage.setItem(
      ACTIVE_MODE_KEY,
      selectedMode
    );

    updateModeCard(selectedMode);

    $(this).text("적용 완료");

    const $button = $(this);

    setTimeout(function () {
      $button.text("적용하기");
    }, 1000);
  });

  // 저장된 설정을 각 모드 카드에 표시
  $.each(modeOrder, function (_, modeName) {
    updateModeCard(modeName);
  });

  const checkedMode =
    $modeBoxes
      .find('input[type="radio"]:checked')
      .val() || "home";

  selectMode(checkedMode);
});
