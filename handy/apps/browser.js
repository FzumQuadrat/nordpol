registerApp("NordpolNet", function (container) {

    const STORAGE_KEY = "pickolo-browser-active-tab";

    let activeTabId = browserDefaultTab;

    try {
        activeTabId =
            localStorage.getItem(STORAGE_KEY) ||
            browserDefaultTab;
    } catch (error) {}

    const tabs = browserTabs.map(tab => ({
        ...tab,
        history: [
            {
                page: tab.page,
                title: tab.title,
                url: tab.url
            }
        ],
        historyIndex: 0,
        scrollTop: 0
    }));

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function getActiveTab() {
        return tabs.find(tab => tab.id === activeTabId)
            || tabs[tabs.length - 1];
    }

    function getCurrentPage(tab) {
        return tab.history[tab.historyIndex];
    }

    function saveActiveTab() {
        try {
            localStorage.setItem(STORAGE_KEY, activeTabId);
        } catch (error) {}
    }

    function saveScrollPosition() {
        const viewport = container.querySelector(".bn-viewport");

        if (viewport) {
            getActiveTab().scrollTop = viewport.scrollTop;
        }
    }


    // ========================================
    // WEBSEITE ÖFFNEN
    // ========================================

    function renderBrowser() {

        const tab = getActiveTab();
        const current = getCurrentPage(tab);

        container.innerHTML = `
            <div class="bn-app">

                <div class="bn-viewport">
                    <div class="bn-webpage"></div>
                </div>

                <div class="bn-toolbar">

                    <div class="bn-address-bar">
                        <span class="bn-address-lock">🔒</span>

                        <span class="bn-address-text">
                            ${escapeHTML(current.url)}
                        </span>

                        <button
                            class="bn-reload"
                            aria-label="Neu laden"
                        >↻</button>
                    </div>

                    <div class="bn-controls">

                        <button
                            class="bn-control"
                            id="bn-back"
                            aria-label="Zurück"
                            ${tab.historyIndex === 0
                                ? "disabled" : ""}
                        >‹</button>

                        <button
                            class="bn-control"
                            id="bn-forward"
                            aria-label="Vorwärts"
                            ${tab.historyIndex === tab.history.length - 1
                                ? "disabled" : ""}
                        >›</button>

                        <button
                            class="bn-control bn-tab-button"
                            id="bn-tabs"
                            aria-label="Geöffnete Tabs"
                        >
                            <span class="bn-tab-symbol">
                                ${tabs.length}
                            </span>
                        </button>

                    </div>

                </div>

            </div>
        `;

        const webpage =
            container.querySelector(".bn-webpage");

        const renderer =
            browserWebsiteRegistry[tab.website];

        if (renderer) {

            renderer(
                webpage,
                current.page,
                navigateTo
            );

        } else {

            renderPlaceholder(webpage, tab, current);

        }

        container.querySelector(".bn-viewport")
            .scrollTop = tab.scrollTop;

        container.querySelector("#bn-back")
            .addEventListener("click", goBack);

        container.querySelector("#bn-forward")
            .addEventListener("click", goForward);

        container.querySelector("#bn-tabs")
            .addEventListener("click", () => {
                saveScrollPosition();
                renderTabs();
            });

        container.querySelector(".bn-reload")
            .addEventListener("click", () => {
                saveScrollPosition();
                renderBrowser();
            });
    }


    // ========================================
    // NAVIGATION INNERHALB EINER WEBSEITE
    // ========================================

    function navigateTo(page, title, url) {

        const tab = getActiveTab();
        const current = getCurrentPage(tab);

        if (current.page === page) return;

        tab.history = tab.history.slice(
            0,
            tab.historyIndex + 1
        );

        tab.history.push({
            page,
            title: title || tab.title,
            url: url || tab.url
        });

        tab.historyIndex = tab.history.length - 1;
        tab.scrollTop = 0;

        renderBrowser();
    }

    function goBack() {

        const tab = getActiveTab();

        if (tab.historyIndex > 0) {

            tab.historyIndex--;
            tab.scrollTop = 0;

            renderBrowser();
        }
    }

    function goForward() {

        const tab = getActiveTab();

        if (tab.historyIndex < tab.history.length - 1) {

            tab.historyIndex++;
            tab.scrollTop = 0;

            renderBrowser();
        }
    }


    // ========================================
    // TABÜBERSICHT
    // ========================================

    function renderTabs() {

        container.innerHTML = `
            <div class="bn-tabs-view">

                <div class="bn-tabs-header">
                    <h2>${tabs.length} Tabs</h2>

                    <button id="bn-tabs-done">
                        Fertig
                    </button>
                </div>

                <div class="bn-tabs-grid">

                    ${tabs.map(tab => {

                        const current = getCurrentPage(tab);

                        return `
                            <button
                                class="bn-tab-card
                                    ${tab.id === activeTabId
                                        ? "bn-tab-active" : ""}"
                                data-tab="${tab.id}"
                            >

                                <div class="bn-tab-card-header">
                                    <span>${tab.icon}</span>

                                    <span>
                                        ${escapeHTML(current.title)}
                                    </span>
                                </div>

                                <div
                                    class="bn-tab-preview"
                                    data-preview="${tab.id}"
                                ></div>

                            </button>
                        `;

                    }).join("")}

                </div>

            </div>
        `;

        tabs.forEach(tab => {

            const preview = container.querySelector(
                `[data-preview="${tab.id}"]`
            );

            const current = getCurrentPage(tab);

            const renderer =
                browserWebsiteRegistry[tab.website];

            if (renderer) {

                const miniature =
                    document.createElement("div");

                miniature.className = "bn-miniature";
                miniature.inert = true;

                preview.appendChild(miniature);

                renderer(
                    miniature,
                    current.page,
                    () => {}
                );

            } else {

                preview.innerHTML = `
                    <div class="bn-preview-placeholder">
                        <span>${tab.icon}</span>
                        <strong>
                            ${escapeHTML(current.title)}
                        </strong>
                    </div>
                `;
            }

        });

        container.querySelectorAll("[data-tab]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    activeTabId = button.dataset.tab;

                    saveActiveTab();
                    renderBrowser();

                });

            });

        container.querySelector("#bn-tabs-done")
            .addEventListener("click", renderBrowser);

        const activeCard =
            container.querySelector(".bn-tab-active");

        if (activeCard) {
            activeCard.scrollIntoView({
                block: "nearest"
            });
        }
    }


    // ========================================
    // VORLÄUFIGER PLATZHALTER
    // ========================================

    function renderPlaceholder(webpage, tab, current) {

        webpage.innerHTML = `
            <div class="bn-placeholder">

                <div class="bn-placeholder-icon">
                    ${tab.icon}
                </div>

                <h2>${escapeHTML(current.title)}</h2>

                <p>${escapeHTML(current.url)}</p>

                <div class="bn-placeholder-notice">
                    Webseiteninhalt noch nicht verfügbar.
                </div>

            </div>
        `;
    }


    // ========================================
    // START
    // ========================================

    renderBrowser();

});
