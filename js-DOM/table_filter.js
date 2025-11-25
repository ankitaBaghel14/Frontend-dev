const box = document.getElementById("search");
const rows = document.querySelectorAll("tbody tr");
const msg = document.getElementById("msg");

box.addEventListener("input", () => {
    let val = box.value.toLowerCase();
    let found = 0;

    rows.forEach(r => {
        let text = r.textContent.toLowerCase();
        if (text.includes(val)) {
            r.style.display = "";
            found++;
        } else {
            r.style.display = "none";
        }
    });

    msg.style.display = found === 0 ? "block" : "none";
});
