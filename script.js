
let secretNumber = Math.floor(Math.random() * 100) + 1;
console.log(secretNumber);

function checkGuess() {
    let guessInput = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");
    Number(guessInput);
    console.log(guessInput);
    if (guessInput === secretNumber) {
        console.log("Correct!");
        message.innerText = "Correct!!";
    }
    else if (guessInput < secretNumber) {
        console.log("it is to high");
        message.innerText = "It is to High!";
    }
    else {
        console.log("it is to low");
        message.innerText = "It is to Low!";
    }
}

function resetGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    console.log(secretNumber);
    document.getElementById('guessInput').value = '';
    document.getElementById('message').innerText = '';
}
