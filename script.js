const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

let score = 0;
let gameRunning = true;
let scoreInterval;
let loop;

const jump = () => {
    if (mario.classList.contains('jump')) return;
    mario.classList.add('jump');
    setTimeout(() => mario.classList.remove('jump'), 500);
};

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') jump();
});

document.addEventListener('touchstart', jump);

scoreInterval = setInterval(() => {
    if (gameRunning) {
        score += 1;
        scoreEl.textContent = score;
    }
}, 100);

loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = './Images/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        gameRunning = false;
        clearInterval(scoreInterval);
        clearInterval(loop);

        restartBtn.style.display = 'block';
    }
}, 10);

restartBtn.addEventListener('click', () => {
    location.reload();
});