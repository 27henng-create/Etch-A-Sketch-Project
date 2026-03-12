const btn = document.getElementById("resetBtn");
const container = document.getElementById("container");
const grey = document.querySelector(".grey")
let currentColor = "grey"

function createGrid() {
    document.querySelectorAll(".cell").forEach(cell => cell.remove());
    document.querySelectorAll(".row").forEach(row => row.remove());
    let size = +prompt("Enter grid size (2-100)");

    // size = parseInt(size);
    //     if (isNaN(size) || size < 2 || size > 100) {
    //         alert("The grid can only make grids from 2-100");
    //         return;
    //     }

    for (let i = 0; i < size; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        container.appendChild(row);
        for (let j = 0; j < size; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell")
            row.appendChild(cell);
            cell.addEventListener("mouseover", () => {
                cell.style.background = currentColor
            });
        }
    }
}



btn.addEventListener("click", () => createGrid());

grey.addEventListener("click", () => {
    currentColor = "red";
});

// document.querySelectorAll(".cell").forEach(box => box.addEventListener("mouseenter", function(t) {
//     t.target.style.background = 'grey';
//     console.log('Hovered over grey')
// }));