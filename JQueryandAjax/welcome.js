$(document).ready(function() {
  function getGreeting() {
    let hour = new Date().getHours();
    if(hour < 12) {
      return "Good Morning!";
    } else if(hour < 18) {
      return "Good Afternoon!";
    } else {
      return "Good Evening!";
    }
  }
  $("#greeting").text(getGreeting());
  $("#greeting").click(function() {
    alert("You clicked the greeting!");
  });
  $("#changeGreetingBtn").click(function() {
    $("#greeting").text("Keep going! You can do it!");
  });
  $("#toggleWelcomeBtn").click(function() {
    $("#welcomeMsg").toggle();
  });
});
