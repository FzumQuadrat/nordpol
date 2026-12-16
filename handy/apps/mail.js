registerApp("WichtelMail", function (container) {

    const READ_KEY = "pickolo-mail-read";

    let readMails = new Set();

    try {
        readMails = new Set(
            JSON.parse(localStorage.getItem(READ_KEY) || "[]")
        );
    } catch (error) {
        readMails = new Set();
    }

    let currentFolder = "inbox";
    let searchQuery = "";

    const folders = [
        { id: "inbox", name: "Posteingang", icon: "📥" },
        { id: "sent", name: "Gesendet", icon: "➤" },
        { id: "spam", name: "Spam", icon: "⚠" },
        { id: "trash", name: "Papierkorb", icon: "🗑" },
        { id: "all", name: "Alle Nachrichten", icon: "✉" }
    ];

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    function isRead(mail) {
        return mail.read || readMails.has(mail.id);
    }

    function markAsRead(mail) {
        readMails.add(mail.id);

        try {
            localStorage.setItem(
                READ_KEY,
                JSON.stringify([...readMails])
            );
        } catch (error) {
            // Lesestatus bleibt für die aktuelle Sitzung erhalten.
        }
    }

    function getTimestamp(mail) {
        const [day, month, year] = mail.date.split(".");
        const [hour, minute] = mail.time.split(":");

        return new Date(
            Number(year),
            Number(month) - 1,
            Number(day),
            Number(hour),
            Number(minute)
        ).getTime();
    }

    function sortMails(mails) {
        return [...mails].sort(
            (a, b) => getTimestamp(b) - getTimestamp(a)
        );
    }

    function getFolderMails(folderId) {
        if (folderId === "all") {
            return wichtelMails.filter(
                mail => mail.folder !== "trash"
            );
        }

        return wichtelMails.filter(
            mail => mail.folder === folderId
        );
    }

    function getUnreadCount(folderId) {
        return getFolderMails(folderId).filter(
            mail => !isRead(mail)
        ).length;
    }

    function getFolderName(folderId) {
        return folders.find(
            folder => folder.id === folderId
        )?.name || "Nachrichten";
    }

    function getInitials(name) {
        return name
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map(word => word[0].toUpperCase())
            .join("");
    }

    function getAvatarColor(name) {
        const colors = [
            "#6586b5",
            "#6b9b83",
            "#a17db5",
            "#c08b68",
            "#7897a4",
            "#b47887"
        ];

        let hash = 0;

        for (const char of name) {
            hash = (hash + char.charCodeAt(0)) % colors.length;
        }

        return colors[hash];
    }

    function getPreview(body) {
        return body.replace(/\s+/g, " ").trim();
    }

    function getDisplayName(mail) {
        return mail.folder === "sent"
            ? mail.to
            : mail.from;
    }


    // ========================================
    // POSTFACHÜBERSICHT
    // ========================================

    function renderFolders() {

        container.innerHTML = `
            <div class="wm-app">

                <div class="wm-overview-header">
                    <div class="wm-brand">WichtelMail</div>
                    <h1>Postfächer</h1>
                </div>

                <div class="wm-account">
                    <div class="wm-account-avatar">🥒</div>
                    <div>
                        <strong>Pickolo</strong>
                        <span>${escapeHTML(pickoloMailAddress)}</span>
                    </div>
                </div>

                <div class="wm-folder-list">

                    ${folders.map(folder => {

                        const unread = getUnreadCount(folder.id);

                        return `
                            <button
                                class="wm-folder"
                                data-folder="${folder.id}"
                            >
                                <span class="wm-folder-icon">
                                    ${folder.icon}
                                </span>

                                <span class="wm-folder-name">
                                    ${folder.name}
                                </span>

                                ${unread > 0 ? `
                                    <span class="wm-folder-count">
                                        ${unread}
                                    </span>
                                ` : ""}

                                <span class="wm-chevron">›</span>
                            </button>
                        `;

                    }).join("")}

                </div>

                <div class="wm-overview-footer">
                    ${wichtelMails.length} Nachrichten auf diesem Gerät
                </div>

                <div class="wm-forensic-notice">
                    <span>🔒</span>
                    <div>
                        <strong>Gesicherter Datenbestand</strong>
                        <p>
                            Der Versand und die Bearbeitung von
                            Nachrichten wurden durch die
                            Kriminaltechnik deaktiviert.
                        </p>
                    </div>
                </div>

            </div>
        `;

        container.querySelectorAll("[data-folder]")
            .forEach(button => {

                button.addEventListener("click", () => {
                    currentFolder = button.dataset.folder;
                    searchQuery = "";
                    renderMailbox();
                });

            });
    }


    // ========================================
    // NACHRICHTENLISTE
    // ========================================

    function renderMailbox() {

        container.innerHTML = `
            <div class="wm-app">

                <div class="wm-navigation">
                    <button class="wm-back" id="wm-folders-back">
                        ‹ Postfächer
                    </button>
                </div>

                <div class="wm-mailbox-header">
                    <h1>${getFolderName(currentFolder)}</h1>
                    <span id="wm-mailbox-count"></span>
                </div>

                <div class="wm-search-wrapper">
                    <span class="wm-search-icon">⌕</span>

                    <input
                        type="search"
                        id="wm-search"
                        placeholder="Alle Nachrichten durchsuchen"
                        autocomplete="off"
                        value="${escapeHTML(searchQuery)}"
                    >
                </div>

                <div class="wm-message-list"
                     id="wm-message-list">
                </div>

            </div>
        `;

        container.querySelector("#wm-folders-back")
            .addEventListener("click", renderFolders);

        container.querySelector("#wm-search")
            .addEventListener("input", event => {

                searchQuery = event.target.value;

                renderMessageList();
            });

        renderMessageList();
    }

    function renderMessageList() {

        const list = container.querySelector("#wm-message-list");
        const count = container.querySelector("#wm-mailbox-count");

        const query = searchQuery.trim().toLowerCase();

        let mails = query
            ? [...wichtelMails]
            : getFolderMails(currentFolder);

        if (query) {
            mails = mails.filter(mail => {

                const searchable = [
                    mail.from,
                    mail.fromAddress,
                    mail.to,
                    mail.subject,
                    mail.body,
                    mail.date
                ].join(" ").toLowerCase();

                return searchable.includes(query);
            });
        }

        mails = sortMails(mails);

        count.textContent = query
            ? `${mails.length} Suchergebnisse`
            : `${mails.length} Nachrichten`;

        if (mails.length === 0) {

            list.innerHTML = `
                <div class="wm-empty">
                    <div class="wm-empty-icon">
                        ${query ? "⌕" : "✉"}
                    </div>

                    <strong>
                        ${query
                            ? "Keine Ergebnisse"
                            : "Keine Nachrichten"}
                    </strong>

                    <p>
                        ${query
                            ? "Versuche einen anderen Suchbegriff."
                            : "Dieses Postfach ist leer."}
                    </p>
                </div>
            `;

            return;
        }

        list.innerHTML = mails.map(mail => {

            const unread = !isRead(mail);
            const displayName = getDisplayName(mail);

            return `
                <button
                    class="wm-message-row ${unread ? "wm-unread" : ""}"
                    data-mail-id="${escapeHTML(mail.id)}"
                >

                    <div class="wm-unread-slot">
                        ${unread
                            ? '<span class="wm-unread-dot"></span>'
                            : ""}
                    </div>

                    <div class="wm-message-content">

                        <div class="wm-message-top">
                            <span class="wm-sender">
                                ${escapeHTML(displayName)}
                            </span>

                            <span class="wm-message-date">
                                ${escapeHTML(mail.date)}
                            </span>
                        </div>

                        <div class="wm-subject">
                            ${escapeHTML(mail.subject)}
                        </div>

                        <div class="wm-preview">
                            ${escapeHTML(getPreview(mail.body))}
                        </div>

                        ${query ? `
                            <div class="wm-search-folder">
                                ${getFolderName(mail.folder)}
                            </div>
                        ` : ""}

                    </div>

                    <span class="wm-chevron">›</span>

                </button>
            `;

        }).join("");

        list.querySelectorAll("[data-mail-id]")
            .forEach(button => {

                button.addEventListener("click", () => {
                    openMail(button.dataset.mailId);
                });

            });
    }


    // ========================================
    // EINZELNE NACHRICHT
    // ========================================

    function openMail(mailId) {

        const mail = wichtelMails.find(
            item => item.id === mailId
        );

        if (!mail) return;

        markAsRead(mail);

        const relatedMails = mail.thread
            ? sortMails(
                wichtelMails.filter(item =>
                    item.thread === mail.thread &&
                    item.id !== mail.id
                )
            )
            : [];

        container.innerHTML = `
            <div class="wm-app wm-detail">

                <div class="wm-navigation">
                    <button class="wm-back" id="wm-mail-back">
                        ‹ ${searchQuery
                            ? "Suche"
                            : getFolderName(currentFolder)}
                    </button>
                </div>

                <div class="wm-detail-header">

                    <div class="wm-sender-profile">

                        <div class="wm-avatar"
                             style="background:${getAvatarColor(mail.from)}">
                            ${escapeHTML(getInitials(mail.from))}
                        </div>

                        <div class="wm-sender-information">
                            <strong>
                                ${escapeHTML(mail.from)}
                            </strong>

                            <span>
                                ${escapeHTML(mail.fromAddress)}
                            </span>
                        </div>

                    </div>

                    <div class="wm-mail-metadata">

                        <div>
                            <span>Von:</span>
                            ${escapeHTML(mail.fromAddress)}
                        </div>

                        <div>
                            <span>An:</span>
                            ${escapeHTML(mail.to)}
                        </div>

                        <div>
                            <span>Datum:</span>
                            ${escapeHTML(mail.date)},
                            ${escapeHTML(mail.time)} Uhr
                        </div>

                    </div>

                </div>

                <div class="wm-detail-subject">
                    ${escapeHTML(mail.subject)}
                </div>

                <div class="wm-detail-body">
                    ${escapeHTML(mail.body)}
                </div>

                ${relatedMails.length > 0 ? `
                    <div class="wm-thread">

                        <h3>Mailverlauf</h3>

                        ${relatedMails.map(item => `
                            <button
                                class="wm-thread-message"
                                data-related-mail="${escapeHTML(item.id)}"
                            >

                                <div class="wm-thread-top">
                                    <strong>
                                        ${escapeHTML(item.from)}
                                    </strong>

                                    <span>
                                        ${escapeHTML(item.date)}
                                    </span>
                                </div>

                                <div class="wm-thread-subject">
                                    ${escapeHTML(item.subject)}
                                </div>

                                <div class="wm-thread-preview">
                                    ${escapeHTML(getPreview(item.body))}
                                </div>

                            </button>
                        `).join("")}

                    </div>
                ` : ""}

                <div class="wm-detail-footer">
                    🔒 Gesicherte Nachricht · Nur Lesezugriff
                </div>

            </div>
        `;

        container.querySelector("#wm-mail-back")
            .addEventListener("click", renderMailbox);

        container.querySelectorAll("[data-related-mail]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    openMail(button.dataset.relatedMail);
                    container.scrollTop = 0;

                });

            });

        container.scrollTop = 0;
    }


    // ========================================
    // APP STARTEN
    // ========================================

    renderFolders();

});
