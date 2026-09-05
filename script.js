
let refresh = document.querySelector("#refresh");
let cells = document.querySelectorAll(".cell");
let winnerBoard = document.querySelector("#winner-board");

let turnIndicator = document.querySelector("#turn-indicator");
turnIndicator.innerText = "X TURN";
turnIndicator.classList.add("red");

let turnX = true;

let wins = [
    [0,1,2],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

let resultTitle = document.querySelector("#result-title");
let winnerMsg = document.querySelector("#winner-msg");

let xScoreCount = document.querySelector("#x-score-count");
let drawCount = document.querySelector("#draw-count");
let oScoreCount = document.querySelector("#o-score-count");

let cellCount = 0;


cells.forEach((button) => {

    button.addEventListener("click", () => {

        if(turnX){

            button.innerText = 'X';
            button.classList.remove("blue");
            button.classList.add("red");

            turnX = false;

            button.disabled = true;
            cellCount++;

            turnIndicator.innerText = "O TURN";
            turnIndicator.classList.remove("red");
            turnIndicator.classList.add("blue");

        }
        else{

            button.innerText = 'O';
            button.classList.remove("red");
            button.classList.add("blue");

            turnX = true;

            button.disabled = true;
            cellCount++;

            turnIndicator.innerText = "X TURN";
            turnIndicator.classList.remove("blue");
            turnIndicator.classList.add("red");
        }


        let winner = null;

        for(let win of wins){

            if(
                cells[win[0]].innerText !== '' &&
                cells[win[0]].innerText === cells[win[1]].innerText &&
                cells[win[1]].innerText === cells[win[2]].innerText
            ){
                winner = cells[win[0]].innerText;
                break;
            }
        }


        if(winner){

            console.log("player", winner, "won");

            winnerBoard.style.display = "flex";

            resultTitle.innerText = "YOU WON!";
            winnerMsg.innerText = `${winner} TAKES THE WIN`;

            if(winner === 'X'){
                xScoreCount.innerText = Number(xScoreCount.innerText) + 1;
            }
            else{
                oScoreCount.innerText = Number(oScoreCount.innerText) + 1;
            }

            cells.forEach((button) => {
                button.disabled = true;
            });

        }
        else if(cellCount === 9){

            drawCount.innerText = Number(drawCount.innerText) + 1;

            winnerBoard.style.display = "flex";

            resultTitle.innerText = "DRAW!";
            winnerMsg.innerText = "ITS A DRAW";

            cellCount = 0;
        }

    });

});


function resetGame(){

    cells.forEach((button) => {

        button.innerText = '';
        button.disabled = false;

        button.classList.remove("red");
        button.classList.remove("blue");
    });

    cellCount = 0;
    turnX = true;

    turnIndicator.innerText = "X TURN";
    turnIndicator.classList.remove("blue");
    turnIndicator.classList.add("red");
}


refresh.addEventListener("click", () => {
    resetGame();
});


let nextRound = document.querySelector("#next-round");

nextRound.addEventListener("click", () => {

    winnerBoard.style.display = "none";

    resetGame();
});


let quit = document.querySelector("#quit");

quit.addEventListener("click", () => {

    resetGame();

    winnerBoard.style.display = "none";

    xScoreCount.innerText = 0;
    drawCount.innerText = 0;
    oScoreCount.innerText = 0;
});

