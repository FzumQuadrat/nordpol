
function renderLetterViewer(container, evidence) {

    // =====================================
    // ZUSTÄNDE
    // =====================================

    let state = "envelope-front";
    let zoom = 1;
    let busy = false;

    let currentPage = 0;

    const isMultiPage =
        Array.isArray(evidence.pages) &&
        evidence.pages.length > 0;

    const assets = evidence.assets;

    const labels = {
        "envelope-front": "Briefumschlag – Vorderseite",
        "envelope-back": "Briefumschlag – Rückseite",
        "envelope-open": "Geöffneter Briefumschlag",
        "letter-folded": "Zusammengefalteter Brief",
        "letter-front": "Brief – Vorderseite",
        "letter-back": "Brief – Rückseite"
    };


    // =====================================
    // GRAFIKEN VORLADEN
    // =====================================

    Object.values(assets).forEach(src => {

        const image = new Image();
        image.src = src;

    });


    // =====================================
    // GRUNDGERÜST
    // =====================================

    container.innerHTML = `

        <div class="lv-app">

            <div class="lv-topbar">

                <span class="lv-evidence-label">
                    ${evidence.id} · DOKUMENTENUNTERSUCHUNG
                </span>

                <span class="lv-zoom-value">
                    100 %
                </span>

            </div>

            <div class="lv-viewport">

                <div class="lv-stage">

                    <div class="lv-object"></div>

                </div>

            </div>

            <div class="lv-status"></div>

            <div class="lv-actions"></div>

            <div class="lv-tools">

                <button data-tool="zoom-out"
                        title="Verkleinern"
                        aria-label="Verkleinern">
                    −
                </button>

                <button data-tool="zoom-reset"
                        title="Originalgröße">
                    100 %
                </button>

                <button data-tool="zoom-in"
                        title="Vergrößern"
                        aria-label="Vergrößern">
                    +
                </button>

                <button data-tool="reset"
                        title="Untersuchung zurücksetzen">
                    ↺
                </button>

            </div>

            <div class="lv-hint"></div>

        </div>

    `;


    const app = container.querySelector(".lv-app");

    if (
        evidence.id.startsWith("A-014-") ||
        evidence.sender === "Dillbert Dillgurke"
    ) {
    app.classList.add("lv-dillbert");
    }

    const object = app.querySelector(".lv-object");
    const stage = app.querySelector(".lv-stage");
    const viewport = app.querySelector(".lv-viewport");

    const status = app.querySelector(".lv-status");
    const actions = app.querySelector(".lv-actions");
    const hint = app.querySelector(".lv-hint");

    const zoomValue = app.querySelector(".lv-zoom-value");


    // =====================================
    // BILDER ERSTELLEN
    // =====================================

    function createImage(src, alt) {

        return `
            <img
                class="lv-evidence-image"
                src="${src}"
                alt="${alt}"
                draggable="false"
            >
        `;

    }


    // =====================================
    // BRIEFPAPIER MIT HANDSCHRIFT
    // =====================================

    function createLetter(side) {

        const text = isMultiPage
            ? evidence.pages[currentPage]
            : side === "front"
                ? evidence.front
                : evidence.back;

        return `

            <div class="lv-paper"
                 style="background-image: url('${assets.letterPaper}')">

                <div class="lv-paper-text">

                    ${text}

                </div>

            </div>

        `;

    }


    // =====================================
    // AKTUELLEN ZUSTAND DARSTELLEN
    // =====================================

    function render() {

        object.dataset.state = state;

        switch (state) {

            case "envelope-front":

                object.innerHTML = createImage(
                    assets.envelopeFront,
                    "Vorderseite des Briefumschlags"
                );

                break;


            case "envelope-back":

                object.innerHTML = createImage(
                    assets.envelopeBack,
                    "Rückseite des Briefumschlags"
                );

                break;


            case "envelope-open":

                object.innerHTML = createImage(
                    assets.envelopeOpen,
                    "Geöffneter Briefumschlag"
                );

                break;


            case "letter-folded":

                object.innerHTML = createImage(
                    assets.letterFolded,
                    "Zusammengefalteter Brief"
                );

                break;


            case "letter-front":

                object.innerHTML = createLetter("front");

                break;


            case "letter-back":

                object.innerHTML = createLetter("back");

                break;

        }

       if (
            isMultiPage &&
            (state === "letter-front" || state === "letter-back")
        ) {
            status.textContent =
            `Brief – Seite ${currentPage + 1} von ${evidence.pages.length}`;
        } else {
            status.textContent = labels[state];
        }

        renderActions();
        updateZoom();

    }


    // =====================================
    // AKTIONSBUTTONS
    // =====================================

    function renderActions() {

        let buttons = [];

        switch (state) {

            case "envelope-front":

                buttons = [
                    ["flip", "↻ Umschlag wenden"]
                ];

                hint.textContent =
                    "Untersuchen Sie Absender, Empfänger und Briefmarke.";

                break;


            case "envelope-back":

                buttons = [
                    ["flip", "↻ Umschlag wenden"],
                    ["open", "Umschlag öffnen"]
                ];

                hint.textContent =
                    "Der Briefumschlag kann nun geöffnet werden.";

                break;


            case "envelope-open":

                buttons = [
                    ["extract", "Brief herausziehen"],
                    ["close", "Umschlag schließen"]
                ];

                hint.textContent =
                    "Im Umschlag befindet sich ein gefaltetes Schriftstück.";

                break;


            case "letter-folded":

                buttons = [
                    ["unfold", "Brief entfalten"],
                    ["insert", "Brief zurückstecken"]
                ];

                hint.textContent =
                    "Entfalten Sie das Schriftstück, um den Inhalt zu untersuchen.";

                break;


            case "letter-front":
case "letter-back":

    if (isMultiPage) {

        if (currentPage > 0) {
            buttons.push([
                "previous-page",
                "← Vorherige Seite"
            ]);
        }

        if (currentPage < evidence.pages.length - 1) {
            buttons.push([
                "next-page",
                "Nächste Seite →"
            ]);
        }

        buttons.push([
            "fold",
            "Brief zusammenfalten"
        ]);

        hint.textContent =
            "Untersuchen Sie sämtliche Seiten des Schreibens.";

    } else {

        buttons = [
            ["flip", "↻ Brief wenden"],
            ["fold", "Brief zusammenfalten"]
        ];

        hint.textContent = state === "letter-front"
            ? "Beachten Sie auch die Rückseite des Schriftstücks."
            : "Untersuchen Sie den vollständigen Inhalt des Briefes.";

    }

    break;
        }

        actions.innerHTML = buttons.map(
            ([action, label]) => `

                <button
                    type="button"
                    data-action="${action}"
                    class="lv-action-button">

                    ${label}

                </button>

            `
        ).join("");

    }


    // =====================================
    // ANIMATIONEN
    // =====================================

    async function transition(nextState, animation) {

        if (busy) return;

        busy = true;

        app.querySelectorAll("button").forEach(button => {
            button.disabled = true;
        });

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let outgoing;
        let incoming;

        switch (animation) {

            case "flip":

                outgoing = [
                    { transform: "rotateY(0deg)" },
                    { transform: "rotateY(90deg)" }
                ];

                incoming = [
                    { transform: "rotateY(-90deg)" },
                    { transform: "rotateY(0deg)" }
                ];

                break;


            case "extract":

                outgoing = [
                    { transform: "translateY(0)", opacity: 1 },
                    { transform: "translateY(35px)", opacity: 0 }
                ];

                incoming = [
                    { transform: "translateY(80px)", opacity: 0 },
                    { transform: "translateY(0)", opacity: 1 }
                ];

                break;


            case "unfold":

                outgoing = [
                    { transform: "scaleY(1)", opacity: 1 },
                    { transform: "scaleY(.5)", opacity: 0 }
                ];

                incoming = [
                    { transform: "scaleY(.35)", opacity: 0 },
                    { transform: "scaleY(1)", opacity: 1 }
                ];

                break;


            case "fold":

                outgoing = [
                    { transform: "scaleY(1)", opacity: 1 },
                    { transform: "scaleY(.35)", opacity: 0 }
                ];

                incoming = [
                    { transform: "scaleY(.5)", opacity: 0 },
                    { transform: "scaleY(1)", opacity: 1 }
                ];

                break;


            default:

                outgoing = [
                    { opacity: 1 },
                    { opacity: 0 }
                ];

                incoming = [
                    { opacity: 0 },
                    { opacity: 1 }
                ];

        }

        try {

            if (!reducedMotion) {

                await object.animate(outgoing, {
                    duration: 230,
                    easing: "ease-in",
                    fill: "none"
                }).finished;

            }

            if (!app.isConnected) return;

            state = nextState;
            zoom = 1;

            render();

            app.querySelectorAll("button").forEach(button => {
                button.disabled = true;
            });

            viewport.scrollTop = 0;
            viewport.scrollLeft = 0;

            if (!reducedMotion) {

                await object.animate(incoming, {
                    duration: 320,
                    easing: "ease-out",
                    fill: "none"
                }).finished;

            }

        } finally {

            busy = false;

            app.querySelectorAll("button").forEach(button => {
                button.disabled = false;
            });

        }

    }


    // =====================================
    // AKTIONEN AUSFÜHREN
    // =====================================

    function handleAction(action) {

        if (busy) return;

        switch (action) {
            case "next-page":

    if (
        isMultiPage &&
        currentPage < evidence.pages.length - 1
    ) {
        currentPage++;
        transition("letter-front", "flip");
    }

    break;


case "previous-page":

    if (isMultiPage && currentPage > 0) {
        currentPage--;
        transition("letter-front", "flip");
    }

    break;
                
            case "flip":

                const opposite = {
                    "envelope-front": "envelope-back",
                    "envelope-back": "envelope-front",
                    "letter-front": "letter-back",
                    "letter-back": "letter-front"
                };

                if (opposite[state]) {

                    transition(
                        opposite[state],
                        "flip"
                    );

                }

                break;


            case "open":

                transition("envelope-open", "open");

                break;


            case "close":

                transition("envelope-back", "close");

                break;


            case "extract":

                transition("letter-folded", "extract");

                break;


            case "insert":

                transition("envelope-open", "extract");

                break;


            case "unfold":

    currentPage = 0;

    transition("letter-front", "unfold");

    break;


            case "fold":

                transition("letter-folded", "fold");

                break;

        }

    }


    // =====================================
    // ZOOM
    // =====================================

    function updateZoom() {

    stage.style.width = "100%";

    object.style.zoom = zoom;

    zoomValue.textContent =
        `${Math.round(zoom * 100)} %`;

}

    function changeZoom(amount) {

        zoom = Math.max(
            1,
            Math.min(3, zoom + amount)
        );

        updateZoom();

    }


    // =====================================
    // EVENT LISTENER
    // =====================================

    app.addEventListener("click", event => {

        const actionButton =
            event.target.closest("[data-action]");

        const toolButton =
            event.target.closest("[data-tool]");

        if (busy) return;

        if (actionButton) {

            handleAction(
                actionButton.dataset.action
            );

        }

        if (toolButton) {

            switch (toolButton.dataset.tool) {

                case "zoom-in":

                    changeZoom(0.25);

                    break;


                case "zoom-out":

                    changeZoom(-0.25);

                    break;


                case "zoom-reset":

                    zoom = 1;
                    updateZoom();

                    viewport.scrollTop = 0;
                    viewport.scrollLeft = 0;

                    break;


                case "reset":

    currentPage = 0;

    transition(
        "envelope-front",
        "reset"
    );

    break;

            }

        }

    });


    // =====================================
    // INITIALISIERUNG
    // =====================================

    render();

}

