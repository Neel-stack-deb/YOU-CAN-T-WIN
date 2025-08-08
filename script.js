let score = JSON.parse(localStorage.getItem('score')) || {
        player: 0,
        computer: 0,
        game:0
    }

const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissor = document.getElementById("scissor");
const result = document.getElementById("result");
const choice = document.getElementById("playerChoice");
const scoreElement = document.getElementById("score");
const resetButton = document.getElementById('reset');
const autoPlayButton=document.querySelector(".button-js");

rock.addEventListener("click", () => {
    playGame("rock","hard");
});

paper.addEventListener("click", () => {
    playGame("paper","hard");
});

scissor.addEventListener("click", () => {
    playGame("scissors","hard");
});

resetButton.addEventListener('click', () => {
    localStorage.removeItem('score');
    score = {
        player: 0,
        computer: 0,
        game: 0
    };
    result.innerHTML = `Score has been reset!`; 
    // scoreElement.innerHTML = `Player: ${score.player}, Computer: ${score.computer} <br>Total Games Played: ${score.game}`;
    updateScore();
})

playerMoves=JSON.parse(localStorage.getItem("playerMoves"))||[];
let computerChoice = "";
function playGame(playerChoice, difficulty) {

    disableButtons();
    setTimeout(()=> enableButtons(),200);
    
    if(difficulty === "easy"){
        computerChoice=computerMove();
    }

    if (difficulty === "hard"){
        if(playerMoves.length >= 5){
            playerMoves.shift();
        }
        playerMoves.push(playerChoice);
        moves={
            rock: 0,
            paper: 0,
            scissors: 0
        };
        playerMoves.forEach(element => moves[element] += 1);
        const max = Math.max(moves.rock, moves.paper, moves.scissors);
        if(max === moves.rock){
            computerChoice = "paper";
        } else if(max === moves.paper){
            computerChoice = "scissors";
        } else {
            computerChoice = "rock";
        }
    }
    if (playerChoice === computerChoice) {
        result.innerHTML = `It's a tie!`;

        choice.innerHTML=`You <img src="images/${playerChoice}-emoji.png" class="imageElement"> computer <img src="images/${computerChoice}-emoji.png" class="imageElement">`;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        score.player += 1;
        result.innerHTML = `YOU WIN.`;

        choice.innerHTML=`You <img src="images/${playerChoice}-emoji.png" class="imageElement"> computer  <img src="images/${computerChoice}-emoji.png" class="imageElement">`;
    } else {
        score.computer += 1;
        result.innerHTML = `YOU LOSE.`;

        choice.innerHTML=`You <img src="images/${playerChoice}-emoji.png"  class="imageElement"> computer <img src="images/${computerChoice}-emoji.png" class="imageElement">`;
    }
    score.game+=1;
    updateScore();
    localStorage.setItem("playerMoves", JSON.stringify(playerMoves));

}
function updateScore() {
    scoreElement.innerHTML = `Player: ${score.player}, Computer: ${score.computer} <br>Total Games Played: ${score.game}`;
    localStorage.setItem('score', JSON.stringify(score));
}

function disableButtons(){
    rock.disabled=true;
    paper.disabled=true;
    scissor.disabled=true;
}
    
function enableButtons(){
    rock.disabled=false;
    paper.disabled=false;
    scissor.disabled=false;
}

function computerMove(){
    const choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(Math.random() * choices.length)];
}
let intervalId;
let active=false;
autoPlayButton.addEventListener("click",()=>{
    if(active===false){
        intervalId=setInterval(()=>{
        playGame(computerMove(),"hard")
        },1000);
        active=true;
    }else{
        active=false;
        clearInterval(intervalId);
    }
});

