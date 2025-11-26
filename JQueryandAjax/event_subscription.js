$(document).ready(function() {
  $("#subscribeBtn").click(function() {
    alert("Notifications enabled");
  });
  $("#unsubscribeBtn").click(function() {
    alert("Notifications disabled");
  });
  $("#addTopicBtn").click(function() {
    let newTopic = $("<li>New Topic <button class='removeTopicBtn'>Remove</button></li>");
    $("#topicsList").append(newTopic);
  });
  $("#topicsList").on("click", ".removeTopicBtn", function() {
    $(this).parent().remove();
  });
  $("#subscribeBtn, #unsubscribeBtn").click(function() {
    $("#message").text("Action successful").show().fadeOut(2000);
  });
});
