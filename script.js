
let leaderboardArr = JSON.parse(localStorage.getItem('leaderboard')) || [];

var player1name = prompt(`What is Player1 Name`);
var player2name = prompt(`What is Player2 Name`);

document.querySelector('#player1Name').textContent = player1name;
document.querySelector('#player2Name').textContent = player2name;

var winnerScore = 15;

var player1Turn = true;

var player1Area = document.querySelector('#player1')
var player2Area = document.querySelector('#player2')

player1Area.classList.add('active')

const diceImage = document.querySelector('img')

const player1CurrentScoreUI = document.querySelector('#player1CurrentScoreUI')
const player2CurrentScoreUI = document.querySelector('#player2CurrentScoreUI')

const player1TotalScoreUI = document.querySelector('#player1TotalScoreUI')
const player2TotalScoreUI = document.querySelector('#player2TotalScoreUI')

let currentScore = 0;

let totalScorePlayer1 = 0;
let totalScorePlayer2 = 0;

function rollDiceHandler( ) {
    console.log('===>>> rollDiceHandler')
    const randomNumber = Math.ceil(Math.random() * 6)
    console.log(randomNumber);

    diceImage.src = `./assets/dice${randomNumber}.webp`;

    if (randomNumber === 1) {
        currentScore = 0;

        if (player1Turn) {
            
            player1CurrentScoreUI.textContent = currentScore;
            player1Turn = false;

        } else {

            player2CurrentScoreUI.textContent = currentScore;
            player1Turn = true;

        }

        player1Area.classList.toggle('active');
        player2Area.classList.toggle('active');
        return
    }

    currentScore += randomNumber;
    
    if (player1Turn) {
        
        player1CurrentScoreUI.textContent = currentScore;

    } else {
        player2CurrentScoreUI.textContent = currentScore;
    }
}

function holdDiceHandler() {
    console.log('===>>> working');
    if(player1Turn) {
        totalScorePlayer1 += currentScore
        player1TotalScoreUI.textContent = totalScorePlayer1;

        currentScore = 0;
        player1CurrentScoreUI.textContent = 0;


        if (totalScorePlayer1 >= winnerScore) {
            alert(`${player1name} is the winner`)
            
            leaderboardArr.push(`${player1name} won from ${player2name}`);
            localStorage.setItem('leaderboard', JSON.stringify(leaderboardArr));
            return;
        }
        player1Turn = false;
    } else {
        totalScorePlayer2 += currentScore
        player2TotalScoreUI.textContent = totalScorePlayer2;

        currentScore = 0;
        player2CurrentScoreUI.textContent = 0;

        if (totalScorePlayer2 >= winnerScore) {
            alert(`${player2name} is the winner`)

            leaderboardArr.push(`${player2name} won from ${player1name}`);
            localStorage.setItem('leaderboard', JSON.stringify(leaderboardArr));
            return;
        }
        player1Turn = true;
    }   

    player1Area.classList.toggle('active');
    player2Area.classList.toggle('active');
}

function newGameHandler() {
    player1name = prompt(`What is Player1 Name`);
    player2name = prompt(`What is Player2 Name`);

    document.querySelector('#player1Name').textContent = player1name;
    document.querySelector('#player2Name').textContent = player2name;

    currentScore = 0;

    totalScorePlayer1 = 0;
    totalScorePlayer2 = 0;

    player1Turn = true;

    player1CurrentScoreUI.textContent = 0;

    player2CurrentScoreUI.textContent = 0;

    player2TotalScoreUI.textContent = 0;

    player1TotalScoreUI.textContent = 0;

}



document.querySelector('#leaderboardBtn').addEventListener('click', function(){
    document.querySelector('#leaderBoardModal').classList.toggle('modalOff')

    const leaderboardStats = JSON.parse(localStorage.getItem('leaderboard'))

    console.log(leaderboardStats, '===>> leaderboardstats');

    document.querySelector('ul').innerHTML = '';

    leaderboardStats.forEach(function(record){
        const li = document.createElement('li')
        li.innerText = record;
        document.querySelector('ul').appendChild(li)
    })
    
});

document.querySelector('#leaderBoardModal').addEventListener('click', function(event) {
    // document.querySelector('#leaderBoardModal').classList.toggle('modalOff')
    console.log(event.target);
    
    if(event.target.getAttribute('id') != "modal") {
        event.currentTarget.classList.toggle('modalOff')
    }
})