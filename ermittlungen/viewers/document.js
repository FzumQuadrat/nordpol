function renderDocumentViewer(container, evidence) {

    // =====================================
    // ZUSTÄNDE
    // =====================================

    let currentPage = 0;
    let zoom = 1;

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;
    let startScrollTop = 0;

    const pages = evidence.pages;

    if (!Array.isArray(pages) || pages.length === 0) {

        container.textContent =
            "Für dieses Asservat sind keine Dokumentseiten verfügbar.";

        return;
    }

    // =====================================
    // GRUNDGERÜST
    // =====================================

    container.innerHTML = `

        <div class="lv-app dv-app">

            <div class="lv-topbar">

                <span class="lv-evidence-label">
                    ${evidence.id} · DOKUMENTENUNTERSUCHUNG
                </span>

                <span class="lv-zoom-value">
                    100 %
                </span>

            </div>

            <div class="lv-viewport dv-viewport">

                <div class="dv-stage">

                    <img class="dv-document"
                         alt="Sichergestelltes Dokument"
                         draggable="false">

                </div>

            </div>

            <div class="lv-status dv-status"></div>

            <div class="dv-pagination"
                 ${pages.length === 1 ? "hidden" : ""}>

                <button class="lv-action-button"
                        data-document-action="previous">
                    ← Vorherige Seite
                </button>

                <span class="dv-page-number"></span>

                <button class="lv-action-button"
                        data-document-action="next">
                    Nächste Seite →
                </button>

            </div>

            <div class="lv-tools dv-tools">

                <button data-document-action="zoom-out"
                        title="Verkleinern"
                        aria-label="Verkleinern">
                    −
                </button>

                <button data-document-action="zoom-reset"
                        title="Ansicht zurücksetzen">
                    100 %
                </button>

                <button data-document-action="zoom-in"
                        title="Vergrößern"
                        aria-label="Vergrößern">
                    +
                </button>

                <button data-document-action="fullscreen"
                        title="Vollbild"
                        aria-label="Vollbild">
                    ⛶
                </button>

            </div>

            <div class="lv-hint">

                Vergrößern Sie das Dokument, um einzelne
                Textstellen und handschriftliche Eintragungen
                genauer zu untersuchen.

            </div>

        </div>

    `;

    const app = container.querySelector(".dv-app");

    const viewport = app.querySelector(".dv-viewport");
    const stage = app.querySelector(".dv-stage");
    const image = app.querySelector(".dv-document");

    const status = app.querySelector(".dv-status");
    const zoomValue = app.querySelector(".lv-zoom-value");

    const pageNumber = app.querySelector(".dv-page-number");

    const previousButton = app.querySelector(
        '[data-document-action="previous"]'
    );

    const nextButton = app.querySelector(
        '[data-document-action="next"]'
    );

    const zoomOutButton = app.querySelector(
        '[data-document-action="zoom-out"]'
    );

    const zoomInButton = app.querySelector(
        '[data-document-action="zoom-in"]'
    );

    const fullscreenButton = app.querySelector(
        '[data-document-action="fullscreen"]'
    );

    if (!app.requestFullscreen ||
        !document.fullscreenEnabled) {

        fullscreenButton.hidden = true;
    }

    // =====================================
    // DOKUMENT ANZEIGEN
    // =====================================

    function renderPage() {

        const page = pages[currentPage];

        image.src = page.src;

        image.alt =
            page.label || evidence.title;

        status.textContent =
            page.label || `Seite ${currentPage + 1}`;

        pageNumber.textContent =
            `${currentPage + 1} / ${pages.length}`;

        previousButton.disabled =
            currentPage === 0;

        nextButton.disabled =
            currentPage === pages.length - 1;

        resetZoom();

    }

    // =====================================
    // ZOOM
    // =====================================

    function updateZoom(preserveCenter = false) {

        if (!image.naturalWidth ||
            !image.naturalHeight) return;

        const oldWidth = viewport.scrollWidth;
        const oldHeight = viewport.scrollHeight;

        const centerX =
            (viewport.scrollLeft + viewport.clientWidth / 2)
            / Math.max(oldWidth, 1);

        const centerY =
            (viewport.scrollTop + viewport.clientHeight / 2)
            / Math.max(oldHeight, 1);

        const availableWidth =
            Math.max(100, viewport.clientWidth - 64);

        const availableHeight =
            Math.max(100, viewport.clientHeight - 64);

        const baseScale = Math.min(

            availableWidth / image.naturalWidth,

            availableHeight / image.naturalHeight,

            1

        );

        const width =
            image.naturalWidth * baseScale * zoom;

        const height =
            image.naturalHeight * baseScale * zoom;

        image.style.width = `${width}px`;
        image.style.height = `${height}px`;

        stage.style.width = `${Math.max(
            viewport.clientWidth,
            width + 64
        )}px`;

        stage.style.height = `${Math.max(
            viewport.clientHeight,
            height + 64
        )}px`;

        zoomValue.textContent =
            `${Math.round(zoom * 100)} %`;

        zoomOutButton.disabled = zoom <= 0.5;
        zoomInButton.disabled = zoom >= 3;

        if (preserveCenter) {

            viewport.scrollLeft =
                centerX * viewport.scrollWidth -
                viewport.clientWidth / 2;

            viewport.scrollTop =
                centerY * viewport.scrollHeight -
                viewport.clientHeight / 2;

        } else {

            viewport.scrollLeft =
                (viewport.scrollWidth -
                 viewport.clientWidth) / 2;

            viewport.scrollTop =
                (viewport.scrollHeight -
                 viewport.clientHeight) / 2;

        }

    }

    function changeZoom(amount) {

        zoom = Math.max(
            0.5,
            Math.min(3, zoom + amount)
        );

        updateZoom(true);

    }

    function resetZoom() {

        zoom = 1;

        updateZoom();

    }

    image.addEventListener("load", () => {

        updateZoom();

    });

    image.addEventListener("error", () => {

        status.textContent =
            "Das Dokument konnte nicht geladen werden.";

    });

    // =====================================
    // DOKUMENT VERSCHIEBEN
    // =====================================

    viewport.addEventListener("pointerdown", event => {

        if (event.pointerType !== "mouse" ||
            event.button !== 0) return;

        if (
            viewport.scrollWidth <= viewport.clientWidth &&
            viewport.scrollHeight <= viewport.clientHeight
        ) return;

        dragging = true;

        startX = event.clientX;
        startY = event.clientY;

        startScrollLeft = viewport.scrollLeft;
        startScrollTop = viewport.scrollTop;

        viewport.classList.add("dv-dragging");

        viewport.setPointerCapture(event.pointerId);

        event.preventDefault();

    });

    viewport.addEventListener("pointermove", event => {

        if (!dragging) return;

        viewport.scrollLeft =
            startScrollLeft - (event.clientX - startX);

        viewport.scrollTop =
            startScrollTop - (event.clientY - startY);

    });

    function stopDragging() {

        dragging = false;

        viewport.classList.remove("dv-dragging");

    }

    viewport.addEventListener("pointerup", stopDragging);

    viewport.addEventListener("pointercancel", stopDragging);

    viewport.addEventListener(
        "lostpointercapture",
        stopDragging
    );

    // =====================================
    // VOLLBILD
    // =====================================

    async function toggleFullscreen() {

        try {

            if (document.fullscreenElement === app) {

                await document.exitFullscreen();

            } else {

                await app.requestFullscreen();

            }

        } catch (error) {

            console.warn(
                "Vollbild nicht verfügbar:",
                error
            );

        }

    }

    // =====================================
    // BEDIENELEMENTE
    // =====================================

    app.addEventListener("click", event => {

        const button = event.target.closest(
            "[data-document-action]"
        );

        if (!button) return;

        switch (button.dataset.documentAction) {

            case "zoom-in":

                changeZoom(0.25);

                break;

            case "zoom-out":

                changeZoom(-0.25);

                break;

            case "zoom-reset":

                resetZoom();

                break;

            case "previous":

                if (currentPage > 0) {

                    currentPage--;

                    renderPage();

                }

                break;

            case "next":

                if (currentPage < pages.length - 1) {

                    currentPage++;

                    renderPage();

                }

                break;

            case "fullscreen":

                toggleFullscreen();

                break;

        }

    });

    // =====================================
    // FENSTERGRÖSSE ÜBERWACHEN
    // =====================================

    const resizeObserver = new ResizeObserver(() => {

        if (app.isConnected) {

            updateZoom();

        }

    });

    resizeObserver.observe(viewport);

    // =====================================
    // AUFRÄUMEN BEIM VERLASSEN
    // =====================================

    const removalObserver = new MutationObserver(() => {

        if (!app.isConnected) {

            resizeObserver.disconnect();

            removalObserver.disconnect();

        }

    });

    removalObserver.observe(container, {

        childList: true

    });

    // =====================================
    // INITIALISIERUNG
    // =====================================

    renderPage();

}
