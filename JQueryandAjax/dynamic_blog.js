$(document).ready(function() {
  $("#addPostBtn").click(function() {
    $("#posts").append("<li>New Post</li>");
  });
  $("#prependPostBtn").click(function() {
    $("#posts").prepend("<li>Featured Post</li>");
  });
  $("#removeLastBtn").click(function() {
    $("#posts li:last").remove();
  });
  $("#posts li").each(function() {
    if($(this).text().includes("urgent")) {
      $(this).css("background-color", "red");
    }
  });
});
