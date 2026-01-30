const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const scoreEl = document.querySelector('.score');
const restartBtn = document.querySelector('.restart');

let score = 0;
let gameOver = false;
let speed = 1.5;

// sons
const jumpSound = new Audio('./sounds/jump.mp3');
jumpSound.preload = 'auto';

const gameOverSound = new Audio('./sounds/gameover.mp3');

const backgroundMusic = new Audio('./sounds/background-music.mp3');



const jump = () => {
    if (mario.classList.contains('jump') || gameOver) return;

    jumpSound.pause();
    jumpSound.currentTime = 0;
    jumpSound.play();

    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};


// teclado
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        jump();
    }
});

// mobile
document.addEventListener('touchstart', jump);

// pontuação
const scoreInterval = setInterval(() => {
    if (!gameOver) {
        score++;
        scoreEl.innerText = `Score: ${score}`;

        // aumenta dificuldade
        if (score % 100 === 0 && speed > 0.8) {
            speed -= 0.1;
            pipe.style.animationDuration = `${speed}s`;
        }
    }
}, 100);

const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window
        .getComputedStyle(mario)
        .bottom.replace('px', '');

    if (
        pipePosition <= 100 &&
        pipePosition > 0 &&
        marioPosition < 90
    ) {
        gameOver = true;

        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = './img/game-over.png';
        mario.style.width = '75px';
        mario.style.marginLeft = '50px';

        gameOverSound.play();
        restartBtn.style.display = 'block';

        clearInterval(loop);
        clearInterval(scoreInterval);
    }
}, 10);

// restart
restartBtn.addEventListener('click', () => {
    location.reload();
});
