let turn = "X";
let gameOver = false;
let board = ["", "", "", "", "", "", "", "", ""];

function boxClick(index) {
    if (gameOver || board[index] !== "" || turn !== "X" ) {
        return;
    }

    board[index] = "X";
    document.getElementsByClassName("box")[index].innerHTML = "X";

    if (checkWin()) {
        document.getElementById("result").innerHTML = `<h2>You win!</h2>`;
        gameOver = true;
        return;
    } else if (board.every((val) => val !== "")) {
        document.getElementById("result").innerHTML = "<h2>It's a tie!</h2>";
        gameOver = true;
        return;
    }
   turn = "0";
   document.getElementsByTagName("h2")[0].innerHTML = "AI's Turn";
   setTimeout(aiMove, 500);
}

    function aiMove() {
    if (gameOver) {
        return;
    }
    let aiIndex = Math.floor(Math.random() * 9);
    while (board[aiIndex] !== "") {
        aiIndex = Math.floor(Math.random() * 9);
    }
    board[aiIndex] = "O";
    document.getElementsByClassName("box")[aiIndex].innerHTML = "O";
if (checkWin()) {
        document.getElementById("result").innerHTML = `<h2>AI wins!</h2>`;
        gameOver = true;
        return;
    }
    else if (board.every((val) => val !== "")) {
        document.getElementById("result").innerHTML = "<h2>It's a tie!</h2>";
        gameOver = true;
        return;
    }
    else {
        turn = "X";
        document.getElementsByTagName("h2")[0].innerHTML = "Your Turn";
    }

}



function checkWin() {
    let b0 = board[0], b1 = board[1], b2 = board[2];
    let b3 = board[3], b4 = board[4], b5 = board[5];
    let b6 = board[6], b7 = board[7], b8 = board[8];    

    if ((b0 === turn && b1 === turn && b2 === turn) ||
        (b3 === turn && b4 === turn && b5 === turn) ||
        (b6 === turn && b7 === turn && b8 === turn) ||

        (b2 === turn && b5 === turn && b8 === turn) ||
        (b0 === turn && b4 === turn && b8 === turn) ||
        (b2 === turn && b4 === turn && b6 === turn) ||
        (b0 === turn && b3 === turn && b6 === turn) ||
        (b1 === turn && b4 === turn && b7 === turn)) {
        return true;
    }
    return false;
}
 
function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    turn = "X";
    gameOver = false;
   document.getElementById("result").innerHTML = "<h2>Turn: X</h2>";

    let boxes = document.getElementsByClassName("box");
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].innerHTML = "";
    }
}