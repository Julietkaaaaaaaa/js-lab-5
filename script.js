(function () {

    const startScreen = document.getElementById('start-screen');
    const gameScreen = document.getElementById('game-screen');
    const startBtn = document.getElementById('start-btn');
    const restartBtn = document.getElementById('restart-btn');
    const errorMsg = document.getElementById('error-msg');
    
    const difficultySelect = document.getElementById('difficulty');
    const colorSelect = document.getElementById('color');
    
    const scoreDisplay = document.getElementById('score');
    const timeDisplay = document.getElementById('time');
    
    const gameArea = document.getElementById('game-area');
    const targetBlock = document.getElementById('target-block');

    // Змінні стану гри 
    let score = 0;
    let timerId = null; // таймер
    let timeLimit = 0;
    let currentTime = 0;
    let isGameActive = false;


    const levels = {
        easy: { time: 4.0, size: 80, spread: 300 },
        medium: { time: 2.0, size: 60, spread: 500 },
        hard: { time: 1.0, size: 40, spread: 9999 } 
    };

    // старт
    startBtn.addEventListener('click', () => {
        const diffValue = difficultySelect.value;
        const colorValue = colorSelect.value;

        // вибір налаштування
        if (!diffValue || !colorValue) {
            errorMsg.classList.remove('hidden');
            return;
        }
        errorMsg.classList.add('hidden');

        // застосування налаштування
        const currentLevel = levels[diffValue];
        timeLimit = currentLevel.time;
        
        targetBlock.style.backgroundColor = colorValue;
        targetBlock.style.width = currentLevel.size + 'px';
        targetBlock.style.height = currentLevel.size + 'px';

        // Екрани
        startScreen.classList.add('hidden');
        gameScreen.classList.remove('hidden');
        restartBtn.classList.add('hidden');

        score = 0;
        scoreDisplay.textContent = score;
        isGameActive = true;

        nextRound(currentLevel);
    });

    // гра
    function nextRound(levelSettings) {
        if (timerId !== null) {
            clearInterval(timerId);
        }

        currentTime = timeLimit;
        timeDisplay.textContent = currentTime.toFixed(1);

        // зміщення квадрату
        moveBlock(levelSettings);

        timerId = setInterval(() => {
            currentTime -= 0.1;
            timeDisplay.textContent = currentTime.toFixed(1);

            if (currentTime <= 0.05) {
                gameOver();
            }
        }, 100);
    }


    targetBlock.addEventListener('click', () => {
        if (!isGameActive) return; 

        score++;
        scoreDisplay.textContent = score;
        
        const currentLevel = levels[difficultySelect.value];
        nextRound(currentLevel);
    });

    // рух квадрату
    function moveBlock(levelSettings) {
        const areaWidth = gameArea.clientWidth;
        const areaHeight = gameArea.clientHeight;
        const blockSize = levelSettings.size;

        const maxX = areaWidth - blockSize;
        const maxY = areaHeight - blockSize;

        let newX, newY;

        // Логіка розкиду (spread)
        if (levelSettings.spread >= 9999) {
            newX = Math.random() * maxX;
            newY = Math.random() * maxY;
        } else {

            const currentX = parseFloat(targetBlock.style.left) || (maxX / 2);
            const currentY = parseFloat(targetBlock.style.top) || (maxY / 2);

            const offsetX = (Math.random() - 0.5) * 2 * levelSettings.spread;
            const offsetY = (Math.random() - 0.5) * 2 * levelSettings.spread;

            newX = currentX + offsetX;
            newY = currentY + offsetY;

            if (newX < 0) newX = 0;
            if (newX > maxX) newX = maxX;
            if (newY < 0) newY = 0;
            if (newY > maxY) newY = maxY;
        }

        targetBlock.style.left = newX + 'px';
        targetBlock.style.top = newY + 'px';
    }


    function gameOver() {
        isGameActive = false; 
        clearInterval(timerId); 
        timeDisplay.textContent = "0.0";
        
        alert(`Гра завершена!\nВаш рахунок: ${score}\nВітаємо!`);
        
        restartBtn.classList.remove('hidden');
    }


    restartBtn.addEventListener('click', () => {
        gameScreen.classList.add('hidden');
        startScreen.classList.remove('hidden');
        
        targetBlock.style.left = '-999px'; 
    });

})(); 