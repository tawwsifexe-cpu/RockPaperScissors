let a = 0;
let cpuChoice = "";
let humanScore = 0;
let cpuScore = 0;
let humanChoice = "";
let round = 0;

playGame();

function playGame(){

    while(round !== 5){
        playRound()
        round++
    }

    if(humanScore > cpuScore){
        console.log("Player wins the game!");
    } else {
        console.log("Computer wins the game!")
    }




}


///////////////////////////////////////////////////////////////////////////

function playRound(){
   humanChoice = prompt("Enter rock,paper or scissors:")
   getComputerChoice();
   scoring(humanChoice, cpuChoice);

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
    console.log("It's a draw!")
} else {

    if(human==="rock" && cpu==="scissors"){
        console.log("Player wins!");
        humanScore++;
        console.log(`The player's score is ${humanScore}`);
    } else if(human==="paper" && cpu=== "rock"){
        console.log("Player wins!");
        humanScore++;
        console.log(`The player's score is ${humanScore}`);
    } else if(human==="scissors" && cpu==="paper"){
        console.log("Player wins!");
        humanScore++;
        console.log(`The player's score is ${humanScore}`);
    } else{
    console.log("Computer wins!");
    cpuScore++;
    console.log(`The computer's score is ${cpuScore}`);
    }

}
}

