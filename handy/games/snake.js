
registerArcadeGame("snake", function (container, options) {

    const GRID = 16;
    const SIZE = 480;
    const CELL = SIZE / GRID;

    let snake = [
        { x: 7, y: 8 },
        { x: 6, y: 8 },
        { x: 5, y: 8 }
    ];

    let direction = { x: 1, y: 0 };
    let nextDirection = { x: 1, y: 0 };

    let food = null;
    let score = 0;
    let speed = 230;

    let started = false;
    let paused = false;
    let finished = false;
    let disposed = false;
    let directionLocked = false;

    let timer = null;
    let touchStart = null;


    /* SPIELOBERFLÄCHE */

    container.innerHTML = `
        <div class="sn-game">

            <div class="sn-scoreboard">

                <div>
                    <small>PUNKTE</small>
                    <strong class="sn-score">0</strong>
                </div>

                <div>
                    <small>REKORD</small>
                    <strong class="sn-highscore">
                        ${options.highscore}
                    </strong>
                </div>

                <button class="sn-pause"
                        aria-label="Spiel pausieren">
                    Ⅱ
                </button>

            </div>

            <div class="sn-board">

                <canvas
                    class="sn-canvas"
                    width="${SIZE}"
                    height="${SIZE}">
                </canvas>

                <div class="sn-overlay">

                    <div class="sn-overlay-icon">🥒</div>

                    <h2 class="sn-overlay-title">
                        Pickolo Snake
                    </h2>

                    <p class="sn-overlay-text">
                        Sammle so viele Geschenke wie möglich!
                    </p>

                    <button class="sn-start">
                        ▶ Los geht's!
                    </button>

                </div>

            </div>

            <div class="sn-controls">

                <button class="sn-up"
                        data-dir="up"
                        aria-label="Nach oben">
                    ▲
                </button>

                <button class="sn-left"
                        data-dir="left"
                        aria-label="Nach links">
                    ◀
                </button>

                <div class="sn-control-center">🥒</div>

                <button class="sn-right"
                        data-dir="right"
                        aria-label="Nach rechts">
                    ▶
                </button>

                <button class="sn-down"
                        data-dir="down"
                        aria-label="Nach unten">
                    ▼
                </button>

            </div>

            <div class="sn-hint">
                Wischen · Pfeiltasten · WASD
            </div>

        </div>
    `;

    const canvas = container.querySelector(".sn-canvas");
    const ctx = canvas.getContext("2d");

    const scoreElement =
        container.querySelector(".sn-score");

    const highscoreElement =
        container.querySelector(".sn-highscore");

    const overlay =
        container.querySelector(".sn-overlay");

    const pauseButton =
        container.querySelector(".sn-pause");

    const startButton =
        container.querySelector(".sn-start");


    /* HILFSFUNKTIONEN */

    function roundedRect(x, y, w, h, radius, color) {

        ctx.beginPath();
        ctx.roundRect(x, y, w, h, radius);
        ctx.fillStyle = color;
        ctx.fill();
    }

    function circle(x, y, radius, color) {

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    }

    function samePosition(a, b) {

        return a.x === b.x && a.y === b.y;
    }


    /* GESCHENKE PLATZIEREN */

    function spawnFood() {

        const freeCells = [];

        for (let y = 0; y < GRID; y++) {

            for (let x = 0; x < GRID; x++) {

                const position = { x, y };

                if (!snake.some(
                    part => samePosition(part, position)
                )) {
                    freeCells.push(position);
                }
            }
        }

        if (!freeCells.length) {
            return null;
        }

        return freeCells[
            Math.floor(Math.random() * freeCells.length)
        ];
    }


    /* SPIELFELD ZEICHNEN */

    function drawBackground() {

        for (let y = 0; y < GRID; y++) {

            for (let x = 0; x < GRID; x++) {

                ctx.fillStyle =
                    (x + y) % 2 === 0
                        ? "#173c2b"
                        : "#1c4531";

                ctx.fillRect(
                    x * CELL,
                    y * CELL,
                    CELL,
                    CELL
                );

                // Kleine dezente Strickmaschen

                ctx.strokeStyle = "#ffffff08";
                ctx.lineWidth = 1.5;

                ctx.beginPath();

                ctx.moveTo(
                    x * CELL + 9,
                    y * CELL + 10
                );

                ctx.lineTo(
                    x * CELL + 15,
                    y * CELL + 19
                );

                ctx.lineTo(
                    x * CELL + 21,
                    y * CELL + 10
                );

                ctx.stroke();
            }
        }
    }


    /* GESCHENK ZEICHNEN */

    function drawFood() {

        if (!food) return;

        const x = food.x * CELL;
        const y = food.y * CELL;

        // Geschenkbox

        roundedRect(
            x + 4, y + 9,
            22, 18, 3,
            "#c83e46"
        );

        // Deckel

        roundedRect(
            x + 2, y + 7,
            26, 6, 2,
            "#e45a60"
        );

        // Geschenkband

        ctx.fillStyle = "#f4d184";

        ctx.fillRect(x + 13, y + 7, 4, 20);
        ctx.fillRect(x + 4, y + 16, 22, 4);

        // Schleife

        ctx.strokeStyle = "#f4d184";
        ctx.lineWidth = 2.5;

        ctx.beginPath();

        ctx.moveTo(x + 15, y + 8);

        ctx.bezierCurveTo(
            x + 2, y - 2,
            x + 4, y + 12,
            x + 15, y + 8
        );

        ctx.bezierCurveTo(
            x + 28, y - 2,
            x + 26, y + 12,
            x + 15, y + 8
        );

        ctx.stroke();
    }


    /* GURKENKÖRPER ZEICHNEN */

    function drawBody() {

        for (let i = snake.length - 1; i >= 1; i--) {

            const part = snake[i];

            const x = part.x * CELL;
            const y = part.y * CELL;

            const color =
                i % 2 === 0
                    ? "#79ad42"
                    : "#87bb4d";

            roundedRect(
                x + 1,
                y + 1,
                CELL - 2,
                CELL - 2,
                8,
                color
            );

            // Strickmaschen

            ctx.strokeStyle = "#426e3288";
            ctx.lineWidth = 1.8;
            ctx.lineCap = "round";

            for (let row = 0; row < 3; row++) {

                for (let col = 0; col < 3; col++) {

                    const sx = x + 5 + col * 8;
                    const sy = y + 5 + row * 8;

                    ctx.beginPath();

                    ctx.moveTo(sx, sy);
                    ctx.lineTo(sx + 3, sy + 4);
                    ctx.lineTo(sx + 6, sy);

                    ctx.stroke();
                }
            }
        }
    }


    /* PICKOLOS KOPF ZEICHNEN */

    function drawHead() {

        const head = snake[0];

        const x = head.x * CELL + CELL / 2;
        const y = head.y * CELL + CELL / 2;

        ctx.save();

        ctx.translate(x, y);

        const angle = Math.atan2(
            direction.y,
            direction.x
        );

        ctx.rotate(angle);

        // Gurkenkopf

        roundedRect(
            -14, -14,
            28, 28, 10,
            "#9ac95b"
        );

        // Gurkenstruktur

        circle(-6, -7, 1.8, "#659c3e");
        circle(-7, 7, 1.8, "#659c3e");
        circle(1, 0, 1.5, "#659c3e");

        // Augen

        circle(6, -6, 3.2, "#18251a");
        circle(6, 6, 3.2, "#18251a");

        circle(7, -7, 1, "#ffffff");
        circle(7, 5, 1, "#ffffff");

        // Weihnachtsmütze

        ctx.beginPath();

        ctx.moveTo(-12, -9);
        ctx.lineTo(-8, -23);
        ctx.quadraticCurveTo(
            3, -23,
            9, -10
        );

        ctx.closePath();

        ctx.fillStyle = "#bd303c";
        ctx.fill();

        roundedRect(
            -13, -13,
            24, 6, 3,
            "#fff1d7"
        );

        circle(-8, -22, 4, "#fff1d7");

        ctx.restore();
    }


    /* GESAMTES SPIELFELD */

    function draw() {

        ctx.clearRect(0, 0, SIZE, SIZE);

        drawBackground();
        drawFood();
        drawBody();
        drawHead();
    }


    /* SPIELLOGIK */

    function tick() {

        if (paused || finished || disposed) {
            return;
        }

        direction = { ...nextDirection };
        directionLocked = false;

        const head = {
            x: snake[0].x + direction.x,
            y: snake[0].y + direction.y
        };

        // Kollision mit der Wand

        if (
            head.x < 0 ||
            head.x >= GRID ||
            head.y < 0 ||
            head.y >= GRID
        ) {
            gameOver();
            return;
        }

        const eating =
            food && samePosition(head, food);

        // Das letzte Körpersegment bewegt sich
        // weiter, sofern kein Geschenk gegessen wird.

        const body = eating
            ? snake
            : snake.slice(0, -1);

        // Kollision mit dem eigenen Körper

        if (body.some(
            part => samePosition(part, head)
        )) {
            gameOver();
            return;
        }

        snake.unshift(head);

        if (eating) {

            score++;

            scoreElement.textContent = score;

            highscoreElement.textContent =
                Math.max(options.highscore, score);

            // Geschwindigkeit erhöhen

            speed = Math.max(
                70,
                230 - score * 5
            );

            food = spawnFood();

            if (!food) {

                draw();
                gameOver();
                return;
            }

        } else {

            snake.pop();
        }

        draw();

        scheduleTick();
    }

    function scheduleTick() {

        clearTimeout(timer);

        if (!paused && !finished && !disposed) {

            timer = setTimeout(tick, speed);
        }
    }


    /* STEUERUNG */

    const directions = {
        up:    { x: 0, y: -1 },
        down:  { x: 0, y: 1 },
        left:  { x: -1, y: 0 },
        right: { x: 1, y: 0 }
    };

    function changeDirection(name) {

        if (
            !started ||
            paused ||
            finished ||
            directionLocked
        ) {
            return;
        }

        const newDirection = directions[name];

        if (!newDirection) return;

        // Gleiche Richtung ignorieren

        if (
            newDirection.x === direction.x &&
            newDirection.y === direction.y
        ) {
            return;
        }

        // Keine direkte 180-Grad-Wende

        if (
            newDirection.x === -direction.x &&
            newDirection.y === -direction.y
        ) {
            return;
        }

        nextDirection = newDirection;
        directionLocked = true;
    }


    /* TASTATUR */

    const keyMap = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        s: "down",
        a: "left",
        d: "right"
    };

    function handleKey(event) {

        const key = event.key.length === 1
            ? event.key.toLowerCase()
            : event.key;

        if (keyMap[key]) {

            event.preventDefault();

            changeDirection(keyMap[key]);

        } else if (
            key === " " ||
            key === "Escape"
        ) {

            event.preventDefault();

            if (event.repeat) return;

            if (!started && key === " ") {

                startGame();

            } else if (started) {

                togglePause();
            }
        }
    }

    document.addEventListener(
        "keydown",
        handleKey
    );


    /* WISCHGESTEN */

    canvas.addEventListener("pointerdown", event => {

        touchStart = {
            x: event.clientX,
            y: event.clientY
        };

        canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener("pointermove", event => {

        if (!touchStart) return;

        const dx = event.clientX - touchStart.x;
        const dy = event.clientY - touchStart.y;

        if (Math.max(
            Math.abs(dx),
            Math.abs(dy)
        ) < 15) {
            return;
        }

        if (Math.abs(dx) > Math.abs(dy)) {

            changeDirection(
                dx > 0 ? "right" : "left"
            );

        } else {

            changeDirection(
                dy > 0 ? "down" : "up"
            );
        }

        touchStart = {
            x: event.clientX,
            y: event.clientY
        };
    });

    canvas.addEventListener("pointerup", () => {
        touchStart = null;
    });

    canvas.addEventListener("pointercancel", () => {
        touchStart = null;
    });


    /* BILDSCHIRMTASTEN */

    container.querySelectorAll("[data-dir]")
        .forEach(button => {

            button.addEventListener(
                "pointerdown",
                event => {

                    event.preventDefault();

                    changeDirection(
                        button.dataset.dir
                    );
                }
            );

            // Bedienung per Tastatur ermöglichen

            button.addEventListener("click", event => {

                if (event.detail === 0) {

                    changeDirection(
                        button.dataset.dir
                    );
                }
            });
        });


    /* START UND PAUSE */

    function startGame() {

        if (started || finished || disposed) {
            return;
        }

        started = true;
        paused = false;

        overlay.hidden = true;

        scheduleTick();
    }

    function togglePause() {

        if (!started || finished || disposed) {
            return;
        }

        paused = !paused;

        if (paused) {

            clearTimeout(timer);

            overlay.querySelector(
                ".sn-overlay-icon"
            ).textContent = "⏸";

            overlay.querySelector(
                ".sn-overlay-title"
            ).textContent = "Pause";

            overlay.querySelector(
                ".sn-overlay-text"
            ).textContent =
                "Auch Gurken brauchen mal eine Pause.";

            startButton.textContent =
                "▶ Weiterspielen";

            pauseButton.textContent = "▶";

            overlay.hidden = false;

        } else {

            overlay.hidden = true;

            pauseButton.textContent = "Ⅱ";

            scheduleTick();
        }
    }

    startButton.addEventListener("click", () => {

        if (!started) {

            startGame();

        } else if (paused) {

            togglePause();
        }
    });

    pauseButton.addEventListener(
        "click",
        togglePause
    );


    /* SPIELENDE */

    function gameOver() {

        if (finished || disposed) return;

        finished = true;

        clearTimeout(timer);

        options.finish(score);
    }


    /* AUTOMATISCHE PAUSE BEI TABWECHSEL */

    function handleVisibility() {

        if (
            document.hidden &&
            started &&
            !paused &&
            !finished
        ) {
            togglePause();
        }
    }

    document.addEventListener(
        "visibilitychange",
        handleVisibility
    );


    /* AUFRÄUMEN BEIM VERLASSEN */

    function cleanup() {

        if (disposed) return;

        disposed = true;

        clearTimeout(timer);

        document.removeEventListener(
            "keydown",
            handleKey
        );

        document.removeEventListener(
            "visibilitychange",
            handleVisibility
        );

        observer.disconnect();
    }

    // Erkennt auch das Verlassen über
    // den allgemeinen Homescreen-Button.

    const observer = new MutationObserver(() => {

        if (
            !container.isConnected ||
            container.closest("[hidden]") ||
            !container.contains(canvas)
        ) {
            cleanup();
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["hidden"]
    });


    /* INITIALISIERUNG */

    food = spawnFood();

    draw();

    return cleanup;
});

