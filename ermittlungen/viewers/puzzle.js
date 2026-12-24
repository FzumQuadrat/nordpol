
function renderPuzzleViewer(container, evidence) {

    const count = evidence.strips || 14;
    const source = evidence.puzzleImage;
    const storageKey = "nordpol-puzzle-" + evidence.id;

    let order = [];
    let selected = null;
    let zoom = 1;
    let solved = false;
    let dragFrom = null;
    let ratio = 210 / 297;

    // =====================================
    // MISCHEN UND SPEICHERN
    // =====================================

    function shuffle() {

        order = Array.from(
            { length: count },
            (_, i) => i
        );

        do {
            for (let i = count - 1; i > 0; i--) {

                const j = Math.floor(
                    Math.random() * (i + 1)
                );

                [order[i], order[j]] =
                    [order[j], order[i]];
            }
        } while (order.every((v, i) => v === i));

        selected = null;
        solved = false;
    }

    function save() {

        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify({ order, solved })
            );
        } catch (error) {
            console.warn("Puzzle nicht gespeichert.");
        }
    }

    function restore() {

        try {
            const data = JSON.parse(
                localStorage.getItem(storageKey)
            );

            if (
                data &&
                Array.isArray(data.order) &&
                data.order.length === count &&
                new Set(data.order).size === count &&
                data.order.every(
                    v => Number.isInteger(v) &&
                         v >= 0 && v < count
                )
            ) {
                order = data.order;

                solved = order.every(
                    (v, i) => v === i
                );

                return;
            }
        } catch (error) {
            console.warn("Puzzle nicht geladen.");
        }

        shuffle();
    }

    restore();

    // =====================================
    // GRUNDGERÜST
    // =====================================

    container.innerHTML = `
        <div class="lv-app pv-app">

            <div class="lv-topbar">
                <span class="lv-evidence-label">
                    ${evidence.id} · KRIMINALTECHNIK
                </span>
                <span class="lv-zoom-value">
                    100 %
                </span>
            </div>

            <div class="pv-instructions">

                <strong>
                    Kriminaltechnischer Arbeitsauftrag
                </strong>

                <p>
                    Bei den Ermittlungen wurden Fragmente
                    eines vernichteten Schriftstücks
                    sichergestellt.
                </p>

                <p>
                    Rekonstruieren Sie das ursprüngliche
                    Dokument durch Anordnung der
                    einzelnen Papierstreifen.
                </p>

                <small>
                    KOK Frida Frostfinger · Kriminaltechnik
                </small>

            </div>

            <div class="pv-viewport">

                <div class="pv-stage">

                    <div class="pv-board"></div>

                </div>

            </div>

            <div class="pv-status"
                 role="status"
                 aria-live="polite">
            </div>

            <div class="lv-actions pv-actions">

                <button class="lv-action-button"
                        data-puzzle-action="check">
                    Rekonstruktion überprüfen
                </button>

                <button class="lv-action-button"
                        data-puzzle-action="shuffle">
                    Neu mischen
                </button>

                <button class="lv-action-button"
                        data-puzzle-action="read"
                        hidden>
                    Dokument untersuchen →
                </button>

            </div>

            <div class="lv-tools">

                <button data-puzzle-action="zoom-out"
                        aria-label="Verkleinern">
                    −
                </button>

                <button data-puzzle-action="zoom-reset">
                    100 %
                </button>

                <button data-puzzle-action="zoom-in"
                        aria-label="Vergrößern">
                    +
                </button>

                <button data-puzzle-action="fullscreen"
                        aria-label="Vollbild">
                    ⛶
                </button>

            </div>

            <div class="lv-hint">
                Ziehen Sie die Streifen an die gewünschte
                Position oder wählen Sie nacheinander
                zwei Streifen aus, um diese zu tauschen.
            </div>

        </div>
    `;

    const app = container.querySelector(".pv-app");
    const board = app.querySelector(".pv-board");
    const viewport = app.querySelector(".pv-viewport");
    const status = app.querySelector(".pv-status");
    const zoomLabel = app.querySelector(".lv-zoom-value");

    const checkButton = app.querySelector(
        '[data-puzzle-action="check"]'
    );

    const shuffleButton = app.querySelector(
        '[data-puzzle-action="shuffle"]'
    );

    const readButton = app.querySelector(
        '[data-puzzle-action="read"]'
    );

    // =====================================
    // ZOOM
    // =====================================

    function updateZoom() {

        const baseWidth = Math.max(
            560,
            viewport.clientWidth - 64
        );

        board.style.width =
            `${baseWidth * zoom}px`;

        board.style.aspectRatio = ratio;

        zoomLabel.textContent =
            `${Math.round(zoom * 100)} %`;

        app.querySelector(
            '[data-puzzle-action="zoom-out"]'
        ).disabled = zoom <= 0.75;

        app.querySelector(
            '[data-puzzle-action="zoom-in"]'
        ).disabled = zoom >= 2.5;
    }

    // =====================================
    // PAPIERSTREIFEN ERSTELLEN
    // =====================================

    function render() {

        board.innerHTML = "";

        board.classList.toggle(
            "pv-solved",
            solved
        );

        if (solved) {

            const image = document.createElement("img");

            image.src = source;
            image.alt = "Rekonstruiertes Schriftstück";
            image.className = "pv-completed-document";
            image.draggable = false;

            board.appendChild(image);

            status.textContent =
                "✓ Schriftstück erfolgreich rekonstruiert!";

            status.classList.add("pv-success");

        } else {

            status.classList.remove("pv-success");

            order.forEach((piece, index) => {

                const strip =
                    document.createElement("button");

                strip.type = "button";
                strip.className = "pv-strip";
                strip.draggable = true;

                strip.setAttribute(
                    "aria-label",
                    `Papierstreifen an Position ${index + 1}`
                );

                strip.setAttribute(
                    "aria-pressed",
                    selected === index
                );

                strip.style.backgroundImage =
                    `url("${source}")`;

                strip.style.backgroundSize =
                    `${count * 100}% 100%`;

                strip.style.backgroundPosition =
                    `${piece / (count - 1) * 100}% 0%`;

                if (selected === index) {
                    strip.classList.add("pv-selected");
                }

                // Anklicken / Touch

                strip.addEventListener("click", () => {

                    if (selected === index) {

                        selected = null;
                        render();

                    } else if (selected === null) {

                        selected = index;
                        render();

                    } else {

                        swap(selected, index);
                    }
                });

                // Drag-and-drop

                strip.addEventListener("dragstart", event => {

                    dragFrom = index;

                    event.dataTransfer.effectAllowed =
                        "move";

                    event.dataTransfer.setData(
                        "text/plain",
                        String(index)
                    );

                    strip.classList.add("pv-dragging");
                });

                strip.addEventListener("dragover", event => {

                    event.preventDefault();

                    event.dataTransfer.dropEffect = "move";

                    strip.classList.add("pv-drop-target");
                });

                strip.addEventListener("dragleave", () => {

                    strip.classList.remove("pv-drop-target");
                });

                strip.addEventListener("drop", event => {

                    event.preventDefault();

                    if (dragFrom !== null) {
                        swap(dragFrom, index);
                    }

                    dragFrom = null;
                });

                strip.addEventListener("dragend", () => {

                    dragFrom = null;

                    board.querySelectorAll(".pv-strip")
                        .forEach(element => {

                            element.classList.remove(
                                "pv-dragging",
                                "pv-drop-target"
                            );
                        });
                });

                board.appendChild(strip);
            });

            status.textContent = selected === null

                ? `${count} Papierfragmente · Rekonstruktion läuft`

                : "Wählen Sie den Streifen zum Tauschen aus.";
        }

        checkButton.hidden = solved;
        shuffleButton.hidden = solved;
        readButton.hidden = !solved;

        updateZoom();
    }

    // =====================================
    // STREIFEN TAUSCHEN
    // =====================================

    function swap(a, b) {

        [order[a], order[b]] =
            [order[b], order[a]];

        selected = null;

        if (order.every((v, i) => v === i)) {
            solved = true;
        }

        save();
        render();
    }

    // =====================================
    // REKONSTRUKTION ÜBERPRÜFEN
    // =====================================

    function check() {

        if (order.every((v, i) => v === i)) {

            solved = true;
            save();
            render();

        } else {

            status.textContent =
                "Das Schriftstück ist noch nicht " +
                "vollständig rekonstruiert. " +
                "Überprüfen Sie die Anordnung erneut.";
        }
    }

    // =====================================
    // BEDIENELEMENTE
    // =====================================

    app.addEventListener("click", async event => {

        const button = event.target.closest(
            "[data-puzzle-action]"
        );

        if (!button) return;

        switch (button.dataset.puzzleAction) {

            case "check":
                check();
                break;

            case "shuffle":

                if (confirm(
                    "Möchten Sie die Fragmente neu mischen?"
                )) {
                    shuffle();
                    save();
                    render();
                }

                break;

            case "zoom-in":

                zoom = Math.min(2.5, zoom + 0.25);
                updateZoom();
                break;

            case "zoom-out":

                zoom = Math.max(0.75, zoom - 0.25);
                updateZoom();
                break;

            case "zoom-reset":

                zoom = 1;
                updateZoom();
                break;

            case "fullscreen":

                try {

                    if (document.fullscreenElement === app) {
                        await document.exitFullscreen();
                    } else {
                        await app.requestFullscreen();
                    }

                } catch (error) {
                    console.warn("Vollbild nicht verfügbar.");
                }

                break;

            case "read":

                if (!solved) return;

                if (document.fullscreenElement === app) {
                    await document.exitFullscreen();
                }

                renderDocumentViewer(container, {

                    ...evidence,

                    type: "document",

                    pages: [
                        {
                            src: source,
                            label: "Rekonstruiertes Schriftstück"
                        }
                    ]

                });

                break;
        }
    });

    // =====================================
    // BILD LADEN
    // =====================================

    const original = new Image();

    original.onload = () => {

        ratio = original.naturalWidth /
                original.naturalHeight;

        updateZoom();
    };

    original.onerror = () => {

        status.textContent =
            "Die Schriftstückfragmente konnten " +
            "nicht geladen werden.";
    };

    original.src = source;

    // =====================================
    // FENSTERGRÖSSE UND AUFRÄUMEN
    // =====================================

    const resizeObserver = new ResizeObserver(() => {

        if (app.isConnected) {
            updateZoom();
        }
    });

    resizeObserver.observe(viewport);

    const removalObserver = new MutationObserver(() => {

        if (!app.isConnected) {

            resizeObserver.disconnect();
            removalObserver.disconnect();
        }
    });

    removalObserver.observe(container, {
        childList: true
    });

    if (!app.requestFullscreen ||
        !document.fullscreenEnabled) {

        app.querySelector(
            '[data-puzzle-action="fullscreen"]'
        ).hidden = true;
    }

    render();
    save();
}

