const input = document.getElementById("pInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("pList");
let editItem = null;

btn.addEventListener("click", () => {
    if (input.value.trim() === "") return;
    const li = document.createElement("li");
    li.innerHTML = `${input.value} <button class="edit">Edit</button> <button class="del">Delete</button>`;
    list.appendChild(li);
    input.value = "";
});

list.addEventListener("click", (e) => {
    if (e.target.className === "edit") {
        const li = e.target.parentElement;
        editItem = li;
        const txt = li.firstChild.textContent.trim();
        li.innerHTML = `<input type="text" value="${txt}" class="ebox">`;
    }
    if (e.target.className === "del") {
        e.target.parentElement.remove();
    }
});

document.addEventListener("click", (e) => {
    if (editItem && !editItem.contains(e.target)) {
        const box = editItem.querySelector(".ebox");
        editItem.innerHTML = `${box.value} <button class="edit">Edit</button> <button class="del">Delete</button>`;
        editItem = null;
    }
});
