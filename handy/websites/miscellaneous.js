// ========================================
// NORDPOLNET – WEITERE WEBSEITEN
// ========================================


// ========================================
// NORDPOLSuche
// ========================================

registerWebsite("search", function (container, page) {

    const searches = {

        "glitzer-teppich": {
            query: "Wie bekommt man Glitzer aus dem Teppich?",
            results: [
                [
                    "Haushaltswichtel.np",
                    "Glitzer aus dem Teppich entfernen: 7 Tipps",
                    "Mit einem Staubsauger, Klebeband und viel Geduld lassen sich kleinere Mengen Bastelglitzer entfernen."
                ],
                [
                    "WichtelForum.np",
                    "Hilfe! 5 kg Glitzer auf meinem Teppich!",
                    "Benutzer GlitzerGustav: Ich würde einen neuen Teppich kaufen."
                ],
                [
                    "NordpolVersicherung.np",
                    "Sind Glitzerschäden versichert?",
                    "Schäden durch vorsätzliches oder grob fahrlässiges Verteilen von Bastelglitzer sind ausgeschlossen."
                ]
            ]
        },

        "glitzer-augen": {
            query: "Wie bekommt man Glitzer aus den Augen?",
            results: [
                [
                    "WichtelGesundheit.np",
                    "Fremdkörper im Auge – was tun?",
                    "Nicht reiben! Bei anhaltenden Beschwerden sollte medizinische Hilfe in Anspruch genommen werden."
                ],
                [
                    "Glitzer24.np",
                    "Bastelglitzer ist kein Kosmetikglitzer",
                    "Unsere Produkte sind ausschließlich für Bastelarbeiten vorgesehen."
                ],
                [
                    "WichtelForum.np",
                    "Ich sehe seit gestern alles glitzern",
                    "12 Antworten · Thema geschlossen"
                ]
            ]
        },

        "plaetzchen-verbrannt": {
            query: "Kann man verbrannte Plätzchen noch retten?",
            results: [
                [
                    "KeksKoch.np",
                    "Plätzchen zu dunkel geworden?",
                    "Bei leicht gebräunten Plätzchen können Sie die dunklen Stellen vorsichtig entfernen."
                ],
                [
                    "NordpolFeuerwehr.np",
                    "Sicherheit in der Weihnachtsbäckerei",
                    "Lassen Sie einen eingeschalteten Backofen niemals unbeaufsichtigt."
                ],
                [
                    "WichtelForum.np",
                    "Plätzchen komplett schwarz – noch essbar?",
                    "Beste Antwort: Nein, Pickolo."
                ]
            ]
        },

        "fruchtfliegen-gefuehle": {
            query: "Haben Fruchtfliegen Gefühle?",
            results: [
                [
                    "WichtelWiki.np",
                    "Fruchtfliege – Verhalten und Lebensweise",
                    "Fruchtfliegen reagieren auf verschiedene Umweltreize und zeigen komplexe Verhaltensweisen."
                ],
                [
                    "NordpolForschung.np",
                    "Was empfinden Insekten?",
                    "Die Frage nach dem subjektiven Erleben von Insekten ist Gegenstand wissenschaftlicher Forschung."
                ],
                [
                    "FruchtfliegenEx.np",
                    "Ihre Gefühle sind uns egal.",
                    "Entdecken Sie jetzt unser neues Fruchtfliegen-Abwehrsystem!"
                ]
            ]
        },

        "glitzer-essen": {
            query: "Kann man Bastelglitzer essen?",
            results: [
                [
                    "WichtelGesundheit.np",
                    "Bastelglitzer ist nicht zum Verzehr geeignet",
                    "Verwenden Sie für Lebensmittel ausschließlich ausdrücklich als essbar gekennzeichnete Produkte."
                ],
                [
                    "KeksKoch.np",
                    "Essbarer Glitzer für Weihnachtsplätzchen",
                    "So verleihen Sie Ihrem Gebäck einen festlichen Glanz."
                ],
                [
                    "Glitzer24.np",
                    "Häufig gestellte Fragen",
                    "Nein. Auch unser Glitzer mit Erdbeerduft ist nicht essbar."
                ]
            ]
        },

        "fruchtfliegen-rache": {
            query: "Können Fruchtfliegen sich rächen?",
            results: [
                [
                    "NordpolForschung.np",
                    "Sozialverhalten bei Fruchtfliegen",
                    "Für gezielte Racheaktionen bei Fruchtfliegen gibt es keine wissenschaftlichen Belege."
                ],
                [
                    "WichtelForum.np",
                    "Fruchtfliegen verfolgen mich persönlich",
                    "Benutzer Pickolo2412: Bei mir ist das aber anders."
                ],
                [
                    "FruchtfliegenEx.np",
                    "Kennen Sie Ihren Feind!",
                    "Sie beobachten Sie. Sie vermehren sich. Sie warten auf den richtigen Moment."
                ]
            ]
        },

        "vergessen": {
            query: "Was wollte ich gerade googeln?",
            results: [
                [
                    "WichtelGesundheit.np",
                    "Warum vergessen wir, was wir gerade tun wollten?",
                    "Ablenkungen können dazu führen, dass Informationen aus dem Arbeitsgedächtnis verloren gehen."
                ],
                [
                    "WichtelForum.np",
                    "Ich habe vergessen, was ich vergessen habe",
                    "Benutzer Pickolo2412: Danke für eure Antworten. Worum ging es nochmal?"
                ],
                [
                    "NordpolSuche.np",
                    "Ihre letzten Suchanfragen",
                    "Fruchtfliegen, Bastelglitzer, verbrannte Plätzchen und weitere Themen."
                ]
            ]
        }

    };

    const data = searches[page] || searches["vergessen"];

    container.innerHTML = `
        <div class="mx-site mx-search">

            <div class="mx-search-logo">
                <span>N</span><span>o</span><span>r</span><span>d</span><span>p</span><span>o</span><span>l</span>
            </div>

            <div class="mx-search-box">
                🔍 ${data.query}
            </div>

            <div class="mx-search-nav">
                <b>Alle</b>
                <span>Bilder</span>
                <span>Videos</span>
                <span>Shopping</span>
            </div>

            <div class="mx-muted mx-search-count">
                Suchergebnisse
            </div>

            ${data.results.map(result => `
                <div class="mx-search-result">
                    <div class="mx-search-domain">
                        🌐 ${result[0]}
                    </div>
                    <h3>${result[1]}</h3>
                    <p>${result[2]}</p>
                </div>
            `).join("")}

            <div class="mx-center mx-muted">
                Ende der Suchergebnisse
            </div>

        </div>
    `;

});


// ========================================
// FRUCHTFLIEGENEX
// ========================================

registerWebsite("fruchtfliegenex", function (container) {

    container.innerHTML = `
        <div class="mx-site mx-ex">

            <div class="mx-ex-brand">
                🎯 FRUCHTFLIEGEN<span>EX</span>
            </div>

            <div class="mx-ex-hero">

                <div class="mx-ex-fly">🪰</div>

                <div class="mx-ex-warning">
                    ⚠ BEDROHUNGSSTUFE ROT
                </div>

                <h1>KENNEN SIE<br>IHREN FEIND?</h1>

                <p>
                    Sie beobachten Sie.<br>
                    Sie vermehren sich.<br>
                    Sie warten auf den richtigen Moment.
                </p>

            </div>

            <div class="mx-pad">

                <div class="mx-ex-label">
                    UNSER STÄRKSTES SYSTEM
                </div>

                <h2>FruchtfliegenEx 3000 PRO MAX</h2>

                <div class="mx-ex-product">
                    🎯
                    <span>🪰</span>
                </div>

                <p>
                    Entwickelt für besonders hartnäckige
                    Fruchtfliegenprobleme.
                </p>

                <ul>
                    <li>Professionelles Abwehrsystem</li>
                    <li>Innovative Lockstofftechnologie</li>
                    <li>Für Küche und Wohnbereich</li>
                    <li>Inklusive Feinderkennungsratgeber</li>
                </ul>

                <div class="mx-price">39,99 NT</div>

                <div class="mx-ex-cta">
                    SCHLAGEN SIE ZURÜCK!
                </div>

                <h2>Kundenbewertungen</h2>

                <div class="mx-review">

                    <div class="mx-stars">★★★★★</div>

                    <b>Pickolo D.</b>

                    <div class="mx-muted">
                        Verifizierter Kauf
                    </div>

                    <p>
                        Die Fruchtfliegen sind jetzt nicht
                        mehr in der Küche. Ich glaube,
                        sie sind im Schlafzimmer.
                        Trotzdem tolles Produkt.
                    </p>

                </div>

                <div class="mx-review">

                    <div class="mx-stars">★★☆☆☆</div>

                    <b>Gustav G.</b>

                    <p>
                        Habe aus Versehen meinen
                        Obstkorb entsorgt.
                    </p>

                </div>

                <p class="mx-muted">
                    Keine Erfolgsgarantie bei
                    organisierten Fruchtfliegengruppen.
                </p>

            </div>

        </div>
    `;

});


// ========================================
// WICHTELPIN
// ========================================

registerWebsite("wichtelpin", function (container, page) {

    const boards = {

        streiche: {
            title: "24 lustige Wichtelstreiche",
            pins: [
                ["🧻", "Toilettenpapier-Schneemann", "#dce9f2"],
                ["👀", "Wackelaugen auf Lebensmitteln", "#f7e1a3"],
                ["🧦", "Socken am Weihnachtsbaum", "#d7e4c4"],
                ["🍌", "Bananen mit Gesichtern", "#fff1ad"],
                ["❄️", "Schneeengel aus Mehl", "#e5e9ef"],
                ["🎈", "Ein Zimmer voller Luftballons", "#f5c5ce"],
                ["🥄", "Besteck in Geschenkpapier", "#dfc9ef"],
                ["🪥", "Zahnbürsten-Weihnachtsparade", "#d1e8e1"]
            ]
        },

        wichteltueren: {
            title: "Magische Wichteltüren",
            pins: [
                ["🚪", "Eine Tür für deinen Wichtel", "#ddc2a2"],
                ["🪴", "Miniatur-Wichtelgarten", "#d6e8c1"],
                ["🪜", "Kleine Holzleiter basteln", "#f1dfba"],
                ["📮", "Wichtelbriefkasten selber bauen", "#f4c3c0"],
                ["🛷", "Miniaturschlitten aus Holz", "#e3d6c1"],
                ["🕯️", "Weihnachtliche Mini-Dekoration", "#f2ddb0"]
            ]
        },

        geschenkverpackungen: {
            title: "Kreative Geschenkverpackungen",
            pins: [
                ["🎁", "Geschenke schön verpacken", "#efd0d0"],
                ["🎀", "Die perfekte Schleife", "#f0d7b4"],
                ["✂️", "Geschenkpapier selbst gestalten", "#d8e6d1"],
                ["⭐", "Sterne als Geschenkanhänger", "#f8e6b1"],
                ["🌲", "Natürliche Weihnachtsverpackung", "#d4e4cb"],
                ["✨", "Geschenke mit Glitzer dekorieren", "#e5d5ef"]
            ]
        }

    };

    const board = boards[page] || boards.streiche;

    container.innerHTML = `
        <div class="mx-site mx-pin">

            <div class="mx-pin-header">
                <span>Ⓟ</span> WichtelPin
            </div>

            <div class="mx-pin-search">
                🔍 ${board.title}
            </div>

            <div class="mx-pad">

                <h2>${board.title}</h2>

                <div class="mx-pin-grid">

                    ${board.pins.map((pin, index) => `
                        <div class="mx-pin-card">

                            <div
                                class="mx-pin-art"
                                style="
                                    background:${pin[2]};
                                    min-height:${index % 2 ? 35 : 44}cqw;
                                "
                            >
                                ${pin[0]}
                            </div>

                            <b>${pin[1]}</b>

                            <span class="mx-muted">
                                Weihnachtsideen
                            </span>

                        </div>
                    `).join("")}

                </div>

            </div>

        </div>
    `;

});


// ========================================
// KEKSKOCH
// ========================================

registerWebsite("kekskoch", function (container, page) {

    const recipes = {

        vanillekipferl: {
            icon: "🥐",
            title: "Omas klassische Vanillekipferl",
            time: "45 Minuten",
            difficulty: "Einfach",
            ingredients: [
                "250 g Mehl",
                "200 g Butter",
                "100 g gemahlene Mandeln",
                "80 g Zucker",
                "2 Päckchen Vanillezucker",
                "1 Prise Salz",
                "Puderzucker zum Bestäuben"
            ],
            steps: [
                "Alle Zutaten zu einem glatten Teig verkneten.",
                "Den Teig für 30 Minuten kalt stellen.",
                "Kleine Kipferl formen.",
                "Bei 175 °C etwa 12–15 Minuten backen.",
                "Die abgekühlten Kipferl mit Puderzucker bestäuben."
            ],
            comment:
                "Kann man da auch Mango reinmachen? Frage für einen Freund."
        },

        "ohne-backofen": {
            icon: "🍪",
            title: "Weihnachtsplätzchen ohne Backofen",
            time: "20 Minuten",
            difficulty: "Sehr einfach",
            ingredients: [
                "200 g Butterkekse",
                "100 g Frischkäse",
                "50 g gemahlene Mandeln",
                "1 TL Zimt",
                "Kokosraspeln"
            ],
            steps: [
                "Die Butterkekse fein zerbröseln.",
                "Mit Frischkäse, Mandeln und Zimt vermischen.",
                "Kleine Kugeln formen.",
                "In Kokosraspeln wälzen.",
                "Bis zum Servieren im Kühlschrank aufbewahren."
            ],
            comment:
                "Endlich ein Rezept, bei dem der Backofen nicht brennen kann. Danke!"
        }

    };

    const recipe = recipes[page] || recipes.vanillekipferl;

    container.innerHTML = `
        <div class="mx-site mx-recipe">

            <div class="mx-recipe-header">
                🍴 KeksKoch
            </div>

            <div class="mx-pad">

                <div class="mx-muted">
                    Rezepte › Weihnachten › Plätzchen
                </div>

                <h1>${recipe.title}</h1>

                <div class="mx-stars">★★★★★ 4,8</div>

                <div class="mx-recipe-art">
                    ${recipe.icon}
                </div>

                <div class="mx-recipe-meta">
                    <span>◷ ${recipe.time}</span>
                    <span>✓ ${recipe.difficulty}</span>
                </div>

                <h2>Zutaten</h2>

                ${recipe.ingredients.map(item => `
                    <label class="mx-ingredient">
                        <input type="checkbox">
                        ${item}
                    </label>
                `).join("")}

                <h2>Zubereitung</h2>

                <ol class="mx-recipe-steps">
                    ${recipe.steps.map(step => `
                        <li>${step}</li>
                    `).join("")}
                </ol>

                <h2>Kommentare</h2>

                <div class="mx-review">

                    <b>🥒 Pickolo2412</b>

                    <div class="mx-stars">★★★★★</div>

                    <p>${recipe.comment}</p>

                </div>

            </div>

        </div>
    `;

});


// ========================================
// WICHTELWIKI
// ========================================

registerWebsite("wichtelwiki", function (container) {

    container.innerHTML = `
        <div class="mx-site mx-wiki">

            <header class="mx-wiki-header">
                <span>🌐</span>
                <div>
                    WichtelWiki
                    <small>Die freie Weihnachtsenzyklopädie</small>
                </div>
            </header>

            <div class="mx-pad">

                <h1>Fruchtfliege</h1>

                <div class="mx-wiki-nav">
                    Artikel &nbsp; | &nbsp; Diskussion
                </div>

                <div class="mx-wiki-info">

                    <div class="mx-wiki-art">🪰</div>

                    <b>Fruchtfliegen</b>

                    <table>
                        <tr>
                            <td>Klasse:</td>
                            <td>Insekten</td>
                        </tr>
                        <tr>
                            <td>Ordnung:</td>
                            <td>Zweiflügler</td>
                        </tr>
                        <tr>
                            <td>Familie:</td>
                            <td>Taufliegen</td>
                        </tr>
                    </table>

                </div>

                <p>
                    Als <b>Fruchtfliegen</b> werden
                    umgangssprachlich verschiedene
                    kleine Fliegen bezeichnet,
                    die sich häufig in der Nähe
                    von reifem Obst aufhalten.
                </p>

                <h2>Lebensweise</h2>

                <p>
                    Fruchtfliegen ernähren sich unter
                    anderem von Mikroorganismen auf
                    gärenden Früchten.
                </p>

                <h2>Verbreitung</h2>

                <p>
                    Sie kommen weltweit vor und können
                    auch in beheizten Gebäuden am
                    Nordpol auftreten.
                </p>

                <h2>Verhalten</h2>

                <p>
                    Für die gelegentlich behauptete
                    gezielte Verfolgung einzelner
                    Weihnachtswichtel existieren
                    keine wissenschaftlichen Belege.
                </p>

                <div class="mx-wiki-notice">

                    Dieser Artikel wurde aufgrund
                    wiederholter unbelegter Änderungen
                    durch den Benutzer
                    <b>Pickolo2412</b>
                    vorübergehend für Bearbeitungen
                    gesperrt.

                </div>

                <p class="mx-muted">
                    Zuletzt bearbeitet am 24.11.2026
                </p>

            </div>

        </div>
    `;

});


// ========================================
// NORDPOLTUBE
// ========================================

registerWebsite("nordpoltube", function (container, page) {

    const videos = {

        geschenke: {
            icon: "🎁",
            title: "Geschenke verpacken für absolute Anfänger",
            channel: "Basteln mit Bert",
            views: "84.217 Aufrufe",
            duration: "12:48",
            comment:
                "Bei mir klebt jetzt das Geschenk am Tisch. Wie mache ich weiter?"
        },

        schleife: {
            icon: "🎀",
            title: "Die perfekte Geschenkschleife in 30 Sekunden!",
            channel: "Wichtel DIY",
            views: "126.432 Aufrufe",
            duration: "0:38",
            comment:
                "Habe das Video jetzt 47 Mal angeschaut. Meine Schleife sieht aus wie ein Knoten."
        }

    };

    const video = videos[page] || videos.geschenke;

    container.innerHTML = `
        <div class="mx-site mx-tube">

            <header class="mx-tube-header">
                <span>▶</span> NordpolTube
            </header>

            <div class="mx-video">

                <div class="mx-video-art">
                    ${video.icon}
                </div>

                <div class="mx-video-play">▶</div>

                <span class="mx-video-duration">
                    ${video.duration}
                </span>

            </div>

            <div class="mx-pad">

                <h2>${video.title}</h2>

                <div class="mx-muted">
                    ${video.views}
                </div>

                <div class="mx-channel">
                    <span>🎄</span>
                    <b>${video.channel}</b>
                    <div>Abonnieren</div>
                </div>

                <div class="mx-video-actions">
                    <span>👍 2.418</span>
                    <span>Teilen</span>
                    <span>Speichern</span>
                </div>

                <div class="mx-review">
                    <b>Videobeschreibung</b>
                    <p>
                        Mit dieser einfachen Anleitung
                        gelingt es garantiert jedem!
                    </p>
                </div>

                <h3>Kommentare</h3>

                <div class="mx-review">

                    <b>🥒 Pickolo2412</b>

                    <p>${video.comment}</p>

                    <div class="mx-muted">
                        👍 241
                    </div>

                </div>

                <div class="mx-review">

                    <b>🎄 ${video.channel}</b>

                    <p>
                        Lieber Pickolo, bitte versuche
                        es noch einmal ganz in Ruhe.
                    </p>

                </div>

            </div>

        </div>
    `;

});


// ========================================
// GLITZER24
// ========================================

registerWebsite("glitzer24", function (container) {

    container.innerHTML = `
        <div class="mx-site mx-glitter">

            <header class="mx-glitter-header">
                ✨ GLITZER24 ✨
                <small>Mehr Glitzer. Mehr Leben.</small>
            </header>

            <div class="mx-shop-banner">
                KOSTENLOSER VERSAND AB 50 NT
            </div>

            <div class="mx-pad">

                <div class="mx-muted">
                    Bastelbedarf › Glitzer › Großpackungen
                </div>

                <div class="mx-glitter-product">
                    <span>✨</span>
                    <b>5 KG</b>
                    <small>BASTELGLITZER XXL</small>
                </div>

                <h1>Bastelglitzer XXL – 5 kg</h1>

                <div class="mx-stars">
                    ★★★★★ 4,9
                </div>

                <p>
                    Für alle, die einfach nicht
                    genug Glitzer bekommen können.
                </p>

                <div class="mx-price">59,99 NT</div>

                <div class="mx-stock">
                    ● Auf Lager
                </div>

                <div class="mx-shop-button">
                    🛒 In den Warenkorb
                </div>

                <div class="mx-glitter-notice">
                    Beliebt bei Großverbrauchern
                    und professionellen Bastelwichteln.
                </div>

                <h2>Produktdetails</h2>

                <ul>
                    <li>5 kg feinster Bastelglitzer</li>
                    <li>Verschiedene Farben</li>
                    <li>Wiederverschließbarer Behälter</li>
                    <li>Nicht zum Verzehr geeignet</li>
                </ul>

                <h2>Kundenbewertungen</h2>

                <div class="mx-review">

                    <div class="mx-stars">★★★★★</div>

                    <b>Pickolo D.</b>

                    <p>
                        Habe direkt drei bestellt.
                        Sicher ist sicher!
                    </p>

                </div>

                <div class="mx-review">

                    <div class="mx-stars">★★★☆☆</div>

                    <b>Frieda F.</b>

                    <p>
                        Sehr schöner Glitzer.
                        Leider wohnt er jetzt bei mir.
                    </p>

                </div>

            </div>

        </div>
    `;

});


// ========================================
// RUDOLPH COSMETICS
// ========================================

registerWebsite("rudolphcosmetics", function (container) {

    container.innerHTML = `
        <div class="mx-site mx-luxury">

            <header class="mx-luxury-header">
                RUDOLPH
                <small>C O S M E T I C S</small>
            </header>

            <div class="mx-luxury-hero">

                <div class="mx-nose">🔴</div>

                <span>THE SIGNATURE COLLECTION</span>

                <h1>Born to shine.</h1>

                <p>
                    Weil eine gewöhnliche Nase
                    nicht genug ist.
                </p>

            </div>

            <div class="mx-pad">

                <h2>Red Nose Elixir</h2>

                <p>
                    Exklusive Nasenpflege für
                    außergewöhnliche Rentiere.
                </p>

                <div class="mx-luxury-bottle">
                    <div>R</div>
                    <small>RED NOSE<br>ELIXIR</small>
                </div>

                <p>
                    Inspiriert von Rudolphs
                    unverwechselbarem Strahlen.
                </p>

                <div class="mx-price">129,00 NT</div>

                <div class="mx-luxury-button">
                    DISCOVER THE GLOW
                </div>

                <blockquote>
                    „Eine leuchtende Nase ist
                    keine Frage des Zufalls.
                    Sie ist eine Lebenseinstellung.“
                </blockquote>

                <p>— Rudolph</p>

                <p class="mx-muted">
                    Nicht zur Wiederherstellung
                    verlorener Flugfähigkeiten geeignet.
                </p>

            </div>

        </div>
    `;

});


// ========================================
// SCHLITTENSCOUT24
// ========================================

registerWebsite("schlittenscout", function (container) {

    const sleds = [
        {
            icon: "🛷",
            title: "Nordpol Classic 2400",
            price: "2.450 NT",
            info: "EZ 2012 · 48.000 Flugkilometer",
            details: "Gepflegter Zustand, neue Kufen."
        },
        {
            icon: "🛷",
            title: "Santa Sport GT",
            price: "12.900 NT",
            info: "EZ 2024 · 8.200 Flugkilometer",
            details: "8-Rentier-Antrieb, beheizte Sitzbank."
        },
        {
            icon: "🛷",
            title: "Wichtel City Compact",
            price: "450 NT",
            info: "EZ 1998 · Flugleistung unbekannt",
            details: "Bastlerfahrzeug. Fliegt vermutlich."
        },
        {
            icon: "🛷",
            title: "Christmas Express XL",
            price: "24.900 NT",
            info: "EZ 2026 · 0 Flugkilometer",
            details: "Neufahrzeug mit XXL-Geschenkefach."
        }
    ];

    container.innerHTML = `
        <div class="mx-site mx-sled">

            <header class="mx-sled-header">
                SchlittenScout<span>24</span>
            </header>

            <div class="mx-pad">

                <h2>Finde deinen Traumschlitten</h2>

                <div class="mx-sled-filter">
                    Alle Marken ▾
                </div>

                <div class="mx-sled-filter">
                    Alle Preisklassen ▾
                </div>

                <p class="mx-muted">
                    4 passende Angebote
                </p>

                ${sleds.map(sled => `
                    <div class="mx-sled-card">

                        <div class="mx-sled-art">
                            ${sled.icon}
                        </div>

                        <div class="mx-pad">

                            <h3>${sled.title}</h3>

                            <div class="mx-price">
                                ${sled.price}
                            </div>

                            <p>${sled.info}</p>

                            <p>${sled.details}</p>

                        </div>

                    </div>
                `).join("")}

                <div class="mx-review">
                    <b>Hinweis</b>
                    <p>
                        Zum Führen eines motorisierten
                        oder rentierbetriebenen
                        Flugschlittens ist eine gültige
                        Flugschlittenlizenz erforderlich.
                    </p>
                </div>

            </div>

        </div>
    `;

});


// ========================================
// GURKISTAN AKTUELL
// ========================================

registerWebsite("gurkistan", function (container) {

    container.innerHTML = `
        <div class="mx-site mx-news">

            <header class="mx-news-header">
                <span>🥒</span>
                GURKISTAN<br>AKTUELL
                <small>
                    Nachrichten aus unserer Heimat
                </small>
            </header>

            <div class="mx-news-nav">
                Heimat · Politik · Kultur · Sport
            </div>

            <div class="mx-pad">

                <div class="mx-news-category">
                    HEIMAT
                </div>

                <div class="mx-news-art">🥒🏡🥒</div>

                <h1>
                    Gurkistan bereitet sich
                    auf die Feiertage vor
                </h1>

                <p class="mx-muted">28.11.2026</p>

                <p>
                    Die Vorbereitungen für das
                    traditionelle Winterfest laufen
                    auf Hochtouren.
                    Zahlreiche ausgewanderte Gurken
                    werden in den kommenden Wochen
                    in ihrer Heimat erwartet.
                </p>

                <hr>

                <div class="mx-news-category">
                    WIRTSCHAFT
                </div>

                <h2>
                    Gurkenpreise erreichen
                    neues Rekordhoch
                </h2>

                <p>
                    Die Nachfrage nach hochwertigen
                    Gurkengläsern ist in diesem Jahr
                    erneut gestiegen.
                </p>

                <hr>

                <div class="mx-news-category">
                    GESELLSCHAFT
                </div>

                <h2>
                    Auswandern an den Nordpol:
                    Ein Traum für viele junge Gurken
                </h2>

                <p>
                    Immer mehr junge Gurken suchen
                    ihr Glück außerhalb Gurkistans.
                    Besonders beliebt sind Tätigkeiten
                    in der Weihnachtsbranche.
                </p>

                <hr>

                <div class="mx-news-category">
                    SPORT
                </div>

                <h2>
                    FC Dillingen gewinnt
                    das große Gurkenderby
                </h2>

                <p>
                    Mit einem 2:1-Erfolg gegen
                    Eintracht Essigstadt sichert sich
                    die Mannschaft den Tabellenplatz
                    an der Spitze.
                </p>

            </div>

        </div>
    `;

});


// ========================================
// GURKENRECHTE E. V.
// ========================================

registerWebsite("gurkenrechte", function (container) {

    container.innerHTML = `
        <div class="mx-site mx-rights">

            <header class="mx-rights-header">
                🥒✊ GURKENRECHTE E. V.
            </header>

            <div class="mx-rights-hero">

                <div>🥒</div>

                <h1>
                    GURKEN SIND<br>
                    KEINE BEILAGE.
                </h1>

                <p>
                    Für eine Welt ohne
                    Gurkendiskriminierung.
                </p>

            </div>

            <div class="mx-pad">

                <h2>Unsere Mission</h2>

                <p>
                    Wir setzen uns für die Freiheit,
                    Gleichberechtigung und
                    Selbstbestimmung aller Gurken ein.
                </p>

                <h2>Unsere Forderungen</h2>

                <div class="mx-rights-card">
                    <b>01 – Freiheit</b>
                    <p>
                        Keine Gurke soll gegen ihren
                        Willen in einem Glas leben müssen.
                    </p>
                </div>

                <div class="mx-rights-card">
                    <b>02 – Gleichberechtigung</b>
                    <p>
                        Gleiche berufliche Chancen
                        für Gurken und Weihnachtswichtel.
                    </p>
                </div>

                <div class="mx-rights-card">
                    <b>03 – Würde</b>
                    <p>
                        Schluss mit diskriminierenden
                        Bezeichnungen wie
                        „saure Gurke“.
                    </p>
                </div>

                <h2>Werde aktiv!</h2>

                <div class="mx-rights-button">
                    Gemeinsam für Gurkenrechte
                </div>

                <div class="mx-review">

                    <b>Wichtiger Hinweis</b>

                    <p>
                        Bitte befreien Sie keine
                        Gurken eigenmächtig aus
                        Supermarktregalen.
                    </p>

                    <p>
                        Solche Aktionen können zu
                        Hausverboten führen und
                        schaden unserer gemeinsamen Sache.
                    </p>

                </div>

            </div>

        </div>
    `;

});
