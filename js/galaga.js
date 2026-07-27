/*
파일 경로: /js/galaga.js
역할: 간단한 갤러그 게임
*/

"use strict";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = {
    x: canvas.width / 2 - 20,
    y: canvas.height - 60,
    width: 40,
    height: 20,
    speed: 6
};

const bullets = [];
const enemies = [];

let leftPressed = false;
let rightPressed = false;

function createEnemies() {
    enemies.length = 0;

    for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 8; col++) {
            enemies.push({
                x: 50 + col * 60,
                y: 50 + row * 50,
                width: 30,
                height: 20,
                alive: true
            });
        }
    }
}

createEnemies();

document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") leftPressed = true;
    if (e.key === "ArrowRight") rightPressed = true;

    if (e.key === " ") {
        bullets.push({
            x: player.x + player.width / 2 - 2,
            y: player.y,
            width: 4,
            height: 12
        });
    }
});

document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") leftPressed = false;
    if (e.key === "ArrowRight") rightPressed = false;
});

function update() {

    if (leftPressed) {
        player.x -= player.speed;
    }

    if (rightPressed) {
        player.x += player.speed;
    }

    if (player.x < 0) player.x = 0;

    if (player.x + player.width > canvas.width) {
        player.x = canvas.width - player.width;
    }

    bullets.forEach(function (bullet) {
        bullet.y -= 8;
    });

    for (let i = bullets.length - 1; i >= 0; i--) {
        if (bullets[i].y < -20) {
            bullets.splice(i, 1);
        }
    }

    bullets.forEach(function (bullet) {

        enemies.forEach(function (enemy) {

            if (!enemy.alive) return;

            if (
                bullet.x < enemy.x + enemy.width &&
                bullet.x + bullet.width > enemy.x &&
                bullet.y < enemy.y + enemy.height &&
                bullet.y + bullet.height > enemy.y
            ) {
                enemy.alive = false;
                bullet.y = -100;
            }

        });

    });

}

function draw() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 플레이어
    ctx.fillStyle = "#00ff00";
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // 총알
    ctx.fillStyle = "#ffff00";

    bullets.forEach(function (bullet) {
        ctx.fillRect(
            bullet.x,
            bullet.y,
            bullet.width,
            bullet.height
        );
    });

    // 적
    ctx.fillStyle = "#ff4444";

    enemies.forEach(function (enemy) {

        if (!enemy.alive) return;

        ctx.fillRect(
            enemy.x,
            enemy.y,
            enemy.width,
            enemy.height
        );

    });

}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();