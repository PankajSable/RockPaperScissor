let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")
const userScorePara = document.querySelector("#user-score")
const compScorePara = document.querySelector("#comp-score")
const btntoggle = document.querySelector(".btntoggle")
const toggle = document.querySelector(".toggle")
const body = document.querySelector("body")
const h1 = document.querySelector("h1")
const scoreBoard = document.querySelector(".score-board")
const btntogglebefore = document.querySelector(".btntoggle:before")

const checkActivity = ()=>{
    if (toggle.classList.contains("active")) {
        body.style.backgroundColor = "#030637";
        //btntogglebefore.style.backgroundColor = "white"
        scoreBoard.style.color = "white";
        msg.style.backgroundColor = "white"
        msg.style.color = "black"
        btntoggle.style.border = "0.2rem solid white"
        h1.classList.remove('h1')
        h1.classList.add('h1light')
        
      } else {
        body.style.backgroundColor = "white";
        //btntogglebefore.style.backgroundColor = "black"
        scoreBoard.style.color = "#030637";
        msg.style.backgroundColor = "#030637"
        msg.style.color = "white"
        btntoggle.style.border = "0.2rem solid black"
        h1.classList.remove('h1light')
        h1.classList.add('h1')
        
      }
      body.style.transition = ".5s";
}

btntoggle.addEventListener("click",()=>{
    btntoggle.classList.toggle('active')
    toggle.classList.toggle('active')
    checkActivity();
})
const genComputerChoice = ()=>{
    const options = ["rock","paper","scissors"];
    const randomIndx = Math.floor(Math.random() * 3);
    return options[randomIndx];
}
const showWinner = (userWin,userChoice,computerChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win!.Your ${userChoice} beats ${computerChoice}`
        msg.style.backgroundColor = "green"
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Win!.${computerChoice} beats your ${userChoice}`
        msg.style.backgroundColor = "red"
    }
}
const drawGame = ()=>{
    msg.innerText = "Game Draw!"
    msg.style.backgroundColor = "#030637"
}
const playGame = (userChoice)=>{
    //Generate computer choice
    const computerChoice = genComputerChoice();
    if(userChoice === computerChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if (userChoice ==="rock"){
            //paper, scissors
            userWin = computerChoice === "paper"?false : true ;

        }
        else if(userChoice ==="paper"){
            userWin = computerChoice ==="scissors"?false : true ;
        }
        else{
            userWin = computerChoice === "rock"?false : true ;
        }

        showWinner(userWin,userChoice,computerChoice);
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id")
        
        playGame(userChoice);
    })
})