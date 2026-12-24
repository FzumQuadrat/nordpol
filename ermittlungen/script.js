document.addEventListener("DOMContentLoaded", () => {

    const overview =
        document.getElementById("case-overview");

    const viewer =
        document.getElementById("evidence-viewer");

    const evidenceList =
        document.getElementById("evidence-list");

    const viewerContent =
        document.getElementById("viewer-content");

    const evidenceId =
        document.getElementById("evidence-id");

    const evidenceTitle =
        document.getElementById("evidence-title");

    const backButton =
        document.getElementById("back-button");

    let activeEvidence = null;
    let lastOpenedCard = null;

    // =====================================
    // ALLE ASSERVATE ZUSAMMENFÜHREN
    // =====================================

    const allEvidence = [

        ...letters,

        ...documents

    ];

    // =====================================
    // BEREITS BETRACHTETE ASSERVATE
    // =====================================

    let viewedEvidence = new Set();

    try {

        const stored = JSON.parse(

            localStorage.getItem(
                "nordpol-viewed-evidence"
            ) || "[]"

        );

        if (Array.isArray(stored)) {

            viewedEvidence = new Set(stored);

        }

    } catch (error) {

        console.warn(
            "Betrachtete Asservate konnten nicht geladen werden."
        );

    }

    function markEvidenceAsViewed(id) {

        viewedEvidence.add(id);

        try {

            localStorage.setItem(

                "nordpol-viewed-evidence",

                JSON.stringify([...viewedEvidence])

            );

        } catch (error) {

            console.warn(
                "Asservatenstatus konnte nicht gespeichert werden."
            );

        }

    }

    // =====================================
    // VORSCHAUBILD ERMITTELN
    // =====================================

    function getEvidenceThumbnail(evidence) {

        switch (evidence.type) {

            case "letter":

                return evidence.assets.envelopeFront;

            case "document":

                return evidence.pages[0].src;

            case "puzzle":

                return evidence.thumbnail;

            default:

                return "";

        }

    }

    // =====================================
    // ASSERVATENTYP ERMITTELN
    // =====================================

    function getEvidenceType(evidence) {

        switch (evidence.type) {

            case "letter":

                return "SCHRIFTSTÜCK";

            case "document":

                return "DOKUMENT";
            
            case "puzzle":

                return "SCHRIFTSTÜCKFRAGMENTE";

            default:

                return "BEWEISMITTEL";

        }

    }

    // =====================================
    // ASSERVATENLISTE ERSTELLEN
    // =====================================

    function renderEvidenceList() {

        evidenceList.innerHTML = "";

        allEvidence.forEach(evidence => {

            const card = document.createElement("button");

            card.type = "button";
            card.className = "evidence-card";

            card.innerHTML = `

                <div class="evidence-thumbnail">

                    <img
                        src="${getEvidenceThumbnail(evidence)}"
                        alt="${evidence.title}"
                    >

                </div>

                <div class="evidence-information">

                    <div class="evidence-number">

                        ${evidence.id} ·
                        ${getEvidenceType(evidence)}

                        ${evidence.isNew &&
                          !viewedEvidence.has(evidence.id)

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

                const newBadge =
                    card.querySelector(".evidence-new");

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

        evidenceId.textContent =
            `ASSERVAT ${evidence.id}`;

        evidenceTitle.textContent =
            evidence.title;

        viewerContent.innerHTML = "";

        switch (evidence.type) {

            case "letter":

                renderLetterViewer(

                    viewerContent,

                    evidence

                );

                break;

            case "document":

                renderDocumentViewer(

                    viewerContent,

                    evidence

                );

                break;

                case "puzzle":

            renderPuzzleViewer(

                viewerContent,

                    evidence

                );

            break;

            default:

                viewerContent.textContent =

                    "Für dieses Asservat ist kein " +
                    "Betrachter verfügbar.";

        }

        window.scrollTo({

            top: 0,

            behavior: "auto"

        });

        backButton.focus({

            preventScroll: true

        });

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
