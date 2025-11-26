$(document).ready(function() {
  $(".manager").click(function() {
    $(this).siblings(".report").css("background-color", "lightgreen");
  });
  $(".employee").hover(function() {
    $(this).next(".contact").show();
  }, function() {
    $(this).next(".contact").hide();
  });
  $(".department").click(function() {
    $(this).children(".member").css("background-color", "lightblue");
  });
  $(".employee").click(function() {
    $(this).siblings().css("background-color", "lightpink");
  });
  $("#toggleTeamBtn").click(function() {
    $(".team").find(".member").toggle();
  });
});
