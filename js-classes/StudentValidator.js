const form=getElementById("form");

function validatefield(regex,input,errorSpan,message){
    if(regex.test(input.value)){
        input.style.border="2px solid green";
        errorSpan.textContent="";
        return true;
    }else{
        input.style.border="2px solid red";
        errorSpan.textContent=message;
        errorSpan.style.color="red";
        return false;
    }
}

form.addEventListener("submit", function (e) {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const pass = document.getElementById("password");

    const isValid =
        validateField(/^[A-Za-z ]+$/, name, nameError, "Only alphabets allowed") &
        validateField(/^\S+@\S+\.\S+$/, email, emailError, "Invalid Email") &
        validateField(/^\d{10}$/, phone, phoneError, "Phone must be 10 digits") &
        validateField(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,}$/, pass, passError, "Weak Password");

    if (isValid) alert("Form submitted successfully!");
});