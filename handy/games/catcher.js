
registerArcadeGame("catcher", function (container, options) {

    const WIDTH = 360;
    const HEIGHT = 460;

    let score = 0;
    let lives = 3;

    let started = false;
    let paused = false;
    let finished = false;
    let disposed = false;

    let frameId = null;
    let lastTime = 0;
    let spawnTimer = 0;
    let elapsed = 0;
    let flashTimer = 0;

    let objects = [];

    const keys = {
        left: false,
        right: false
    };

    const sled = {
        x: WIDTH / 2 - 42,
        y: HEIGHT - 48,
        width: 84,
        height: 30,
        speed: 310
    };

    const giftColors = [
        "#c83e46",
        "#56934c",
        "#d4a43c",
        "#497eb5",
        "#9766ac"
    ];

    const snowflakes = Array.from(
        { length: 65 },
        () => ({
            x: Math.random() * WIDTH,
            y: Math.random() * HEIGHT,
            radius: 0.8 + Math.random() * 2,
            speed: 8 + Math.random() * 18
        })
    );


    /* SPIELOBERFLÄCHE */

    container.innerHTML = `
        <div class="gc-game">

            <div class="gc-scoreboard">

                <div>
                    <small>PUNKTE</small>
                    <strong class="gc-score">0</strong>
                </div>

                <div>
                    <small>LEBEN</small>
                    <strong class="gc-lives">♥♥♥</strong>
                </div>

                <div>
                    <small>REKORD</small>
                    <strong class="gc-highscore">
                        ${options.highscore}
                    </strong>
                </div>

                <button class="gc-pause"
                        aria-label="Pause">
                    Ⅱ
                </button>

            </div>

            <div class="gc-board">

                <canvas
                    class="gc-canvas"
                    width="${WIDTH}"
                    height="${HEIGHT}">
                </canvas>

                <div class="gc-overlay">

                    <div class="gc-overlay-icon">🎁</div>

                    <h2 class="gc-overlay-title">
                        Geschenkefänger
                    </h2>

                    <p class="gc-overlay-text">
                        Fange die Geschenke!<br>
                        Aber bloß keine Kohle!
                    </p>

                    <button class="gc-start">
                        ▶ Los geht's!
                    </button>

                </div>

            </div>

            <div class="gc-controls">

                <button data-dir="left"
                        aria-label="Nach links">
                    ◀
                </button>

                <button data-dir="right"
                        aria-label="Nach rechts">
                    ▶
                </button>

            </div>

            <div class="gc-hint">
                Ziehen · Pfeiltasten · A / D
            </div>

        </div>
    `;

    const canvas =
        container.querySelector(".gc-canvas");

    const ctx = canvas.getContext("2d");

    const scoreElement =
        container.querySelector(".gc-score");

    const livesElement =
        container.querySelector(".gc-lives");

    const highscoreElement =
        container.querySelector(".gc-highscore");

    const overlay =
        container.querySelector(".gc-overlay");

    const startButton =
        container.querySelector(".gc-start");

    const pauseButton =
        container.querySelector(".gc-pause");


    /* HILFSFUNKTIONEN */

    function clamp(value, min, max) {

        return Math.max(min, Math.min(max, value));
    }

    function roundedRect(x, y, w, h, r, color) {

        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
        ctx.fillStyle = color;
        ctx.fill();
    }

    function circle(x, y, radius, color) {

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    }

    function polygon(points, color) {

        ctx.beginPath();

        points.forEach(([x, y], i) => {

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
    }


    /* WINTERLANDSCHAFT */

    function drawTree(x, y, size) {

        ctx.fillStyle = "#655046";

        ctx.fillRect(
            x - size * 0.07,
            y - size * 0.1,
            size * 0.14,
            size * 0.2
        );

        for (let i = 0; i < 3; i++) {

            const top = y - size + i * size * 0.23;
            const width = size * (0.25 + i * 0.08);

            polygon([
                [x, top],
                [x - width, top + size * 0.5],
                [x + width, top + size * 0.5]
            ], "#244c49");

            polygon([
                [x, top],
                [x - width * 0.65, top + size * 0.33],
                [x, top + size * 0.26],
                [x + width * 0.65, top + size * 0.33]
            ], "#e8f1f3");
        }
    }

    function drawBackground() {

        const sky = ctx.createLinearGradient(
            0, 0, 0, HEIGHT
        );

        sky.addColorStop(0, "#172a48");
        sky.addColorStop(1, "#65879b");

        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, WIDTH, HEIGHT);

        // Mond

        circle(292, 55, 27, "#f7e6c0");

        // Berge

        polygon([
            [0, 310],
            [78, 177],
            [155, 310],
            [240, 190],
            [360, 320],
            [360, 460],
            [0, 460]
        ], "#7896aa");

        polygon([
            [38, 245],
            [78, 177],
            [118, 245],
            [78, 220],
            [60, 235]
        ], "#e3edf2");

        polygon([
            [199, 248],
            [240, 190],
            [293, 248],
            [240, 226],
            [222, 239]
        ], "#e3edf2");

        // Tannen

        drawTree(20, 365, 110);
        drawTree(65, 360, 75);
        drawTree(295, 365, 90);
        drawTree(340, 365, 125);

        // Schneelandschaft

        ctx.beginPath();

        ctx.moveTo(0, 370);

        ctx.quadraticCurveTo(
            100, 342, 190, 372
        );

        ctx.quadraticCurveTo(
            280, 390, 360, 355
        );

        ctx.lineTo(360, HEIGHT);
        ctx.lineTo(0, HEIGHT);
        ctx.closePath();

        ctx.fillStyle = "#dbe9ed";
        ctx.fill();

        ctx.beginPath();

        ctx.moveTo(0, 414);

        ctx.quadraticCurveTo(
            120, 385, 240, 419
        );

        ctx.quadraticCurveTo(
            300, 430, 360, 400
        );

        ctx.lineTo(360, HEIGHT);
        ctx.lineTo(0, HEIGHT);
        ctx.closePath();

        ctx.fillStyle = "#f4f8fa";
        ctx.fill();
    }


    /* SCHNEEFLOCKEN */

    function updateSnow(dt) {

        snowflakes.forEach(flake => {

            flake.y += flake.speed * dt;

            flake.x += Math.sin(
                elapsed + flake.y * 0.02
            ) * dt * 5;

            if (flake.y > HEIGHT) {

                flake.y = -5;
                flake.x = Math.random() * WIDTH;
            }

            if (flake.x < 0) {
                flake.x = WIDTH;
            }

            if (flake.x > WIDTH) {
                flake.x = 0;
            }
        });
    }

    function drawSnow() {

        snowflakes.forEach(flake => {

            circle(
                flake.x,
                flake.y,
                flake.radius,
                "#ffffffb0"
            );
        });
    }


    /* GESCHENKE UND KOHLE */

    function spawnObject() {

        const coalChance = Math.min(
            0.30,
            0.15 + score * 0.002
        );

        const isCoal =
            Math.random() < coalChance;

        const size = isCoal ? 28 : 32;

        const baseSpeed =
            Math.min(290, 105 + score * 3);

        objects.push({

            x: 8 + Math.random() *
                (WIDTH - size - 16),

            y: -size - 10,

            width: size,
            height: size,

            type: isCoal ? "coal" : "gift",

            color: giftColors[
                Math.floor(
                    Math.random() * giftColors.length
                )
            ],

            speed: baseSpeed *
                (0.85 + Math.random() * 0.3)
        });
    }

    function drawGift(object) {

        const x = object.x;
        const y = object.y;
        const w = object.width;
        const h = object.height;

        // Schatten

        roundedRect(
            x + 3, y + 9,
            w - 3, h - 5, 3,
            "#00000030"
        );

        // Geschenkbox

        roundedRect(
            x + 2, y + 8,
            w - 4, h - 8, 3,
            object.color
        );

        // Deckel

        roundedRect(
            x, y + 5,
            w, 8, 2,
            object.color
        );

        ctx.fillStyle = "#ffffff30";
        ctx.fillRect(x + 2, y + 6, w - 4, 2);

        // Geschenkband

        ctx.fillStyle = "#f5d38a";

        ctx.fillRect(
            x + w / 2 - 3,
            y + 5,
            6,
            h - 5
        );

        ctx.fillRect(
            x + 2,
            y + h * 0.57,
            w - 4,
            5
        );

        // Schleife

        ctx.beginPath();

        ctx.moveTo(x + w / 2, y + 6);

        ctx.bezierCurveTo(
            x - 1, y - 10,
            x + 1, y + 10,
            x + w / 2, y + 6
        );

        ctx.bezierCurveTo(
            x + w + 1, y - 10,
            x + w - 1, y + 10,
            x + w / 2, y + 6
        );

        ctx.strokeStyle = "#f5d38a";
        ctx.lineWidth = 3;
        ctx.stroke();
    }

    function drawCoal(object) {

        const x = object.x;
        const y = object.y;
        const w = object.width;
        const h = object.height;

        polygon([
            [x + w * 0.15, y + h * 0.2],
            [x + w * 0.55, y],
            [x + w * 0.9, y + h * 0.25],
            [x + w, y + h * 0.7],
            [x + w * 0.6, y + h],
            [x + w * 0.15, y + h * 0.85],
            [x, y + h * 0.5]
        ], "#252930");

        polygon([
            [x + w * 0.15, y + h * 0.2],
            [x + w * 0.55, y],
            [x + w * 0.7, y + h * 0.35],
            [x + w * 0.35, y + h * 0.5]
        ], "#515762");

        polygon([
            [x + w * 0.35, y + h * 0.5],
            [x + w * 0.7, y + h * 0.35],
            [x + w * 0.6, y + h * 0.85]
        ], "#393f48");
    }


    /* SCHLITTEN ZEICHNEN */

    function drawSled() {

        const x = sled.x;
        const y = sled.y;
        const w = sled.width;

        ctx.save();

        // Kurzes Blinken bei einem Fehler

        if (
            flashTimer > 0 &&
            Math.floor(flashTimer * 12) % 2 === 0
        ) {
            ctx.globalAlpha = 0.45;
        }

        // Schatten im Schnee

        ctx.beginPath();

        ctx.ellipse(
            x + w / 2,
            y + 34,
            w / 2,
            6,
            0, 0, Math.PI * 2
        );

        ctx.fillStyle = "#69828b35";
        ctx.fill();

        // Kufen

        ctx.beginPath();

        ctx.moveTo(x, y + 29);
        ctx.lineTo(x + w - 6, y + 29);

        ctx.quadraticCurveTo(
            x + w + 8, y + 29,
            x + w + 8, y + 12
        );

        ctx.strokeStyle = "#c59a4b";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.stroke();

        // Kufenhalter

        ctx.strokeStyle = "#91652f";
        ctx.lineWidth = 4;

        ctx.beginPath();

        ctx.moveTo(x + 20, y + 17);
        ctx.lineTo(x + 20, y + 29);

        ctx.moveTo(x + w - 20, y + 17);
        ctx.lineTo(x + w - 20, y + 29);

        ctx.stroke();

        // Schlittenkörper

        polygon([
            [x, y],
            [x + w, y],
            [x + w - 10, y + 22],
            [x + 12, y + 22]
        ], "#b73340");

        // Goldener Rand

        roundedRect(
            x - 2, y - 2,
            w + 4, 6, 3,
            "#f1d08b"
        );

        // Dekorative Schneeflocke

        const cx = x + w / 2;
        const cy = y + 12;

        ctx.strokeStyle = "#f5dfb9";
        ctx.lineWidth = 1.8;

        for (let i = 0; i < 3; i++) {

            const angle = i * Math.PI / 3;

            ctx.beginPath();

            ctx.moveTo(
                cx - Math.cos(angle) * 7,
                cy - Math.sin(angle) * 7
            );

            ctx.lineTo(
                cx + Math.cos(angle) * 7,
                cy + Math.sin(angle) * 7
            );

            ctx.stroke();
        }

        ctx.restore();
    }


    /* SPIELFELD ZEICHNEN */

    function draw() {

        ctx.clearRect(0, 0, WIDTH, HEIGHT);

        drawBackground();
        drawSnow();

        objects.forEach(object => {

            if (object.type === "gift") {

                drawGift(object);

            } else {

                drawCoal(object);
            }
        });

        drawSled();

        // Roter Rand bei einem Fehler

        if (flashTimer > 0) {

            ctx.strokeStyle =
                `rgba(220,50,60,${flashTimer * 0.6})`;

            ctx.lineWidth = 10;

            ctx.strokeRect(
                0, 0, WIDTH, HEIGHT
            );
        }
    }


    /* PUNKTE UND LEBEN */

    function updateScoreboard() {

        scoreElement.textContent = score;

        highscoreElement.textContent =
            Math.max(score, options.highscore);

        livesElement.textContent =
            "♥".repeat(lives) +
            "♡".repeat(3 - lives);
    }

    function loseLife() {

        if (finished || disposed) return;

        lives = Math.max(0, lives - 1);

        flashTimer = 0.65;

        updateScoreboard();

        if (lives === 0) {

            gameOver();
        }
    }


    /* KOLLISIONSERKENNUNG */

    function catchesObject(object, previousY) {

        const objectBottom =
            object.y + object.height;

        const previousBottom =
            previousY + object.height;

        const horizontalOverlap =

            object.x + object.width - 4 >
                sled.x + 3 &&

            object.x + 4 <
                sled.x + sled.width - 3;

        const crossesSled =

            previousBottom <= sled.y + 5 &&

            objectBottom >= sled.y + 5;

        return horizontalOverlap && crossesSled;
    }


    /* SPIELLOGIK */

    function update(dt) {

        elapsed += dt;

        flashTimer = Math.max(
            0,
            flashTimer - dt
        );

        updateSnow(dt);

        // Schlitten bewegen

        if (keys.left) {

            sled.x -= sled.speed * dt;
        }

        if (keys.right) {

            sled.x += sled.speed * dt;
        }

        sled.x = clamp(
            sled.x,
            0,
            WIDTH - sled.width
        );

        // Neue Gegenstände erzeugen

        spawnTimer += dt;

        const spawnInterval = Math.max(
            0.38,
            1.15 - score * 0.012
        );

        if (spawnTimer >= spawnInterval) {

            spawnTimer -= spawnInterval;

            spawnObject();
        }

        // Fallende Gegenstände aktualisieren

        for (let i = objects.length - 1; i >= 0; i--) {

            const object = objects[i];

            const previousY = object.y;

            object.y += object.speed * dt;

            // Gegenstand gefangen

            if (catchesObject(object, previousY)) {

                objects.splice(i, 1);

                if (object.type === "gift") {

                    score++;

                    updateScoreboard();

                } else {

                    loseLife();
                }

                if (finished) return;

                continue;
            }

            // Gegenstand verpasst

            if (object.y > HEIGHT) {

                objects.splice(i, 1);

                if (object.type === "gift") {

                    loseLife();
                }

                if (finished) return;
            }
        }
    }


    /* ANIMATIONSSCHLEIFE */

    function loop(timestamp) {

        if (paused || finished || disposed) {
            return;
        }

        if (!lastTime) {

            lastTime = timestamp;
        }

        const dt = Math.min(
            (timestamp - lastTime) / 1000,
            0.05
        );

        lastTime = timestamp;

        update(dt);

        if (finished || disposed) return;

        draw();

        frameId = requestAnimationFrame(loop);
    }


    /* TASTATURSTEUERUNG */

    function handleKeyDown(event) {

        const key = event.key.toLowerCase();

        if (key === "arrowleft" || key === "a") {

            event.preventDefault();

            if (started && !paused) {

                keys.left = true;
            }

        } else if (
            key === "arrowright" ||
            key === "d"
        ) {

            event.preventDefault();

            if (started && !paused) {

                keys.right = true;
            }

        } else if (
            key === " " ||
            key === "escape"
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

    function handleKeyUp(event) {

        const key = event.key.toLowerCase();

        if (key === "arrowleft" || key === "a") {

            keys.left = false;
        }

        if (key === "arrowright" || key === "d") {

            keys.right = false;
        }
    }

    document.addEventListener(
        "keydown",
        handleKeyDown
    );

    document.addEventListener(
        "keyup",
        handleKeyUp
    );


    /* MAUS- UND TOUCHSTEUERUNG */

    let dragging = false;

    function moveSled(event) {

        if (
            !started ||
            paused ||
            finished ||
            disposed
        ) {
            return;
        }

        const rect =
            canvas.getBoundingClientRect();

        const position =
            (event.clientX - rect.left) *
            WIDTH / rect.width;

        sled.x = clamp(
            position - sled.width / 2,
            0,
            WIDTH - sled.width
        );
    }

    canvas.addEventListener(
        "pointerdown",
        event => {

            if (!started || paused) return;

            dragging = true;

            canvas.setPointerCapture(
                event.pointerId
            );

            moveSled(event);
        }
    );

    canvas.addEventListener(
        "pointermove",
        event => {

            if (dragging) {

                moveSled(event);
            }
        }
    );

    canvas.addEventListener("pointerup", () => {

        dragging = false;
    });

    canvas.addEventListener("pointercancel", () => {

        dragging = false;
    });

    canvas.addEventListener("lostpointercapture", () => {

        dragging = false;
    });


    /* BILDSCHIRMTASTEN */

    container.querySelectorAll("[data-dir]")
        .forEach(button => {

            const direction = button.dataset.dir;

            button.addEventListener(
                "pointerdown",
                event => {

                    event.preventDefault();

                    if (!started || paused) return;

                    button.setPointerCapture(
                        event.pointerId
                    );

                    keys[direction] = true;
                }
            );

            const release = () => {

                keys[direction] = false;
            };

            button.addEventListener(
                "pointerup", release
            );

            button.addEventListener(
                "pointercancel", release
            );

            button.addEventListener(
                "lostpointercapture", release
            );
        });


    /* START UND PAUSE */

    function startGame() {

        if (started || finished || disposed) {
            return;
        }

        started = true;
        paused = false;

        overlay.hidden = true;

        // Erstes Geschenk erscheint zeitnah

        spawnTimer = 0.8;

        lastTime = 0;

        frameId = requestAnimationFrame(loop);
    }

    function resetControls() {

        keys.left = false;
        keys.right = false;
        dragging = false;
    }

    function togglePause() {

        if (!started || finished || disposed) {
            return;
        }

        paused = !paused;

        resetControls();

        if (paused) {

            cancelAnimationFrame(frameId);

            overlay.querySelector(
                ".gc-overlay-icon"
            ).textContent = "⏸";

            overlay.querySelector(
                ".gc-overlay-title"
            ).textContent = "Pause";

            overlay.querySelector(
                ".gc-overlay-text"
            ).textContent =
                "Kurze Pause vom Weihnachtsstress.";

            startButton.textContent =
                "▶ Weiterspielen";

            pauseButton.textContent = "▶";

            overlay.hidden = false;

        } else {

            overlay.hidden = true;

            pauseButton.textContent = "Ⅱ";

            lastTime = 0;

            frameId = requestAnimationFrame(loop);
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

        cancelAnimationFrame(frameId);

        options.finish(score);
    }


    /* AUTOMATISCHE PAUSE */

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

    function handleBlur() {

        resetControls();

        if (started && !paused && !finished) {

            togglePause();
        }
    }

    document.addEventListener(
        "visibilitychange",
        handleVisibility
    );

    window.addEventListener(
        "blur",
        handleBlur
    );


    /* AUFRÄUMEN BEIM VERLASSEN */

    function cleanup() {

        if (disposed) return;

        disposed = true;

        cancelAnimationFrame(frameId);

        resetControls();

        document.removeEventListener(
            "keydown",
            handleKeyDown
        );

        document.removeEventListener(
            "keyup",
            handleKeyUp
        );

        document.removeEventListener(
            "visibilitychange",
            handleVisibility
        );

        window.removeEventListener(
            "blur",
            handleBlur
        );

        observer.disconnect();
    }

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

    updateScoreboard();

    draw();

    return cleanup;
});

