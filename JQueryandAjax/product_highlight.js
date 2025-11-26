$(document).ready(function() {
  $(".product").click(function() {
    $(".product").css("background-color", "");
    $(this).css("background-color", "yellow");
    if($(this).data("stock") === 0) {
      alert("This product is out of stock!");
    }
  });
  $(".product").hover(
    function() {
      $(this).find(".details").show();
    }, 
    function() {
      $(this).find(".details").hide();
    }
  );
  $(".favorite").click(function(e) {
    e.stopPropagation();
    $(this).toggleClass("selected");
  });
  $("[data-discount]").css("border", "2px solid red");
});
