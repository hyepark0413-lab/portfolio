$(function () {
  function setButtonState($button, isActive, isCurtain) {
    $button.toggleClass("is-active", isActive);
    $button.find("img").attr({
      src: isActive
        ? "img/device_btn_active.png"
        : "img/device_btn_default.png",
      alt: isCurtain
        ? (isActive ? "Curtain open" : "Curtain closed")
        : (isActive ? "Power on" : "Power off")
    });
  }

  function updateRange($range) {
    const value = Number($range.val());
    const min = Number($range.attr("min")) || 0;
    const max = Number($range.attr("max")) || 100;
    const percent = ((value - min) / (max - min)) * 100;
    const isCurtain = $range.closest(".curtain_box").length > 0;
    const activeColor = isCurtain ? "#95C991" : "#F8BF61";

    $range.closest(".bar").find(".value").text(`${value}%`);

    if ($range.prop("disabled")) {
      $range.css("background", "#5A5B62");
      return;
    }

    $range.css(
      "background",
      `linear-gradient(
        to right,
        ${activeColor} 0%,
        ${activeColor} ${percent}%,
        #5A5B62 ${percent}%,
        #5A5B62 100%
      )`
    );

    if (isCurtain) {
      const $button = $range.closest(".curtain_box").find(".device_btn");
      setButtonState($button, value < max, true);
    }
  }

  function getControlArea($box) {
    if ($box.find(".light_control").length) {
      return $box.find(".light_control");
    }

    if ($box.find(".air_control").length) {
      return $box.find(".air_control, .color_temp");
    }

    if ($box.find(".purifier_control").length) {
      return $box.find(".color_temp");
    }

    return $();
  }

  function updateDeviceState($button, isActive) {
    const $box = $button.closest(".light_box");
    const $ranges = $box.find(".range");

    if ($box.hasClass("curtain_box")) {
      $ranges.prop("disabled", false);
      return;
    }

    getControlArea($box).toggleClass("control-disabled", !isActive);
    $ranges.prop("disabled", !isActive);

    $ranges.each(function () {
      updateRange($(this));
    });
  }

  $(".range").each(function () {
    updateRange($(this));
  });

  $(".range").on("input change", function () {
    updateRange($(this));
  });

  $(".device_btn").each(function () {
    const $button = $(this);
    const $box = $button.closest(".light_box");

    if ($box.hasClass("curtain_box")) {
      const $range = $box.find(".range");
      const isOpen = Number($range.val()) < Number($range.attr("max"));

      setButtonState($button, isOpen, true);
      updateDeviceState($button, isOpen);
      return;
    }

    const imageSrc = $button.find("img").attr("src") || "";
    const isActive = imageSrc.includes("device_btn_active.png");

    setButtonState($button, isActive, false);
    updateDeviceState($button, isActive);
  });

  $(".device_btn").on("click", function () {
    const $button = $(this);
    const $box = $button.closest(".light_box");
    const nextActive = !$button.hasClass("is-active");

    if ($box.hasClass("curtain_box")) {
      const $range = $box.find(".range");

      $range.val(nextActive ? $range.attr("min") : $range.attr("max"));
      setButtonState($button, nextActive, true);
      updateRange($range);
      return;
    }

    setButtonState($button, nextActive, false);
    updateDeviceState($button, nextActive);
  });

  const MIN_TEMPERATURE = 18;
  const MAX_TEMPERATURE = 30;
  const $temperatureDisplay = $(".air_control span");
  const $temperatureDown = $(".air_control div:first");
  const $temperatureUp = $(".air_control div:last");
  const initialTemperature = parseInt($temperatureDisplay.text(), 10);
  let temperature = Number.isNaN(initialTemperature)
    ? 24
    : Math.min(MAX_TEMPERATURE, Math.max(MIN_TEMPERATURE, initialTemperature));

  function updateTemperature() {
    const isMinimum = temperature === MIN_TEMPERATURE;
    const isMaximum = temperature === MAX_TEMPERATURE;

    $temperatureDisplay.text(`${temperature}°C`);
    $temperatureDown
      .attr("aria-disabled", isMinimum)
      .css("opacity", isMinimum ? 0.35 : 1);
    $temperatureUp
      .attr("aria-disabled", isMaximum)
      .css("opacity", isMaximum ? 0.35 : 1);
  }

  $temperatureDown.on("click", function () {
    temperature = Math.max(MIN_TEMPERATURE, temperature - 1);
    updateTemperature();
  });

  $temperatureUp.on("click", function () {
    temperature = Math.min(MAX_TEMPERATURE, temperature + 1);
    updateTemperature();
  });

  updateTemperature();

  $(".warm, .neutral, .cool").on("click", function () {
    const $button = $(this);
    const $buttonGroup = $button.parent();

    $buttonGroup.find("button").removeClass("color_temp_active");
    $button.addClass("color_temp_active");
  });

  $(".air_control")
    .siblings(".color_temp")
    .find("button")
    .on("click", function () {
      const $button = $(this);
      const $buttonGroup = $button.parent();

      $buttonGroup.find("button").removeClass("fan_active");
      $button.addClass("fan_active");
    });

  $(".purifier_control")
    .siblings(".color_temp")
    .find("button")
    .on("click", function () {
      const $button = $(this);
      const $buttonGroup = $button.parent();

      $buttonGroup.find("button").removeClass("mode_active");
      $button.addClass("mode_active");
    });
});
