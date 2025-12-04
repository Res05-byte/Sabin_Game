const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const gameOverDisplay = document.getElementById('gameOver');
const restartBtn = document.getElementById('restartBtn');

// Game variables
let score = 0;
let gameRunning = true;

// Player
const player = {
    x: canvas.width / 2 - 20,
    y: canvas.height - 60,
    width: 40,
    height: 40,
    speed: 5
};

// Arrays for bullets and enemies
let bullets = [];
let enemies = [];

// Keyboard controls
const keys = {};
window.addEventListener('keydown', (e) => keys[e.key] = true);
window.addEventListener('keyup', (e) => keys[e.key] = false);

// Shoot bullet with spacebar
window.addEventListener('keydown', (e) => {
    if (e.key === ' ' && gameRunning) {
        bullets.push({
            x: player.x + player.width / 2 - 2,
            y: player.y,
            width: 4,
            height: 10,
            speed: 7
        });
    }
});

// Draw player
function drawPlayer() {
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(player.x, player.y, player.width, player.height);
    // Draw a simple triangle on top
    ctx.beginPath();
    ctx.moveTo(player.x + player.width / 2, player.y - 10);
    ctx.lineTo(player.x, player.y);
    ctx.lineTo(player.x + player.width, player.y);
    ctx.fillStyle = '#00ff00';
    ctx.fill();
}

// Move player
function movePlayer() {
    if (keys['ArrowLeft'] && player.x > 0) {
        player.x -= player.speed;
    }
    if (keys['ArrowRight'] && player.x < canvas.width - player.width) {
        player.x += player.speed;
    }
}

// Draw bullets
function drawBullets() {
    ctx.fillStyle = '#ffff00';
    bullets.forEach((bullet, index) => {
        bullet.y -= bullet.speed;
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        
        // Remove bullet if off screen
        if (bullet.y < 0) {
            bullets.splice(index, 1);
        }
    });
}

// Create enemies
function createEnemy() {
    if (Math.random() < 0.02) {
        enemies.push({
            x: Math.random() * (canvas.width - 30),
            y: -30,
            width: 30,
            height: 30,
            speed: 2
        });
    }
}

// Draw enemies
function drawEnemies() {
    ctx.fillStyle = '#ff0000';
    enemies.forEach((enemy, index) => {
        enemy.y += enemy.speed;
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
        
        // Remove enemy if off screen
        if (enemy.y > canvas.height) {
            enemies.splice(index, 1);
        }

        // Check collision with player
        if (enemy.x < player.x + player.width &&
            enemy.x + enemy.width > player.x &&
            enemy.y < player.y + player.height &&
            enemy.y + enemy.height > player.y) {
            endGame();
        }
    });
}

// Check bullet-enemy collisions
function checkCollisions() {
    bullets.forEach((bullet, bIndex) => {
        enemies.forEach((enemy, eIndex) => {
            if (bullet.x < enemy.x + enemy.width &&
                bullet.x + bullet.width > enemy.x &&
                bullet.y < enemy.y + enemy.height &&
                bullet.y + bullet.height > enemy.y) {
                // Remove both bullet and enemy
                bullets.splice(bIndex, 1);
                enemies.splice(eIndex, 1);
                score += 10;
                scoreDisplay.textContent = 'Score: ' + score;
            }
        });
    });
}

// End game
function endGame() {
    gameRunning = false;
    gameOverDisplay.style.display = 'block';
    restartBtn.style.display = 'inline-block';
}

// Restart game
restartBtn.addEventListener('click', () => {
    score = 0;
    gameRunning = true;
    bullets = [];
    enemies = [];
    player.x = canvas.width / 2 - 20;
    scoreDisplay.textContent = 'Score: 0';
    gameOverDisplay.style.display = 'none';
    restartBtn.style.display = 'none';
    gameLoop();
});

// Main game loop
function gameLoop() {
    if (!gameRunning) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw
    movePlayer();
    drawPlayer();
    drawBullets();
    createEnemy();
    drawEnemies();
    checkCollisions();

    requestAnimationFrame(gameLoop);
}

// Start game
gameLoop();