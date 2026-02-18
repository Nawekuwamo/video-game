// Pong Game Logic

const canvas = document.getElementById('pong');
const context = canvas.getContext('2d');

// Create the Pong paddle
const paddleWidth = 10;
const paddleHeight = 100;
const playerPaddleY = (canvas.height - paddleHeight) / 2;
const aiPaddleY = (canvas.height - paddleHeight) / 2;

// Create the Pong ball
const ballSize = 10;
let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let ballSpeedX = 5;
let ballSpeedY = 5;

// Draw the paddles
function drawPaddle(x, y) {
    context.fillStyle = '#FFF';
    context.fillRect(x, y, paddleWidth, paddleHeight);
}

// Draw the ball
function drawBall(x, y) {
    context.fillStyle = '#FFF';
    context.beginPath();
    context.arc(x, y, ballSize, 0, Math.PI * 2, false);
    context.fill();
}

// Update game elements
function update() {
    ballX += ballSpeedX;
    ballY += ballSpeedY;

    // Bounce the ball off the top and bottom walls
    if (ballY <= 0 || ballY >= canvas.height) {
        ballSpeedY = -ballSpeedY;
    }

    // Reset ball if it goes past the paddles
    if (ballX <= 0 || ballX >= canvas.width) {
        ballX = canvas.width / 2;
        ballY = canvas.height / 2;
        ballSpeedX = -ballSpeedX;
    }
}

// Render the game
function render() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    drawPaddle(0, playerPaddleY);  // Player paddle
    drawPaddle(canvas.width - paddleWidth, aiPaddleY);  // AI paddle
    drawBall(ballX, ballY);
}

// Game loop
function gameLoop() {
    update();
    render();
    requestAnimationFrame(gameLoop);
}

// Start the game loop
requestAnimationFrame(gameLoop);
