let playerScore = 0;
let botScore = 0;

const choices = ['Gunting', 'Kertas', 'Batu'];

function suit(playerChoice) {
    const botChoice = choices[Math.floor(Math.random() * choices.length)];
    document.getElementById('player-img').src = playerChoice + '.jpg';
    document.getElementById('bot-img').src = botChoice + '.jpg';

    let result = "";
    if (playerChoice === botChoice) {
        result = "DRAW!";
    } else if (
        (playerChoice === 'Batu' && botChoice === 'Gunting') ||
        (playerChoice === 'Gunting' && botChoice === 'Kertas') ||
        (playerChoice === 'Kertas' && botChoice === 'Batu')
    ) {
        result = "PLAYER WIN!";
        playerScore++;
    } else {
        result = "BOT WIN!";
        botScore++;
    }
    document.getElementById('result-text').innerText = result;
    document.getElementById('player-score').innerText = playerScore;
    document.getElementById('bot-score').innerText = botScore;
}