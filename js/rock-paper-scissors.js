/*
파일 경로: /js/rock-paper-scissors.js
역할: 가위바위보 게임
*/

"use strict";

const myChoice = document.getElementById("my-choice");
const computerChoice = document.getElementById("computer-choice");
const result = document.getElementById("result");

const choices = ["가위", "바위", "보"];

document.getElementById("rock-btn").addEventListener("click", function () {
    playGame("가위");
});

document.getElementById("paper-btn").addEventListener("click", function () {
    playGame("바위");
});

document.getElementById("scissors-btn").addEventListener("click", function () {
    playGame("보");
});

function playGame(player) {

    const computer = choices[Math.floor(Math.random() * choices.length)];

    myChoice.textContent = player;
    computerChoice.textContent = computer;

    if (player === computer) {
        result.textContent = "🤝 비겼습니다!";
        return;
    }

    if (
        (player === "가위" && computer === "보") ||
        (player === "바위" && computer === "가위") ||
        (player === "보" && computer === "바위")
    ) {
        result.textContent = "🎉 당신이 이겼습니다!";
    } else {
        result.textContent = "😢 컴퓨터가 이겼습니다.";
    }
}