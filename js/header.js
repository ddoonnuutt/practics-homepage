/*
파일 경로: /js/header.js
역할: 홈페이지 공통 상단 메뉴 생성
*/

(function () {
    "use strict";

    // 현재 파일이 pages 폴더 안에 있는지 확인
    const isSubPage = window.location.pathname.includes("/pages/");

    // 현재 위치에 맞는 링크 경로
    const homeLink = isSubPage ? "../index.html" : "index.html";
    const gamesLink = isSubPage ? "games.html" : "pages/games.html";
    const studyLink = isSubPage ? "study.html" : "pages/study.html";

    // 헤더가 들어갈 위치 찾기
    const header = document.getElementById("site-header");

    if (!header) {
        return;
    }

    header.innerHTML = `
        <nav>
            <a href="${homeLink}">🏠 처음으로</a>
            <a href="${gamesLink}">🎮 게임하자</a>
            <a href="${studyLink}">📚 공부하자</a>
        </nav>
    `;
})();