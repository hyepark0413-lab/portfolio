$(function () {
  // 00시부터 24시까지 한 시간 단위 사용량
  const hourlyUsage = [
    0.13, 0.11, 0.09, 0.08,
    0.12, 0.11, 0.13, 0.15,
    0.20, 0.34, 0.36, 0.43,
    0.43, 0.34, 0.27, 0.21,
    0.30, 0.19, 0.21, 0.15,
    0.11, 0.09, 0.13, 0.12
  ];

  // SVG 요소 생성에 필요한 주소
  const svgNamespace = "http://www.w3.org/2000/svg";

  // 그래프와 표시 요소
  const $chart = $("#hourlyChart");
  const chartElement = $chart[0];
  const $tooltip = $(".chart_tooltip");
  const $tooltipUsage = $(".tooltip_usage");
  const $tooltipTime = $(".tooltip_time");
  const $todayTotal = $("#todayTotal");

  // SVG 내부 좌표와 여백
  const chartWidth = $chart.width() || 1000;
  const chartHeight = $chart.height() || 100;
  $chart.attr("viewBox", "0 0 " + chartWidth + " " + chartHeight);
  const marginLeft = 42;
  const marginRight = 8;
  const marginTop = 26;
  const marginBottom = 18;
  const graphWidth = chartWidth - marginLeft - marginRight;
  const graphHeight = chartHeight - marginTop - marginBottom;

  // Y축 최댓값
  const maxUsage = 1.5;

  // SVG 태그 생성
  function createSvgElement(tagName, attributes, className) {
    const element = document.createElementNS(svgNamespace, tagName);

    $.each(attributes, function (name, value) {
      element.setAttribute(name, value);
    });

    if (className) {
      element.setAttribute("class", className);
    }

    chartElement.appendChild(element);
    return element;
  }

  // 시간 값을 X좌표로 변환
  function getX(hourIndex) {
    const pointGap = graphWidth / (hourlyUsage.length - 1);
    return marginLeft + pointGap * hourIndex;
  }

  // 사용량을 Y좌표로 변환
  function getY(usage) {
    const usageRatio = usage / maxUsage;
    const usageHeight = usageRatio * graphHeight;
    return marginTop + graphHeight - usageHeight;
  }

  // 시간을 두 자리로 표시
  function formatHour(hour) {
    if (hour < 10) {
      return "0" + hour;
    }

    return String(hour);
  }

  // Y축 눈금과 가로선
  const yTicks = [0, 0.5, 1, 1.5];

  $.each(yTicks, function (index, value) {
    const y = getY(value);

    createSvgElement("line", {
      x1: marginLeft,
      y1: y,
      x2: chartWidth - marginRight,
      y2: y
    }, "chart_grid_line");

    const yLabel = createSvgElement("text", {
      x: 0,
      y: y + 4
    }, "chart_axis_text");

    yLabel.textContent = value;
  });

  // X축 시간
  const timeLabels = [0, 4, 8, 12, 16, 20, 24];

  $.each(timeLabels, function (index, hour) {
    const x = marginLeft + (hour / 24) * graphWidth;
    let textAnchor = "middle";

    if (hour === 0) {
      textAnchor = "start";
    }

    if (hour === 24) {
      textAnchor = "end";
    }

    const xLabel = createSvgElement("text", {
      x: x,
      y: chartHeight - 2,
      "text-anchor": textAnchor
    }, "chart_axis_text");

    xLabel.textContent = formatHour(hour);
  });

  // 시간별 좌표 연결
  const linePoints = [];

  $.each(hourlyUsage, function (hour, usage) {
    const x = getX(hour);
    const y = getY(usage);
    linePoints.push(x + "," + y);
  });

  createSvgElement("polyline", {
    points: linePoints.join(" ")
  }, "chart_usage_line");

  // 선택한 시간의 세로선
  const selectedLine = createSvgElement("line", {
    x1: 0,
    y1: marginTop,
    x2: 0,
    y2: marginTop + graphHeight
  }, "chart_selected_line");

  // 선택한 시간의 사용량 점
  const selectedPoint = createSvgElement("circle", {
    cx: 0,
    cy: 0,
    r: 6
  }, "chart_selected_point");

  // 손가락으로 누를 수 있는 24개 시간 영역
  const oneHourTouchWidth = graphWidth / 24;

  $.each(hourlyUsage, function (hour, usage) {
    const touchArea = createSvgElement("rect", {
      x: marginLeft + oneHourTouchWidth * hour,
      y: marginTop,
      width: oneHourTouchWidth,
      height: graphHeight,
      tabindex: 0,
      role: "button",
      "aria-label": hour + "시부터 " + (hour + 1) + "시까지 " + usage + "킬로와트시"
    }, "chart_touch_area");

    $(touchArea).attr("data-hour", hour);
  });

  // 시간 영역 선택
  $(".chart_touch_area").on("click", function () {
    const selectedHour = Number($(this).attr("data-hour"));
    const selectedUsage = hourlyUsage[selectedHour];
    const selectedX = getX(selectedHour);
    const selectedY = getY(selectedUsage);

    selectedLine.setAttribute("x1", selectedX);
    selectedLine.setAttribute("x2", selectedX);
    selectedLine.style.opacity = "0.55";

    selectedPoint.setAttribute("cx", selectedX);
    selectedPoint.setAttribute("cy", selectedY);
    selectedPoint.style.opacity = "1";

    const startHour = formatHour(selectedHour);
    const endHour = formatHour(selectedHour + 1);

    $tooltipUsage.text(selectedUsage.toFixed(2) + " kWh");
    $tooltipTime.text(startHour + ":00–" + endHour + ":00");

    let tooltipLeft = selectedX / chartWidth * 100;
    const tooltipTop = selectedY / chartHeight * 100;

    if (tooltipLeft < 8) {
      tooltipLeft = 8;
    }

    if (tooltipLeft > 92) {
      tooltipLeft = 92;
    }

    $tooltip.css({
      left: tooltipLeft + "%",
      top: tooltipTop + "%"
    });

    $tooltip.show();
  });

  // Enter와 Space 선택 지원
  $(".chart_touch_area").on("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      $(this).trigger("click");
    }
  });

  // 시간별 사용량 합계
  let totalUsage = 0;

  $.each(hourlyUsage, function (hour, usage) {
    totalUsage += usage;
  });

  if ($todayTotal.length > 0) {
    $todayTotal.text(totalUsage.toFixed(1));
  }
});
