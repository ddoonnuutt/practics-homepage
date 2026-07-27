/*
파일 경로: /js/periodic-table.js
역할: 주기율표 원소 정보 표시
*/

"use strict";

const info = document.getElementById("element-info");

const buttons = document.querySelectorAll(".element-btn");

buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        const name = button.dataset.name;
        const symbol = button.dataset.symbol;
        const number = button.dataset.number;

        info.innerHTML = `
            <strong>원소명</strong> : ${name}<br>
            <strong>기호</strong> : ${symbol}<br>
            <strong>원자번호</strong> : ${number}
        `;

    });

});