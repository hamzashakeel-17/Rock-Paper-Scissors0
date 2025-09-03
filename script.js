let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");


const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");



const drawGame = () => {
console.log("Game was Draw");
 msg.innerText = "Draw!";
 msg.style.backgroundColor = "brown";

}
const showWinner = (userWin , userChoice , compChoice) => {
    if(userWin){
        userScore++;
        userscorepara.innerText = userScore; 
        console.log("You are the Winner");
        msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compscorepara.innerText = compScore; 
        console.log("Computer in the Winner");
         msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
         msg.style.backgroundColor = "red";
    }
}

const genCompchoice = () => {
// Rock Paper Scissors
const options = ["rock" , "paper" , "scissors"];
const randomIdx = Math.floor(Math.random()*3);
return options[randomIdx];
}


const playGame = (userChoice) =>{

console.log("user choice = " , userChoice);
// Generate Computer Choice
const compChoice = genCompchoice();
console.log("comp choice = ", compChoice);

if(userChoice === compChoice) {
// Draw game
drawGame();
}
else {
    let userWin = true;
    if (userChoice === "rock"){
// scissors , paper 
userWin = compChoice === "paper" ? false : true ;
    }
    else if(userChoice === "paper"){
        // rock , scissors
 userWin = compChoice === "scissors" ? false : true;   
    } else {
        // rock , paper 
        userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin , userChoice , compChoice);
};
// scissors , paper



}




choices.forEach((choice) =>{

    // console.log(choice);
    choice.addEventListener("click", () =>{
    const userChoice = choice.getAttribute("id");
        // console.log("Choice was Clicked" , userChoice);
        playGame(userChoice);
    });
})