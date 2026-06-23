let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;

const cells = document.querySelectorAll(".cell");

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function play(index){

    if(gameOver || board[index] !== ""){
        return;
    }

    board[index] = currentPlayer;
    cells[index].innerText = currentPlayer;

    if(currentPlayer === "X"){
        cells[index].classList.add("x");
    }
    else{
        cells[index].classList.add("o");
    }

    if(checkWinner()){

        gameOver = true;

        document.getElementById("status").innerText =
        "Player " + currentPlayer + " Wins!";

        document.getElementById("winner").style.display = "block";

        document.getElementById("winner").innerText =
        "🎉 Player " + currentPlayer + " Wins!";

        return;
    }

    if(board.every(cell => cell !== "")){

        gameOver = true;

        document.getElementById("status").innerText =
        "Match Draw!";

        document.getElementById("winner").style.display = "block";

        document.getElementById("winner").innerText =
        "🤝 Match Draw!";

        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    document.getElementById("status").innerText =
    "Player " + currentPlayer + " Turn";
}

function checkWinner(){

    for(let pattern of winPatterns){

        let [a, b, c] = pattern;

        if(
            board[a] &&
            board[a] === board[b] &&
            board[b] === board[c]
        ){
            return true;
        }
    }

    return false;
}

function resetGame(){

    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;

    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove("x");
        cell.classList.remove("o");
    });

    document.getElementById("status").innerText =
    "Player X Turn";

    document.getElementById("winner").style.display = "none";
}