$(document).ready(function() {
  $("#registerBtn").click(function(e) {
    e.preventDefault();
    let name = $("#name").val();
    let email = $("#email").val();
    let password = $("#password").val();
    let valid = true;

    if(name === "") {
      $("#name").css("border", "1px solid red");
      valid = false;
    } else {
      $("#name").css("border", "");
    }

    let emailRegex = /\S+@\S+\.\S+/;
    if(!emailRegex.test(email)) {
      $("#email").css("border", "1px solid red");
      valid = false;
    } else {
      $("#email").css("border", "");
    }

    if(password.length < 8) {
      $("#password").css("border", "1px solid red");
      valid = false;
    } else {
      $("#password").css("border", "");
    }

    if(valid) {
      alert("Registration Successful!");
    }
  });
});
