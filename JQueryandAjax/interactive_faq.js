$(document).ready(function() {
  $(".question").click(function() {
    $(this).next(".answer").toggle();
  });
  $(".question").hover(
    function() {
      $(this).css("color", "blue");
    },
    function() {
      $(this).css("color", "");
    }
  );
  $(".question").dblclick(function() {
    $(".answer").hide();
  });
  $(".answer input").focus(function() {
    $(this).closest(".question").css("background-color", "lightyellow");
  });
  $(".answer input").blur(function() {
    $(this).closest(".question").css("background-color", "");
  });
});
