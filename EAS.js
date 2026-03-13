const btn = document.getElementById("resetBtn");
const container = document.getElementById("container");
const grey = document.querySelector(".grey")
let currentColor = "black"

function createGrid() {
    document.querySelectorAll(".cell").forEach(cell => cell.remove());
    document.querySelectorAll(".row").forEach(row => row.remove());
    let size = +prompt("Enter grid size (2-100)");

    // size = parseInt(size);
    //     if (isNaN(size) || size < 2 || size > 100) {
    //         alert("The grid can only make grids from 2-100");
    //         return;
    //     }

    if(size < 2 || size > 100){
        alert("Size must be between 2-100. Please enter in a new number.")
        if(size < 2){
            size = 2
        }
        if(size > 100){
            size = 100
        }
    }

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

const greyButton = document.querySelector(".grey");
greyButton.addEventListener("click", () => {
    currentColor = "grey";
});

const redButton = document.querySelector(".red");
redButton.addEventListener("click", () => {
    currentColor = "red";
});

const blueButton = document.querySelector(".blue");
blueButton.addEventListener("click", () => {
    currentColor = "blue";
});

const greenButton = document.querySelector(".green");
greenButton.addEventListener("click", () => {
    currentColor = "green";
});

const ranButton = document.querySelector(".rand");
ranButton.addEventListener("click", () => {
    currentColor = rgbScale;
    
function rgbScale(t) {
    // Clamp t between 0 and 1
    t = Math.max(0, Math.min(1, t));

    // Example: Blue → Green → Red gradient
    const r = Math.random(255 * t);        // Red increases with t
    const g = Math.random(255 * (1 - t));  // Green decreases with t
    const b = Math.random(255 * (0.5 - Math.abs(t - 0.5)) * 2); // Blue peaks in middle

    return `rgb(${r}, ${g}, ${b})`;
};
})



function rgbScale(t) {
    // Clamp t between 0 and 1
    t = Math.max(0, Math.min(1, t));

    // Example: Blue → Green → Red gradient
    const r = Math.random(255 * t);        // Red increases with t
    const g = Math.random(255 * (1 - t));  // Green decreases with t
    const b = Math.random(255 * (0.5 - Math.abs(t - 0.5)) * 2); // Blue peaks in middle

    return `rgb(${r}, ${g}, ${b})`;
};
// document.querySelectorAll(".cell").forEach(box => box.addEventListener("mouseenter", function(t) {
//     t.target.style.background = 'grey';
//     console.log('Hovered over grey')
// }));