// Seleccionamos el lienzo y su contexto
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Jugador
let playerX = 180;
let playerY = 360;
let playerWidth = 40;
let playerHeight = 20;

// Obstáculo
let blockX = 100;
let blockY = 0;
let blockSize = 30;

// Función para dibujar todo
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Dibujar jugador (azul)
  ctx.fillStyle = 'cyan';
  ctx.fillRect(playerX, playerY, playerWidth, playerHeight);

  // Dibujar obstáculo (rojo)
  ctx.fillStyle = 'red';
  ctx.fillRect(blockX, blockY, blockSize, blockSize);
}

// Actualiza la posición del obstáculo y detecta colisiones
function update() {
  // El bloque baja
  blockY += 2;

  // Si sale de la pantalla, vuelve a subir
  if (blockY > canvas.height) {
    blockY = 0;
    blockX = Math.random() * (canvas.width - blockSize);
  }

  // Detectar colisión
  const hit =
    playerX < blockX + blockSize &&
    playerX + playerWidth > blockX &&
    playerY < blockY + blockSize &&
    playerY + playerHeight > blockY;

  if (hit) {
    alert('¡Has perdido!');
    blockY = 0; // Reinicia el obstáculo
  }
}

// Bucle principal del juego
function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

// Movimiento del jugador con las flechas
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    playerX -= 10;
  }
  if (e.key === 'ArrowRight') {
    playerX += 10;
  }

  // Limitar movimiento dentro del canvas
  if (playerX < 0) playerX = 0;
  if (playerX > canvas.width - playerWidth) {
    playerX = canvas.width - playerWidth;
  }
});

// Inicia el juego
loop();

