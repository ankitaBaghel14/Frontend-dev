const body = document.body;

document.getElementById("light").onclick = () => {
    body.setAttribute("class", "light");
    body.setAttribute("data-theme", "light");
};

document.getElementById("dark").onclick = () => {
    body.setAttribute("class", "dark");
    body.setAttribute("data-theme", "dark");
};

document.getElementById("blue").onclick = () => {
    body.setAttribute("class", "blue");
    body.setAttribute("data-theme", "blue");
};
