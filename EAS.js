const btn = document.getElementById("resetBtn");
const container = document.getElementById("container");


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
            console.log(j)
        }
    }
}



btn.addEventListener("click", () => createGrid());


document.querySelectorAll(".cell").forEach(cell => cell.addEventListener("hover", () => {
    cell.computedStyleMap.backgroundColor = 'grey';
    console.log('Hovered over grey')
}));