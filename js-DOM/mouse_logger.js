const box = document.getElementById("box");
const out = document.getElementById("out");

box.addEventListener("mousemove", (e) => {
    out.textContent = `X: ${e.clientX} Y: ${e.clientY}`;
});

box.addEventListener("dblclick", (e) => {
    const d = document.createElement("div");
    d.style.width = "8px";
    d.style.height = "8px";
    d.style.background = "red";
    d.style.position = "absolute";
    d.style.left = e.clientX + "px";
    d.style.top = e.clientY + "px";
    document.body.appendChild(d);
});
