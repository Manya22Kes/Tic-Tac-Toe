let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector(".reset");
let newGameButton = document.querySelector(".new-btn");
let messageContainer = document.querySelector(".msg-container");
let message = document.querySelector("#message");
let turnO = true;
let count = 0;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    messageContainer.classList.add("hidden");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("Box clicked");
        if (turnO){
            box.textContent = "O";
            turnO = false;
        } else {
            box.textContent = "X";
            turnO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  message.innerText = `Game was a Draw.`;
  messageContainer.classList.remove("hidden");
  disableBoxes();
};
const disableBoxes = () => {
    for (let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for (let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }

}

const showWinner = (Winner) => {
    message.innerText = `Congratulations! ${Winner} wins!`;
    messageContainer.classList.remove("hidden");
    disableBoxes();
}

const checkWinner = () => {
    for (let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val){
                console.log(`Winner: ${pos1val}`);
                showWinner(pos1val);
            }
        }
    }
}

newGameButton.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);