
const STORAGE_KEY = "nordpol-fallaufloesung-v1";

let selectedSuspect = null;

let state = {
    choice: null,
    reviewed: []
};


// SPIELSTAND LADEN

try {
    const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    );

    if (saved && typeof saved === "object") {

        state.choice = verdaechtige.some(
            person => person.id === saved.choice
        ) ? saved.choice : null;

        state.reviewed = Array.isArray(saved.reviewed)
            ? [...new Set(saved.reviewed)].filter(
                id => verdaechtige.some(person => person.id === id)
            )
            : [];

    }

} catch (error) {
    console.warn("Spielstand konnte nicht geladen werden.", error);
}


function saveState() {

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state)
        );
    } catch (error) {
        console.warn("Spielstand konnte nicht gespeichert werden.", error);
    }

}


// ELEMENTE

const suspectGrid = document.getElementById("suspect-grid");
const resolvedGrid = document.getElementById("resolved-grid");

const confirmButton = document.getElementById("confirm-button");
const selectionInfo = document.getElementById("selection-info");

const dialog = document.getElementById("confirm-dialog");
const dialogName = document.getElementById("dialog-name");

const storyContent = document.getElementById("story-content");


// BILDSCHIRM WECHSELN

function showScreen(id) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.hidden = screen.id !== id;
    });

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


// VERDÄCHTIGENKARTE ERSTELLEN

function createSuspectCard(person, index, overview = false) {

    const card = document.createElement("button");

    card.type = "button";
    card.className = "suspect-card";

    card.innerHTML = `
        <img
            class="suspect-image"
            src="${person.image}"
            alt="${person.name}"
        >

        <span class="suspect-number">
            NR. ${String(index + 1).padStart(2, "0")}
        </span>

        <span class="suspect-name">
            ${person.name}
        </span>
    `;


    if (overview) {

        const reviewed = state.reviewed.includes(person.id);

        if (reviewed) {
            card.classList.add("reviewed");
        }

        const status = document.createElement("span");

        status.className = "suspect-status";

        status.textContent = reviewed
            ? "✓ Fallauflösung gelesen"
            : "Fallauflösung öffnen";

        card.appendChild(status);

        card.addEventListener("click", () => {
            openStory(person.id);
        });

    } else {

        card.setAttribute("aria-pressed", "false");

        card.addEventListener("click", () => {
            selectSuspect(person.id);
        });

    }

    card.dataset.id = person.id;

    return card;

}


// AUSWAHL DARSTELLEN

function renderSelection() {

    suspectGrid.innerHTML = "";

    verdaechtige.forEach((person, index) => {

        suspectGrid.appendChild(
            createSuspectCard(person, index)
        );

    });

}


// VERDÄCHTIGEN AUSWÄHLEN

function selectSuspect(id) {

    selectedSuspect = id;

    suspectGrid.querySelectorAll(".suspect-card").forEach(card => {

        const active = card.dataset.id === id;

        card.classList.toggle("selected", active);

        card.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

    const person = verdaechtige.find(
        person => person.id === id
    );

    selectionInfo.textContent =
        "Ausgewählter Hauptverdächtiger: " + person.name;

    confirmButton.disabled = false;

}


// BESTÄTIGUNG ÖFFNEN

confirmButton.addEventListener("click", () => {

    if (!selectedSuspect || state.choice) return;

    const person = verdaechtige.find(
        person => person.id === selectedSuspect
    );

    dialogName.textContent = person.name;

    dialog.showModal();

});


document.getElementById("cancel-button")
    .addEventListener("click", () => {

        dialog.close();

    });


// ENDGÜLTIGE ENTSCHEIDUNG

document.getElementById("submit-button")
    .addEventListener("click", () => {

        if (!selectedSuspect || state.choice) return;

        state.choice = selectedSuspect;

        saveState();

        dialog.close();

        openStory(state.choice);

    });


// HINTERGRUNDGESCHICHTE ÖFFNEN

function openStory(id) {

    const person = verdaechtige.find(
        person => person.id === id
    );

    if (!person) return;

    const index = verdaechtige.indexOf(person);

    const isOriginalChoice = state.choice === person.id;

    let choiceResult = "";

    if (isOriginalChoice) {

        choiceResult = person.guilty
            ? `
                <div class="choice-result">
                    Ihre Vermutung war richtig.
                    Hervorragende Ermittlungsarbeit,
                    Sonderermittlerin Steuper!
                </div>
            `
            : `
                <div class="choice-result">
                    Ihr ursprünglicher Verdacht
                    hat sich nicht bestätigt.
                </div>
            `;

    }


    storyContent.innerHTML = `

        <div class="story-wrapper">

            <div class="story-header">

                <img
                    class="story-portrait"
                    src="${person.image}"
                    alt="${person.name}"
                >

                <div>

                    <span class="eyebrow">
                        VERDÄCHTIGER NR.
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <h1>${person.name}</h1>

                    <div class="story-subtitle">
                        ${person.title}
                    </div>

                </div>

            </div>


            <article class="story-text">

                ${person.story}

            </article>


            <div class="verdict ${person.guilty ? "guilty" : "innocent"}">

                <div class="verdict-symbol">
                    ${person.guilty ? "!" : "✓"}
                </div>

                <span class="eyebrow">
                    ABSCHLIESSENDE FALLBEWERTUNG
                </span>

                <h2>
                    ${person.guilty
                        ? "DER ENTFÜHRER"
                        : "NICHT DER ENTFÜHRER"}
                </h2>

                <p>${person.verdict}</p>

                ${choiceResult}

            </div>


            <div class="story-actions">

                <button
                    id="finish-story-button"
                    class="primary-button"
                >
                    Weiter zur Fallübersicht
                </button>

            </div>

        </div>

    `;


    document.getElementById("finish-story-button")
        .addEventListener("click", () => {

            if (!state.reviewed.includes(id)) {
                state.reviewed.push(id);
            }

            saveState();

            renderOverview();

        });


    showScreen("story-screen");

}


// ÜBERSICHT ALLER FALLAUFLÖSUNGEN

function renderOverview() {

    resolvedGrid.innerHTML = "";

    verdaechtige.forEach((person, index) => {

        resolvedGrid.appendChild(
            createSuspectCard(person, index, true)
        );

    });


    document.getElementById("progress-info").textContent =
        `${state.reviewed.length} von ${verdaechtige.length} ` +
        "Fallauflösungen gelesen";


    document.getElementById("final-button").disabled =
        state.reviewed.length < verdaechtige.length;


    showScreen("overview-screen");

}


// REKONSTRUKTION DER ENTFÜHRUNG

document.getElementById("final-button")
    .addEventListener("click", () => {

        showScreen("final-screen");

    });


// INITIALISIERUNG

renderSelection();

if (state.choice) {

    if (state.reviewed.includes(state.choice)) {

        renderOverview();

    } else {

        openStory(state.choice);

    }

} else {

    showScreen("selection-screen");

}

