$(function () {
  let dataStarted = false;

  $(".data").waypoint(function () {
    if (dataStarted) return;
    dataStarted = true;

    $(".data").addClass("animated fadeIn");

    $(".count").each(function () {
      const $count = $(this);
      const target = Number($count.data("target"));
      const suffix = $count.data("suffix") || "+";

      $({ num: 0 }).animate({ num: target }, {
        duration: 1500,
        easing: "swing",
        step: function () {
          $count.text(Math.floor(this.num) + suffix);
        },
        complete: function () {
          $count.text(target + suffix);
        }
      });
    });
  }, {
    offset: "75%"
  });
});