$(function () {
  // 홈 컨트롤
  $(".quick_tab li, .device_btn img")
    .attr({
      role: "button",
      tabindex: "0",
      draggable: "false"
    })
    .on("keydown", function (event) {
      if (event.which === 13 || event.which === 32) {
        event.preventDefault();
        $(this).trigger("click");
      }
    });


  // 기기 전원
  const DEVICE_ACTIVE_ICON = "img/device_btn_active.png";
  const DEVICE_DEFAULT_ICON = "img/device_btn_default.png";

  const $powerButtons = $(
    ".device > ul > li:nth-child(1) .device_btn img," +
    ".device > ul > li:nth-child(3) .device_btn img"
  );

  $powerButtons.attr({
    "data-power": "on",
    "aria-pressed": "true"
  });

  $powerButtons.on("click", function () {
    const $button = $(this);
    const $device = $button.closest("li");
    const deviceIndex = $device.index();
    const isOn = $button.attr("data-power") === "on";

    if (isOn) {
      $button.attr({
        src: DEVICE_DEFAULT_ICON,
        alt: "전원 꺼짐",
        "data-power": "off",
        "aria-pressed": "false"
      });

      $device
        .removeClass("device_on")
        .addClass("device_off");

      $device.find(".device_status p:last").text("꺼짐");
    } else {
      $button.attr({
        src: DEVICE_ACTIVE_ICON,
        alt: "전원 켜짐",
        "data-power": "on",
        "aria-pressed": "true"
      });

      $device
        .removeClass("device_off")
        .addClass("device_on");

      if (deviceIndex === 0) {
        $device.find(".device_status p:last").text("켜짐");
      } else if (deviceIndex === 2) {
        $device.find(".device_status p:last").text("자동");
      }
    }
  });


  // 에어컨
  const MIN_TEMPERATURE = 18;
  const MAX_TEMPERATURE = 30;

  const $airConditioner =
    $(".device > ul > li:nth-child(2)");

  const $temperatureText =
    $airConditioner.find(".device_status p:last");

  const $minusButton =
    $airConditioner.find(".device_btn img:nth-child(1)");

  const $plusButton =
    $airConditioner.find(".device_btn img:nth-child(2)");

  function getTemperature() {
    const temperature = parseInt(
      $temperatureText.text(),
      10
    );

    if (isNaN(temperature)) {
      return 24;
    }

    return temperature;
  }

  function setTemperature(temperature) {
    let newTemperature = temperature;

    if (newTemperature < MIN_TEMPERATURE) {
      newTemperature = MIN_TEMPERATURE;
    }

    if (newTemperature > MAX_TEMPERATURE) {
      newTemperature = MAX_TEMPERATURE;
    }

    $temperatureText.text(newTemperature + "℃");

    $minusButton
      .toggleClass(
        "control_disabled",
        newTemperature === MIN_TEMPERATURE
      )
      .attr(
        "aria-disabled",
        newTemperature === MIN_TEMPERATURE
      );

    $plusButton
      .toggleClass(
        "control_disabled",
        newTemperature === MAX_TEMPERATURE
      )
      .attr(
        "aria-disabled",
        newTemperature === MAX_TEMPERATURE
      );
  }

  $minusButton.on("click", function () {
    setTemperature(getTemperature() - 1);
  });

  $plusButton.on("click", function () {
    setTemperature(getTemperature() + 1);
  });

  setTemperature(getTemperature());


  // 커튼
  const $curtain =
    $(".device > ul > li:nth-child(4)");

  const $curtainStatus =
    $curtain.find(".device_status p:last");

  const $pauseButton =
    $curtain.find(".device_btn img:nth-child(1)");

  const $moveButton =
    $curtain.find(".device_btn img:nth-child(2)");

  let curtainPosition = 0;
  let curtainDirection = 1;
  let curtainTimer = null;

  function updateCurtainStatus() {
    if (curtainPosition <= 0) {
      curtainPosition = 0;
      $curtainStatus.text("닫힘");
      return;
    }

    if (curtainPosition >= 100) {
      curtainPosition = 100;
      $curtainStatus.text("열림");
      return;
    }

    $curtainStatus.text("부분 열림");
  }

  function stopCurtain() {
    if (curtainTimer !== null) {
      clearInterval(curtainTimer);
      curtainTimer = null;
    }

    $curtain.removeClass("curtain_moving");
    updateCurtainStatus();
  }

  function moveCurtain() {
    if (curtainTimer !== null) {
      return;
    }

    if (curtainPosition <= 0) {
      curtainDirection = 1;
    }

    if (curtainPosition >= 100) {
      curtainDirection = -1;
    }

    $curtain.addClass("curtain_moving");

    if (curtainDirection === 1) {
      $curtainStatus.text("여는 중");
    } else {
      $curtainStatus.text("닫는 중");
    }

    curtainTimer = setInterval(function () {
      curtainPosition =
        curtainPosition + (curtainDirection * 5);

      if (
        curtainPosition <= 0 ||
        curtainPosition >= 100
      ) {
        stopCurtain();
      }
    }, 200);
  }

  $pauseButton.on("click", function () {
    stopCurtain();
  });

  $moveButton.on("click", function () {
    moveCurtain();
  });

  updateCurtainStatus();


// 퀵 모드
const modeStatus = {
  home: {
    entrance: {
      text: "문 잠김",
      state: "normal"
    },
    bedroom: {
      text: "커튼 열림",
      state: "normal"
    },
    bathroom: {
      text: "조명 켜짐",
      state: "normal"
    },
    kitchen: {
      text: "인덕션 꺼짐",
      state: "off"
    }
  },

  sleep: {
    entrance: {
      text: "문 잠김",
      state: "normal"
    },
    bedroom: {
      text: "커튼 닫힘",
      state: "mood"
    },
    bathroom: {
      text: "소등",
      state: "off"
    },
    kitchen: {
      text: "인덕션 꺼짐",
      state: "off"
    }
  },

  away: {
    entrance: {
      text: "외출 보안",
      state: "active"
    },
    bedroom: {
      text: "소등",
      state: "off"
    },
    bathroom: {
      text: "소등",
      state: "off"
    },
    kitchen: {
      text: "인덕션 잠금",
      state: "active"
    }
  },

  movie: {
    entrance: {
      text: "문 잠김",
      state: "normal"
    },
    bedroom: {
      text: "커튼 닫힘",
      state: "mood"
    },
    bathroom: {
      text: "소등",
      state: "off"
    },
    kitchen: {
      text: "인덕션 꺼짐",
      state: "off"
    }
  }
};

function changeQuickMode(mode) {
  const currentMode = modeStatus[mode];

  if (!currentMode) {
    return;
  }

  $(".quick")
    .removeClass(
      "mode_home mode_sleep mode_away mode_movie"
    )
    .addClass("mode_" + mode);

  $(".floor_plan .room_tag").each(function () {
    const $room = $(this);
    const zone = $room.attr("data-zone");
    const roomStatus = currentMode[zone];

    if (!roomStatus) {
      return;
    }

    $room
      .attr("data-status", roomStatus.text)
      .removeClass(
        "status_normal status_active status_mood status_off"
      )
      .addClass("status_" + roomStatus.state);
  });
}

$(".quick_tab li").on("click", function () {
  const $button = $(this);
  const mode = $button.attr("data-mode");

  $button
    .addClass("quick_active")
    .attr({
      "aria-selected": "true",
      "aria-pressed": "true"
    })
    .siblings("li")
    .removeClass("quick_active")
    .attr({
      "aria-selected": "false",
      "aria-pressed": "false"
    });

  changeQuickMode(mode);
});

$(".quick_tab li").each(function () {
  const isActive = $(this).hasClass("quick_active");

  $(this).attr({
    "aria-selected": isActive ? "true" : "false",
    "aria-pressed": isActive ? "true" : "false"
  });
});

const initialMode =
  $(".quick_tab li.quick_active").attr("data-mode") ||
  "home";

changeQuickMode(initialMode);
});