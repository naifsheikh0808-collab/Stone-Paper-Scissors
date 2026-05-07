let userScore = 0;
let compScore = 0;

let userscore = document.querySelector("#user-score"); 
let compscore = document.querySelector("#comp-score");

const msg = document.querySelector("#msg");

const choices = document.querySelectorAll(".choice"); //nodeList or array

// normal loop, if clicked in any it would be user's choice
for (let i = 0; i < choices.length; i++) {
    choices[i].addEventListener("click", () => {
        const userChoice =  choices[i].getAttribute("id");        
        playGame(userChoice);  // console.log(userChoice);
    });
}

const playGame = (userChoice) => {
    //user choice
    console.log("user choice = ", userChoice);

    //computer choice
    const compChoice = genComChoice();
    console.log("computer choice = ", compChoice);
    
    //deciding winner by comparision 
    if(userChoice === compChoice){
        drawGame(userChoice); //draw game
    } else{
        let userWin = true;
        if(userChoice === "rock"){
            //compChoice = paper / scissors
           userWin = compChoice === "paper" ? false : true;
        } 
        else if(userChoice==="paper"){
            //compChoice = rock / scissors
            userWin = compChoice === "scissor" ? false : true;
        }
        else{//user = scissor
            //compChoice = rock / paper
            userWin = compChoice === "rock" ? false : true;
        }
        gameWinner(userWin, userChoice, compChoice);
    }
   
}

//generating computer choice
const genComChoice = () => {
    let options = ["rock", "paper", "scissor"];
    const randomIdx = Math.floor(Math.random() * 3);   //math.random() special funtion in math class which generates random number
    return options[randomIdx];
}

// if game is draw
const drawGame = (userChoice) => {
    msg.innerText = `Its Draw - Both ${userChoice}, Play Again`;
    msg.style.backgroundColor = "black"
};

// updating msg and score
const gameWinner = (userWin,userChoice, compChoice ) => {
    if(userWin){
        userScore++;
        userscore.innerText = userScore;
        msg.innerText = `You Win, You ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "Green"
    }
    else{
        compScore++;
        compscore.innerText = compScore;
        msg.innerText = `You Lost, ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red"
    }
}









// choices = group
// choice/item = ek element
// forEach = har element ko function me bhejna
// https://chatgpt.com/share/69f23bdf-2628-8322-8d35-bd6f8aa2de78

// choices.forEach((item) => { 
//     item.addEventListener("click", ()=>{
//         const userChoice = item.getAttribute("id");
//         console.log("choice was clicked", userChoice);
//     });
// });