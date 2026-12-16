registerWebsite("tannengruen", function (container, page, navigate) {

    const base = "assets/browser/tannengruen/";
    const domain = "www.prof-tannengruen.np";

    const pages = {
        home: "Startseite",
        about: "Über mich",
        research: "Meine Forschung",
        collection: "Meine Sammlung",
        publications: "Publikationen",
        news: "Aktuelles",
        lectures: "Vorträge",
        contact: "Kontakt"
    };

    function link(target, text) {
        return `<a href="#" data-page="${target}">${text}</a>`;
    }

    function image(file, alt, className = "") {
        return `
            <img
                src="${base}${file}"
                alt="${alt}"
                class="${className}"
            >
        `;
    }

    const collection = [
        {
            id: "001",
            title: "Historischer Weihnachtsschmuck",
            date: "19. Jahrhundert",
            description: `
                Eine Zusammenstellung historischer
                Christbaumdekorationen aus unterschiedlichen
                Regionen des Nordpols. Besonders bemerkenswert
                sind die mundgeblasenen Glaskugeln und die
                handbemalten Holzfiguren.
            `
        },
        {
            id: "017",
            title: "Erste dokumentierte Wichtelmütze",
            date: "um 1764",
            description: `
                Eines der ältesten erhaltenen Exemplare
                einer traditionellen Wichtelmütze.
                Die zahlreichen Ausbesserungen lassen
                auf eine jahrzehntelange Verwendung
                im aktiven Wichteldienst schließen.
            `
        },
        {
            id: "042",
            title: "Historisches Schlittenglöckchen",
            date: "um 1820",
            description: `
                Messingglöckchen des Oberen Geschenkeschlittens.
                Die eingravierten Rentierdarstellungen
                sind von besonderem kulturhistorischem
                Interesse.
            `
        },
        {
            id: "086",
            title: "Historische Wichteldienstordnung",
            date: "1897",
            description: `
                Eine seltene erhaltene Fassung der
                Wichteldienstordnung. Sie dokumentiert
                die damaligen Pflichten und Vorschriften
                für die Wichtel des Nordpols.
                Zahlreiche Bestimmungen wurden inzwischen
                überarbeitet.
            `
        },
        {
            id: "124",
            title: "Kopfloser Weihnachtsmann",
            date: "um 1850",
            description: `
                Handgeschnitzte und ursprünglich vollständig
                bemalte Weihnachtsmannfigur aus Holz.
                Der Kopf ist nicht erhalten.
                Über dessen Verbleib liegen bislang
                keine gesicherten Erkenntnisse vor.
            `
        },
        {
            id: "187",
            title: "Fragment des ersten Weihnachtssterns",
            date: "Datierung ungeklärt",
            description: `
                Ein kristallines Fragment unbekannter
                Herkunft. Einer mündlichen Überlieferung
                zufolge soll es sich um einen Bestandteil
                des ersten Weihnachtssterns handeln.
                Eine wissenschaftliche Bestätigung
                dieser Annahme steht noch aus.
            `
        },
        {
            id: "219",
            title: "Historisches Weihnachtsgurkenglas",
            date: "um 1890",
            description: `
                Historisches Aufbewahrungsgefäß mit
                der Aufschrift Cucumis sativus natalis.
                Das Glas wurde ohne seinen ursprünglichen
                Inhalt erworben. Seine genaue Verwendung
                ist Gegenstand meiner laufenden Forschung.
            `
        }
    ];

    const articles = [
        {
            date: "26.11.2026",
            title: "Ein möglicher Durchbruch in der Weihnachtsforschung",
            text: `
                <p>
                    Jüngste Erkenntnisse geben Anlass zur
                    Hoffnung, dass sich eine seit Jahrhunderten
                    überlieferte Annahme über den Ursprung
                    der Weihnachtsmagie möglicherweise
                    bestätigen lässt.
                </p>

                <p>
                    Die bisherigen Ergebnisse sind
                    außerordentlich vielversprechend.
                    Zum gegenwärtigen Zeitpunkt wäre
                    eine Veröffentlichung konkreter
                    Einzelheiten jedoch verfrüht.
                </p>

                <p>
                    Ich hoffe, der wissenschaftlichen
                    Öffentlichkeit in absehbarer Zeit
                    weiterführende Erkenntnisse
                    präsentieren zu können.
                </p>
            `
        },
        {
            date: "16.11.2026",
            title: "Cucumis sativus natalis – Mythos oder Wirklichkeit?",
            text: `
                ${image(
                    "weihnachtsgurke.png",
                    "Historische Darstellung der Weihnachtsgurke",
                    "tg-article-image"
                )}

                <p>
                    Die Weihnachtsgurke ist heute vor allem
                    als ungewöhnlicher Christbaumschmuck
                    bekannt. Historische Quellen legen
                    jedoch nahe, dass ihr ursprünglich
                    eine weitaus größere Bedeutung zukam.
                </p>

                <p>
                    Verschiedene Überlieferungen beschreiben
                    sie als Trägerin außergewöhnlicher
                    weihnachtlicher Eigenschaften.
                </p>

                <p>
                    Ob diesen Berichten ein tatsächliches
                    Phänomen zugrunde liegt oder ob sie
                    ausschließlich dem Bereich der
                    Mythologie zuzuordnen sind, ist
                    bislang ungeklärt.
                </p>

                <p>
                    Im Rahmen der Nordpoler Kulturwochen
                    werde ich einige meiner bisherigen
                    Forschungsergebnisse vorstellen.
                </p>
            `
        },
        {
            date: "02.11.2026",
            title: "Einladung zu den Nordpoler Kulturwochen 2026",
            text: `
                <p>
                    Auch in diesem Jahr freue ich mich,
                    mit einer öffentlichen Vortragsreihe
                    an den Nordpoler Kulturwochen
                    teilnehmen zu dürfen.
                </p>

                <p>
                    Unter dem Titel
                    <b>Weihnachten zwischen Mythos,
                    Geschichte und Wissenschaft</b>
                    werde ich an vier Abenden ausgewählte
                    Aspekte meiner Forschung vorstellen.
                </p>

                <p>
                    Der Eintritt ist frei.
                </p>

                <p>
                    ${link("lectures", "Zum vollständigen Vortragsprogramm")}
                </p>
            `
        },
        {
            date: "03.10.2026",
            title: "Fünf außergewöhnliche Neuerwerbungen meiner Privatsammlung",
            text: `
                <p>
                    In den vergangenen Monaten konnte
                    ich meine Sammlung um fünf
                    bemerkenswerte historische
                    Weihnachtsobjekte erweitern.
                </p>

                <p>
                    Die wissenschaftliche Erfassung
                    und Katalogisierung der Stücke
                    ist inzwischen abgeschlossen.
                </p>

                <p>
                    Ausgewählte Objekte können Sie
                    in meinem digitalen
                    Sammlungskatalog betrachten.
                </p>

                <p>
                    ${link("collection", "Zu meiner Sammlung")}
                </p>
            `
        },
        {
            date: "21.09.2026",
            title: "Vergessene Weihnachtsbräuche des hohen Nordens",
            text: `
                <p>
                    Zahlreiche Weihnachtsbräuche,
                    die über Generationen weitergegeben
                    wurden, geraten zunehmend
                    in Vergessenheit.
                </p>

                <p>
                    Besonders die mündlichen
                    Überlieferungen kleinerer
                    Wichtelgemeinschaften stellen
                    eine wertvolle Quelle für die
                    historische Weihnachtsforschung dar.
                </p>

                <p>
                    Ich freue mich über Hinweise
                    auf bislang nicht dokumentierte
                    Traditionen.
                </p>
            `
        },
        {
            date: "14.08.2026",
            title: "Der Weihnachtsstern – zwischen Mythos und Geschichte",
            text: `
                <p>
                    Kaum ein weihnachtliches Symbol
                    besitzt eine vergleichbare
                    kulturhistorische Bedeutung
                    wie der Weihnachtsstern.
                </p>

                <p>
                    Seine Darstellung findet sich
                    in zahlreichen historischen
                    Quellen und Überlieferungen.
                </p>

                <p>
                    Die Frage nach seinem tatsächlichen
                    Ursprung beschäftigt mich
                    bereits seit vielen Jahren.
                </p>
            `
        }
    ];


    // ========================================
    // STARTSEITE
    // ========================================

    function renderHome() {
        return `
            <div class="tg-welcome">

                <h2>Herzlich Willkommen!</h2>

                ${image(
                    "portrait.png",
                    "Prof. Dr. Dr. Theodor Tannengrün",
                    "tg-portrait"
                )}

                <p>
                    Sehr geehrte Besucherinnen und Besucher,
                </p>

                <p>
                    ich begrüße Sie herzlich auf meiner
                    persönlichen Internetpräsenz.
                </p>

                <p>
                    Seit über vier Jahrzehnten widme ich
                    mich der wissenschaftlichen Erforschung
                    des Weihnachtsfestes, seiner Geschichte,
                    seiner Traditionen und seiner
                    außergewöhnlichen Phänomene.
                </p>

                <p>
                    Auf diesen Seiten möchte ich Ihnen
                    einen Einblick in meine wissenschaftliche
                    Tätigkeit und meine private Sammlung
                    historischer Weihnachtsobjekte ermöglichen.
                </p>

                <p>
                    Mit weihnachtlichen Grüßen
                </p>

                <p class="tg-signature">
                    Ihr Prof. Dr. Dr. Theodor Tannengrün
                </p>

            </div>

            <hr>

            <div class="tg-news-box">

                <span class="tg-blink">!!! NEU !!!</span>

                <h3>Aktuelle Forschungsergebnisse</h3>

                <p>
                    Ein möglicher Durchbruch
                    in der Weihnachtsforschung
                </p>

                ${link("news", "Hier weiterlesen!")}

            </div>

            <hr>

            <div class="tg-center">

                ${image(
                    "weihnachtsbaum.png",
                    "Frohe Weihnachten",
                    "tg-christmas-picture"
                )}

                <p>
                    Ich wünsche allen Besuchern
                    eine besinnliche Adventszeit!
                </p>

            </div>
        `;
    }


    // ========================================
    // ÜBER MICH
    // ========================================

    function renderAbout() {
        return `
            <h2>Über meine Person</h2>

            ${image(
                "portrait.png",
                "Professor Tannengrün",
                "tg-portrait"
            )}

            <h3>Prof. Dr. Dr. Theodor Tannengrün</h3>

            <p>
                Professor für historische
                Weihnachtswissenschaften a. D.
            </p>

            <p>
                Meine Begeisterung für Weihnachten
                reicht bis in meine früheste
                Kindheit zurück.
            </p>

            <p>
                Da ich einen großen Teil meiner
                Kindheit in einem nordpolaren
                Kinderheim verbrachte, begegnete
                mir das Weihnachtsfest zunächst
                vor allem in Geschichten,
                Überlieferungen und Büchern.
            </p>

            <p>
                Schon damals beschäftigte mich
                die Frage, was Weihnachten
                eigentlich zu Weihnachten macht.
            </p>

            <h3>Wissenschaftlicher Werdegang</h3>

            <table class="tg-table">
                <tr>
                    <th>Zeitraum</th>
                    <th>Tätigkeit</th>
                </tr>
                <tr>
                    <td>1974–1979</td>
                    <td>
                        Studium der Geschichte und
                        Weihnachtswissenschaften
                    </td>
                </tr>
                <tr>
                    <td>1983</td>
                    <td>Erste Promotion</td>
                </tr>
                <tr>
                    <td>1989</td>
                    <td>Zweite Promotion</td>
                </tr>
                <tr>
                    <td>1994–2018</td>
                    <td>
                        Professur an der
                        Universität Nordpol
                    </td>
                </tr>
                <tr>
                    <td>Seit 2018</td>
                    <td>
                        Unabhängige Forschung
                        und Sammlungstätigkeit
                    </td>
                </tr>
            </table>

            <p>
                Auch nach meiner Emeritierung
                widme ich mich weiterhin mit
                großer Leidenschaft der Erforschung
                weihnachtlicher Phänomene.
            </p>
        `;
    }


    // ========================================
    // FORSCHUNG
    // ========================================

    function renderResearch() {
        return `
            <h2>Meine Forschung</h2>

            <h3>1. Ursprung der Weihnachtsmagie</h3>

            <p>
                Die Weihnachtsmagie zählt zu den
                bedeutendsten und zugleich am wenigsten
                verstandenen Phänomenen unserer Kultur.
            </p>

            <p>
                Meine Forschung beschäftigt sich
                insbesondere mit der Frage, unter
                welchen Voraussetzungen sie entsteht
                und ob sich ihre Eigenschaften
                wissenschaftlich beschreiben lassen.
            </p>

            <hr>

            <h3>2. Historische Weihnachtsartefakte</h3>

            <p>
                Historische Gegenstände ermöglichen
                einen unmittelbaren Zugang zu
                vergangenen Weihnachtstraditionen.
            </p>

            <p>
                Ihre Erfassung, Untersuchung und
                Konservierung bilden daher einen
                weiteren Schwerpunkt meiner Tätigkeit.
            </p>

            <p>
                ${link("collection", "Ausgewählte Objekte meiner Sammlung")}
            </p>

            <hr>

            <h3>3. Mythologische Weihnachtswesen</h3>

            <p>
                Historische Quellen berichten von
                zahlreichen Wesen, denen besondere
                weihnachtliche Eigenschaften
                zugeschrieben werden.
            </p>

            <p>
                Nicht alle dieser Überlieferungen
                konnten bislang wissenschaftlich
                untersucht werden.
            </p>

            <hr>

            <h3>4. Die Weihnachtsgurke</h3>

            <p class="tg-latin">
                Cucumis sativus natalis
            </p>

            ${image(
                "weihnachtsgurke.png",
                "Historische botanische Darstellung",
                "tg-research-image"
            )}

            <p>
                Ein besonderes Interesse gilt der
                in verschiedenen historischen Quellen
                erwähnten Weihnachtsgurke.
            </p>

            <p>
                Während sie heute überwiegend als
                dekoratives Element wahrgenommen
                wird, schreiben ihr ältere
                Überlieferungen eine besondere
                Verbindung zur Weihnachtsmagie zu.
            </p>

            <p>
                Ob es sich hierbei lediglich um
                eine symbolische Darstellung
                handelt, ist Gegenstand meiner
                gegenwärtigen Untersuchungen.
            </p>

            <p>
                Bislang konnte kein zweifelsfrei
                identifiziertes lebendes Exemplar
                wissenschaftlich dokumentiert werden.
            </p>

            <p>
                ${link("news", "Aktuelle Beiträge zu meiner Forschung")}
            </p>
        `;
    }


    // ========================================
    // SAMMLUNG
    // ========================================

    function renderCollection() {
        return `
            <h2>Meine private Weihnachtssammlung</h2>

            <p>
                Seit vielen Jahrzehnten sammle,
                dokumentiere und konserviere ich
                historische Weihnachtsobjekte.
            </p>

            <p>
                Nachfolgend finden Sie eine kleine
                Auswahl aus meinem privaten Bestand.
            </p>

            <p class="tg-small">
                Durch Anklicken der Fotografien
                können Sie diese vergrößern.
            </p>

            ${collection.map(item => `
                <div class="tg-collection-item">

                    <h3>
                        Inventar-Nr. ${item.id}
                    </h3>

                    <button
                        class="tg-image-button"
                        data-image="sammlung-${item.id}.png"
                        data-caption="${item.title}"
                    >
                        ${image(
                            `sammlung-${item.id}.png`,
                            item.title,
                            "tg-collection-image"
                        )}
                    </button>

                    <h4>${item.title}</h4>

                    <p>
                        <b>Datierung:</b> ${item.date}
                    </p>

                    <p>${item.description}</p>

                </div>

                <hr>

            `).join("")}

            <p>
                <i>
                    Weitere Objekte werden nach
                    Abschluss ihrer wissenschaftlichen
                    Erfassung ergänzt.
                </i>
            </p>
        `;
    }


    // ========================================
    // PUBLIKATIONEN
    // ========================================

    function renderPublications() {
        return `
            <h2>Meine Publikationen</h2>

            <p>
                Eine Auswahl meiner wissenschaftlichen
                Veröffentlichungen.
            </p>

            <h3>Monografien</h3>

            <ol>
                <li>
                    Tannengrün, T. (1983):
                    <i>Weihnachten im Wandel der Jahrhunderte.</i>
                    Nordpoler Universitätsverlag.
                </li>

                <li>
                    Tannengrün, T. (1989):
                    <i>Grundlagen einer historischen
                    Weihnachtsmagieforschung.</i>
                    Nordpol.
                </li>

                <li>
                    Tannengrün, T. (2004):
                    <i>Die vergessenen Weihnachtswesen
                    des hohen Nordens.</i>
                    Nordpoler Universitätsverlag.
                </li>

                <li>
                    Tannengrün, T. (2012):
                    <i>Von Sternen, Schlitten und
                    historischen Weihnachtsartefakten.</i>
                    Nordpol.
                </li>

                <li>
                    Tannengrün, T. (2021):
                    <i>Das Wesen der Weihnachtsmagie.</i>
                    Nordpol.
                </li>
            </ol>

            <hr>

            <h3>Wissenschaftliche Aufsätze</h3>

            <ul>
                <li>
                    1998: Zur historischen Entwicklung
                    der Wichtelmütze.
                </li>

                <li>
                    2007: Die akustische Bedeutung
                    historischer Schlittenglöckchen.
                </li>

                <li>
                    2015: Weihnachtsmagie als
                    kulturübergreifendes Phänomen.
                </li>

                <li>
                    2019: Cucumis sativus natalis –
                    eine vergessene Überlieferung.
                </li>

                <li>
                    2024: Zur Frage der Erhaltung
                    weihnachtlicher Eigenschaften
                    historischer Artefakte.
                </li>
            </ul>

            <p class="tg-small">
                Vollständige Publikationsliste
                auf schriftliche Anfrage.
            </p>
        `;
    }


    // ========================================
    // AKTUELLES
    // ========================================

    function renderNews() {
        return `
            <h2>Aktuelles</h2>

            ${articles.map((article, index) => `
                <article class="tg-article">

                    <div class="tg-article-date">
                        ${article.date}
                        ${index === 0
                            ? '<span class="tg-blink"> NEU!</span>'
                            : ""}
                    </div>

                    <h3>${article.title}</h3>

                    ${article.text}

                </article>

                <hr>

            `).join("")}
        `;
    }


    // ========================================
    // VORTRÄGE
    // ========================================

    function renderLectures() {
        return `
            <h2>Vorträge und Veranstaltungen</h2>

            <div class="tg-event-box">

                <h3>Nordpoler Kulturwochen 2026</h3>

                <p>Öffentliche Vortragsreihe</p>

                <h3>
                    Weihnachten zwischen Mythos,
                    Geschichte und Wissenschaft
                </h3>

                <p>
                    Prof. Dr. Dr. Theodor Tannengrün
                </p>

                <hr>

                <h4>18. November 2026 – 19:00 Uhr</h4>

                <p>
                    Die Weihnachtsgurke –
                    Ursprung und Bedeutung
                    einer außergewöhnlichen Tradition
                </p>

                <hr>

                <h4>22. November 2026 – 19:00 Uhr</h4>

                <p>
                    Weihnachtsmagie –
                    Mythos oder wissenschaftliches Phänomen?
                </p>

                <hr>

                <h4>25. November 2026 – 19:00 Uhr</h4>

                <p>
                    Historische Weihnachtsartefakte
                    und ihre außergewöhnlichen Eigenschaften
                </p>

                <hr>

                <h4>28. November 2026 – 19:00 Uhr</h4>

                <p>
                    Auf der Suche nach dem
                    Ursprung der Weihnachtsmagie
                </p>

                <hr>

                <p>
                    <b>Veranstaltungsort:</b><br>
                    Kulturhaus Nordpol
                </p>

                <p>
                    Eintritt frei!
                </p>

            </div>

            <p>
                Weitere Vortragstermine
                werden an dieser Stelle bekannt gegeben.
            </p>
        `;
    }


    // ========================================
    // KONTAKT
    // ========================================

    function renderContact() {
        return `
            <h2>Kontakt</h2>

            <p>
                Prof. Dr. Dr. Theodor Tannengrün
            </p>

            <p>
                Unabhängige Weihnachtsforschung
                und historische Sammlungen
            </p>

            <p>
                <b>E-Mail:</b><br>

                <span class="tg-fake-link">
                    professor@tannengruen.np
                </span>
            </p>

            <p>
                Wissenschaftliche Anfragen,
                Hinweise auf historische Quellen
                sowie Angebote interessanter
                Sammlungsobjekte sind jederzeit
                willkommen.
            </p>

            <hr>

            <h3>Besichtigung meiner Privatsammlung</h3>

            <p>
                Meine Sammlung ist nicht
                öffentlich zugänglich.
            </p>

            <p>
                Besichtigungen sind ausschließlich
                nach vorheriger persönlicher
                Vereinbarung möglich.
            </p>
        `;
    }


    // ========================================
    // SEITENAUSWAHL
    // ========================================

    const renderers = {
        home: renderHome,
        about: renderAbout,
        research: renderResearch,
        collection: renderCollection,
        publications: renderPublications,
        news: renderNews,
        lectures: renderLectures,
        contact: renderContact
    };

    const renderPage = renderers[page] || renderHome;


    // ========================================
    // GEMEINSAMES SEITENLAYOUT
    // ========================================

    container.innerHTML = `
        <div class="tg-site">

            <header class="tg-header">

                <div class="tg-decoration">
                    ★ 🎄 ★ 🎄 ★
                </div>

                <div class="tg-header-small">
                    Persönliche Homepage von
                </div>

                <h1>
                    Prof. Dr. Dr.<br>
                    Theodor Tannengrün
                </h1>

                <p>
                    Weihnachtsforscher – Historiker – Sammler
                </p>

                <div class="tg-decoration">
                    ★ 🎄 ★ 🎄 ★
                </div>

            </header>

            <div class="tg-marquee">
                <span>
                    *** Herzlich Willkommen auf meiner
                    Homepage! *** Frohe Weihnachten! ***
                </span>
            </div>

            <nav class="tg-navigation">

                ${Object.entries(pages).map(([key, title]) => `
                    <a
                        href="#"
                        data-page="${key}"
                        class="${page === key
                            ? "tg-current-page"
                            : ""}"
                    >
                        ${title}
                    </a>
                `).join("")}

            </nav>

            <main class="tg-content">
                ${renderPage()}
            </main>

            <footer class="tg-footer">

                <hr>

                <p>
                    Sie sind Besucher Nr.:
                </p>

                <div class="tg-counter">
                    ${"00002417".split("").map(number => `
                        <span>${number}</span>
                    `).join("")}
                </div>

                <p>
                    Letzte Aktualisierung: 26.11.2026
                </p>

                <p>
                    Optimiert für eine Bildschirmauflösung
                    von 1024 × 768 Pixeln.
                </p>

                <div class="tg-html-badge">
                    MADE WITH<br>
                    <b>HTML</b>
                </div>

                <p>
                    Diese Homepage wurde
                    eigenständig in HTML erstellt.
                </p>

                <p>
                    © 2004–2026<br>
                    Prof. Dr. Dr. Theodor Tannengrün
                </p>

                <p>Alle Rechte vorbehalten.</p>

                ${link("home", "Zurück zur Startseite")}

            </footer>

        </div>
    `;


    // ========================================
    // NAVIGATION
    // ========================================

    container.querySelectorAll("[data-page]")
        .forEach(element => {

            element.addEventListener("click", event => {

                event.preventDefault();

                const target = element.dataset.page;

                navigate(
                    target,
                    `${pages[target]} – Prof. Tannengrün`,
                    target === "home"
                        ? domain
                        : `${domain}/${target}.html`
                );

            });

        });


    // ========================================
    // BILDVERGRÖSSERUNG
    // ========================================

    container.querySelectorAll("[data-image]")
        .forEach(button => {

            button.addEventListener("click", () => {

                const site =
                    container.querySelector(".tg-site");

                const overlay =
                    document.createElement("div");

                overlay.className = "tg-lightbox";

                overlay.innerHTML = `
                    <div class="tg-lightbox-content">

                        <button class="tg-lightbox-close">
                            ×
                        </button>

                        <img
                            src="${base}${button.dataset.image}"
                            alt="${button.dataset.caption}"
                        >

                        <p>${button.dataset.caption}</p>

                    </div>
                `;

                site.appendChild(overlay);

                overlay.querySelector(".tg-lightbox-close")
                    .addEventListener("click", () => {
                        overlay.remove();
                    });

                overlay.addEventListener("click", event => {

                    if (event.target === overlay) {
                        overlay.remove();
                    }

                });

            });

        });

});
