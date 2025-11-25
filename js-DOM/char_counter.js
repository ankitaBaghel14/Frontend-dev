const area = document.getElementById("box");
const count = document.getElementById("count");
const reset = document.getElementById("reset");
const max = 100;

area.addEventListener("input", () => {
    let left = max - area.value.length;
    count.textContent = left;
    if (left <= 20 && left > 0) count.style.color = "yellow";
    else if (left <= 0) count.style.color = "red";
    else count.style.color = "black";
});

area.addEventListener("keydown", (e) => {
    if (area.value.length >= max && e.key !== "Backspace") e.preventDefault();
});

reset.addEventListener("click", () => {
    area.value = "";
    count.textContent = max;
    count.style.color = "black";
});
