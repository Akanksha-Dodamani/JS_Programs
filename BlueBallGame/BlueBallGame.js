const ballContainer = document.getElementById('ballContainer');
const slider = document.querySelector('.slider');
const submitButton = document.getElementById('submitButton');

for (let i = 1; i <= 10; i++) {
    const ball = document.createElement('div');
    ball.classList.add('ball');
    ball.id = `ball-${i}`;
    ball.textContent = i;
    ballContainer.appendChild(ball);
}

const randomNumber = Math.floor(Math.random() * 10) + 1;
console.log("Target Number (for testing):", randomNumber);

let attempts = 0;
let maxAttempts = 6;

submitButton.addEventListener('click', () => {
    const guess = parseInt(slider.value);
    attempts++;


    for (let i = 1; i <= 10; i++) {
        const ball = document.getElementById(`ball-${i}`);
        ball.style.backgroundColor = 'blue';
        ball.style.color = 'white';
    }

    const guessedBall = document.getElementById(`ball-${guess}`);

    if (guess === randomNumber) {
        guessedBall.style.backgroundColor = 'green';
        guessedBall.style.color = 'black';
        alert("Congratulations! You've guessed the correct number!");
    } else if (guess < randomNumber) {
        guessedBall.style.backgroundColor = 'yellow';
        guessedBall.style.color = 'black';
    } else {
        guessedBall.style.backgroundColor = 'red';
        guessedBall.style.color = 'black';
    }

    if (attempts === maxAttempts && guess !== randomNumber) {
        alert(`Game Over! The target number was ${randomNumber}`);
        submitButton.disabled = true;
    }
});

