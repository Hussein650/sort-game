let resultBoard = document.querySelector('.result');

let places = [
    { top: '1%', left: '1%', correctIndex: 0, currentIndex: null },
    { top: '1%', left: '26%', correctIndex: 1, currentIndex: null },
    { top: '1%', left: '51%', correctIndex: 2, currentIndex: null },
    { top: '1%', left: '76%', correctIndex: 3, currentIndex: null },
    { top: '26%', left: '1%', correctIndex: 4, currentIndex: null },
    { top: '26%', left: '26%', correctIndex: 5, currentIndex: null },
    { top: '26%', left: '51%', correctIndex: 6, currentIndex: null },
    { top: '26%', left: '76%', correctIndex: 7, currentIndex: null },
    { top: '51%', left: '1%', correctIndex: 8, currentIndex: null },
    { top: '51%', left: '26%', correctIndex: 9, currentIndex: null },
    { top: '51%', left: '51%', correctIndex: 10, currentIndex: null },
    { top: '51%', left: '76%', correctIndex: 11, currentIndex: null },
    { top: '76%', left: '1%', correctIndex: 12, currentIndex: null },
    { top: '76%', left: '26%', correctIndex: 13, currentIndex: null },
    { top: '76%', left: '51%', correctIndex: 14, currentIndex: null },
    { top: '76%', left: '76%', correctIndex: 15, currentIndex: null },
];

function win() {
    return places.filter((place) => place.currentIndex !== place.correctIndex).length === 0;
}

document.querySelector('.play-again-btn').onclick = () => location.reload();

function shuffle() {
    places = places.sort(() => Math.random() - 0.5);
    document.querySelectorAll('.number').forEach((num, index) => {
        places[index].set = function () {
            num.style.top = places[index].top;
            num.style.left = places[index].left;
            places[index].currentIndex = index;
            places[index].ele = num;
        }
        places[index].set();
    });
    if (win()) { shuffle(); }
}
shuffle();

let time = 0;

let timer = setInterval(() => {
    time += 1;
    document.querySelector('.timer').textContent = time;
}, 1000);

places.forEach((place) => {
    place.ele.onclick = () => {
        if (place.correctIndex === places[15].correctIndex - 1 || place.correctIndex === places[15].correctIndex + 1 || place.correctIndex === places[15].correctIndex + 4 || place.correctIndex === places[15].correctIndex - 4) {
            if (!(place.correctIndex === places[15].correctIndex - 1 && places[15].correctIndex % 4 === 0) && !(places[15].correctIndex === place.correctIndex - 1 && place.correctIndex % 4 === 0)) {
                [
                    place.top,
                    places[15].top,
                    place.left,
                    places[15].left,
                    place.correctIndex,
                    places[15].correctIndex,
                ] = [
                    places[15].top,
                    place.top,
                    places[15].left,
                    place.left,
                    places[15].correctIndex,
                    place.correctIndex,
                ];
                place.set();
                places[15].set();

                if (win()) {
                    clearInterval(timer);
                    resultBoard.style.display = 'flex';
                    resultBoard.querySelector('.finish-time').textContent = time;
                }
            }
        }
    };
});

// 00 01 02 03
// 04 05 06 07
// 08 09 10 11
// 12 13 14 15