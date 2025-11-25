const btn = document.getElementById("dropBtn");
const list = document.getElementById("dropList");

btn.onclick = () => {
    list.style.display = list.style.display === "block" ? "none" : "block";
};

list.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        btn.textContent = e.target.textContent;
        list.style.display = "none";
    }
});

document.addEventListener("click", () => {
    list.style.display = "none";
}, true);
