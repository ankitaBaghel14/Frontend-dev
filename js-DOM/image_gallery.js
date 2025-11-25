const imgs = document.querySelectorAll(".pic");
const modal = document.getElementById("modal");
const big = document.getElementById("big");

imgs.forEach(i => {
    i.addEventListener("click", () => {
        modal.style.display = "block";
        big.src = i.src;
    });
});

modal.addEventListener("click", () => {
    modal.style.display = "none";
});

big.addEventListener("click", (e) => {
    e.stopPropagation();
});
