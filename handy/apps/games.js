
const arcadeGames = [
    {
        id: "snake",
        name: "Pickolo Snake",
        image: "assets/games/snake.png",
        emoji: "🥒",
        color: "#245b39",
        record: 3,
        description:
            "Sammle Weihnachtsgeschenke und werde immer länger. " +
            "Pass auf, dass du nicht gegen die Wand oder dich selbst stößt!",
        controls:
            "Steuere Pickolo mit den Pfeiltasten oder durch Wischen.",
        scores: [
            ["Weihnachtsmann", 87],
            ["Bert Bastelbart", 64],
            ["Frieda Flocke", 42],
            ["Gustav Glöckchen", 38],
            ["Hilda Himmelsstern", 29]
        ]
    },
    {
        id: "catcher",
        name: "Geschenkefänger",
        image: "assets/games/catcher.png",
        emoji: "🎁",
        color: "#943e45",
        record: 4,
        description:
            "Fange die herunterfallenden Geschenke mit deinem Schlitten. " +
            "Weiche der Kohle aus und verliere keine Geschenke!",
        controls:
            "Bewege den Schlitten mit den Pfeiltasten oder deinem Finger.",
        scores: [
            ["Weihnachtsmann", 142],
            ["Bert Bastelbart", 118],
            ["Frieda Flocke", 96],
            ["Gustav Glöckchen", 74],
            ["Hilda Himmelsstern", 68]
        ]
    },
    {
        id: "flappy",
        name: "Flappy Rudolph",
        image: "assets/games/flappy.png",
        emoji: "🦌",
        color: "#32698a",
        record: 0,
        description:
            "Hilf Rudolph, durch die verschneite Landschaft zu fliegen. " +
            "Weiche allen Hindernissen aus!",
        controls:
            "Tippe auf das Spielfeld oder drücke die Leertaste, um zu fliegen.",
        scores: [
            ["Weihnachtsmann", 34],
            ["Bert Bastelbart", 28],
            ["Frieda Flocke", 19],
            ["Gustav Glöckchen", 12],
            ["Hilda Himmelsstern", 8]
        ]
    }
];


/* REGISTRIERUNG DER MINISPIELE */

const arcadeRegistry = {};

function registerArcadeGame(id, startFunction) {
    arcadeRegistry[id] = startFunction;
}


/* HIGHSCORES */

function getArcadeScore(id) {

    const game = arcadeGames.find(g => g.id === id);

    const saved = localStorage.getItem(
        "pickolo-arcade-" + id
    );

    return Math.max(
        game.record,
        Number(saved) || 0
    );
}

function saveArcadeScore(id, score) {

    const previous = getArcadeScore(id);

    if (score > previous) {

        localStorage.setItem(
            "pickolo-arcade-" + id,
            String(score)
        );

        return true;
    }

    return false;
}


/* WICHTELARCADE APP */

registerApp("WichtelArcade", function(content) {

    let activeTab = "games";
    let cleanupGame = null;

    function stopGame() {

        if (typeof cleanupGame === "function") {
            cleanupGame();
            cleanupGame = null;
        }
    }

    function banner(game) {

        return `
            <div class="ga-banner"
                 style="background:${game.color}">

                <div class="ga-banner-fallback">
                    <span>${game.emoji}</span>
                    <strong>${game.name}</strong>
                </div>

                <img
                    src="${game.image}"
                    alt="${game.name}"
                    onerror="this.remove()"
                >

            </div>
        `;
    }

    function renderHome() {

        stopGame();

        content.innerHTML = `
            <div class="ga-app">

                <div class="ga-header">
                    <div class="ga-logo">🎮</div>
                    <h1>WichtelArcade</h1>
                    <p>Die Spielewelt am Nordpol</p>
                </div>

                <div class="ga-main"></div>

                <div class="ga-nav">

                    <button data-tab="games">
                        <span>🎮</span>
                        Spiele
                    </button>

                    <button data-tab="scores">
                        <span>🏆</span>
                        Bestenlisten
                    </button>

                </div>

            </div>
        `;

        content.querySelectorAll("[data-tab]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    activeTab = button.dataset.tab;

                    renderTab();
                });
            });

        renderTab();
    }

    function renderTab() {

        content.querySelectorAll("[data-tab]")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.tab === activeTab
                );
            });

        if (activeTab === "games") {
            renderGames();
        } else {
            renderScores();
        }
    }

    function renderGames() {

        const main = content.querySelector(".ga-main");

        main.innerHTML = `
            <div class="ga-profile">

                <img src="assets/contacts/pickolo.png"
                     alt="Pickolo">

                <div>
                    <strong>Pickolo2412</strong>
                    <small>Hobby-Gamer</small>
                </div>

                <span class="ga-profile-trophy">🏆</span>

            </div>

            <div class="ga-section-title">
                Meine Spiele
            </div>

            ${arcadeGames.map(game => `
                <button class="ga-game-card"
                        data-game="${game.id}">

                    ${banner(game)}

                    <div class="ga-game-footer">

                        <span>
                            Rekord: ${getArcadeScore(game.id)}
                        </span>

                        <strong>Spielen ▸</strong>

                    </div>

                </button>
            `).join("")}
        `;

        main.querySelectorAll("[data-game]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    const game = arcadeGames.find(
                        g => g.id === button.dataset.game
                    );

                    renderGameMenu(game);
                });
            });
    }

    function renderGameMenu(game) {

        stopGame();

        content.innerHTML = `
            <div class="ga-app">

                <button class="ga-back">
                    ‹ WichtelArcade
                </button>

                <div class="ga-main">

                    ${banner(game)}

                    <h2 class="ga-game-title">
                        ${game.name}
                    </h2>

                    <div class="ga-record">

                        <span>🏆 Persönlicher Rekord</span>

                        <strong>
                            ${getArcadeScore(game.id)}
                        </strong>

                    </div>

                    <div class="ga-instructions">

                        <h3>So geht's</h3>

                        <p>${game.description}</p>

                        <h3>Steuerung</h3>

                        <p>${game.controls}</p>

                    </div>

                    <button class="ga-primary ga-start">
                        ▶ Spiel starten
                    </button>

                    <button class="ga-secondary ga-ranking">
                        🏆 Bestenliste
                    </button>

                </div>

            </div>
        `;

        content.querySelector(".ga-back")
            .addEventListener("click", renderHome);

        content.querySelector(".ga-start")
            .addEventListener("click", () => {
                startGame(game);
            });

        content.querySelector(".ga-ranking")
            .addEventListener("click", () => {
                renderSingleRanking(game);
            });
    }

    function rankingTable(game) {

        const ranking = [
            ...game.scores,
            ["Pickolo2412", getArcadeScore(game.id)]
        ].sort((a, b) => b[1] - a[1]);

        return `
            <div class="ga-ranking-table">

                ${ranking.map(([name, score], index) => `
                    <div class="ga-ranking-row
                        ${name === "Pickolo2412"
                            ? "ga-ranking-own"
                            : ""}">

                        <span class="ga-rank">
                            ${["🥇", "🥈", "🥉"][index]
                                || (index + 1) + "."}
                        </span>

                        <span class="ga-player">
                            ${name}
                        </span>

                        <strong>${score}</strong>

                    </div>
                `).join("")}

            </div>
        `;
    }

    function renderScores() {

        const main = content.querySelector(".ga-main");

        main.innerHTML = `
            <h2 class="ga-section-title">
                🏆 Nordpol-Bestenlisten
            </h2>

            ${arcadeGames.map(game => `
                <div class="ga-ranking-block">

                    <h3>${game.emoji} ${game.name}</h3>

                    ${rankingTable(game)}

                </div>
            `).join("")}
        `;
    }

    function renderSingleRanking(game) {

        content.innerHTML = `
            <div class="ga-app">

                <button class="ga-back">
                    ‹ ${game.name}
                </button>

                <div class="ga-main">

                    ${banner(game)}

                    <h2 class="ga-section-title">
                        🏆 Bestenliste
                    </h2>

                    ${rankingTable(game)}

                </div>

            </div>
        `;

        content.querySelector(".ga-back")
            .addEventListener("click", () => {
                renderGameMenu(game);
            });
    }

    function startGame(game) {

        stopGame();

        if (!arcadeRegistry[game.id]) {

            showNotice(
                "Spiel wird wiederhergestellt",
                "Die Spieldaten konnten von der " +
                "kriminaltechnischen Untersuchungsstelle " +
                "noch nicht vollständig wiederhergestellt werden."
            );

            return;
        }

        content.innerHTML = `
            <div class="ga-app">

                <button class="ga-back">
                    ‹ Spiel verlassen
                </button>

                <div class="ga-play-area"></div>

            </div>
        `;

        content.querySelector(".ga-back")
            .addEventListener("click", () => {
                renderGameMenu(game);
            });

        const playArea = content.querySelector(
            ".ga-play-area"
        );

        cleanupGame = arcadeRegistry[game.id](
            playArea,
            {
                highscore: getArcadeScore(game.id),

                finish: score => {
                    finishGame(game, score);
                },

                exit: () => {
                    renderGameMenu(game);
                }
            }
        );
    }

    function finishGame(game, score) {

        stopGame();

        const newRecord = saveArcadeScore(
            game.id,
            score
        );

        content.innerHTML = `
            <div class="ga-app">

                <div class="ga-main ga-gameover">

                    <div class="ga-gameover-emoji">
                        ${newRecord ? "🏆" : game.emoji}
                    </div>

                    <h1>
                        ${newRecord
                            ? "Neuer Rekord!"
                            : "Game Over!"}
                    </h1>

                    <div class="ga-final-score">
                        ${score}
                    </div>

                    <p>Punkte</p>

                    <div class="ga-record">

                        <span>Persönlicher Rekord</span>

                        <strong>
                            ${getArcadeScore(game.id)}
                        </strong>

                    </div>

                    <button class="ga-primary ga-retry">
                        ↻ Nochmal spielen
                    </button>

                    <button class="ga-secondary ga-exit">
                        Zur Spielübersicht
                    </button>

                </div>

            </div>
        `;

        content.querySelector(".ga-retry")
            .addEventListener("click", () => {
                startGame(game);
            });

        content.querySelector(".ga-exit")
            .addEventListener("click", renderHome);
    }

    function showNotice(title, message) {

        if (content.querySelector(".ga-overlay")) {
            return;
        }

        const overlay = document.createElement("div");

        overlay.className = "ga-overlay";

        overlay.innerHTML = `
            <div class="ga-dialog">

                <strong>${title}</strong>

                <p>${message}</p>

                <button>OK</button>

            </div>
        `;

        overlay.querySelector("button")
            .addEventListener("click", () => {
                overlay.remove();
            });

        content.querySelector(".ga-app")
            .appendChild(overlay);
    }

    renderHome();
});

