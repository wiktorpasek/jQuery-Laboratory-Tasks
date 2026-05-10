let score = 0;
let lives = 3;
let isPlaying = false;
let spawnInterval;
let activeCircleTimeout;
let currentDifficultyTime;


const startBtn = document.getElementById('startBtn');
const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const bestScoreDisplay = document.getElementById('bestScore');
const messageDisplay = document.getElementById('message');
const difficultySelect = document.getElementById('difficulty');
const gameArea = document.getElementById('gameArea');
const startScreen = document.getElementById('start-screen');


let bestScore = localStorage.getItem('bestScore') || 0;
bestScoreDisplay.textContent = bestScore;

startBtn.addEventListener('click', startGame);

gameArea.addEventListener('click', function(event) {
    if (!isPlaying) return;
    
    if (event.target.id === 'gameArea') {
        loseLife("Pudło!");
    }
});

function startGame() {
    score = 0;
    lives = 3;
    isPlaying = true;
    currentDifficultyTime = parseInt(difficultySelect.value);
    
    updateUI();
    messageDisplay.textContent = "";
    messageDisplay.style.color = "white";
    startScreen.style.display = "none";
    gameArea.innerHTML = ""; 
    

    spawnInterval = setInterval(spawnCircle, currentDifficultyTime + 200);
    spawnCircle(); 
}

function spawnCircle() {
    if (!isPlaying) return;
    
    const oldCircle = document.querySelector('.circle');
    if (oldCircle) {
        oldCircle.remove();
    }
    
    if (!isPlaying) return;

    const circle = document.createElement('div');
    circle.classList.add('circle');
    
    const size = Math.floor(Math.random() * 45) + 45;
    const colors = ['#ff4757', '#2ed573', '#ffa502', '#1e90ff', '#ff1493'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    

    const maxPosX = gameArea.clientWidth - size - 10;
    const maxPosY = gameArea.clientHeight - size - 10;
    
    let randomX = Math.random() * maxPosX;
    let randomY = Math.random() * maxPosY;

    if (randomX < 320 && randomY < 300) {
        if (Math.random() > 0.5) {
            randomX += 320; 
            if (randomX > maxPosX) randomX = maxPosX;
        } else {
            randomY += 300;
            if (randomY > maxPosY) randomY = maxPosY;
        }
    }

    Object.assign(circle.style, {
        width: size + 'px',
        height: size + 'px',
        backgroundColor: randomColor,
        left: randomX + 'px',
        top: randomY + 'px'
    });

    let clicked = false;
    circle.addEventListener('click', function(event) {
        event.stopPropagation();
        if (clicked || !isPlaying) return;
        clicked = true;
        
        clearTimeout(activeCircleTimeout);
        
        circle.classList.remove('circle');
        circle.classList.add('hit');
        
        addScore();
        
        setTimeout(() => circle.remove(), 240);
    });

    gameArea.appendChild(circle);

    activeCircleTimeout = setTimeout(() => {
        if (!clicked && isPlaying) {
            circle.remove();
        }
    }, currentDifficultyTime);
}

function addScore() {
    score++;
    updateUI();
    if (score >= 20) {
        endGame(true); 
    }
}
function loseLife(reason) {
    lives--;
    updateUI();
    
    document.body.style.backgroundColor = "#ff4757";
    setTimeout(() => { document.body.style.background = ""; }, 150);

    if (lives <= 0) {
        endGame(false);
    }
}

function updateUI() {
    scoreDisplay.textContent = score;
    livesDisplay.textContent = "❤️".repeat(Math.max(0, lives)) + "🤍".repeat(Math.max(0, 3 - lives));
}

function endGame(isWin) {
    isPlaying = false;
    clearInterval(spawnInterval);
    clearTimeout(activeCircleTimeout);
    
    gameArea.innerHTML = "";
    
    startScreen.style.display = "block";
    
    if (isWin) {
        messageDisplay.textContent = "🏆 Wygrałeś! Gratulacje!";
        messageDisplay.style.color = "#2ed573";
    } else {
        messageDisplay.textContent = "💀 Przegrałeś! Brak żyć.";
        messageDisplay.style.color = "#ff1c2f";
    }

    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem('bestScore', bestScore);
        bestScoreDisplay.textContent = bestScore;
    }
}