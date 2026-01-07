window.onload = function () {
    // Game State Variables
    const words = ["TABLE", "CHAIR", "PIANO", "MOUSE", "HOUSE", "PLANT", "BRAIN", "CLOUD", "BEACH", "FRUIT"];
    let word = "";
    let tries = 0;
    let gameOver = false;
    
    // Stats
    let stats = { played: 0, wins: 0, streak: 0 };

    // DOM Elements
    const board = document.getElementById('board');
    const guessButton = document.getElementById('guessButton');
    const guessInput = document.getElementById('guessInput');
    const newGameButton = document.getElementById('newGameButton');
    const messageArea = document.getElementById('message-area');
    
    // Stats Elements
    const statsPlayed = document.getElementById('games-played');
    const statsWin = document.getElementById('win-rate');
    const statsStreak = document.getElementById('streak');

    // --- Initialization ---
    function initGame() {
        // Reset variables
        word = words[Math.floor(Math.random() * words.length)].toUpperCase();
        console.log("Debug: Target word is", word); // For testing
        tries = 0;
        gameOver = false;
        
        // Reset UI
        board.innerHTML = "";
        guessInput.value = "";
        guessInput.disabled = false;
        guessButton.disabled = false;
        newGameButton.classList.add('hidden');
        messageArea.textContent = "";

        // Create Board Grid
        for (let i = 0; i < 6; i++) {
            let row = document.createElement('div');
            row.classList.add('row');
            board.append(row);

            for (let j = 0; j < 5; j++) {
                let cell = document.createElement('div');
                cell.classList.add('cell');
                cell.setAttribute('data-row', i);
                cell.setAttribute('data-column', j);
                row.append(cell);
            }
        }
    }

    function updateStatsDisplay() {
        statsPlayed.textContent = `Played: ${stats.played}`;
        let winPct = stats.played > 0 ? Math.round((stats.wins / stats.played) * 100) : 0;
        statsWin.textContent = `Win %: ${winPct}%`;
        statsStreak.textContent = `Streak: ${stats.streak}`;
    }

    function showMessage(msg, isError = true) {
        messageArea.textContent = msg;
        messageArea.style.color = isError ? "#d9534f" : "#6aaa64";
        setTimeout(() => { messageArea.textContent = ""; }, 3000);
    }

    // --- Core Game Logic ---
    function handleGuess() {
        if (gameOver) return;

        let guess = guessInput.value.toUpperCase();

        // Validation
        if (guess.length !== 5) {
            showMessage("Please enter exactly 5 letters.");
            return;
        }

        // Logic for Colors (Handling Duplicates)
        // 1. Create a frequency map of the target word
        let targetFreq = {};
        for (let char of word) {
            targetFreq[char] = (targetFreq[char] || 0) + 1;
        }

        // We need an array to store the result states ('green', 'yellow', 'red')
        let resultColors = new Array(5).fill('red');

        // Pass 1: Find Greens (Correct Position)
        for (let i = 0; i < 5; i++) {
            if (guess[i] === word[i]) {
                resultColors[i] = 'green';
                targetFreq[guess[i]]--; // Use up one instance of this letter
            }
        }

        // Pass 2: Find Yellows (Wrong Position)
        for (let i = 0; i < 5; i++) {
            if (resultColors[i] === 'green') continue; // Skip already matched

            if (targetFreq[guess[i]] > 0) {
                resultColors[i] = 'yellow';
                targetFreq[guess[i]]--; // Use up one instance
            }
        }

        // Render to Board
        for (let i = 0; i < 5; i++) {
            let cell = document.querySelector(`[data-row="${tries}"][data-column="${i}"]`);
            cell.innerText = guess[i];
            
            // Add animation and color with a slight delay for each letter (cascade effect)
            setTimeout(() => {
                cell.classList.add('animate');
                cell.classList.add(resultColors[i]);
            }, i * 200); // 200ms delay between each letter
        }

        // Check Win/Loss
        if (guess === word) {
            stats.played++;
            stats.wins++;
            stats.streak++;
            updateStatsDisplay();
            showMessage("You Won!", false);
            endGame();
        } else if (tries === 5) { // This was the 6th try (index 5)
            stats.played++;
            stats.streak = 0;
            updateStatsDisplay();
            alert(`You lost! The word was: ${word}`); // Requirement: Alert with word
            endGame();
        } else {
            tries++;
            guessInput.value = "";
        }
    }

    function endGame() {
        gameOver = true;
        guessInput.disabled = true;
        guessButton.disabled = true;
        newGameButton.classList.remove('hidden');
    }

    // --- Event Listeners ---
    
    guessButton.addEventListener('click', handleGuess);

    // Keyboard support (Enter key)
    guessInput.addEventListener('keydown', function(event) {
        if (event.key === "Enter") {
            handleGuess();
        }
    });

    // New Game Button
    newGameButton.addEventListener('click', initGame);

    // Start first game
    initGame();
};