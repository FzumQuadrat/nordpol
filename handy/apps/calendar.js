
registerApp("Kalender", function (content) {

    const monthNames = [
        "Januar", "Februar", "März", "April",
        "Mai", "Juni", "Juli", "August",
        "September", "Oktober", "November", "Dezember"
    ];

    const weekdayNames = [
        "Sonntag", "Montag", "Dienstag",
        "Mittwoch", "Donnerstag", "Freitag", "Samstag"
    ];

    const today = new Date();

    let selectedDate = calendarDateString(today);
    let currentYear = today.getFullYear();
    let currentMonth = today.getMonth();

    let activeCategories = Object.keys(calendarCategories);
    let currentView = "month";
    let searchQuery = "";
    let detailReturnView = "month";

    content.innerHTML = `<div class="cal-app"></div>`;

    const app = content.querySelector(".cal-app");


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

    function formatDate(dateString) {
        const date = parseCalendarDate(dateString);

        return `${weekdayNames[date.getDay()]}, ` +
            `${date.getDate()}. ` +
            `${monthNames[date.getMonth()]} ` +
            `${date.getFullYear()}`;
    }

    function changeMonth(direction) {
        const date = new Date(
            currentYear,
            currentMonth + direction,
            1,
            12
        );

        currentYear = date.getFullYear();
        currentMonth = date.getMonth();
        selectedDate = calendarDateString(date);

        renderMonth();
    }

    function goToToday() {
        const now = new Date();

        currentYear = now.getFullYear();
        currentMonth = now.getMonth();
        selectedDate = calendarDateString(now);

        renderMonth();
    }

    function selectDate(dateString) {
        const date = parseCalendarDate(dateString);

        selectedDate = dateString;
        currentYear = date.getFullYear();
        currentMonth = date.getMonth();

        renderMonth();
    }

    function getEventTime(event) {
        if (event.allDay) {
            return "Ganztägig";
        }

        return event.end
            ? `${event.start} – ${event.end}`
            : event.start;
    }

    function renderFooter() {
        return `
            <div class="cal-footer">
                <button data-action="today">
                    Heute
                </button>

                <button data-action="filters">
                    Kalender
                </button>
            </div>
        `;
    }

    function renderEventRow(event, showDate = false) {

        const category = calendarCategories[event.category];

        return `
            <button class="cal-event-row"
                    data-event-id="${escapeHTML(event.id)}">

                <span class="cal-event-color"
                      style="background:${category.color}">
                </span>

                <span class="cal-event-info">

                    <span class="cal-event-title">
                        ${escapeHTML(event.title)}
                    </span>

                    ${showDate ? `
                        <span class="cal-event-location">
                            ${escapeHTML(formatDate(event.date))}
                        </span>
                    ` : ""}

                    ${event.location ? `
                        <span class="cal-event-location">
                            ${escapeHTML(event.location)}
                        </span>
                    ` : ""}

                </span>

                <span class="cal-event-time">
                    ${escapeHTML(getEventTime(event))}
                </span>

                <span class="cal-chevron">›</span>

            </button>
        `;
    }


    /* ================================================
       MONATSANSICHT
       ================================================ */

    function renderMonth() {

        currentView = "month";

        const firstDay = new Date(
            currentYear,
            currentMonth,
            1,
            12
        );

        const daysInMonth = new Date(
            currentYear,
            currentMonth + 1,
            0
        ).getDate();

        // Montag als erster Wochentag
        const offset = (firstDay.getDay() + 6) % 7;

        const monthEvents = getCalendarEventsForMonth(
            currentYear,
            currentMonth + 1,
            activeCategories
        );

        const eventsByDate = new Map();

        monthEvents.forEach(event => {

            if (!eventsByDate.has(event.date)) {
                eventsByDate.set(event.date, []);
            }

            eventsByDate.get(event.date).push(event);
        });

        const cellCount =
            Math.ceil((offset + daysInMonth) / 7) * 7;

        let cells = "";

        for (let i = 0; i < cellCount; i++) {

            const day = i - offset + 1;

            if (day < 1 || day > daysInMonth) {
                cells += `<div class="cal-empty-day"></div>`;
                continue;
            }

            const date = new Date(
                currentYear,
                currentMonth,
                day,
                12
            );

            const dateString = calendarDateString(date);

            const events = eventsByDate.get(dateString) || [];

            const categories = [
                ...new Set(events.map(e => e.category))
            ];

            const isSelected = dateString === selectedDate;

            const isToday =
                dateString === calendarDateString(new Date());

            const isWeekend = i % 7 >= 5;

            const dots = categories.map(category => `
                <span class="cal-dot"
                      style="background:${calendarCategories[category].color}">
                </span>
            `).join("");

            cells += `
                <button
                    class="cal-day
                        ${isSelected ? "cal-selected" : ""}
                        ${isToday ? "cal-today" : ""}
                        ${isWeekend ? "cal-weekend" : ""}"
                    data-date="${dateString}"
                    aria-label="${formatDate(dateString)}"
                    aria-pressed="${isSelected}">

                    <span class="cal-day-number">
                        ${day}
                    </span>

                    <span class="cal-dots">
                        ${dots}
                    </span>

                </button>
            `;
        }

        const dayEvents = getCalendarEventsForDate(
            selectedDate,
            activeCategories
        );

        app.innerHTML = `

            <div class="cal-toolbar">

                <button class="cal-year-link"
                        data-action="year">
                    ‹ ${currentYear}
                </button>

                <button class="cal-search-button"
                        data-action="search"
                        aria-label="Termine suchen">

                    <svg viewBox="0 0 24 24"
                         fill="none"
                         stroke="currentColor"
                         stroke-width="2">

                        <circle cx="10.5" cy="10.5" r="6.5"/>
                        <path d="M16 16l5 5"/>

                    </svg>

                </button>

            </div>

            <div class="cal-month-panel">

                <div class="cal-month-heading">

                    <h2>${monthNames[currentMonth]}</h2>

                    <div class="cal-month-arrows">

                        <button data-action="previous-month"
                                aria-label="Vorheriger Monat">
                            ‹
                        </button>

                        <button data-action="next-month"
                                aria-label="Nächster Monat">
                            ›
                        </button>

                    </div>

                </div>

                <div class="cal-weekdays">

                    ${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
                        .map(day => `<span>${day}</span>`)
                        .join("")}

                </div>

                <div class="cal-month-grid">
                    ${cells}
                </div>

            </div>

            <div class="cal-agenda">

                <div class="cal-agenda-heading">
                    ${escapeHTML(formatDate(selectedDate))}
                </div>

                <div class="cal-agenda-events">

                    ${dayEvents.length
                        ? dayEvents.map(event =>
                            renderEventRow(event)
                          ).join("")
                        : `<div class="cal-no-events">
                               Keine Termine
                           </div>`
                    }

                </div>

            </div>

            ${renderFooter()}
        `;

        enableSwipe(
            app.querySelector(".cal-month-panel"),
            () => changeMonth(1),
            () => changeMonth(-1)
        );
    }


    /* ================================================
       JAHRESÜBERSICHT
       ================================================ */

    function renderYear() {

        currentView = "year";

        let months = "";

        for (let month = 0; month < 12; month++) {

            const firstDay = new Date(
                currentYear, month, 1
            );

            const offset = (firstDay.getDay() + 6) % 7;

            const days = new Date(
                currentYear, month + 1, 0
            ).getDate();

            let miniDays = "";

            for (let i = 0; i < offset; i++) {
                miniDays += "<span></span>";
            }

            for (let day = 1; day <= days; day++) {

                const dateString = calendarDateString(
                    new Date(currentYear, month, day, 12)
                );

                const isToday =
                    dateString === calendarDateString(new Date());

                miniDays += `
                    <span class="${isToday ? "cal-mini-today" : ""}">
                        ${day}
                    </span>
                `;
            }

            months += `
                <button class="cal-mini-month"
                        data-month="${month}">

                    <span class="cal-mini-title">
                        ${monthNames[month].slice(0, 3)}
                    </span>

                    <span class="cal-mini-grid">
                        ${miniDays}
                    </span>

                </button>
            `;
        }

        app.innerHTML = `

            <div class="cal-toolbar">

                <button data-action="month">
                    ‹ ${monthNames[currentMonth]}
                </button>

                <div class="cal-month-arrows">

                    <button data-action="previous-year">
                        ‹
                    </button>

                    <button data-action="next-year">
                        ›
                    </button>

                </div>

            </div>

            <div class="cal-year-heading">
                ${currentYear}
            </div>

            <div class="cal-year-grid">
                ${months}
            </div>

            ${renderFooter()}
        `;

        enableSwipe(
            app.querySelector(".cal-year-grid"),
            () => {
                currentYear++;
                renderYear();
            },
            () => {
                currentYear--;
                renderYear();
            }
        );
    }


    /* ================================================
       TERMINDETAILS
       ================================================ */

    function renderDetails(event) {

        if (!event) return;

        detailReturnView = currentView;
        currentView = "details";

        const category = calendarCategories[event.category];

        function detailSection(label, value) {

            if (!value) return "";

            return `
                <div class="cal-detail-section">

                    <span class="cal-detail-label">
                        ${escapeHTML(label)}
                    </span>

                    <div class="cal-detail-value">
                        ${escapeHTML(value)}
                    </div>

                </div>
            `;
        }

        app.innerHTML = `

            <div class="cal-toolbar">

                <button data-action="back-from-details">
                    ‹ ${detailReturnView === "search"
                        ? "Suche"
                        : monthNames[currentMonth]}
                </button>

            </div>

            <div class="cal-details">

                <div class="cal-detail-main">

                    <h2>${escapeHTML(event.title)}</h2>

                    <div class="cal-detail-date">
                        ${escapeHTML(formatDate(event.date))}
                    </div>

                    <div class="cal-detail-time">
                        ${escapeHTML(getEventTime(event))}
                        ${event.allDay ? "" : " Uhr"}
                    </div>

                </div>

                ${detailSection("Ort", event.location)}

                <div class="cal-detail-section">

                    <span class="cal-detail-label">
                        Kalender
                    </span>

                    <div class="cal-detail-category">

                        <span class="cal-category-dot"
                              style="background:${category.color}">
                        </span>

                        ${escapeHTML(category.name)}

                    </div>

                </div>

                ${detailSection("Wiederholung", event.repeat)}
                ${detailSection("Erinnerung", event.reminder)}
                ${detailSection("Notizen", event.notes)}

            </div>
        `;
    }


    /* ================================================
       SUCHFUNKTION
       ================================================ */

    function renderSearch() {

        currentView = "search";

        app.innerHTML = `

            <div class="cal-toolbar">

                <button data-action="month">
                    ‹ Kalender
                </button>

            </div>

            <h2 class="cal-page-title">Suchen</h2>

            <div class="cal-search-box">

                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="2">

                    <circle cx="10.5" cy="10.5" r="6.5"/>
                    <path d="M16 16l5 5"/>

                </svg>

                <input type="search"
                       class="cal-search-input"
                       placeholder="Termine suchen"
                       aria-label="Termine suchen"
                       autocomplete="off">

            </div>

            <div class="cal-search-results"></div>
        `;

        const input = app.querySelector(".cal-search-input");

        input.value = searchQuery;

        input.addEventListener("input", () => {
            searchQuery = input.value;
            updateSearchResults();
        });

        updateSearchResults();

        input.focus();
    }

    function updateSearchResults() {

        const resultsContainer =
            app.querySelector(".cal-search-results");

        if (!resultsContainer) return;

        if (!searchQuery.trim()) {

            resultsContainer.innerHTML = `
                <div class="cal-no-events">
                    Suche nach Terminen, Orten oder Notizen.
                </div>
            `;

            return;
        }

        const results = searchCalendarEvents(
            searchQuery,
            activeCategories
        );

        resultsContainer.innerHTML = `

            <div class="cal-search-count">
                ${results.length}
                ${results.length === 1 ? "Ergebnis" : "Ergebnisse"}
            </div>

            ${results.length
                ? results.map(event =>
                    renderEventRow(event, true)
                  ).join("")
                : `<div class="cal-no-events">
                       Keine passenden Termine gefunden.
                   </div>`
            }
        `;
    }


    /* ================================================
       KALENDERFILTER
       ================================================ */

    function renderFilters() {

        currentView = "filters";

        const allActive =
            activeCategories.length ===
            Object.keys(calendarCategories).length;

        app.innerHTML = `

            <div class="cal-toolbar">

                <button data-action="month">
                    ‹ Kalender
                </button>

                <button data-action="month">
                    Fertig
                </button>

            </div>

            <h2 class="cal-page-title">Kalender</h2>

            <div class="cal-filter-list">

                ${Object.entries(calendarCategories)
                    .map(([id, category]) => {

                        const active =
                            activeCategories.includes(id);

                        return `
                            <button class="cal-filter-row"
                                    data-category="${id}"
                                    aria-pressed="${active}">

                                <span class="cal-filter-check"
                                      style="
                                        border-color:${category.color};
                                        background:${active
                                            ? category.color
                                            : "transparent"};
                                      ">

                                    ${active ? "✓" : ""}

                                </span>

                                <span>
                                    ${escapeHTML(category.name)}
                                </span>

                            </button>
                        `;
                    }).join("")}

            </div>

            <button class="cal-toggle-all"
                    data-action="toggle-all">

                ${allActive
                    ? "Alle ausblenden"
                    : "Alle einblenden"}

            </button>

            <div class="cal-filter-hint">
                Wähle aus, welche Kalender angezeigt werden.
            </div>
        `;
    }


    /* ================================================
       WISCHGESTEN
       ================================================ */

    function enableSwipe(element, onLeft, onRight) {

        if (!element) return;

        let startX = 0;
        let startY = 0;

        element.addEventListener("touchstart", event => {

            startX = event.changedTouches[0].clientX;
            startY = event.changedTouches[0].clientY;

        }, { passive: true });

        element.addEventListener("touchend", event => {

            const deltaX =
                event.changedTouches[0].clientX - startX;

            const deltaY =
                event.changedTouches[0].clientY - startY;

            if (
                Math.abs(deltaX) > 55 &&
                Math.abs(deltaX) > Math.abs(deltaY) * 1.5
            ) {

                if (deltaX < 0) {
                    onLeft();
                } else {
                    onRight();
                }
            }

        }, { passive: true });
    }


    /* ================================================
       ZENTRALE KLICKSTEUERUNG
       ================================================ */

    app.addEventListener("click", event => {

        const eventButton =
            event.target.closest("[data-event-id]");

        if (eventButton) {

            const selectedEvent = calendarEvents.find(
                e => e.id === eventButton.dataset.eventId
            );

            renderDetails(selectedEvent);
            return;
        }

        const dateButton =
            event.target.closest("[data-date]");

        if (dateButton) {

            selectDate(dateButton.dataset.date);
            return;
        }

        const monthButton =
            event.target.closest("[data-month]");

        if (monthButton) {

            currentMonth = Number(monthButton.dataset.month);

            selectedDate = calendarDateString(
                new Date(currentYear, currentMonth, 1, 12)
            );

            renderMonth();
            return;
        }

        const categoryButton =
            event.target.closest("[data-category]");

        if (categoryButton) {

            const category = categoryButton.dataset.category;

            if (activeCategories.includes(category)) {

                activeCategories = activeCategories.filter(
                    id => id !== category
                );

            } else {

                activeCategories.push(category);
            }

            renderFilters();
            return;
        }

        const actionButton =
            event.target.closest("[data-action]");

        if (!actionButton) return;

        switch (actionButton.dataset.action) {

            case "month":

                const selected = parseCalendarDate(selectedDate);

                currentYear = selected.getFullYear();
                currentMonth = selected.getMonth();

                renderMonth();
                break;

            case "year":
                renderYear();
                break;

            case "previous-month":
                changeMonth(-1);
                break;

            case "next-month":
                changeMonth(1);
                break;

            case "previous-year":
                currentYear--;
                renderYear();
                break;

            case "next-year":
                currentYear++;
                renderYear();
                break;

            case "today":
                goToToday();
                break;

            case "search":
                searchQuery = "";
                renderSearch();
                break;

            case "filters":
                renderFilters();
                break;

            case "toggle-all":

                activeCategories =
                    activeCategories.length ===
                    Object.keys(calendarCategories).length

                    ? []
                    : Object.keys(calendarCategories);

                renderFilters();
                break;

            case "back-from-details":

                if (detailReturnView === "search") {
                    renderSearch();
                } else {
                    renderMonth();
                }

                break;
        }
    });


    /* ================================================
       APP STARTEN
       ================================================ */

    renderMonth();

});
