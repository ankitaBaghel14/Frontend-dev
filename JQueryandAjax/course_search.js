$(document).ready(function() {
  $("#searchInput").keyup(function() {
    let val = $(this).val().toLowerCase();
    let count = 0;
    $(".course").each(function() {
      let text = $(this).text().toLowerCase();
      if(text.includes(val)) {
        $(this).show();
        $(this).css("background-color", "yellow");
        count++;
      } else {
        $(this).hide();
      }
    });
    $("#count").text("Matched: " + count);
    if(val === "") {
      $(".course").show().css("background-color", "");
      $("#count").text("");
    }
  });
});
