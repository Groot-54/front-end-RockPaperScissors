var playerScore = 0;
var computerScore = 0;

var choices = ['rock', 'paper', 'scissors'];

var choiceEmojis = {
    rock: '🪨',
    paper: '📃',
    scissors: '✂️'
};

function play(playerChoice) {
    var computerChoice = getComputerChoice();
    
    document.getElementById('player-choice').textContent = choiceEmojis[playerChoice];
    document.getElementById('computer-choice').textContent = choiceEmojis[computerChoice];
    
    var result = determineWinner(playerChoice, computerChoice);
    
    updateScores(result);
    
    showResult(result, playerChoice, computerChoice);
}

function getComputerChoice() {
    var randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

function determineWinner(player, computer) {
    if (player === computer) {
        return 'tie';
    }
    
    if ((player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')) {
        return 'player';
    } else {
        return 'computer';
    }
}

function updateScores(result) {
    if (result === 'player') {
        playerScore++;
        document.getElementById('player-score').textContent = playerScore;
    } else if (result === 'computer') {
        computerScore++;
        document.getElementById('computer-score').textContent = computerScore;
    }
}

function showResult(result, playerChoice, computerChoice) {
    var resultElement = document.getElementById('result');
    
    if (result === 'tie') {
        resultElement.textContent = "It's a tie!";
        resultElement.style.color = '#666';
    } else if (result === 'player') {
        resultElement.textContent = 'You win! ' + playerChoice + ' beats ' + computerChoice;
        resultElement.style.color = 'green';
    } else {
        resultElement.textContent = 'Computer wins! ' + computerChoice + ' beats ' + playerChoice;
        resultElement.style.color = 'red';
    }
}

function reset() {
    playerScore = 0;
    computerScore = 0;
    document.getElementById('player-score').textContent = '0';
    document.getElementById('computer-score').textContent = '0';
    document.getElementById('player-choice').textContent = '?';
    document.getElementById('computer-choice').textContent = '?';
    document.getElementById('result').textContent = 'Choose your move!';
    document.getElementById('result').style.color = '#333';
}

document.addEventListener('keydown', function(event) {
    var key = event.key.toLowerCase();
    
    if (key === 's') {
        play('rock');
    } else if (key === 'p') {
        play('paper');
    } else if (key === 'c') {
        play('scissors');
    }
});