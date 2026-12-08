
registerArcadeGame("flappy", function (container, options) {

    const WIDTH = 360;
    const HEIGHT = 500;

    const GRAVITY = 850;
    const JUMP_FORCE = -295;

    let score = 0;
    let elapsed = 0;

    let started = false;
    let paused = false;
    let finished = false;
    let disposed = false;

    let frameId = null;
    let lastTime = 0;

    let obstacles = [];

    const rudolph = {
        x: 95,
        y: HEIGHT / 2,
        velocity: 0,
        radius: 15,
        rotation: 0
    };

    const snowflakes = Array.from(
        { length: 60 },
        () => ({
            x: Math.random() * WIDTH,
            y: Math.random() * HEIGHT,
            radius: 0.8 + Math.random() * 2,
            speed: 10 + Math.random() * 20
        })
    );


    /* SPIELOBERFLÄCHE */

    container.innerHTML = `
        <div class="fr-game">

            <div class="fr-scoreboard">

                <div>
                    <small>PUNKTE</small>
                    <strong class="fr-score">0</strong>
                </div>

                <div>
                    <small>REKORD</small>
                    <strong class="fr-highscore">
                        ${options.highscore}
                    </strong>
                </div>

                <button class="fr-pause"
                        aria-label="Spiel pausieren">
                    Ⅱ
                </button>

            </div>

            <div class="fr-board">

                <canvas
                    class="fr-canvas"
                    width="${WIDTH}"
                    height="${HEIGHT}">
                </canvas>

                <div class="fr-overlay">

                    <div class="fr-overlay-icon">🦌</div>

                    <h2 class="fr-overlay-title">
                        Flappy Rudolph
                    </h2>

                    <p class="fr-overlay-text">
                        Fliege durch die Eislandschaft!<br>
                        Pass auf die Hindernisse auf!
                    </p>

                    <button class="fr-start">
                        ▶ Los geht's!
                    </button>

                </div>

            </div>

            <button class="fr-fly">
                ↑ FLIEGEN
            </button>

            <div class="fr-hint">
                Tippen · Klicken · Leertaste
            </div>

        </div>
    `;

    const canvas =
        container.querySelector(".fr-canvas");

    const ctx = canvas.getContext("2d");

    const scoreElement =
        container.querySelector(".fr-score");

    const highscoreElement =
        container.querySelector(".fr-highscore");

    const overlay =
        container.querySelector(".fr-overlay");

    const startButton =
        container.querySelector(".fr-start");

    const pauseButton =
        container.querySelector(".fr-pause");

    const flyButton =
        container.querySelector(".fr-fly");


    /* HILFSFUNKTIONEN */

    function clamp(value, min, max) {

        return Math.max(min, Math.min(max, value));
    }

    function circle(x, y, radius, color) {

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    }

    function ellipse(x, y, rx, ry, color, rotation = 0) {

        ctx.beginPath();

        ctx.ellipse(
            x, y, rx, ry,
            rotation, 0, Math.PI * 2
        );

        ctx.fillStyle = color;
        ctx.fill();
    }

    function roundedRect(x, y, w, h, radius, color) {

        ctx.beginPath();
        ctx.roundRect(x, y, w, h, radius);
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

        ctx.fillStyle = "#59483d";

        ctx.fillRect(
            x - size * 0.06,
            y - 10,
            size * 0.12,
            20
        );

        for (let i = 0; i < 3; i++) {

            const top =
                y - size + i * size * 0.23;

            const w =
                size * (0.25 + i * 0.08);

            polygon([
                [x, top],
                [x - w, top + size * 0.5],
                [x + w, top + size * 0.5]
            ], "#244c56");

            polygon([
                [x, top],
                [x - w * 0.65, top + size * 0.33],
                [x, top + size * 0.25],
                [x + w * 0.65, top + size * 0.33]
            ], "#e8f1f5");
        }
    }

    function drawBackground() {

        const sky = ctx.createLinearGradient(
            0, 0, 0, HEIGHT
        );

        sky.addColorStop(0, "#102d52");
        sky.addColorStop(0.65, "#527e9f");
        sky.addColorStop(1, "#91bed1");

        ctx.fillStyle = sky;

        ctx.fillRect(
            0, 0, WIDTH, HEIGHT
        );

        // Mondschein

        circle(292, 62, 37, "#ffffff0c");
        circle(292, 62, 31, "#ffffff15");
        circle(292, 62, 25, "#f7edce");

        // Sterne

        for (let i = 0; i < 22; i++) {

            const x = (i * 73 + 19) % WIDTH;
            const y = (i * 47 + 13) % 220;

            circle(
                x, y,
                0.7 + i % 3 * 0.3,
                "#ffffff90"
            );
        }

        // Berge mit leichtem Parallax-Effekt

        const mountainOffset =
            (elapsed * 8) % WIDTH;

        for (let i = -1; i <= 1; i++) {

            const x =
                i * WIDTH - mountainOffset;

            polygon([
                [x, 405],
                [x + 80, 235],
                [x + 165, 405],
                [x + 250, 260],
                [x + 360, 405],
                [x + 360, HEIGHT],
                [x, HEIGHT]
            ], "#648da8");

            polygon([
                [x + 44, 310],
                [x + 80, 235],
                [x + 117, 310],
                [x + 80, 290]
            ], "#dcebf3");

            polygon([
                [x + 217, 316],
                [x + 250, 260],
                [x + 293, 316],
                [x + 250, 301]
            ], "#dcebf3");
        }

        // Vorbeiziehende Tannen

        const treeOffset =
            (elapsed * 22) % WIDTH;

        for (let i = -1; i <= 1; i++) {

            const x = i * WIDTH - treeOffset;

            drawTree(x + 25, 460, 110);
            drawTree(x + 85, 460, 75);
            drawTree(x + 165, 460, 95);
            drawTree(x + 255, 460, 125);
            drawTree(x + 325, 460, 85);
        }

        // Schnee am Boden

        ctx.beginPath();

        ctx.moveTo(0, 465);

        ctx.quadraticCurveTo(
            90, 440, 180, 465
        );

        ctx.quadraticCurveTo(
            270, 485, 360, 450
        );

        ctx.lineTo(WIDTH, HEIGHT);
        ctx.lineTo(0, HEIGHT);
        ctx.closePath();

        ctx.fillStyle = "#dcebf2";
        ctx.fill();

        ctx.beginPath();

        ctx.moveTo(0, 485);

        ctx.quadraticCurveTo(
            120, 470, 240, 485
        );

        ctx.quadraticCurveTo(
            310, 495, 360, 478
        );

        ctx.lineTo(WIDTH, HEIGHT);
        ctx.lineTo(0, HEIGHT);
        ctx.closePath();

        ctx.fillStyle = "#f4f8fa";
        ctx.fill();
    }


    /* SCHNEEFLOCKEN */

    function updateSnow(dt) {

        snowflakes.forEach(flake => {

            flake.y += flake.speed * dt;
            flake.x -= dt * 12;

            if (flake.y > HEIGHT) {

                flake.y = -5;
                flake.x = Math.random() * WIDTH;
            }

            if (flake.x < 0) {

                flake.x = WIDTH;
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


    /* SCHWIERIGKEIT */

    function getSpeed() {

        return Math.min(
            230,
            115 + score * 2.2
        );
    }

    function getGap() {

        return Math.max(
            115,
            175 - score * 1.5
        );
    }

    function getSpacing() {

        return Math.max(
            175,
            215 - score * 0.7
        );
    }


    /* HINDERNISSE ERZEUGEN */

    function spawnObstacle(x) {

        const gap = getGap();

        const minCenter =
            55 + gap / 2;

        const maxCenter =
            HEIGHT - 65 - gap / 2;

        const previous =
            obstacles[obstacles.length - 1];

        let center;

        if (previous) {

            const previousCenter =
                (previous.top + previous.bottom) / 2;

            center = clamp(
                previousCenter +
                    (Math.random() - 0.5) * 170,
                minCenter,
                maxCenter
            );

        } else {

            center =
                minCenter +
                Math.random() *
                (maxCenter - minCenter);
        }

        obstacles.push({

            x: x,
            width: 58,

            top: center - gap / 2,
            bottom: center + gap / 2,

            passed: false
        });
    }


    /* EISSÄULEN ZEICHNEN */

    function drawIceColumn(x, y, w, h, upper) {

        if (h <= 0) return;

        const ice = ctx.createLinearGradient(
            x, 0, x + w, 0
        );

        ice.addColorStop(0, "#b6e3ef");
        ice.addColorStop(0.35, "#78b8d5");
        ice.addColorStop(1, "#3c789e");

        ctx.fillStyle = ice;

        ctx.fillRect(
            x, y, w, h
        );

        // Eisstruktur

        ctx.fillStyle = "#ffffff30";

        ctx.fillRect(
            x + 7,
            y,
            5,
            h
        );

        ctx.fillRect(
            x + 19,
            y,
            2,
            h
        );

        ctx.fillStyle = "#255f8725";

        ctx.fillRect(
            x + w - 9,
            y,
            5,
            h
        );

        // Schneekappe

        const capY = upper
            ? y + h - 13
            : y;

        roundedRect(
            x,
            capY,
            w,
            13,
            4,
            "#e6f4fb"
        );

        roundedRect(
            x + 3,
            capY + 2,
            w - 6,
            5,
            3,
            "#ffffff"
        );

        // Kleine Eiszapfen

        if (upper) {

            polygon([
                [x + 6, y + h - 2],
                [x + 12, y + h + 13],
                [x + 19, y + h - 2]
            ], "#b9e8f4");

            polygon([
                [x + 32, y + h - 2],
                [x + 38, y + h + 8],
                [x + 45, y + h - 2]
            ], "#b9e8f4");
        }

        // Dezente Schneeflocke auf der Säule

        if (h > 70) {

            const cx = x + w / 2;

            const cy = upper
                ? y + h - 40
                : y + 40;

            ctx.strokeStyle = "#e6f4fb80";
            ctx.lineWidth = 2;

            for (let i = 0; i < 3; i++) {

                const angle =
                    i * Math.PI / 3;

                ctx.beginPath();

                ctx.moveTo(
                    cx - Math.cos(angle) * 10,
                    cy - Math.sin(angle) * 10
                );

                ctx.lineTo(
                    cx + Math.cos(angle) * 10,
                    cy + Math.sin(angle) * 10
                );

                ctx.stroke();
            }
        }
    }

    function drawObstacles() {

        obstacles.forEach(obstacle => {

            drawIceColumn(
                obstacle.x,
                0,
                obstacle.width,
                obstacle.top,
                true
            );

            drawIceColumn(
                obstacle.x,
                obstacle.bottom,
                obstacle.width,
                HEIGHT - obstacle.bottom,
                false
            );
        });
    }


    /* RUDOLPH ZEICHNEN */

    function drawRudolph() {

        ctx.save();

        ctx.translate(
            rudolph.x,
            rudolph.y
        );

        ctx.rotate(rudolph.rotation);

        const legMovement =
            Math.sin(elapsed * 12) * 3;

        // Flatternder Schal

        ctx.beginPath();

        ctx.moveTo(-10, -3);

        ctx.quadraticCurveTo(
            -29, -12 + legMovement,
            -43, -4
        );

        ctx.lineTo(
            -40, 6 + legMovement
        );

        ctx.quadraticCurveTo(
            -22, 3,
            -10, 7
        );

        ctx.closePath();

        ctx.fillStyle = "#c33240";
        ctx.fill();

        // Schwanz

        ellipse(
            -27, 4,
            8, 4,
            "#956038",
            -0.5
        );

        // Hinterbeine

        ctx.strokeStyle = "#89532f";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";

        ctx.beginPath();

        ctx.moveTo(-18, 12);

        ctx.lineTo(
            -30,
            22 + legMovement
        );

        ctx.moveTo(-12, 14);

        ctx.lineTo(
            -21,
            25 - legMovement
        );

        ctx.stroke();

        // Hinterhufe

        ellipse(
            -30,
            22 + legMovement,
            5, 3.5,
            "#49352a"
        );

        ellipse(
            -21,
            25 - legMovement,
            5, 3.5,
            "#49352a"
        );

        // Körper

        ellipse(
            -10, 7,
            22, 14,
            "#a96c3a"
        );

        ellipse(
            -7, 12,
            16, 8,
            "#d6a36a"
        );

        // Vorderbeine

        ctx.strokeStyle = "#9c6035";
        ctx.lineWidth = 7;

        ctx.beginPath();

        ctx.moveTo(2, 12);

        ctx.lineTo(
            17,
            18 + legMovement
        );

        ctx.moveTo(7, 10);

        ctx.lineTo(
            21,
            13 - legMovement
        );

        ctx.stroke();

        ellipse(
            17,
            18 + legMovement,
            5, 3.5,
            "#49352a"
        );

        ellipse(
            21,
            13 - legMovement,
            5, 3.5,
            "#49352a"
        );

        // Geweih

        ctx.strokeStyle = "#dcb783";
        ctx.lineWidth = 5;

        ctx.beginPath();

        ctx.moveTo(2, -18);
        ctx.lineTo(-2, -35);
        ctx.lineTo(-10, -41);

        ctx.moveTo(-2, -30);
        ctx.lineTo(5, -37);

        ctx.moveTo(15, -18);
        ctx.lineTo(20, -35);
        ctx.lineTo(29, -40);

        ctx.moveTo(20, -30);
        ctx.lineTo(13, -39);

        ctx.stroke();

        // Ohren

        ellipse(
            -2, -17,
            12, 6,
            "#a96c3a",
            0.35
        );

        ellipse(
            -4, -17,
            7, 3,
            "#d9a080",
            0.35
        );

        // Kopf

        ellipse(
            10, -5,
            19, 20,
            "#b98248"
        );

        // Schnauze

        ellipse(
            23, 3,
            15, 11,
            "#e4b47d"
        );

        // Augen

        circle(
            18, -10,
            5.5,
            "#fff5df"
        );

        circle(
            20, -10,
            3.5,
            "#242424"
        );

        circle(
            21, -11,
            1.2,
            "#ffffff"
        );

        // Lächeln

        ctx.strokeStyle = "#805334";
        ctx.lineWidth = 1.8;

        ctx.beginPath();

        ctx.moveTo(22, 8);

        ctx.quadraticCurveTo(
            28, 12,
            32, 7
        );

        ctx.stroke();

        // Leuchtende rote Nase

        const glow = ctx.createRadialGradient(
            35, 0, 2,
            35, 0, 20
        );

        glow.addColorStop(0, "#ff4040aa");
        glow.addColorStop(1, "#ff404000");

        circle(35, 0, 20, glow);

        circle(
            35, 0,
            7.5,
            "#e93440"
        );

        circle(
            37, -2,
            2.5,
            "#ffb5a4"
        );

        // Schal am Hals

        ctx.strokeStyle = "#bc303e";
        ctx.lineWidth = 9;

        ctx.beginPath();

        ctx.moveTo(-8, -5);

        ctx.quadraticCurveTo(
            -3, 5,
            8, 9
        );

        ctx.stroke();

        ctx.restore();
    }


    /* GESAMTES SPIELFELD */

    function draw() {

        ctx.clearRect(
            0, 0, WIDTH, HEIGHT
        );

        drawBackground();
        drawSnow();
        drawObstacles();
        drawRudolph();
    }


    /* FLUGPHYSIK */

    function flap() {

        if (
            !started ||
            paused ||
            finished ||
            disposed
        ) {
            return;
        }

        rudolph.velocity = JUMP_FORCE;
    }


    /* KOLLISIONSERKENNUNG */

    function circleHitsRectangle(
        cx, cy, radius,
        x, y, w, h
    ) {

        const nearestX =
            clamp(cx, x, x + w);

        const nearestY =
            clamp(cy, y, y + h);

        const dx = cx - nearestX;
        const dy = cy - nearestY;

        return (
            dx * dx + dy * dy <
            radius * radius
        );
    }

    function hitsObstacle(obstacle) {

        return (

            circleHitsRectangle(
                rudolph.x,
                rudolph.y,
                rudolph.radius,
                obstacle.x,
                0,
                obstacle.width,
                obstacle.top
            )

            ||

            circleHitsRectangle(
                rudolph.x,
                rudolph.y,
                rudolph.radius,
                obstacle.x,
                obstacle.bottom,
                obstacle.width,
                HEIGHT - obstacle.bottom
            )
        );
    }


    /* PUNKTESTAND */

    function updateScoreboard() {

        scoreElement.textContent = score;

        highscoreElement.textContent =
            Math.max(score, options.highscore);
    }


    /* SPIELLOGIK */

    function update(dt) {

        elapsed += dt;

        updateSnow(dt);

        // Schwerkraft

        rudolph.velocity += GRAVITY * dt;

        rudolph.y += rudolph.velocity * dt;

        // Rudolph neigt sich beim Fliegen

        rudolph.rotation = clamp(
            rudolph.velocity / 650,
            -0.38,
            0.75
        );

        // Kollision mit Boden oder Decke

        if (
            rudolph.y - rudolph.radius <= 0 ||
            rudolph.y + rudolph.radius >= HEIGHT
        ) {

            gameOver();
            return;
        }

        const speed = getSpeed();

        // Hindernisse bewegen

        for (const obstacle of obstacles) {

            obstacle.x -= speed * dt;

            // Kollision

            if (hitsObstacle(obstacle)) {

                gameOver();
                return;
            }

            // Hindernis erfolgreich passiert

            if (
                !obstacle.passed &&
                obstacle.x + obstacle.width <
                    rudolph.x - rudolph.radius
            ) {

                obstacle.passed = true;

                score++;

                updateScoreboard();
            }
        }

        // Alte Hindernisse entfernen

        obstacles = obstacles.filter(
            obstacle =>
                obstacle.x + obstacle.width > -20
        );

        // Neue Hindernisse erzeugen

        const lastObstacle =
            obstacles[obstacles.length - 1];

        if (!lastObstacle) {

            spawnObstacle(WIDTH + 20);

        } else if (
            lastObstacle.x <=
                WIDTH - getSpacing()
        ) {

            spawnObstacle(
                lastObstacle.x + getSpacing()
            );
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
            0.035
        );

        lastTime = timestamp;

        update(dt);

        if (finished || disposed) return;

        draw();

        frameId = requestAnimationFrame(loop);
    }


    /* START UND PAUSE */

    function startGame() {

        if (started || finished || disposed) {
            return;
        }

        started = true;
        paused = false;

        overlay.hidden = true;

        rudolph.velocity = JUMP_FORCE;

        // Erstes Hindernis mit etwas Abstand

        spawnObstacle(WIDTH + 35);

        lastTime = 0;

        frameId = requestAnimationFrame(loop);
    }

    function togglePause() {

        if (!started || finished || disposed) {
            return;
        }

        paused = !paused;

        if (paused) {

            cancelAnimationFrame(frameId);

            overlay.querySelector(
                ".fr-overlay-icon"
            ).textContent = "⏸";

            overlay.querySelector(
                ".fr-overlay-title"
            ).textContent = "Pause";

            overlay.querySelector(
                ".fr-overlay-text"
            ).textContent =
                "Auch Rentiere brauchen eine Flugpause.";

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


    /* TOUCH- UND MAUSSTEUERUNG */

    function handleFlap(event) {

        event.preventDefault();

        if (!started) {

            startGame();

        } else {

            flap();
        }
    }

    canvas.addEventListener(
        "pointerdown",
        handleFlap
    );

    flyButton.addEventListener(
        "pointerdown",
        handleFlap
    );

    flyButton.addEventListener(
        "click",
        event => {

            // Tastaturbedienung des Buttons

            if (event.detail === 0) {

                if (!started) {

                    startGame();

                } else {

                    flap();
                }
            }
        }
    );


    /* TASTATURSTEUERUNG */

    function handleKey(event) {

        const key = event.key.toLowerCase();

        if (
            key === " " ||
            key === "arrowup" ||
            key === "w"
        ) {

            event.preventDefault();

            if (event.repeat) return;

            if (!started) {

                startGame();

            } else if (paused) {

                togglePause();

            } else {

                flap();
            }

        } else if (
            key === "escape" ||
            key === "p"
        ) {

            event.preventDefault();

            if (event.repeat) return;

            togglePause();
        }
    }

    document.addEventListener(
        "keydown",
        handleKey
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

        if (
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

    window.addEventListener(
        "blur",
        handleBlur
    );


    /* AUFRÄUMEN BEIM VERLASSEN */

    function cleanup() {

        if (disposed) return;

        disposed = true;

        cancelAnimationFrame(frameId);

        document.removeEventListener(
            "keydown",
            handleKey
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

