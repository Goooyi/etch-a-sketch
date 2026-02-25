function createGrid(size) {
    const container = document.getElementById("container");
    container.innerHTML = "";

    const squareSize = 640 / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        square.addEventListener("mouseenter", changeColor);
        container.appendChild(square);
    }
}

function changeColor(e) {
    let interactions = Number(e.target.dataset.interactions) || 0;
    interactions++;
    e.target.dataset.interactions = interactions;

    // Set a random color only on the first interaction
    if (interactions === 1) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        e.target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }

    // Progressive darkening: opacity goes from 0.1 to 1.0 over 10 interactions
    if (interactions <= 10) {
        e.target.style.opacity = interactions * 0.1;
    }
}

const resizeBtn = document.getElementById("resize");
resizeBtn.addEventListener("click", function () {
    let newSize = prompt("Enter number of squares per side (max 100):");
    newSize = Number(newSize);
    if (!newSize || newSize < 1) return;
    if (newSize > 100) newSize = 100;
    createGrid(newSize);
});

// Start with a 16x16 grid
createGrid(16);
