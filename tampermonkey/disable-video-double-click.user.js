// ==UserScript==
// @name         動画ダブルクリック無効化
// @namespace    local.video
// @version      1.2
// @description  YouTubeとUdemyの全画面化を防止
// @match        https://*.youtube.com/*
// @match        https://*.udemy.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

function blockDoubleClick(e) {
    const videos = document.querySelectorAll('video');

    for (const video of videos) {
        const rect = video.getBoundingClientRect();

        if (
            rect.width > 0 &&
            rect.height > 0 &&
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom
        ) {
            e.preventDefault();
            e.stopImmediatePropagation();
            return;
        }
    }
}

window.addEventListener('dblclick', blockDoubleClick, true);

window.addEventListener('click', e => {
    if (e.detail >= 2) {
        blockDoubleClick(e);
    }
}, true);
