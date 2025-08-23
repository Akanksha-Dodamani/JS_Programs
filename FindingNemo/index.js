let gameBoard = document.getElementById("gameBoard");
let result = document.getElementById("result");
let attempts = document.getElementById("attempts");

const totalCells = 10;
let attemptsCount = 0;
let maxAttempts = 5;

let nemoPosition = Math.floor(Math.random() * totalCells);
console.log("Nemo is at position: " + nemoPosition);

for (let i = 0; i < totalCells; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    gameBoard.appendChild(cell);

    cell.addEventListener('click', function () {

        attemptsCount++;
        attempts.textContent = `Attempts Required to Win: ${attemptsCount}`;

        if (i === nemoPosition) {
            cell.classList.remove('cell');
            cell.classList.add('correct');
            cell.innerHTML = `<img src="nemo.jpg" alt="Nemo">`;
            result.textContent = "Congratulations, You Won!!";
        } else {
            cell.classList.remove('cell');
            cell.classList.add('wrong');
            if (attemptsCount >= maxAttempts && i !== nemoPosition) {
                result.textContent = "Game Over! Try Again.";
            }
        }
    });
}