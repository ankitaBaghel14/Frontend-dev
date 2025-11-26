var jq1 = jQuery.noConflict(true); // assume loaded version 1
var jq2 = jQuery.noConflict(true); // assume loaded version 2

jq1(document).ready(function() {
  jq1("#carousel").addClass("active");
});

jq2(document).ready(function() {
  jq2("#modal").on("hover", function() {
    alert("Modal hovered");
  });
  jq2(".tooltip").tooltip();
});
