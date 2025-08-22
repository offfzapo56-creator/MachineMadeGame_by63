let ship, gameArea, questionDiv, scoreDiv, backgroundMusic;
let correctAnswer;
let gameInterval, spawnInterval;
let speed = 2;
let score = 0;
let playing = false;

const lanes = [120, 280, 440];
let currentLane = 1;

// เสียงและรูป (แก้ path ได้)
const moveSoundPath = "assets/move_sound.mp3";
const obstacleImgPath = "assets/obstacle.png";

const limitQuestions = [
  { q: "lim (x→0) sin(x)/x", ans: 1, opts: [0, 1, "ไม่มีลิมิต"] },
  { q: "lim (x→∞) 1/x", ans: 0, opts: [0, 1, "∞"] },
  { q: "lim (x→0) ((1+x)^5 - 1)/x", ans: 5, opts: [1, 5, 10] },
  { q: "lim (x→0) tan(x)/x", ans: 1, opts: [0, 1, 2] }
];

document.getElementById("startButton").addEventListener("click", startGame);
document.getElementById("toggleMusic").addEventListener("click", toggleMusic);

function startGame() {
  if (playing) return;
  playing = true;

  document.getElementById("startScreen").style.display = "none";
  document.getElementById("gameScreen").style.display = "block";

  ship = document.getElementById("ship");
  gameArea = document.getElementById("gameArea");
  questionDiv = document.getElementById("question");
  scoreDiv = document.getElementById("score");
  backgroundMusic = document.getElementById("backgroundMusic");

  score = 0;
  scoreDiv.innerText = "คะแนน: " + score;

  createStars(50);
  newQuestion();

  document.onkeydown = function(e) {
    if (e.key === "ArrowLeft") moveShipLane("left");
    if (e.key === "ArrowRight") moveShipLane("right");
  };

  clearInterval(gameInterval);
  clearInterval(spawnInterval);
  gameInterval = setInterval(updateGame, 20);
  spawnInterval = setInterval(spawnObstacle, 2000);

  backgroundMusic.play();
}

function toggleMusic() {
  if (!backgroundMusic) return;
  backgroundMusic.paused ? backgroundMusic.play() : backgroundMusic.pause();
}

function createStars(num) {
  for (let i = 0; i < num; i++) {
    let star = document.createElement("div");
    star.classList.add("star");
    star.style.left = Math.random() * 600 + "px";
    star.style.top = Math.random() * 400 + "px";
    let size = Math.random() * 3 + 1;
    star.style.width = star.style.height = size + "px";
    star.style.animationDuration = (Math.random() * 2 + 1) + "s";
    gameArea.appendChild(star);
  }
}

function newQuestion() {
  let q = limitQuestions[Math.floor(Math.random() * limitQuestions.length)];
  correctAnswer = q.ans;
  questionDiv.innerText = q.q;

  document.querySelectorAll(".rock").forEach(r => r.remove());
  shuffleArray(q.opts);

  q.opts.forEach((ans, i) => {
    let rock = document.createElement("div");
    rock.classList.add("rock");
    rock.innerText = ans;
    rock.style.left = lanes[i] + "px";
    rock.style.top = "0px";
    gameArea.appendChild(rock);
  });
}

function moveShipLane(direction) {
  if (direction === "left" && currentLane > 0) currentLane--;
  if (direction === "right" && currentLane < 2) currentLane++;
  ship.style.left = lanes[currentLane] + "px";

  new Audio(moveSoundPath).play();
}

function updateGame() {
  let rocks = document.querySelectorAll(".rock, .obstacle");
  rocks.forEach(obj => {
    let top = parseInt(obj.style.top || 0);
    obj.style.top = (top + speed) + "px";
    if (checkCollision(ship, obj)) {
      if (obj.classList.contains("rock")) {
        if (Math.abs(parseFloat(obj.innerText) - correctAnswer) < 0.001) {
          score++;
          scoreDiv.innerText = "คะแนน: " + score;
          newQuestion();
        } else gameOver();
      } else if (obj.classList.contains("obstacle")) {
        gameOver();
      }
    }
  });
}



function checkCollision(a, b) {
  let aRect = a.getBoundingClientRect();
  let bRect = b.getBoundingClientRect();
  return !(aRect.top > bRect.bottom ||
           aRect.bottom < bRect.top ||
           aRect.left > bRect.right ||
           aRect.right < bRect.left);
}

function gameOver() {
  alert("💥 เกมจบ! คะแนนสุดท้าย: " + score);
  clearInterval(gameInterval);
  clearInterval(spawnInterval);
  playing = false;
  location.reload();
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
