
document.addEventListener("DOMContentLoaded", () => {

    const overview = document.getElementById("case-overview");
    const viewer = document.getElementById("evidence-viewer");

    const evidenceList = document.getElementById("evidence-list");
    const viewerContent = document.getElementById("viewer-content");

    const evidenceId = document.getElementById("evidence-id");
    const evidenceTitle = document.getElementById("evidence-title");

    const backButton = document.getElementById("back-button");

    let activeEvidence = null;
    let lastOpenedCard = null;

    // Bereits betrachtete Asservate laden
const viewedEvidence = new Set(
    JSON.parse(
        localStorage.getItem("nordpol-viewed-evidence") || "[]"
    )
);

function markEvidenceAsViewed(id) {

    viewedEvidence.add(id);

    localStorage.setItem(
        "nordpol-viewed-evidence",
        JSON.stringify([...viewedEvidence])
    );

}


    // =====================================
    // ASSERVATENLISTE ERSTELLEN
    // =====================================

    function renderEvidenceList() {

        evidenceList.innerHTML = "";

        letters.forEach(evidence => {

            const card = document.createElement("button");

            card.type = "button";
            card.className = "evidence-card";

            card.innerHTML = `
                <div class="evidence-thumbnail">
                    <img
                        src="${evidence.assets.envelopeFront}"
                        alt="Briefumschlag"
                    >
                </div>

                <div class="evidence-information">

                    <div class="evidence-number">
                        ${evidence.id} · SCHRIFTSTÜCK

                        ${evidence.isNew && !viewedEvidence.has(evidence.id)
    ? '<span class="evidence-new">NEU</span>'
    : ''
}
                    </div>

                    <div class="evidence-title">
                        ${evidence.title}
                    </div>

                    <div class="evidence-description">
                        ${evidence.description}
                    </div>

                    <div class="evidence-description">
                        Freigabe: ${evidence.releaseDate}
                    </div>

                </div>

                <div class="evidence-arrow">
                    ›
                </div>
            `;

            card.addEventListener("click", () => {

    lastOpenedCard = card;

    openEvidence(evidence);

    markEvidenceAsViewed(evidence.id);

    const newBadge = card.querySelector(".evidence-new");

    if (newBadge) {
        newBadge.remove();
    }

});

            evidenceList.appendChild(card);

        });

    }


    // =====================================
    // ASSERVAT ÖFFNEN
    // =====================================

    function openEvidence(evidence) {

        activeEvidence = evidence;

        overview.hidden = true;
        viewer.hidden = false;

        evidenceId.textContent = `ASSERVAT ${evidence.id}`;
        evidenceTitle.textContent = evidence.title;

        viewerContent.innerHTML = "";

        switch (evidence.type) {

            case "letter":

                renderLetterViewer(
                    viewerContent,
                    evidence
                );

                break;

            default:

                viewerContent.textContent =
                    "Für dieses Asservat ist kein Betrachter verfügbar.";

        }

        window.scrollTo({
            top: 0,
            behavior: "auto"
        });

        backButton.focus({ preventScroll: true });

    }


    // =====================================
    // ZURÜCK ZUR ERMITTLUNGSAKTE
    // =====================================

    function closeEvidence() {

        activeEvidence = null;

        viewer.hidden = true;
        overview.hidden = false;

        viewerContent.innerHTML = "";

        if (lastOpenedCard) {
            lastOpenedCard.focus();
        }

    }

    backButton.addEventListener(
        "click",
        closeEvidence
    );


    // =====================================
    // INITIALISIERUNG
    // =====================================

    renderEvidenceList();

});

