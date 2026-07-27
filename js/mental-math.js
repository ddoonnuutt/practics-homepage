/*
파일 경로: /js/mental-math.js
역할: 암산 연습
*/

"use strict";

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const result = document.getElementById("result");

const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");

let correctAnswer = 0;

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createQuestion() {

    const num1 = randomNumber(1, 20);
    const num2 = randomNumber(1, 20);

    const operators = ["+", "-", "×"];
    const operator = operators[randomNumber(0, 2)];

    switch (operator) {

        case "+":
            correctAnswer = num1 + num2;
            break;

        case "-":
            correctAnswer = num1 - num2;
            break;

        case "×":
            correctAnswer = num1 * num2;
            break;
    }

    question.textContent = `${num1} ${operator} ${num2} = ?`;

    answer.value = "";
    answer.focus();

    result.textContent = "";
}

checkBtn.addEventListener("click", function () {

    const userAnswer = Number(answer.value);

    if (answer.value === "") {
        result.textContent = "답을 입력하세요.";
        return;
    }

    if (userAnswer === correctAnswer) {
        result.textContent = "🎉 정답입니다!";
    } else {
        result.textContent = `❌ 오답입니다. 정답은 ${correctAnswer}입니다.`;
    }

});

nextBtn.addEventListener("click", createQuestion);

answer.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        checkBtn.click();
    }

});

createQuestion();