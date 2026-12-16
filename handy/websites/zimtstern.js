
registerWebsite("zimtstern", function (container, page, navigate) {

    const base = "assets/browser/zimtstern/";
    const domain = "www.baeckerei-zimtstern.np";

    const pages = {
        home: "Startseite",
        products: "Sortiment",
        history: "Unsere Geschichte",
        about: "Über Zora",
        contact: "Kontakt"
    };

    function image(file, alt, className = "") {
        return `
            <img
                src="${base}${file}"
                alt="${alt}"
                class="${className}"
            >
        `;
    }

    function button(target, text, secondary = false) {
        return `
            <button
                class="zs-button ${secondary ? "zs-button-secondary" : ""}"
                data-zs-page="${target}"
            >
                ${text}
            </button>
        `;
    }


    // ========================================
    // STARTSEITE
    // ========================================

    function renderHome() {
        return `

            <section class="zs-hero">

                ${image(
                    "baeckerei.png",
                    "Unsere Weihnachtsbäckerei"
                )}

                <div class="zs-hero-overlay">

                    <span class="zs-eyebrow">
                        HANDWERK SEIT 1879
                    </span>

                    <h1>
                        Hier schmeckt<br>
                        Weihnachten.
                    </h1>

                    <p>
                        Mit Liebe gebacken.
                        Seit Generationen.
                    </p>

                    ${button("products", "Unsere Spezialitäten")}

                </div>

            </section>


            <section class="zs-section zs-center">

                <span class="zs-eyebrow">
                    WILLKOMMEN BEI ZIMTSTERN
                </span>

                <h2>
                    Ein Stück Weihnachtszauber
                </h2>

                <div class="zs-divider">✦</div>

                <p>
                    Der Duft frisch gebackener Plätzchen,
                    eine Prise Zimt und ganz viel Liebe:
                    Seit 1879 versüßen wir den Bewohnern
                    des Nordpols die Weihnachtszeit.
                </p>

                <p>
                    Entdecken Sie traditionelle
                    Familienrezepte und außergewöhnliche
                    Neukreationen aus unserer Backstube.
                </p>

            </section>


            <section class="zs-feature">

                ${image(
                    "vanillekipferl.png",
                    "Mango-Tonka-Vanillekipferl"
                )}

                <div class="zs-feature-content">

                    <span class="zs-tag">
                        UNSER KUNDENLIEBLING
                    </span>

                    <h2>
                        Mango-Tonka-<br>
                        Vanillekipferl
                    </h2>

                    <p class="zs-subtitle">
                        Tradition trifft Innovation.
                    </p>

                    <p>
                        Feinste Vanille, exotische Mango
                        und das unverwechselbare Aroma
                        der Tonkabohne vereinen sich
                        zu einem außergewöhnlichen
                        Geschmackserlebnis.
                    </p>

                    <p>
                        Eine exklusive Rezeptkreation
                        unserer Bäckermeisterin
                        <b>Zora Zimtstern.</b>
                    </p>

                    ${button("products", "Jetzt entdecken")}

                </div>

            </section>


            <section class="zs-section zs-center">

                <span class="zs-eyebrow">
                    MIT HERZ UND HAND
                </span>

                <h2>
                    Das macht uns besonders
                </h2>

                <div class="zs-values">

                    <div class="zs-value">
                        <span>✦</span>
                        <h3>Familientradition</h3>
                        <p>Seit 1879 am Nordpol.</p>
                    </div>

                    <div class="zs-value">
                        <span>♡</span>
                        <h3>Handgemacht</h3>
                        <p>Jedes Plätzchen ein Unikat.</p>
                    </div>

                    <div class="zs-value">
                        <span>❋</span>
                        <h3>Beste Zutaten</h3>
                        <p>Mit Sorgfalt ausgewählt.</p>
                    </div>

                </div>

            </section>


            <section class="zs-story-preview">

                ${image(
                    "historisch.png",
                    "Die Familie Zimtstern"
                )}

                <div class="zs-section zs-center">

                    <span class="zs-eyebrow">
                        UNSERE WURZELN
                    </span>

                    <h2>
                        Eine Familie.<br>
                        Viele Generationen.
                    </h2>

                    <p>
                        Was einst mit einer kleinen
                        Backstube begann, ist heute
                        eine der beliebtesten
                        Weihnachtsbäckereien des Nordpols.
                    </p>

                    ${button(
                        "history",
                        "Unsere Geschichte",
                        true
                    )}

                </div>

            </section>

        `;
    }


    // ========================================
    // SORTIMENT
    // ========================================

    function renderProducts() {

        const products = [
            {
                icon: "⭐",
                name: "Original Zimtsterne",
                description:
                    "Unser traditionsreicher Klassiker mit feinem Zimt und einer zarten Zuckerglasur."
            },
            {
                icon: "🍪",
                name: "Klassische Vanillekipferl",
                description:
                    "Nach dem traditionellen Familienrezept unserer Ururgroßmütter."
            },
            {
                icon: "🤎",
                name: "Nordpoler Lebkuchen",
                description:
                    "Saftige Lebkuchen mit unserer hauseigenen Weihnachtsgewürzmischung."
            },
            {
                icon: "🎄",
                name: "Weihnachtsstollen",
                description:
                    "Feiner Butterstollen mit Früchten und einer großzügigen Schicht Puderzucker."
            },
            {
                icon: "🎁",
                name: "Zimtsterns Weihnachtsbox",
                description:
                    "Eine liebevoll zusammengestellte Auswahl unserer beliebtesten Gebäckspezialitäten."
            }
        ];

        return `

            <section class="zs-section zs-center">

                <span class="zs-eyebrow">
                    FRISCH AUS DER BACKSTUBE
                </span>

                <h1>Unser Sortiment</h1>

                <div class="zs-divider">✦</div>

                <p>
                    Kleine Köstlichkeiten für
                    die schönste Zeit des Jahres.
                </p>

            </section>


            <section class="zs-feature">

                ${image(
                    "vanillekipferl.png",
                    "Unsere berühmten Mango-Tonka-Vanillekipferl"
                )}

                <div class="zs-feature-content">

                    <span class="zs-tag">
                        BESTSELLER SEIT 2023
                    </span>

                    <h2>
                        Mango-Tonka-Vanillekipferl
                    </h2>

                    <p>
                        Eine außergewöhnliche
                        Neuinterpretation unseres
                        traditionellen Familienrezepts.
                    </p>

                    <p>
                        Entwickelt von Bäckermeisterin
                        Zora Zimtstern und seit ihrer
                        Einführung im Jahr 2023
                        ein unverzichtbarer Bestandteil
                        der Nordpoler Weihnachtszeit.
                    </p>

                    <blockquote class="zs-quote">

                        „Ich wollte zeigen, dass sich
                        alte Familientraditionen und
                        neue Geschmacksideen wunderbar
                        miteinander verbinden lassen.“

                        <cite>– Zora Zimtstern</cite>

                    </blockquote>

                    <div class="zs-product-price">
                        8,90 NT / 200 g
                    </div>

                    <div class="zs-availability">
                        ● In unserer Bäckerei erhältlich
                    </div>

                </div>

            </section>


            <section class="zs-section">

                <h2 class="zs-center">
                    Weitere Spezialitäten
                </h2>

                <div class="zs-product-list">

                    ${products.map(product => `

                        <div class="zs-product-card">

                            <div class="zs-product-icon">
                                ${product.icon}
                            </div>

                            <div>
                                <h3>${product.name}</h3>
                                <p>${product.description}</p>
                            </div>

                        </div>

                    `).join("")}

                </div>

            </section>


            <section class="zs-section zs-cream zs-center">

                <h2>Frisch schmeckt's am besten.</h2>

                <p>
                    Unsere Gebäckspezialitäten
                    erhalten Sie direkt in
                    unserer Weihnachtsbäckerei.
                </p>

                ${button("contact", "Besuchen Sie uns")}

            </section>

        `;
    }


    // ========================================
    // UNSERE GESCHICHTE
    // ========================================

    function renderHistory() {
        return `

            <section class="zs-section zs-center">

                <span class="zs-eyebrow">
                    SEIT 1879
                </span>

                <h1>
                    Eine Tradition,<br>
                    die verbindet.
                </h1>

                <div class="zs-divider">✦</div>

                <p>
                    Seit Generationen gehört
                    die Familie Zimtstern zur
                    Weihnachtsgeschichte des Nordpols.
                </p>

            </section>


            <figure class="zs-photo">

                ${image(
                    "historisch.png",
                    "Historische Aufnahme der Bäckerei Zimtstern"
                )}

                <figcaption>
                    Aus dem Familienarchiv der
                    Bäckerei Zimtstern.
                </figcaption>

            </figure>


            <section class="zs-section">

                <div class="zs-timeline">

                    <div class="zs-timeline-item">

                        <span class="zs-year">1879</span>

                        <h3>Alles beginnt mit einem Stern</h3>

                        <p>
                            Zintia Zimtstern eröffnet
                            eine kleine Backstube
                            im Herzen des Nordpols.
                            Ihre Zimtsterne und
                            Vanillekipferl erfreuen sich
                            schnell großer Beliebtheit.
                        </p>

                    </div>


                    <div class="zs-timeline-item">

                        <span class="zs-year">
                            Die folgenden Generationen
                        </span>

                        <h3>Ein Familienerbe</h3>

                        <p>
                            Die Rezepte werden
                            von Generation zu Generation
                            weitergegeben und sorgfältig
                            in handgeschriebenen
                            Rezeptbüchern festgehalten.
                        </p>

                        <p>
                            Bis heute bilden sie
                            das Herzstück unserer Bäckerei.
                        </p>

                    </div>


                    <div class="zs-timeline-item">

                        <span class="zs-year">
                            Eine neue Generation
                        </span>

                        <h3>Zora übernimmt</h3>

                        <p>
                            Mit Zora Zimtstern beginnt
                            ein neues Kapitel unserer
                            Familiengeschichte.
                        </p>

                        <p>
                            Die junge Bäckermeisterin
                            verbindet traditionelle
                            Handwerkskunst mit
                            frischen Ideen.
                        </p>

                    </div>


                    <div class="zs-timeline-item">

                        <span class="zs-year">2023</span>

                        <h3>Ein ganz besonderer Erfolg</h3>

                        <p>
                            Mit ihren innovativen
                            Mango-Tonka-Vanillekipferln
                            begeistert Zora den
                            gesamten Nordpol.
                        </p>

                        <p>
                            Die außergewöhnliche
                            Neukreation entwickelt
                            sich innerhalb kürzester
                            Zeit zum Verkaufsschlager.
                        </p>

                    </div>


                    <div class="zs-timeline-item">

                        <span class="zs-year">Heute</span>

                        <h3>
                            Tradition trifft Innovation
                        </h3>

                        <p>
                            Wir blicken stolz auf
                            unsere Geschichte zurück
                            und freuen uns auf viele
                            weitere Generationen
                            voller Weihnachtszauber.
                        </p>

                    </div>

                </div>

            </section>

        `;
    }


    // ========================================
    // ÜBER ZORA
    // ========================================

    function renderAbout() {
        return `

            <section class="zs-section zs-center">

                <span class="zs-eyebrow">
                    DAS GESICHT UNSERER BÄCKEREI
                </span>

                <h1>
                    Zora Zimtstern
                </h1>

                <p class="zs-subtitle">
                    Bäckermeisterin aus Leidenschaft
                </p>

            </section>


            ${image(
                "zora.png",
                "Zora Zimtstern in ihrer Backstube",
                "zs-full-image"
            )}


            <section class="zs-section">

                <h2>Hallo, ich bin Zora!</h2>

                <p>
                    Schon als kleines Mädchen
                    stand ich in der Backstube
                    meiner Familie und durfte
                    beim Ausstechen der ersten
                    Weihnachtsplätzchen helfen.
                </p>

                <p>
                    Heute darf ich diese Tradition
                    als Bäckermeisterin fortführen.
                    Für mich gibt es nichts Schöneres,
                    als anderen mit meinen
                    Kreationen eine Freude zu machen.
                </p>

                <blockquote class="zs-quote">

                    „Backen bedeutet für mich,
                    Erinnerungen zu schaffen,
                    die nach Weihnachten schmecken.“

                    <cite>– Zora Zimtstern</cite>

                </blockquote>

                <h2>Mut zu neuen Ideen</h2>

                <p>
                    Die Rezepte meiner Familie
                    bedeuten mir unglaublich viel.
                    Gleichzeitig war es mir
                    immer wichtig, eigene Ideen
                    einzubringen und Neues
                    auszuprobieren.
                </p>

                <p>
                    Besonders stolz bin ich auf
                    meine Mango-Tonka-Vanillekipferl,
                    mit denen ich 2023 einen
                    ganz neuen Weg eingeschlagen habe.
                </p>

                <p>
                    Die Begeisterung unserer Kunden
                    zeigt mir jeden Tag aufs Neue,
                    dass sich dieser Mut gelohnt hat.
                </p>

                <p class="zs-signature">
                    Eure Zora ♡
                </p>

            </section>


            <section class="zs-section zs-cream zs-center">

                <h2>
                    Kommt mich besuchen!
                </h2>

                <p>
                    Ich freue mich darauf,
                    euch persönlich in unserer
                    Bäckerei begrüßen zu dürfen.
                </p>

                ${button("contact", "Kontakt & Öffnungszeiten")}

            </section>

        `;
    }


    // ========================================
    // KONTAKT
    // ========================================

    function renderContact() {
        return `

            <section class="zs-section zs-center">

                <span class="zs-eyebrow">
                    WIR FREUEN UNS AUF SIE
                </span>

                <h1>Besuchen Sie uns!</h1>

                <div class="zs-divider">✦</div>

            </section>


            ${image(
                "baeckerei.png",
                "Unsere Bäckerei am Nordpol",
                "zs-full-image"
            )}


            <section class="zs-section">

                <div class="zs-contact-card">

                    <span class="zs-contact-icon">⌂</span>

                    <h3>Unsere Bäckerei</h3>

                    <p>
                        Bäckerei Zimtstern<br>
                        Zimtsternstraße 12<br>
                        Nordpol
                    </p>

                </div>


                <div class="zs-contact-card">

                    <span class="zs-contact-icon">◷</span>

                    <h3>Öffnungszeiten</h3>

                    <table class="zs-hours">

                        <tr>
                            <td>Montag – Freitag</td>
                            <td>07:00 – 18:00</td>
                        </tr>

                        <tr>
                            <td>Samstag</td>
                            <td>07:00 – 16:00</td>
                        </tr>

                        <tr>
                            <td>Sonntag</td>
                            <td>08:00 – 12:00</td>
                        </tr>

                    </table>

                    <p class="zs-small">
                        Während der Adventszeit
                        haben wir auch sonntags
                        für Sie geöffnet.
                    </p>

                </div>


                <div class="zs-contact-card">

                    <span class="zs-contact-icon">✉</span>

                    <h3>Schreiben Sie uns</h3>

                    <p>
                        kontakt@baeckerei-zimtstern.np
                    </p>

                    <p>
                        Für Vorbestellungen,
                        besondere Wünsche und
                        größere Gebäckbestellungen
                        stehen wir Ihnen gerne
                        zur Verfügung.
                    </p>

                </div>

            </section>

        `;
    }


    // ========================================
    // SEITENAUSWAHL
    // ========================================

    const renderers = {
        home: renderHome,
        products: renderProducts,
        history: renderHistory,
        about: renderAbout,
        contact: renderContact
    };

    const renderPage = renderers[page] || renderHome;


    // ========================================
    // GEMEINSAMES LAYOUT
    // ========================================

    container.innerHTML = `

        <div class="zs-site">

            <div class="zs-topbar">
                ✦ Weihnachtsgenuss seit 1879 ✦
            </div>

            <header class="zs-header">

                <button
                    class="zs-logo-button"
                    data-zs-page="home"
                    aria-label="Zur Startseite"
                >

                    ${image(
                        "logo.png",
                        "Bäckerei Zimtstern",
                        "zs-logo"
                    )}

                </button>

                <button
                    class="zs-menu-button"
                    aria-label="Menü öffnen"
                    aria-expanded="false"
                >
                    ☰
                </button>

            </header>


            <nav class="zs-navigation" hidden>

                ${Object.entries(pages).map(([key, title]) => `

                    <button
                        data-zs-page="${key}"
                        class="${page === key ? "zs-active" : ""}"
                    >
                        ${title}
                    </button>

                `).join("")}

            </nav>


            <main class="zs-main">

                ${renderPage()}

            </main>


            <footer class="zs-footer">

                ${image(
                    "logo.png",
                    "Bäckerei Zimtstern",
                    "zs-footer-logo"
                )}

                <h3>Bäckerei Zimtstern</h3>

                <p>
                    Tradition seit 1879.<br>
                    Innovation aus Leidenschaft.
                </p>

                <div class="zs-footer-links">

                    ${Object.entries(pages).map(([key, title]) => `

                        <button data-zs-page="${key}">
                            ${title}
                        </button>

                    `).join("")}

                </div>

                <div class="zs-footer-line"></div>

                <p class="zs-small">
                    © 2026 Bäckerei Zimtstern
                </p>

                <p class="zs-small">
                    Mit ♡ am Nordpol gebacken.
                </p>

            </footer>

        </div>

    `;


    // ========================================
    // MENÜ
    // ========================================

    const menuButton =
        container.querySelector(".zs-menu-button");

    const navigation =
        container.querySelector(".zs-navigation");

    menuButton.addEventListener("click", () => {

        navigation.hidden = !navigation.hidden;

        menuButton.textContent =
            navigation.hidden ? "☰" : "×";

        menuButton.setAttribute(
            "aria-expanded",
            String(!navigation.hidden)
        );

    });


    // ========================================
    // NAVIGATION
    // ========================================

    container.querySelectorAll("[data-zs-page]")
        .forEach(element => {

            element.addEventListener("click", () => {

                const target = element.dataset.zsPage;

                navigate(
                    target,
                    `${pages[target]} – Bäckerei Zimtstern`,
                    target === "home"
                        ? domain
                        : `${domain}/${target}`
                );

            });

        });

});
