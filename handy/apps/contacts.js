registerApp("Kontakte", function (content) {

    const contacts = [
        {
            id: "pickolo",
            name: "Pickolo",
            number: "+999 241 225",
            avatar: "assets/contacts/pickolo.png",
            emoji: "🥒",
            own: true
        },
        ...Object.entries(phoneContacts)
            .filter(([id, contact]) => !contact.unknown)
            .map(([id, contact]) => ({
                id,
                ...contact
            }))
    ];

    const ownContact = contacts.find(c => c.own);

    const sortedContacts = contacts
        .filter(c => !c.own)
        .sort((a, b) =>
            a.name.localeCompare(b.name, "de")
        );

    let searchQuery = "";
    let savedScroll = 0;

    function avatar(contact) {

        return `
            <div class="ct-avatar">
                ${contact.avatar
                    ? `<img src="${contact.avatar}" alt="">`
                    : contact.emoji || contact.name[0]}
            </div>
        `;
    }

    function renderList() {

        content.innerHTML = `
            <div class="ct-app">

                <div class="ct-header">
                    <div class="ct-heading">Kontakte</div>

                    <input
                        class="ct-search"
                        type="search"
                        placeholder="Suchen"
                        aria-label="Kontakte suchen"
                    >
                </div>

                <div class="ct-scroll">

                    <div class="ct-own-card">
                        ${avatar(ownContact)}

                        <div>
                            <strong>Pickolo</strong>
                            <div class="ct-subtitle">
                                Meine Karte
                            </div>
                        </div>

                        <span class="ct-chevron">›</span>
                    </div>

                    <div class="ct-list"></div>

                </div>

                <div class="ct-count"></div>

            </div>
        `;

        const search = content.querySelector(".ct-search");

        search.value = searchQuery;

        search.addEventListener("input", () => {
            searchQuery = search.value;
            renderContacts();
        });

        content.querySelector(".ct-own-card")
            .addEventListener("click", () => {
                renderDetails(ownContact);
            });

        renderContacts();

        content.querySelector(".ct-scroll")
            .scrollTop = savedScroll;
    }

    function renderContacts() {

        const list = content.querySelector(".ct-list");
        const query = searchQuery.toLowerCase().trim();

        const filtered = sortedContacts.filter(contact =>

            contact.name.toLowerCase().includes(query) ||

            contact.number.replace(/\s/g, "")
                .includes(query.replace(/\s/g, ""))

        );

        list.innerHTML = "";

        let lastLetter = "";

        filtered.forEach(contact => {

            const letter = contact.name[0].toUpperCase();

            if (letter !== lastLetter) {

                const heading = document.createElement("div");

                heading.className = "ct-letter";
                heading.textContent = letter;

                list.appendChild(heading);

                lastLetter = letter;
            }

            const row = document.createElement("button");

            row.className = "ct-row";

            row.innerHTML = `
                <span>${contact.name}</span>
                <span class="ct-chevron">›</span>
            `;

            row.addEventListener("click", () => {

                savedScroll = content
                    .querySelector(".ct-scroll").scrollTop;

                renderDetails(contact);
            });

            list.appendChild(row);
        });

        if (!filtered.length) {

            list.innerHTML = `
                <div class="ct-empty">
                    Keine Kontakte gefunden.
                </div>
            `;
        }

        content.querySelector(".ct-count").textContent =
            `${filtered.length} Kontakte`;

        content.querySelector(".ct-own-card").hidden =
            Boolean(query);
    }

    function renderDetails(contact) {

        const hasChat = [
            "zora",
            "ruediger",
            "weihnachtsmann",
            "pickolo"
        ].includes(contact.id);

        content.innerHTML = `
            <div class="ct-app">

                <button class="ct-back">
                    ‹ Kontakte
                </button>

                <div class="ct-scroll">

                    <div class="ct-profile">

                        ${avatar(contact)}

                        <div class="ct-profile-name">
                            ${contact.name}
                        </div>

                        ${contact.own
                            ? '<div class="ct-subtitle">Meine Karte</div>'
                            : ""}

                    </div>

                    ${!contact.own ? `
                        <div class="ct-actions">

                            <button data-action="call">
                                <span>☎</span>
                                Anrufen
                            </button>

                            <button data-action="message">
                                <span>💬</span>
                                Nachricht
                            </button>

                            <button data-action="history">
                                <span>◷</span>
                                Anrufliste
                            </button>

                        </div>
                    ` : ""}

                    <div class="ct-section">

                        <div class="ct-field-label">
                            Telefon
                        </div>

                        <div class="ct-number">
                            ${contact.number}
                        </div>

                    </div>

                    ${contact.email ? `
                        <div class="ct-section">

                            <div class="ct-field-label">
                                E-Mail
                            </div>

                            <div class="ct-number">
                                ${contact.email}
                            </div>

                        </div>
                    ` : ""}

                    ${contact.notes ? `
                        <div class="ct-section">

                            <div class="ct-field-label">
                                Notizen
                            </div>

                            <div class="ct-notes">
                                ${contact.notes}
                            </div>

                        </div>
                    ` : ""}

                </div>

            </div>
        `;

        content.querySelector(".ct-back")
            .addEventListener("click", renderList);

        content.querySelectorAll("[data-action]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    const action = button.dataset.action;

                    if (action === "call") {

                        showNotice(
                            "Anruf nicht möglich",
                            "Ausgehende Telefonverbindungen wurden im Rahmen der kriminaltechnischen Untersuchung deaktiviert."
                        );

                    } else if (action === "message") {

                        if (hasChat) {

                            openApp("WichtelChat");

                        } else {

                            showNotice(
                                "Keine Unterhaltung vorhanden",
                                "Für diesen Kontakt wurde kein persönlicher Chatverlauf wiederhergestellt."
                            );
                        }

                    } else if (action === "history") {

                        openApp("Telefon");

                    }
                });
            });
    }

    function showNotice(title, message) {

        if (content.querySelector(".ct-overlay")) return;

        const overlay = document.createElement("div");

        overlay.className = "ct-overlay";

        overlay.innerHTML = `
            <div class="ct-dialog">

                <strong>${title}</strong>

                <p>${message}</p>

                <button>OK</button>

            </div>
        `;

        overlay.querySelector("button")
            .addEventListener("click", () => {
                overlay.remove();
            });

        content.querySelector(".ct-app")
            .appendChild(overlay);
    }

    renderList();
});
