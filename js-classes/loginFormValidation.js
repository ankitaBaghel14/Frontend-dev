const userReg = /^.{5,}$/;
const passReg = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%]).{8,}$/;

document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    document.getElementById("uErr").innerHTML = userReg.test(user) ? "" : "Min 5 chars";
    document.getElementById("pErr").innerHTML = passReg.test(pass) ? "" : "Weak password";

    if(userReg.test(user) && passReg.test(pass)){
        alert("Login Successful!");
    }
});