const Gameboard = (function(){
    let gameboard = ["", "", "", "", "", "", "", "", ""];

    let getBoard = function getBoard(){
        return gameboard
    };

    let updateCell = function getCell(index, marker){
        if(gameboard[index] === ""){
            gameboard[index] = marker;
            return true
        } else{
            return false
        }
    };

    let resetBoard = function resetBoard(){
        gameboard = ["", "", "", "", "", "", "", "", ""];
    };

    return{
        getBoard,
        updateCell,
        resetBoard
    }

})();

const GameFlow = (function(){

    let player1;
    let player2;
    let currentPlayer;
    let gameOver = false;

    const cells = document.querySelectorAll('.square');
    const restartBotton = document.querySelector('.restartButton');
    const startButton = document.querySelector('.startButton');
    const statusText = document.querySelector('.statusText');
    const player1Input = document.getElementById('player1Name');
    const player2Input = document.getElementById('player2Name');


    function switchPlayer(){
        if(currentPlayer === player1){
            currentPlayer = player2;
        } else if(currentPlayer === player2){
            currentPlayer = player1;
        }
        statusText.textContent = `${currentPlayer.player}'s turn`;
    }

    function cellClicked(){
        if(gameOver){
            return;
        }
        const cellIndex = this.getAttribute('cellIndex');

        if(Gameboard.getBoard()[cellIndex] != ''){
            return;
        };

        Gameboard.updateCell(cellIndex, currentPlayer.marker);
        this.textContent = currentPlayer.marker;

        let result = checkWinner();
            if(result === 'Draw'){
                statusText.textContent = `It's a draw!`
                gameOver = true;
                startButton.disabled = false;
            } else if(result){
                statusText.textContent = `${currentPlayer.player} is the winner`
                gameOver = true;
                startButton.disabled = false;
            } else{
                switchPlayer();
            }
    };

    function checkWinner(){
        for(combo of winCombinations){
            const [a, b, c] = combo;

            if(Gameboard.getBoard()[a] === currentPlayer.marker &&
               Gameboard.getBoard()[b] === currentPlayer.marker && 
               Gameboard.getBoard()[c] === currentPlayer.marker){
                return currentPlayer;
            }
        } if(!Gameboard.getBoard().includes('')){
            return "Draw"
        }

        return null;
    }

   const winCombinations = 
    [[0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]];

    function createPlayer(player, marker){
        return{
            player,
            marker
        }
    };

    function resetGame(){
        Gameboard.resetBoard();
        cells.forEach(cell => cell.textContent = '');
        gameOver = false;
        currentPlayer = player1;
        statusText.textContent = `${currentPlayer.player}'s turn`;

        cells.forEach(cell => {
            cell.removeEventListener('click', cellClicked);
            cell.addEventListener('click', cellClicked);
        })
    }

    startButton.addEventListener('click', () => {
        const name1 = player1Input.value || "Player 1";
        const name2 = player2Input.value || "Player 2";


        player1 = createPlayer(name1, "X");
        player2 = createPlayer(name2, "O");
        currentPlayer = player1;
        statusText.textContent = `${currentPlayer.player}'s turn`;
        startButton.disabled = true;

        resetGame();
    });

    restartBotton.addEventListener('click', () => {
        resetGame();
    })

    return{
        switchPlayer
    }

})();