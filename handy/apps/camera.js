
registerApp("Kamera", function (content) {

    const filters = [
        { id: "normal", name: "Normal", color: "#aaaaaa" },
        { id: "gurke", name: "Gurke", color: "#72a942" },
        { id: "magie", name: "Magie", color: "#e7c64e" },
        { id: "ktu", name: "KTU", color: "#dddddd" },
        { id: "keks", name: "Keks", color: "#e27b35" },
        { id: "pickolo", name: "Pickolo", color: "#b84444" }
    ];

    const cookieMessages = [
        "Erhöhte Zimtkonzentration!",
        "Möglicherweise essbar.",
        "Plätzchenverdacht: 87 %",
        "Verdächtige Krümel erkannt.",
        "Gurke im Gefahrenbereich!",
        "Keine Plätzchen. Schade. ):",
        "Analyse wird aufgegessen..."
    ];

    let stream = null;
    let facingMode = "environment";
    let activeFilter = "normal";
    let timerSeconds = 0;
    let animationFrame = null;
    let countdownTimeout = null;
    let countdownActive = false;
    let currentPhoto = null;
    let currentPhotoURL = null;
    let thumbnailURL = null;
    let disposed = false;
    let cameraReady = false;
    let starting = false;
    let capturing = false;
    let requestVersion = 0;

    content.innerHTML = `

        <div class="cam-app">

            <div class="cam-toolbar">

                <span>PickolCam</span>

                <button data-action="timer"
                        class="cam-timer">
                    ◷ Aus
                </button>

            </div>

            <div class="cam-viewfinder">

                <video class="cam-video"
                       autoplay
                       muted
                       playsinline>
                </video>

                <canvas class="cam-canvas"
                        width="720"
                        height="960">
                </canvas>

                <div class="cam-status">
                    <div class="cam-status-icon">📷</div>
                    <strong>Kamera aktivieren</strong>
                    <p>
                        PickolCam benötigt Zugriff
                        auf deine Kamera.
                    </p>
                    <button data-action="start">
                        Kamera starten
                    </button>
                </div>

                <div class="cam-countdown" hidden></div>

                <div class="cam-flash"></div>

            </div>

            <div class="cam-filter-name">
                NORMAL
            </div>

            <div class="cam-filters">

                ${filters.map(filter => `

                    <button class="cam-filter
                            ${filter.id === "normal"
                                ? "cam-filter-active"
                                : ""}"
                            data-filter="${filter.id}">

                        <span class="cam-filter-circle"
                              style="background:${filter.color}">
                        </span>

                        <span>${filter.name}</span>

                    </button>

                `).join("")}

            </div>

            <div class="cam-controls">

                <button class="cam-thumbnail"
                        data-action="gallery"
                        aria-label="Letztes Foto">

                    <span>▧</span>

                </button>

                <button class="cam-shutter"
                        data-action="capture"
                        aria-label="Foto aufnehmen">

                    <span></span>

                </button>

                <button class="cam-switch"
                        data-action="switch"
                        aria-label="Kamera wechseln">

                    <svg viewBox="0 0 24 24"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="1.7">

                        <rect x="3" y="6"
                              width="18" height="15"
                              rx="3"/>

                        <path d="M8 6l2-3h4l2 3"/>

                        <path d="M8 12a4 4 0 0 1 7-2
                                 M15 7v3h-3
                                 M16 15a4 4 0 0 1-7 2
                                 M9 20v-3h3"/>

                    </svg>

                </button>

            </div>

            <div class="cam-photo-preview" hidden>

                <div class="cam-preview-toolbar">

                    <button data-action="close-preview">
                        ‹ Kamera
                    </button>

                    <span>Foto</span>

                </div>

                <img class="cam-preview-image"
                     alt="Aufgenommenes Foto">

                <div class="cam-save-status"></div>

                <button class="cam-save-button"
                        data-action="download">
                    Foto speichern
                </button>

            </div>

        </div>
    `;

    const app = content.querySelector(".cam-app");

    const video = app.querySelector(".cam-video");
    const canvas = app.querySelector(".cam-canvas");
    const ctx = canvas.getContext("2d");

    const status = app.querySelector(".cam-status");
    const countdown = app.querySelector(".cam-countdown");
    const flash = app.querySelector(".cam-flash");

    const preview = app.querySelector(".cam-photo-preview");
    const previewImage = app.querySelector(".cam-preview-image");

    const W = canvas.width;
    const H = canvas.height;


    /* ================================================
       PICKOLO-STICKER
       ================================================ */

    const sticker = new Image();

    sticker.src = "assets/camera/pickolo.png";


    /* ================================================
       SCHNEEFLOCKEN
       ================================================ */

    const snowflakes = Array.from(
        { length: 65 },
        () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            radius: 2 + Math.random() * 5,
            speed: 25 + Math.random() * 65,
            drift: Math.random() * 24 - 12
        })
    );

    let lastFrameTime = 0;


    /* ================================================
       KAMERA STARTEN UND STOPPEN
       ================================================ */

    function stopCamera() {

        requestVersion++;

        cameraReady = false;
        starting = false;

        if (stream) {

            stream.getTracks().forEach(track => {
                track.stop();
            });

            stream = null;
        }

        video.srcObject = null;

        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;
        }
    }


    async function startCamera() {

        if (disposed || starting) return;

        if (!navigator.mediaDevices?.getUserMedia) {

            showError(
                "Kamerazugriff wird von diesem Browser " +
                "nicht unterstützt."
            );

            return;
        }

        stopCamera();

        starting = true;

        const version = requestVersion;

        status.hidden = false;

        status.innerHTML = `
            <div class="cam-status-icon">📷</div>
            <strong>Kamera wird gestartet...</strong>
            <p>Bitte erlaube den Kamerazugriff.</p>
        `;

        try {

            const newStream =
                await navigator.mediaDevices.getUserMedia({

                    audio: false,

                    video: {
                        facingMode: { ideal: facingMode },
                        width: { ideal: 1280 },
                        height: { ideal: 1280 }
                    }
                });

            if (disposed || version !== requestVersion) {

                newStream.getTracks().forEach(track => {
                    track.stop();
                });

                return;
            }

            stream = newStream;

            video.srcObject = stream;

            await video.play();

            if (disposed || version !== requestVersion) {
                return;
            }

            cameraReady = true;
            starting = false;

            status.hidden = true;

            lastFrameTime = 0;

            animationFrame =
                requestAnimationFrame(renderFrame);

        } catch (error) {

            if (disposed || version !== requestVersion) {
                return;
            }

            stopCamera();

            if (error.name === "NotAllowedError") {

                showError(
                    "Der Kamerazugriff wurde nicht erlaubt. " +
                    "Überprüfe deine Browsereinstellungen."
                );

            } else if (error.name === "NotFoundError") {

                showError("Keine Kamera gefunden.");

            } else {

                showError(
                    "Die Kamera konnte nicht gestartet werden."
                );
            }
        }
    }


    function showError(message) {

        status.hidden = false;

        status.innerHTML = `
            <div class="cam-status-icon">📷</div>
            <strong>Kamera nicht verfügbar</strong>
            <p class="cam-error-message"></p>
            <button data-action="start">
                Erneut versuchen
            </button>
        `;

        status.querySelector(".cam-error-message")
            .textContent = message;
    }


    /* ================================================
       KAMERABILD ZEICHNEN
       ================================================ */

    function drawVideo() {

        const vw = video.videoWidth;
        const vh = video.videoHeight;

        if (!vw || !vh) return;

        const scale = Math.max(W / vw, H / vh);

        const dw = vw * scale;
        const dh = vh * scale;

        const actualFacingMode = stream
            ?.getVideoTracks()[0]
            ?.getSettings().facingMode;

        const mirror = actualFacingMode
            ? actualFacingMode === "user"
            : facingMode === "user";

        ctx.save();

        if (mirror) {

            ctx.translate(W, 0);
            ctx.scale(-1, 1);
        }

        ctx.drawImage(
            video,
            (W - dw) / 2,
            (H - dh) / 2,
            dw,
            dh
        );

        ctx.restore();
    }


    /* ================================================
       GURKENSICHT
       ================================================ */

    function drawGurkenFilter() {

        ctx.save();

        ctx.globalCompositeOperation = "color";
        ctx.fillStyle = "#56c928";
        ctx.fillRect(0, 0, W, H);

        ctx.globalCompositeOperation = "source-over";

        ctx.fillStyle = "rgba(0, 30, 0, 0.13)";
        ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = "rgba(0, 0, 0, 0.14)";

        for (let y = 0; y < H; y += 7) {
            ctx.fillRect(0, y, W, 2);
        }

        const gradient = ctx.createRadialGradient(
            W / 2, H / 2, W * 0.2,
            W / 2, H / 2, H * 0.65
        );

        gradient.addColorStop(0, "transparent");
        gradient.addColorStop(1, "rgba(0,0,0,0.65)");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, W, H);

        ctx.restore();
    }


    /* ================================================
       WEIHNACHTSMAGIE
       ================================================ */

    function drawChristmasFilter(delta, time) {

        ctx.fillStyle = "rgba(255, 190, 75, 0.12)";
        ctx.fillRect(0, 0, W, H);

        snowflakes.forEach(flake => {

            flake.y += flake.speed * delta;
            flake.x += flake.drift * delta;

            if (flake.y > H + 10) {

                flake.y = -10;
                flake.x = Math.random() * W;
            }

            if (flake.x < -10) flake.x = W + 10;
            if (flake.x > W + 10) flake.x = -10;

            ctx.beginPath();

            ctx.fillStyle = "rgba(255,255,255,0.85)";

            ctx.arc(
                flake.x,
                flake.y,
                flake.radius,
                0,
                Math.PI * 2
            );

            ctx.fill();
        });

        for (let i = 0; i < 12; i++) {

            const x = (i * 173 + 45) % W;
            const y = (i * 251 + 80) % H;

            const size = 5 +
                (Math.sin(time / 450 + i) + 1) * 7;

            ctx.save();

            ctx.translate(x, y);

            ctx.fillStyle = "#fff4b0";
            ctx.shadowColor = "#ffd65b";
            ctx.shadowBlur = 18;

            ctx.beginPath();

            ctx.moveTo(0, -size);
            ctx.lineTo(size / 4, -size / 4);
            ctx.lineTo(size, 0);
            ctx.lineTo(size / 4, size / 4);
            ctx.lineTo(0, size);
            ctx.lineTo(-size / 4, size / 4);
            ctx.lineTo(-size, 0);
            ctx.lineTo(-size / 4, -size / 4);

            ctx.closePath();
            ctx.fill();

            ctx.restore();
        }
    }


    /* ================================================
       ERMITTLUNGSMODUS
       ================================================ */

    function drawInvestigationFilter() {

        ctx.save();

        ctx.fillStyle = "rgba(0,0,0,0.65)";
        ctx.fillRect(0, 0, W, 110);
        ctx.fillRect(0, H - 80, W, 80);

        ctx.font = "bold 25px monospace";
        ctx.fillStyle = "#ffffff";

        ctx.fillText(
            "POLIZEI NORDPOL",
            24, 35
        );

        ctx.font = "21px monospace";

        ctx.fillText(
            "WKP-2026-2412-P",
            24, 70
        );

        ctx.fillStyle = "#ff4040";

        ctx.beginPath();
        ctx.arc(W - 90, 30, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "bold 20px monospace";
        ctx.fillText("LIVE", W - 72, 37);

        ctx.strokeStyle = "rgba(255,255,255,0.7)";
        ctx.lineWidth = 3;

        const margin = 35;
        const length = 65;

        const corners = [
            [margin, 145, 1, 1],
            [W-margin, 145, -1, 1],
            [margin, H-115, 1, -1],
            [W-margin, H-115, -1, -1]
        ];

        corners.forEach(([x, y, dx, dy]) => {

            ctx.beginPath();
            ctx.moveTo(x + dx * length, y);
            ctx.lineTo(x, y);
            ctx.lineTo(x, y + dy * length);
            ctx.stroke();
        });

        ctx.fillStyle = "#ffffff";
        ctx.font = "20px monospace";

        ctx.fillText(
            new Date().toLocaleString("de-DE"),
            24, H - 45
        );

        ctx.font = "17px monospace";

        ctx.fillText(
            "KTU | MOBILE DOKUMENTATION",
            24, H - 18
        );

        ctx.restore();
    }


    /* ================================================
       PLÄTZCHENDETEKTOR
       ================================================ */

    function drawCookieFilter(time) {

        ctx.save();

        ctx.globalCompositeOperation = "color";

        const gradient = ctx.createLinearGradient(
            0, 0, W, H
        );

        gradient.addColorStop(0, "#5521ac");
        gradient.addColorStop(0.35, "#e82d72");
        gradient.addColorStop(0.7, "#ff6d00");
        gradient.addColorStop(1, "#ffe44c");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, W, H);

        ctx.globalCompositeOperation = "source-over";

        ctx.strokeStyle = "#ffe66a";
        ctx.lineWidth = 3;

        ctx.strokeRect(
            W * 0.2, H * 0.25,
            W * 0.6, H * 0.5
        );

        const scanY =
            H * 0.25 +
            (Math.sin(time / 700) + 1) * H * 0.25;

        ctx.fillStyle = "rgba(255,240,100,0.6)";

        ctx.fillRect(
            W * 0.2, scanY,
            W * 0.6, 3
        );

        ctx.fillStyle = "rgba(0,0,0,0.72)";
        ctx.fillRect(0, 0, W, 100);
        ctx.fillRect(0, H - 100, W, 100);

        ctx.fillStyle = "#ffe66a";
        ctx.font = "bold 26px monospace";

        ctx.fillText(
            "PLÄTZCHENDETEKTOR 2.4",
            24, 40
        );

        ctx.font = "18px monospace";

        ctx.fillText(
            "SIMULIERTE ANALYSE",
            24, 75
        );

        const index =
            Math.floor(time / 3500) %
            cookieMessages.length;

        ctx.font = "22px monospace";

        ctx.fillText(
            cookieMessages[index],
            24, H - 42
        );

        ctx.restore();
    }


    /* ================================================
       PICKOLO-SELFIE
       ================================================ */

    function drawPickoloSticker() {

        ctx.save();

        if (sticker.complete && sticker.naturalWidth) {

            const maxWidth = W * 0.38;
            const maxHeight = H * 0.4;

            const scale = Math.min(
                maxWidth / sticker.naturalWidth,
                maxHeight / sticker.naturalHeight
            );

            const width = sticker.naturalWidth * scale;
            const height = sticker.naturalHeight * scale;

            ctx.drawImage(
                sticker,
                W - width - 18,
                H - height - 20,
                width,
                height
            );

        } else {

            // Ersatz, solange kein Sticker vorhanden ist
            ctx.font = "160px sans-serif";
            ctx.fillText("🥒", W - 190, H - 30);
        }

        ctx.restore();
    }


    /* ================================================
       LIVEBILD
       ================================================ */

    function renderFrame(time) {

        if (disposed || !cameraReady) return;

        const delta = lastFrameTime
            ? Math.min((time - lastFrameTime) / 1000, 0.05)
            : 0;

        lastFrameTime = time;

        if (!preview.hidden) {

            animationFrame =
                requestAnimationFrame(renderFrame);

            return;
        }

        if (video.readyState >= 2) {

            ctx.clearRect(0, 0, W, H);

            ctx.filter = "none";

            if (activeFilter === "ktu") {

                ctx.filter =
                    "grayscale(1) contrast(1.25)";

            } else if (activeFilter === "gurke") {

                ctx.filter =
                    "grayscale(1) contrast(1.3)";

            } else if (activeFilter === "magie") {

                ctx.filter =
                    "sepia(0.15) saturate(1.25)";

            } else if (activeFilter === "keks") {

                ctx.filter =
                    "contrast(1.4) saturate(1.6)";
            }

            drawVideo();

            ctx.filter = "none";

            switch (activeFilter) {

                case "gurke":
                    drawGurkenFilter();
                    break;

                case "magie":
                    drawChristmasFilter(delta, time);
                    break;

                case "ktu":
                    drawInvestigationFilter();
                    break;

                case "keks":
                    drawCookieFilter(time);
                    break;

                case "pickolo":
                    drawPickoloSticker();
                    break;
            }
        }

        animationFrame =
            requestAnimationFrame(renderFrame);
    }


    /* ================================================
       FOTO AUFNEHMEN
       ================================================ */

    function capturePhoto() {

        if (
            !cameraReady ||
            capturing ||
            countdownActive ||
            video.readyState < 2
        ) return;

        if (timerSeconds > 0) {

            startCountdown(timerSeconds);

        } else {

            takePhoto();
        }
    }


    function startCountdown(seconds) {

        countdownActive = true;
        countdown.hidden = false;

        let remaining = seconds;

        countdown.textContent = remaining;

        function tick() {

            if (disposed || !cameraReady) {

                cancelCountdown();
                return;
            }

            remaining--;

            if (remaining <= 0) {

                cancelCountdown();
                takePhoto();

                return;
            }

            countdown.textContent = remaining;

            countdownTimeout = setTimeout(tick, 1000);
        }

        countdownTimeout = setTimeout(tick, 1000);
    }


    function cancelCountdown() {

        clearTimeout(countdownTimeout);

        countdownActive = false;
        countdown.hidden = true;
    }


    function takePhoto() {

        if (!cameraReady || disposed || capturing) return;

        capturing = true;

        flash.classList.remove("cam-flash-active");

        void flash.offsetWidth;

        flash.classList.add("cam-flash-active");

        canvas.toBlob(async blob => {

            if (!blob || disposed) {

                capturing = false;
                return;
            }

            currentPhoto = blob;

            let saved = false;

            try {

                await savePickoloCameraPhoto(blob);

                saved = true;

            } catch (error) {

                console.error(
                    "Fotospeicherung fehlgeschlagen:",
                    error
                );
            }

            capturing = false;

            if (disposed) return;

            updateThumbnail(blob);
            showPhoto(blob, saved);

        }, "image/jpeg", 0.92);
    }


    /* ================================================
       FOTOVORSCHAU
       ================================================ */

    function updateThumbnail(blob) {

        if (thumbnailURL) {
            URL.revokeObjectURL(thumbnailURL);
        }

        thumbnailURL = URL.createObjectURL(blob);

        const thumbnail =
            app.querySelector(".cam-thumbnail");

        thumbnail.innerHTML = "";

        const img = document.createElement("img");

        img.src = thumbnailURL;
        img.alt = "Letztes Foto";

        thumbnail.appendChild(img);
    }


    function showPhoto(blob, saved = true) {

        cancelCountdown();

        currentPhoto = blob;

        if (currentPhotoURL) {
            URL.revokeObjectURL(currentPhotoURL);
        }

        currentPhotoURL = URL.createObjectURL(blob);

        previewImage.src = currentPhotoURL;

        app.querySelector(".cam-save-status")
            .textContent = saved

            ? "✓ Lokal in PickolOS gespeichert"

            : "Automatische Speicherung fehlgeschlagen. " +
              "Du kannst das Foto trotzdem herunterladen.";

        preview.hidden = false;
    }


    function closePreview() {

        preview.hidden = true;
    }


    function downloadPhoto() {

        if (!currentPhoto) return;

        const url = URL.createObjectURL(currentPhoto);

        const link = document.createElement("a");

        link.href = url;

        link.download =
            "PickolCam-" + Date.now() + ".jpg";

        document.body.appendChild(link);

        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 30000);
    }


    async function loadLastPhoto(open = false) {

        try {

            const photos =
                await getPickoloCameraPhotos();

            if (disposed) return;

            if (photos.length) {

                updateThumbnail(photos[0].blob);

                if (open) {

                    showPhoto(photos[0].blob);
                }
            }

        } catch (error) {

            console.error(error);
        }
    }


    /* ================================================
       BEDIENUNG
       ================================================ */

    app.addEventListener("click", event => {

        const filterButton =
            event.target.closest("[data-filter]");

        if (filterButton) {

            activeFilter = filterButton.dataset.filter;

            app.querySelectorAll(".cam-filter")
                .forEach(button => {

                    button.classList.toggle(
                        "cam-filter-active",
                        button.dataset.filter === activeFilter
                    );
                });

            const filter = filters.find(
                item => item.id === activeFilter
            );

            app.querySelector(".cam-filter-name")
                .textContent = filter.name.toUpperCase();

            return;
        }

        const button =
            event.target.closest("[data-action]");

        if (!button) return;

        switch (button.dataset.action) {

            case "start":
                startCamera();
                break;

            case "capture":
                capturePhoto();
                break;

            case "switch":

                if (starting || capturing) return;

                cancelCountdown();

                facingMode =
                    facingMode === "environment"
                    ? "user"
                    : "environment";

                startCamera();

                break;

            case "timer":

                if (countdownActive) return;

                timerSeconds =
                    timerSeconds === 0 ? 3 :
                    timerSeconds === 3 ? 10 : 0;

                button.textContent = timerSeconds

                    ? "◷ " + timerSeconds + "s"

                    : "◷ Aus";

                break;

            case "gallery":

                if (currentPhoto) {

                    loadLastPhoto(true);

                } else {

                    loadLastPhoto(true);
                }

                break;

            case "close-preview":
                closePreview();
                break;

            case "download":
                downloadPhoto();
                break;
        }
    });


    /* ================================================
       KAMERA BEIM VERLASSEN DEAKTIVIEREN
       ================================================ */

    function cleanup() {

        if (disposed) return;

        disposed = true;

        cancelCountdown();
        stopCamera();

        observer.disconnect();

        window.removeEventListener(
            "pagehide", cleanup
        );

        if (currentPhotoURL) {
            URL.revokeObjectURL(currentPhotoURL);
        }

        if (thumbnailURL) {
            URL.revokeObjectURL(thumbnailURL);
        }
    }

    const appScreen =
        document.getElementById("appscreen");

    const observer = new MutationObserver(() => {

        if (
            !app.isConnected ||
            appScreen.hidden
        ) {

            cleanup();
        }
    });

    observer.observe(appScreen, {
        attributes: true,
        attributeFilter: ["hidden"],
        childList: true,
        subtree: true
    });

    window.addEventListener("pagehide", cleanup);

    loadLastPhoto();

});
