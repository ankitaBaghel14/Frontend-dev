$(document).ready(function() {
  $("#hideBtn").click(function() {
    $(".banner").hide();
  });
  $("#showBtn").click(function() {
    $(".banner").show();
  });
  $("#slideToggleBtn").click(function() {
    $(".banner").slideToggle();
  });
  $("#fadeToggleBtn").click(function() {
    $(".banner").fadeToggle();
  });
  let current = 0;
  function rotateBanners() {
    $(".banner").eq(current).fadeOut(1000, function() {
      current = (current + 1) % $(".banner").length;
      $(".banner").eq(current).fadeIn(1000);
    });
  }
  $(".banner").hide();
  $(".banner").eq(current).show();
  setInterval(rotateBanners, 5000);
});

