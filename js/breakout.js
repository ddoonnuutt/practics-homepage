"use strict";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");

let score = 0;

const paddle = {
    width: 100,
    height: 12,
    x: canvas.width / 2 - 50,
    y: canvas.height - 25,
    speed: 7,
    left: false,
    right: false
};

const ball = {
    x: canvas.width / 2,
    y: canvas.height - 45,
    radius: 8,
    dx: 4,
    dy: -4
};

const brick = {
    row: 5,
    col: 8,
    width: 65,
    height: 20,
    padding: 8,
    offsetTop: 40,
    offsetLeft: 20
};

const bricks = [];

for (let r = 0; r < brick.row; r++) {
    bricks[r] = [];

    for (let c = 0; c < brick.col; c++) {
        bricks[r][c] = {
            x: 0,
            y: 0,
            alive: true
        };
    }
}

let started = false;

let gameOver = false;

document.addEventListener("keydown", function (e) {

    if (e.key === "ArrowLeft") {
        paddle.left = true;
    }

    if (e.key === "ArrowRight") {
        paddle.right = true;
    }

    if (e.code === "Space") {
        started = true;
    }

});

document.addEventListener("keyup", function (e) {

    if (e.key === "ArrowLeft") {
        paddle.left = false;
    }

    if (e.key === "ArrowRight") {
        paddle.right = false;
    }

});

function drawBall() {

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#00e5ff";
    ctx.fill();
    ctx.closePath();

}

function drawPaddle() {

    ctx.fillStyle = "#4caf50";

    ctx.fillRect(
        paddle.x,
        paddle.y,
        paddle.width,
        paddle.height
    );

}

function drawBricks() {

    for (let r = 0; r < brick.row; r++) {

        for (let c = 0; c < brick.col; c++) {

            if (!bricks[r][c].alive) {
                continue;
            }

            const x =
                c * (brick.width + brick.padding) +
                brick.offsetLeft;

            const y =
                r * (brick.height + brick.padding) +
                brick.offsetTop;

            bricks[r][c].x = x;
            bricks[r][c].y = y;

            ctx.fillStyle = "#ff9800";
            ctx.fillRect(
                x,
                y,
                brick.width,
                brick.height
            );
        }
    }

}

function collision() {

    for (let r = 0; r < brick.row; r++) {

        for (let c = 0; c < brick.col; c++) {

            const b = bricks[r][c];

            if (!b.alive) {
                continue;
            }

            if (
                ball.x > b.x &&
                ball.x < b.x + brick.width &&
                ball.y > b.y &&
                ball.y < b.y + brick.height
            ) {

                ball.dy *= -1;
                b.alive = false;
                score++;

                scoreText.textContent =
                    "점수 : " + score;

                if (score === brick.row * brick.col) {

                    alert("축하합니다! 모두 깼습니다.");
                    location.reload();

                }

            }

        }

    }

}

function update() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawBricks();
    drawBall();
    drawPaddle();

    collision();

    if (!started) {

        requestAnimationFrame(update);
        return;

    }

    if (paddle.left && paddle.x > 0) {
        paddle.x -= paddle.speed;
    }

    if (
        paddle.right &&
        paddle.x + paddle.width < canvas.width
    ) {
        paddle.x += paddle.speed;
    }

    ball.x += ball.dx;
    ball.y += ball.dy;

    if (
        ball.x + ball.radius > canvas.width ||
        ball.x - ball.radius < 0
    ) {
        ball.dx *= -1;
    }

    if (ball.y - ball.radius < 0) {
        ball.dy *= -1;
    }

    if (
        ball.y + ball.radius >
            paddle.y &&
        ball.x > paddle.x &&
        ball.x < paddle.x + paddle.width
    ) {
        ball.dy *= -1;
    }

if (!gameOver && ball.y > canvas.height) {

    gameOver = true;

    alert("게임 오버!");
    location.reload();

    return;

}

    requestAnimationFrame(update);

}

update();