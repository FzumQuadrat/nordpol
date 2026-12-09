
registerApp("Notizen", function (content) {

    let currentFolder = "all";
    let currentView = "list";
    let searchQuery = "";
    let returnView = "list";

    const monthNames = [
        "Januar", "Februar", "März", "April",
        "Mai", "Juni", "Juli", "August",
        "September", "Oktober", "November", "Dezember"
    ];

    content.innerHTML = `<div class="nt-app"></div>`;

    const app = content.querySelector(".nt-app");


    /* ================================================
       HILFSFUNKTIONEN
       ================================================ */

    function escapeHTML(value) {

        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function formatShortDate(date) {

        const [year, month, day] = date.split("-");

        return `${day}.${month}.${year.slice(2)}`;
    }

    function formatLongDate(date) {

        const [year, month, day] =
            date.split("-").map(Number);

        return `${day}. ${monthNames[month - 1]} ${year}`;
    }

    function getFolderName(folder) {

        return folder === "all"
            ? "Alle Notizen"
            : noteFolders[folder];
    }

    function getPreview(note) {

        return note.body
            .replace(/\*\*/g, "")
            .replace(/~~/g, "")
            .replace(/- \[[ x]\] /gi, "")
            .replace(/\n+/g, " ")
            .trim()
            .slice(0, 100);
    }

    function formatInlineText(text) {

        return escapeHTML(text)
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/~~(.+?)~~/g, "<s>$1</s>");
    }

    function renderNoteBody(body) {

        return body.split("\n").map(line => {

            const checklist = line.match(
                /^- \[([ xX])\]\s+(.*)$/
            );

            if (checklist) {

                const checked =
                    checklist[1].toLowerCase() === "x";

                return `
                    <div class="nt-checklist-row">

                        <span class="nt-checkmark
                            ${checked ? "nt-checked" : ""}"
                            role="img"
                            aria-label="${checked
                                ? "Abgehakt"
                                : "Nicht abgehakt"}">

                            ${checked ? "✓" : ""}

                        </span>

                        <span>
                            ${formatInlineText(checklist[2])}
                        </span>

                    </div>
                `;
            }

            if (!line.trim()) {
                return `<div class="nt-paragraph-space"></div>`;
            }

            return `
                <div class="nt-paragraph">
                    ${formatInlineText(line)}
                </div>
            `;

        }).join("");
    }

    function folderIcon(deleted = false) {

        if (deleted) {
            return `
                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.7">

                    <path d="M4 6h16M9 6V3h6v3
                             M6 6l1 15h10l1-15
                             M10 10v7M14 10v7"/>

                </svg>
            `;
        }

        return `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.7">

                <path d="M3 5h7l2 3h9v12H3z"
                      stroke-linejoin="round"/>

            </svg>
        `;
    }

    function searchIcon() {

        return `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="2">

                <circle cx="10.5" cy="10.5" r="6.5"/>
                <path d="M16 16l5 5"/>

            </svg>
        `;
    }


    /* ================================================
       ORDNERÜBERSICHT
       ================================================ */

    function renderFolders() {

        currentView = "folders";

        const folders = [
            ["all", "Alle Notizen"],
            ...Object.entries(noteFolders)
        ];

        app.innerHTML = `

            <div class="nt-page-heading">
                <h2>Ordner</h2>
            </div>

            <div class="nt-folder-scroll">

                <div class="nt-section-label">
                    Auf meinem iPhone
                </div>

                <div class="nt-folder-list">

                    ${folders.map(([id, name]) => {

                        const count =
                            getPickoloNotes(id).length;

                        return `
                            <button class="nt-folder-row"
                                    data-folder="${id}">

                                <span class="nt-folder-icon">
                                    ${folderIcon(id === "geloescht")}
                                </span>

                                <span class="nt-folder-name">
                                    ${escapeHTML(name)}
                                </span>

                                <span class="nt-folder-count">
                                    ${count}
                                </span>

                                <span class="nt-chevron">›</span>

                            </button>
                        `;

                    }).join("")}

                </div>

            </div>
        `;
    }


    /* ================================================
       NOTIZENLISTE
       ================================================ */

    function renderNoteRow(note, showFolder = false) {

        return `
            <button class="nt-note-row"
                    data-note-id="${note.id}">

                <span class="nt-note-title">
                    ${escapeHTML(note.title)}
                </span>

                <span class="nt-note-preview-line">

                    <span class="nt-note-date">
                        ${formatShortDate(note.date)}
                    </span>

                    <span class="nt-note-preview">
                        ${escapeHTML(getPreview(note))}
                    </span>

                </span>

                ${showFolder ? `
                    <span class="nt-note-folder">
                        ${escapeHTML(noteFolders[note.folder])}
                    </span>
                ` : ""}

            </button>
        `;
    }

    function renderNoteGroups(notes) {

        if (!notes.length) {

            return `
                <div class="nt-empty">
                    Keine Notizen vorhanden.
                </div>
            `;
        }

        const pinned = notes.filter(note => note.pinned);
        const regular = notes.filter(note => !note.pinned);

        let html = "";

        if (pinned.length) {

            html += `
                <div class="nt-section-label">
                    📌 Angepinnt
                </div>

                <div class="nt-note-group">
                    ${pinned.map(note =>
                        renderNoteRow(note)
                    ).join("")}
                </div>
            `;
        }

        const groups = new Map();

        regular.forEach(note => {

            const key = note.date.slice(0, 7);

            if (!groups.has(key)) {
                groups.set(key, []);
            }

            groups.get(key).push(note);
        });

        groups.forEach((items, key) => {

            const [year, month] =
                key.split("-").map(Number);

            html += `
                <div class="nt-section-label">
                    ${monthNames[month - 1]} ${year}
                </div>

                <div class="nt-note-group">
                    ${items.map(note =>
                        renderNoteRow(note)
                    ).join("")}
                </div>
            `;
        });

        return html;
    }

    function renderList() {

        currentView = "list";

        const notes = getPickoloNotes(currentFolder);

        app.innerHTML = `

            <div class="nt-toolbar">

                <button data-action="folders">
                    ‹ Ordner
                </button>

            </div>

            <div class="nt-page-heading">

                <h2>
                    ${escapeHTML(
                        currentFolder === "all"
                            ? "Notizen"
                            : getFolderName(currentFolder)
                    )}
                </h2>

            </div>

            <button class="nt-search-trigger"
                    data-action="search">

                ${searchIcon()}

                <span>Suchen</span>

            </button>

            ${currentFolder === "geloescht" ? `
                <div class="nt-deleted-hint">
                    Wiederhergestellte gelöschte Notizen.
                    Nur lesender Zugriff.
                </div>
            ` : ""}

            <div class="nt-list-scroll">
                ${renderNoteGroups(notes)}
            </div>

            <div class="nt-footer">
                ${notes.length}
                ${notes.length === 1 ? "Notiz" : "Notizen"}
            </div>
        `;
    }


    /* ================================================
       NOTIZDETAILS
       ================================================ */

    function renderDetails(note) {

        if (!note) return;

        returnView = currentView;
        currentView = "details";

        app.innerHTML = `

            <div class="nt-toolbar">

                <button data-action="back-from-note">
                    ‹ ${returnView === "search"
                        ? "Suche"
                        : "Notizen"}
                </button>

                ${note.pinned ? `
                    <span class="nt-pin-indicator">
                        📌
                    </span>
                ` : ""}

            </div>

            <div class="nt-detail-scroll">

                <div class="nt-detail-date">
                    ${formatLongDate(note.date)},
                    ${escapeHTML(note.time)}
                </div>

                <h2 class="nt-detail-title">
                    ${escapeHTML(note.title)}
                </h2>

                <div class="nt-detail-body">
                    ${renderNoteBody(note.body)}
                </div>

            </div>
        `;
    }


    /* ================================================
       SUCHE
       ================================================ */

    function renderSearch() {

        currentView = "search";

        app.innerHTML = `

            <div class="nt-toolbar">

                <button data-action="list">
                    ‹ Notizen
                </button>

            </div>

            <div class="nt-page-heading">
                <h2>Suchen</h2>
            </div>

            <div class="nt-search-box">

                ${searchIcon()}

                <input type="search"
                       class="nt-search-input"
                       placeholder="Alle Notizen durchsuchen"
                       aria-label="Notizen durchsuchen"
                       autocomplete="off">

            </div>

            <div class="nt-search-results"></div>
        `;

        const input =
            app.querySelector(".nt-search-input");

        input.value = searchQuery;

        input.addEventListener("input", () => {

            searchQuery = input.value;

            updateSearchResults();
        });

        updateSearchResults();

        input.focus();
    }

    function updateSearchResults() {

        const container =
            app.querySelector(".nt-search-results");

        if (!container) return;

        if (!searchQuery.trim()) {

            container.innerHTML = `
                <div class="nt-empty">
                    Suche nach Titeln oder Textinhalten.
                </div>
            `;

            return;
        }

        const results =
            searchPickoloNotes(searchQuery);

        container.innerHTML = `

            <div class="nt-section-label">

                ${results.length}

                ${results.length === 1
                    ? "Ergebnis"
                    : "Ergebnisse"}

            </div>

            ${results.length ? `

                <div class="nt-note-group">

                    ${results.map(note =>
                        renderNoteRow(note, true)
                    ).join("")}

                </div>

            ` : `

                <div class="nt-empty">
                    Keine passenden Notizen gefunden.
                </div>

            `}
        `;
    }


    /* ================================================
       KLICKSTEUERUNG
       ================================================ */

    app.addEventListener("click", event => {

        const folderButton =
            event.target.closest("[data-folder]");

        if (folderButton) {

            currentFolder = folderButton.dataset.folder;

            renderList();

            return;
        }

        const noteButton =
            event.target.closest("[data-note-id]");

        if (noteButton) {

            const note = pickoloNotes.find(
                item => item.id === noteButton.dataset.noteId
            );

            renderDetails(note);

            return;
        }

        const actionButton =
            event.target.closest("[data-action]");

        if (!actionButton) return;

        switch (actionButton.dataset.action) {

            case "folders":
                renderFolders();
                break;

            case "list":
                renderList();
                break;

            case "search":
                searchQuery = "";
                renderSearch();
                break;

            case "back-from-note":

                if (returnView === "search") {
                    renderSearch();
                } else {
                    renderList();
                }

                break;
        }
    });


    /* ================================================
       APP STARTEN
       ================================================ */

    renderList();

});
