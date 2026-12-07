
registerApp("WichtelChat", function (content) {

    // =========================================
    // LESESTATUS
    // =========================================

    const unreadCounts = Object.fromEntries(
        wichtelChats.map(chat => [chat.id, chat.unread || 0])
    );

    try {
        const savedUnread = JSON.parse(
            localStorage.getItem("pickolo-chat-unread") || "{}"
        );

        Object.assign(unreadCounts, savedUnread);

    } catch (error) {
        console.warn("Lesestatus konnte nicht geladen werden.");
    }

    function saveUnreadCounts() {
        try {
            localStorage.setItem(
                "pickolo-chat-unread",
                JSON.stringify(unreadCounts)
            );
        } catch (error) {
            console.warn("Lesestatus konnte nicht gespeichert werden.");
        }
    }


    // =========================================
    // HILFSFUNKTIONEN
    // =========================================

    function escapeHTML(value) {
        return String(value ?? "").replace(
            /[&<>"']/g,
            char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]
        );
    }

    function renderAvatar(chat) {
        return `
            <div class="wc-avatar"
                 style="background:${chat.color}">
                <span>${chat.emoji}</span>
                <img src="${chat.avatar}"
                     alt=""
                     onerror="this.remove()">
            </div>
        `;
    }

    function getPreview(message) {
        if (!message) return "";

        if (message.deleted) {
            return "Diese Nachricht wurde gelöscht.";
        }

        if (message.image) {
            return "📷 Foto";
        }

        if (message.audio) {
            return "🎤 Sprachnachricht";
        }

        return message.text || "";
    }

    function getTimestamp(message) {
        if (!message) return 0;

        const [day, month, year] = message.date.split(".");
        const [hour, minute] = message.time.split(":");

        return new Date(
            Number(year),
            Number(month) - 1,
            Number(day),
            Number(hour),
            Number(minute)
        ).getTime();
    }


    // =========================================
    // CHATÜBERSICHT
    // =========================================

    function showChatList() {

        const sortedChats = [...wichtelChats].sort((a, b) =>
            getTimestamp(b.messages.at(-1)) -
            getTimestamp(a.messages.at(-1))
        );

        content.innerHTML = `
            <div class="wc-app">

                <div class="wc-list-header">
                    <div class="wc-brand">WichtelChat</div>
                    <div class="wc-subtitle">
                        Deine Nachrichten
                    </div>
                </div>

                <div class="wc-search-container">
                    <input
                        class="wc-search"
                        type="search"
                        placeholder="Chats und Nachrichten durchsuchen"
                        aria-label="Chats und Nachrichten durchsuchen">
                </div>

                <div class="wc-chat-list"></div>

                <div class="wc-list-footer">
                    🔒 Sichergestellter Nachrichtenbestand
                </div>

            </div>
        `;

        const list = content.querySelector(".wc-chat-list");
        const search = content.querySelector(".wc-search");

        function renderChatList() {

            list.innerHTML = sortedChats.map(chat => {

                const last = chat.messages.at(-1);
                const unread = unreadCounts[chat.id];

                return `
                    <button class="wc-chat-row"
                            data-chat="${chat.id}">

                        ${renderAvatar(chat)}

                        <div class="wc-chat-info">

                            <div class="wc-chat-name">
                                ${escapeHTML(chat.name)}
                            </div>

                            <div class="wc-preview">
                                ${last?.from === "me" ? "✓✓ " : ""}
                                ${escapeHTML(getPreview(last))}
                            </div>

                        </div>

                        <div class="wc-chat-meta">

                            <span class="wc-list-date
                                ${unread ? "wc-unread-date" : ""}">

                                ${last
                                    ? escapeHTML(last.date.slice(0, 6))
                                    : ""}

                            </span>

                            ${unread ? `
                                <span class="wc-unread">
                                    ${unread}
                                </span>
                            ` : ""}

                        </div>

                    </button>
                `;

            }).join("");
        }


        // =========================================
        // SUCHFUNKTION
        // =========================================

        function renderSearchResults(query) {

            const matchingChats = sortedChats.filter(chat =>
                chat.name.toLowerCase().includes(query)
            );

            const matchingMessages = [];

            sortedChats.forEach(chat => {

                chat.messages.forEach((message, index) => {

                    if (
                        !message.deleted &&
                        (message.text || "")
                            .toLowerCase()
                            .includes(query)
                    ) {
                        matchingMessages.push({
                            chat,
                            message,
                            index
                        });
                    }

                });

            });

            matchingMessages.sort((a, b) =>
                getTimestamp(b.message) -
                getTimestamp(a.message)
            );

            list.innerHTML = `

                ${matchingChats.length ? `
                    <div class="wc-search-heading">
                        Chats
                    </div>
                ` : ""}

                ${matchingChats.map(chat => `
                    <button class="wc-chat-row"
                            data-chat="${chat.id}">

                        ${renderAvatar(chat)}

                        <div class="wc-chat-info">
                            <div class="wc-chat-name">
                                ${escapeHTML(chat.name)}
                            </div>
                        </div>

                    </button>
                `).join("")}

                <div class="wc-search-heading">
                    Nachrichten · ${matchingMessages.length} Treffer
                </div>

                ${matchingMessages.map(result => `
                    <button class="wc-chat-row"
                            data-chat="${result.chat.id}"
                            data-message="${result.index}">

                        ${renderAvatar(result.chat)}

                        <div class="wc-chat-info">

                            <div class="wc-chat-name">
                                ${escapeHTML(result.chat.name)}
                            </div>

                            <div class="wc-search-preview">
                                ${escapeHTML(result.message.text)}
                            </div>

                        </div>

                        <div class="wc-chat-meta">

                            <span class="wc-list-date">
                                ${escapeHTML(
                                    result.message.date.slice(0, 6)
                                )}
                            </span>

                        </div>

                    </button>
                `).join("")}

                ${!matchingChats.length &&
                  !matchingMessages.length ? `

                    <div class="wc-no-results">
                        Keine Ergebnisse gefunden.
                    </div>

                ` : ""}

            `;
        }

        search.addEventListener("input", event => {

            const query = event.target.value
                .trim()
                .toLowerCase();

            if (!query) {
                renderChatList();
                return;
            }

            renderSearchResults(query);

            list.scrollTop = 0;
        });

        // Klicks auf Chats und Suchergebnisse

        list.addEventListener("click", event => {

            const button = event.target.closest("[data-chat]");

            if (!button) return;

            const index = button.dataset.message;

            openChat(
                button.dataset.chat,
                index === undefined ? null : Number(index)
            );

        });

        renderChatList();

        content.scrollTop = 0;
    }


    // =========================================
    // EINZELNEN CHAT ÖFFNEN
    // =========================================

    function openChat(chatId, targetIndex = null) {

        const chat = wichtelChats.find(c => c.id === chatId);

        if (!chat) return;

        unreadCounts[chatId] = 0;

        saveUnreadCounts();

        let previousDate = "";

        const messageHTML = chat.messages.map((message, index) => {

            let dateSeparator = "";

            if (message.date !== previousDate) {

                dateSeparator = `
                    <div class="wc-date-separator">
                        ${escapeHTML(message.date)}
                    </div>
                `;

                previousDate = message.date;
            }

            const outgoing = message.from === "me";

            let body = escapeHTML(message.text);

            // Gelöschte Nachrichten

            if (message.deleted) {

                body = `<span class="wc-deleted">⊘ Diese Nachricht wurde gelöscht.</span>`;

            } else {

                // Bilder

                if (message.image) {

                    body = `<img class="wc-message-image" src="${escapeHTML(message.image)}" alt="Chatfoto">${escapeHTML(message.text)}`;

                }

                // Sprachnachrichten

                if (message.audio) {

                    body = `<audio class="wc-audio" controls preload="none" src="${escapeHTML(message.audio)}"></audio>${escapeHTML(message.text)}`;

                }
            }

            // Absender bei Gruppennachrichten

            const senderHTML =
                chat.group && !outgoing && message.sender
                    ? `<div class="wc-sender">${escapeHTML(message.sender)}</div>`
                    : "";

            // Zustellungs- und Lesehäkchen

            const ticksHTML = outgoing
                ? `<span class="wc-ticks ${message.read === false ? "wc-ticks-gray" : ""}">✓✓</span>`
                : "";

            // Nachrichtenblase ohne unnötige Leerzeichen
            // und Zeilenumbrüche innerhalb des Textes

            return `
                ${dateSeparator}

                <div id="wc-message-${index}"
                     class="wc-message-row
                     ${outgoing ? "wc-outgoing" : "wc-incoming"}">

                    <div class="wc-bubble">${senderHTML}<span class="wc-message-text">${body}</span><span class="wc-message-meta"><span>${escapeHTML(message.time)}</span>${ticksHTML}</span></div>

                </div>
            `;

        }).join("");


        // =========================================
        // CHAT DARSTELLEN
        // =========================================

        content.innerHTML = `
            <div class="wc-conversation">

                <div class="wc-conversation-header">

                    <button class="wc-back"
                            aria-label="Zur Chatübersicht">
                        ‹
                    </button>

                    ${renderAvatar(chat)}

                    <div class="wc-contact-info">

                        <div class="wc-contact-name">
                            ${escapeHTML(chat.name)}
                        </div>

                        <div class="wc-contact-status">
                            ${escapeHTML(chat.status)}
                        </div>

                    </div>

                </div>

                <div class="wc-messages">
                    ${messageHTML}
                </div>

                <div class="wc-readonly">
                    🔒 Schreibgeschützter Chatverlauf
                </div>

            </div>
        `;

        content.querySelector(".wc-back")
            .addEventListener("click", showChatList);


        // =========================================
        // SCROLLPOSITION
        // =========================================

        const messageArea = content.querySelector(".wc-messages");

        requestAnimationFrame(() => {

            if (targetIndex !== null) {

                const target = content.querySelector(
                    `#wc-message-${targetIndex}`
                );

                if (target) {

                    const areaRect =
                        messageArea.getBoundingClientRect();

                    const targetRect =
                        target.getBoundingClientRect();

                    messageArea.scrollTop +=
                        targetRect.top -
                        areaRect.top -
                        messageArea.clientHeight / 2 +
                        target.clientHeight / 2;

                    target.classList.add("wc-highlight");

                    setTimeout(() => {
                        target.classList.remove("wc-highlight");
                    }, 2500);

                    return;
                }
            }

            messageArea.scrollTop = messageArea.scrollHeight;

        });


        // =========================================
        // CHATBILDER VERGRÖSSERN
        // =========================================

        content.querySelectorAll(".wc-message-image")
            .forEach(img => {

                img.addEventListener("click", () => {

                    const overlay = document.createElement("div");

                    overlay.className = "wc-image-overlay";

                    const fullImage = document.createElement("img");

                    fullImage.src = img.src;

                    overlay.appendChild(fullImage);

                    overlay.addEventListener("click", () => {
                        overlay.remove();
                    });

                    content.appendChild(overlay);

                });

            });

    }


    // =========================================
    // APP STARTEN
    // =========================================

    showChatList();

});
