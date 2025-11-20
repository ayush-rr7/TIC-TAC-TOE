let boxes = document.querySelectorAll(".box");
let rstbtn= document.querySelector("#reset-btn");
let msgContainer= document.querySelector("#msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // Player O's turn
// NEW: Variable to track the number of moves
let gameCount = 0; 

const winPatterns = [
    [0,1,2], [0,3,6], [0,4,8],
    [1,4,7], [2,5,8], [2,4,6],
    [3,4,5], [6,7,8]
];

// --- Helper Functions ---

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const showMessage = (message) => {
    msg.innerText = message;
    msgContainer.classList.remove("hide"); // Show the message
    disableBoxes(); // Stop the game
};

const showWinner = (winner) => {
    showMessage(`🥳 Congratulations, Winner is ${winner}!`);
};

const showDraw = () => {
    showMessage(`🤝 Game Drawn! It's a Tie!`);
};

// --- Main Game Logic ---

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true; 
        
        // NEW: Increment move counter
        gameCount++;
        
        CheckWinner();
    });
});

const CheckWinner = () => {
    let winnerFound = false;

    // 1. Check for a Winner
    for(let pattern of winPatterns){
       let pos1Val = boxes[pattern[0]].innerText;
       let pos2Val = boxes[pattern[1]].innerText;
       let pos3Val = boxes[pattern[2]].innerText;
   
        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){  
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                showWinner(pos1Val);
                winnerFound = true;
                return; // End the function immediately on win
            }
        }
    }
    
    // 2. Check for a Tie (only if no winner was found and all 9 spots are filled)
    if (!winnerFound && gameCount === 9) {
        showDraw();
    }
};

// --- Reset Logic ---

const resetGame = () => {
    turnO = true; 
    // NEW: Reset move counter
    gameCount = 0; 
    
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
    msgContainer.classList.add("hide"); 
};

rstbtn.addEventListener("click", resetGame);