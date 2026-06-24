let a = 0;
let cpuChoice = "";
let humanScore = 0;
let cpuScore = 0;
let humanChoice = "";
let round = 0;

let div = document.querySelector("#mydiv")
let div2 = document.querySelector("#div2")
let div3 = document.querySelector("#div3")

div.textContent = ""
div2.textContent = ""
div3.textContent = ""

playGame();

function playGame(){

    if (humanScore == 5 || cpuScore == 5) {

    if(humanScore > cpuScore){
        div3.textContent = "Player wins the game!";
    } else {
        div3.textContent = "Computer wins the game!"
    }
}




}


///////////////////////////////////////////////////////////////////////////

function playRound(){
   
   getComputerChoice();
   scoring(humanChoice, cpuChoice);
   playGame() 
}

//////////////////////////////////////////////////////////////////
function getComputerChoice() {
    a = Math.floor(Math.random()*3);

    if(a === 0) {
        cpuChoice = "rock";
    } else if(a === 1) {
        cpuChoice = "paper";
    } else if(a === 2) {
        cpuChoice = "scissors"
    } else {
        cpuChoice = "Bug"
    }
}


//////////////////////////////////////////////////////////////////////
function scoring(human, cpu) {

if(human === cpu) {
    div.textContent = "It's a draw!"
} else {

    if(human==="rock" && cpu==="scissors"){
        div.textContent = "Player wins!";
        humanScore++;
        div2.textContent =`The player's score is ${humanScore}`;
    } else if(human==="paper" && cpu=== "rock"){
         div.textContent = "Player wins!";
        humanScore++;
        div2.textContent = `The player's score is ${humanScore}`;
    } else if(human==="scissors" && cpu==="paper"){
         div.textContent = "Player wins!";
        humanScore++;
        div2.textContent =`The player's score is ${humanScore}`;
    } else{
     div.textContent = "Computer wins!";
    cpuScore++;
    div2.textContent = `The computer's score is ${cpuScore}`;
    }

}
}

