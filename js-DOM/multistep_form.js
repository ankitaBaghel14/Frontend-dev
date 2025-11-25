let step = 1;

const s1 = document.getElementById("s1");
const s2 = document.getElementById("s2");
const s3 = document.getElementById("s3");
const sum = document.getElementById("summary");

function showStep() {
    s1.style.display = step === 1 ? "block" : "none";
    s2.style.display = step === 2 ? "block" : "none";
    s3.style.display = step === 3 ? "block" : "none";
}

document.getElementById("n1").onclick = () => {
    if (document.getElementById("name").value.trim() !== "") {
        step = 2;
        showStep();
    }
};

document.getElementById("b2").onclick = () => {
    step = 1;
    showStep();
};

document.getElementById("n2").onclick = () => {
    let v = document.getElementById("email").value;
    if (v.includes("@")) {
        step = 3;
        showStep();
    }
};

document.getElementById("b3").onclick = () => {
    step = 2;
    showStep();
};

document.getElementById("finish").onclick = () => {
    let p = document.getElementById("pass").value;
    if (p.length >= 6) {
        sum.innerHTML = `
        Name: ${document.getElementById("name").value}<br>
        Email: ${document.getElementById("email").value}<br>
        Password: ${p}
        `;
    }
};

showStep();
