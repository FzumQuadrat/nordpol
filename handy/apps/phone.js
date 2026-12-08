registerApp("Telefon", function (content) {

    let activeTab = "recents";
    let activeFilter = "all";
    let dialNumber = "";
    let searchQuery = "";

    const sortedCalls = [...phoneCalls].sort((a, b) => {
        const getTimestamp = call =>
            call.date.split(".").reverse().join("") + call.time;

        return getTimestamp(b).localeCompare(getTimestamp(a));
    });

    function formatDuration(seconds) {

        if (!seconds) return "Keine Antwort";

        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        return [
            hours ? hours + " Std." : "",
            minutes ? minutes + " Min." : "",
            secs ? secs + " Sek." : ""
        ].filter(Boolean).join(" ");
    }

    function getCallType(call) {

        if (call.type === "miss") return "Verpasst";

        if (call.type === "out") {
            return call.duration
                ? "Ausgehend"
                : "Ausgehend · Keine Antwort";
        }

        return "Eingehend";
    }

    function getCallIcon(call) {
        if (call.type === "miss") return "↙";
        if (call.type === "out") return "↗";
        return "↙";
    }

    function avatar(contact) {

        if (contact.avatar) {
            return `
                <div class="ph-avatar">
                    <img src="${contact.avatar}" alt="">
                </div>
            `;
        }

        return `
            <div class="ph-avatar">
                ${contact.emoji || "?"}
            </div>
        `;
    }

    function render() {

        content.innerHTML = `
            <div class="ph-app">
                <div class="ph-main"></div>

                <nav class="ph-nav">
                    ${navButton("favorites", "☆", "Favoriten")}
                    ${navButton("recents", "◷", "Anrufliste")}
                    ${navButton("contacts", "♙", "Kontakte")}
                    ${navButton("keypad", "⠿", "Ziffernblock")}
                    ${navButton("voicemail", "☏", "Mailbox")}
                </nav>
            </div>
        `;

        content.querySelectorAll("[data-tab]").forEach(button => {
            button.addEventListener("click", () => {
                activeTab = button.dataset.tab;
                render();
            });
        });

        const main = content.querySelector(".ph-main");

        switch (activeTab) {
            case "recents":
                renderRecents(main);
                break;
            case "contacts":
                renderContacts(main);
                break;
            case "keypad":
                renderKeypad(main);
                break;
            case "favorites":
                renderFavorites(main);
                break;
            case "voicemail":
                renderVoicemail(main);
                break;
        }
    }

    function navButton(tab, icon, label) {

        return `
            <button
                class="ph-nav-button ${activeTab === tab ? "active" : ""}"
                data-tab="${tab}"
            >
                <span class="ph-nav-icon">${icon}</span>
                <span>${label}</span>
            </button>
        `;
    }

    // ANRUFLISTE

    function renderRecents(main) {

        main.innerHTML = `
            <div class="ph-heading">Anrufliste</div>

            <div class="ph-filter">
                <button data-filter="all"
                    class="${activeFilter === "all" ? "active" : ""}">
                    Alle
                </button>

                <button data-filter="miss"
                    class="${activeFilter === "miss" ? "active" : ""}">
                    Verpasst
                </button>
            </div>

            <input
                class="ph-search"
                type="search"
                placeholder="Suchen"
            >

            <div class="ph-call-list"></div>
        `;

        const search = main.querySelector(".ph-search");
        search.value = searchQuery;

        search.addEventListener("input", () => {
            searchQuery = search.value;
            renderCallList(main);
        });

        main.querySelectorAll("[data-filter]").forEach(button => {
            button.addEventListener("click", () => {

                activeFilter = button.dataset.filter;

                main.querySelectorAll("[data-filter]").forEach(b => {
                    b.classList.toggle(
                        "active",
                        b.dataset.filter === activeFilter
                    );
                });

                renderCallList(main);
            });
        });

        renderCallList(main);
    }

    function renderCallList(main) {

        const list = main.querySelector(".ph-call-list");
        const query = searchQuery.toLowerCase().trim();

        const filtered = sortedCalls.filter(call => {

            const contact = phoneContacts[call.contact];

            const matchesFilter =
                activeFilter === "all" || call.type === "miss";

            const matchesSearch =
                contact.name.toLowerCase().includes(query) ||
                contact.number.includes(query) ||
                call.date.includes(query);

            return matchesFilter && matchesSearch;
        });

        list.innerHTML = "";

        let lastDate = "";

        filtered.forEach(call => {

            const contact = phoneContacts[call.contact];

            if (call.date !== lastDate) {

                const dateHeading = document.createElement("div");
                dateHeading.className = "ph-date";
                dateHeading.textContent = call.date;

                list.appendChild(dateHeading);
                lastDate = call.date;
            }

            const row = document.createElement("div");
            row.className = "ph-call-row";

            row.innerHTML = `
                ${avatar(contact)}

                <div class="ph-call-text">
                    <div class="ph-call-name
                        ${call.type === "miss" ? "missed" : ""}">
                        ${contact.name}
                    </div>

                    <div class="ph-call-type">
                        ${getCallIcon(call)} ${getCallType(call)}
                    </div>
                </div>

                <div class="ph-call-time">${call.time}</div>

                <button class="ph-info" aria-label="Anrufdetails">
                    ⓘ
                </button>
            `;

            row.addEventListener("click", () => {
                renderCallDetails(call);
            });

            list.appendChild(row);
        });

        if (!filtered.length) {
            list.innerHTML = `
                <div class="ph-empty">
                    Keine Anrufe gefunden.
                </div>
            `;
        }
    }

    // ANRUFDETAILS

    function renderCallDetails(call) {

        const contact = phoneContacts[call.contact];
        const main = content.querySelector(".ph-main");

        main.innerHTML = `
            <button class="ph-back">‹ Anrufliste</button>

            <div class="ph-profile">
                ${avatar(contact)}
                <div class="ph-profile-name">${contact.name}</div>
                <div class="ph-profile-number">${contact.number}</div>
                ${contact.unknown
                    ? '<div class="ph-unknown">Nicht gespeicherter Kontakt</div>'
                    : ""}
            </div>

            <div class="ph-actions">
                <button class="ph-action-call">
                    <span>☎</span>
                    Anrufen
                </button>
            </div>

            <div class="ph-section">
                <div class="ph-section-title">Anrufdetails</div>

                <div class="ph-detail-row">
                    <span>Datum</span>
                    <strong>${call.date}</strong>
                </div>

                <div class="ph-detail-row">
                    <span>Uhrzeit</span>
                    <strong>${call.time}</strong>
                </div>

                <div class="ph-detail-row">
                    <span>Typ</span>
                    <strong>${getCallType(call)}</strong>
                </div>

                <div class="ph-detail-row">
                    <span>Dauer</span>
                    <strong>
                        ${call.type === "miss"
                            ? "–"
                            : formatDuration(call.duration)}
                    </strong>
                </div>
            </div>

            <div class="ph-section">
                <div class="ph-section-title">
                    Weitere Anrufe
                </div>

                <div class="ph-history"></div>
            </div>
        `;

        main.querySelector(".ph-back")
            .addEventListener("click", render);

        main.querySelector(".ph-action-call")
            .addEventListener("click", showBlockedNotice);

        const history = main.querySelector(".ph-history");

        sortedCalls
            .filter(other => other.contact === call.contact)
            .forEach(other => {

                const row = document.createElement("div");
                row.className = "ph-history-row";

                row.innerHTML = `
                    <div>
                        <strong class="${other.type === "miss"
                            ? "missed" : ""}">
                            ${getCallIcon(other)} ${getCallType(other)}
                        </strong>
                        <div class="ph-call-type">
                            ${other.date} · ${other.time}
                        </div>
                    </div>

                    <span>
                        ${other.duration
                            ? formatDuration(other.duration)
                            : "–"}
                    </span>
                `;

                row.addEventListener("click", () => {
                    renderCallDetails(other);
                });

                history.appendChild(row);
            });

        main.scrollTop = 0;
    }

    // KONTAKTE

    function renderContacts(main) {

        main.innerHTML = `
            <div class="ph-heading">Kontakte</div>
            <input class="ph-search" placeholder="Suchen">
            <div class="ph-contact-list"></div>
        `;

        const contacts = Object.entries(phoneContacts)
            .filter(([id, contact]) => !contact.unknown)
            .sort((a, b) => a[1].name.localeCompare(b[1].name, "de"));

        const list = main.querySelector(".ph-contact-list");

        function updateContacts(query = "") {

            list.innerHTML = "";

            contacts
                .filter(([id, contact]) =>
                    contact.name.toLowerCase().includes(query) ||
                    contact.number.includes(query)
                )
                .forEach(([id, contact]) => {

                    const row = document.createElement("div");
                    row.className = "ph-contact-row";

                    row.innerHTML = `
                        ${avatar(contact)}
                        <div class="ph-call-text">
                            <div class="ph-call-name">${contact.name}</div>
                            <div class="ph-call-type">${contact.number}</div>
                        </div>
                        <span class="ph-chevron">›</span>
                    `;

                    row.addEventListener("click", () => {
                        renderContactDetails(id);
                    });

                    list.appendChild(row);
                });
        }

        main.querySelector(".ph-search")
            .addEventListener("input", event => {
                updateContacts(event.target.value.toLowerCase());
            });

        updateContacts();
    }

    function renderContactDetails(id) {

        const contact = phoneContacts[id];
        const main = content.querySelector(".ph-main");

        main.innerHTML = `
            <button class="ph-back">‹ Zurück</button>

            <div class="ph-profile">
                ${avatar(contact)}
                <div class="ph-profile-name">${contact.name}</div>
                <div class="ph-profile-number">${contact.number}</div>
            </div>

            <div class="ph-actions">
                <button class="ph-action-call">
                    <span>☎</span>
                    Anrufen
                </button>
            </div>

            <div class="ph-section">
                <div class="ph-section-title">Telefon</div>
                <div class="ph-detail-row">
                    <span>Mobil</span>
                    <strong>${contact.number}</strong>
                </div>
            </div>

            <button class="ph-show-history">
                Anrufhistorie anzeigen
            </button>
        `;

        main.querySelector(".ph-back")
            .addEventListener("click", render);

        main.querySelector(".ph-action-call")
            .addEventListener("click", showBlockedNotice);

        main.querySelector(".ph-show-history")
            .addEventListener("click", () => {

                activeTab = "recents";
                activeFilter = "all";
                searchQuery = contact.name;

                render();
            });
    }

    // FAVORITEN

    function renderFavorites(main) {

        main.innerHTML = `
            <div class="ph-heading">Favoriten</div>
            <div class="ph-contact-list"></div>
        `;

        const list = main.querySelector(".ph-contact-list");

        [
            "weihnachtsmann",
            "bert",
            "kundenservice",
            "notfall"
        ].forEach(id => {

            const contact = phoneContacts[id];
            const row = document.createElement("div");

            row.className = "ph-contact-row";

            row.innerHTML = `
                ${avatar(contact)}
                <div class="ph-call-text">
                    <div class="ph-call-name">${contact.name}</div>
                    <div class="ph-call-type">Mobil</div>
                </div>
                <span class="ph-chevron">›</span>
            `;

            row.addEventListener("click", () => {
                renderContactDetails(id);
            });

            list.appendChild(row);
        });
    }

    // ZIFFERNBLOCK

    function renderKeypad(main) {

        const keys = [
            ["1", ""], ["2", "ABC"], ["3", "DEF"],
            ["4", "GHI"], ["5", "JKL"], ["6", "MNO"],
            ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
            ["*", ""], ["0", "+"], ["#", ""]
        ];

        main.innerHTML = `
            <div class="ph-heading">Telefon</div>

            <div class="ph-dial-display"></div>

            <div class="ph-keypad">
                ${keys.map(([number, letters]) => `
                    <button class="ph-key" data-number="${number}">
                        <span>${number}</span>
                        <small>${letters}</small>
                    </button>
                `).join("")}
            </div>

            <div class="ph-dial-actions">
                <div></div>
                <button class="ph-dial-call">☎</button>
                <button class="ph-delete">⌫</button>
            </div>
        `;

        const display = main.querySelector(".ph-dial-display");

        function updateDisplay() {
            display.textContent = dialNumber;
        }

        main.querySelectorAll("[data-number]").forEach(button => {

            button.addEventListener("click", () => {

                if (dialNumber.length < 24) {
                    dialNumber += button.dataset.number;
                    updateDisplay();
                }
            });
        });

        main.querySelector(".ph-delete")
            .addEventListener("click", () => {
                dialNumber = dialNumber.slice(0, -1);
                updateDisplay();
            });

        main.querySelector(".ph-dial-call")
            .addEventListener("click", () => {
                if (dialNumber) showBlockedNotice();
            });

        updateDisplay();
    }

    // MAILBOX

    function renderVoicemail(main) {

        main.innerHTML = `
            <div class="ph-heading">Mailbox</div>

            <div class="ph-empty">
                <div class="ph-empty-icon">☏</div>
                <strong>Mailbox nicht verfügbar</strong>
                <p>
                    Die Wiederherstellung der Sprachmitteilungen
                    durch die kriminaltechnische Untersuchungsstelle
                    ist noch nicht abgeschlossen.
                </p>
            </div>
        `;
    }

    // GESPERRTE TELEFONVERBINDUNG

    function showBlockedNotice() {

        if (content.querySelector(".ph-overlay")) return;

        const overlay = document.createElement("div");
        overlay.className = "ph-overlay";

        overlay.innerHTML = `
            <div class="ph-dialog">
                <strong>Anruf nicht möglich</strong>

                <p>
                    Ausgehende Telefonverbindungen wurden im Rahmen
                    der kriminaltechnischen Untersuchung deaktiviert.
                </p>

                <p class="ph-case-number">
                    WKP-2026-2412-P
                </p>

                <button>OK</button>
            </div>
        `;

        overlay.querySelector("button")
            .addEventListener("click", () => overlay.remove());

        content.querySelector(".ph-app").appendChild(overlay);
    }

    render();
});
