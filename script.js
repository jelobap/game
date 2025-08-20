// script.js
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Player properties
const player = {
 x: canvas.width / 2 - 20,
 y: canvas.height - 50,
 width: 40,
 height: 40,
 color: 'white',
 speed: 5,
 isMovingLeft: false,
 isMovingRight: false
};

// Block properties
const blocks = [];
const blockWidth = 30;
const blockHeight = 30;
const blockSpeed = 2;
const blockSpawnInterval = 1500; // milliseconds
let lastBlockSpawnTime = 0;

// Game state
let score = 0;
let gameOver = false;

// Function to create a new block
function createBlock() {
 const x = Math.random() * (canvas.width - blockWidth);
 const newBlock = {
 x: x,
 y: 0,
 width: blockWidth,
 height: blockHeight,
 color: 'red'
 };
 blocks.push(newBlock);
}

// Function to draw the player
function drawPlayer() {
 ctx.fillStyle = player.color;
 ctx.fillRect(player.x, player.y, player.width, player.height);
}

// Function to draw a block
function drawBlock(block) {
 ctx.fillStyle = block.color;
 ctx.fillRect(block.x, block.y, block.width, block.height);
}

// Function to move the player
function movePlayer() {
 if (player.isMovingLeft && player.x > 0) {
 player.x -= player.speed;
 }
 if (player.isMovingRight && player.x < canvas.width - player.width) {
 player.x += player.speed;
 }
}

// Function to move the blocks
function moveBlocks() {
 for (let i = 0; i < blocks.length; i++) {
 blocks[i].y += blockSpeed;

 // Check for collision with player
 if (
 blocks[i].x < player.x + player.width &&
 blocks[i].x + blocks[i].width > player.x &&
 blocks[i].y < player.y + player.height &&
 blocks[i].y + blocks[i].height > player.y
 ) {
 gameOver = true;
 }

 // Remove blocks that have gone offscreen
 if (blocks[i].y > canvas.height) {
 blocks.splice(i, 1);
 score++; // Increment score for each avoided block
 i--; // Adjust index after removing an element
 }
 }
}

// Function to draw the score
function drawScore() {
 ctx.fillStyle = 'white';
 ctx.font = '20px Arial';
 ctx.fillText('Score: ' + score, 10, 25);
}

// Function to display game over message
function drawGameOver() {
 ctx.fillStyle = 'white';
 ctx.font = '30px Arial';
 ctx.textAlign = 'center';
 ctx.fillText('Game Over! Score: ' + score, canvas.width / 2, canvas.height / 2);
}

// Main game loop
function gameLoop() {
 ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas

 if (!gameOver) {
 movePlayer();
 moveBlocks();

 // Spawn new blocks
 if (Date.now() - lastBlockSpawnTime > blockSpawnInterval) {
 createBlock();
 lastBlockSpawnTime = Date.now();
 }

 // Draw everything
 drawPlayer();
 blocks.forEach(drawBlock);
 drawScore();

 requestAnimationFrame(gameLoop); // Request the next frame
 } else {
 drawGameOver();
 }
}

// Event listeners for player movement
document.addEventListener('keydown', (e) => {
 if (e.key === 'ArrowLeft') {
 player.isMovingLeft = true;
 } else if (e.key === 'ArrowRight') {
 player.isMovingRight = true;
 }
});

document.addEventListener('keyup', (e) => {
 if (e.key === 'ArrowLeft') {
 player.isMovingLeft = false;
 } else if (e.key === 'ArrowRight') {
 player.isMovingRight = false;
 }
});

// Start the game loop
gameLoop();
