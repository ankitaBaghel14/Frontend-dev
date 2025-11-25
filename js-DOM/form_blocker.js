const form = document.getElementById("form");
const msg = document.getElementById("msg");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let n = form.name.value.trim();
    let em = form.email.value.trim();
    let p = form.pass.value.trim();

    let ok = true;

    if (n === "") {
        document.getElementById("e1").textContent = "Name required";
        ok = false;
    } else document.getElementById("e1").textContent = "";

    if (!em.includes("@")) {
        document.getElementById("e2").textContent = "Invalid email";
        ok = false;
    } else document.getElementById("e2").textContent = "";

    if (p.length < 6) {
        document.getElementById("e3").textContent = "Min 6 chars";
        ok = false;
    } else document.getElementById("e3").textContent = "";

    if (ok) msg.textContent = "Form Submitted Successfully";
    else msg.textContent = "";
});

form.addEventListener("input", () => {
    document.getElementById("e1").textContent = "";
    document.getElementById("e2").textContent = "";
    document.getElementById("e3").textContent = "";
});
