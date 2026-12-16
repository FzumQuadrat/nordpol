const browserTabs = [
    {
        id: "tab-01",
        website: "wichtelpin",
        page: "streiche",
        title: "24 lustige Wichtelstreiche",
        url: "www.wichtelpin.np/streiche",
        icon: "📌"
    },
    {
        id: "tab-02",
        website: "search",
        page: "glitzer-teppich",
        title: "Wie bekommt man Glitzer aus dem Teppich?",
        url: "www.nordpolsuche.np",
        icon: "🔍"
    },
    {
        id: "tab-03",
        website: "zimtstern",
        page: "home",
        title: "Bäckerei Zimtstern",
        url: "www.baeckerei-zimtstern.np",
        icon: "🍪"
    },
    {
        id: "tab-04",
        website: "fruchtfliegenex",
        page: "home",
        title: "FruchtfliegenEx 3000 PRO MAX",
        url: "www.fruchtfliegenex.np",
        icon: "🪰"
    },
    {
        id: "tab-05",
        website: "kekskoch",
        page: "vanillekipferl",
        title: "Vanillekipferl – einfach und gelingsicher",
        url: "www.kekskoch.np/vanillekipferl",
        icon: "🍴"
    },
    {
        id: "tab-06",
        website: "search",
        page: "glitzer-augen",
        title: "Wie bekommt man Glitzer aus den Augen?",
        url: "www.nordpolsuche.np",
        icon: "🔍"
    },
    {
        id: "tab-07",
        website: "ruediger",
        page: "home",
        title: "Rüdiger Rotnase – Official Website",
        url: "www.ruediger-rotnase.np",
        icon: "🏆"
    },
    {
        id: "tab-08",
        website: "wichtelwiki",
        page: "fruchtfliege",
        title: "Fruchtfliege – WichtelWiki",
        url: "www.wichtelwiki.np/Fruchtfliege",
        icon: "📖"
    },
    {
        id: "tab-09",
        website: "glitzer24",
        page: "home",
        title: "Bastelglitzer XXL – 5 kg",
        url: "www.glitzer24.np",
        icon: "✨"
    },
    {
        id: "tab-10",
        website: "wichtelpin",
        page: "wichteltueren",
        title: "Wichteltüren selber bauen",
        url: "www.wichtelpin.np/wichteltueren",
        icon: "📌"
    },
    {
        id: "tab-11",
        website: "search",
        page: "plaetzchen-verbrannt",
        title: "Warum brennen meine Plätzchen immer an?",
        url: "www.nordpolsuche.np",
        icon: "🔍"
    },
    {
        id: "tab-12",
        website: "nordpoltube",
        page: "geschenke",
        title: "Geschenke einpacken für absolute Anfänger",
        url: "www.nordpoltube.np",
        icon: "▶️"
    },
    {
        id: "tab-13",
        website: "rudolphcosmetics",
        page: "home",
        title: "Rudolph Cosmetics – Nasenpflege",
        url: "www.rudolph-cosmetics.np",
        icon: "🔴"
    },
    {
        id: "tab-14",
        website: "search",
        page: "fruchtfliegen-gefuehle",
        title: "Haben Fruchtfliegen Gefühle?",
        url: "www.nordpolsuche.np",
        icon: "🔍"
    },
    {
        id: "tab-15",
        website: "gurkistan",
        page: "home",
        title: "Gurkistan Aktuell",
        url: "www.gurkistan-aktuell.np",
        icon: "📰"
    },
    {
        id: "tab-16",
        website: "kekskoch",
        page: "ohne-backofen",
        title: "Plätzchen ohne Backofen",
        url: "www.kekskoch.np/ohne-backofen",
        icon: "🍴"
    },
    {
        id: "tab-17",
        website: "search",
        page: "glitzer-essen",
        title: "Kann man Glitzer essen?",
        url: "www.nordpolsuche.np",
        icon: "🔍"
    },
    {
        id: "tab-18",
        website: "schlittenscout",
        page: "home",
        title: "Gebrauchte Weihnachtsschlitten",
        url: "www.schlittenscout24.np",
        icon: "🛷"
    },
    {
        id: "tab-19",
        website: "wichtelpin",
        page: "geschenkverpackungen",
        title: "Geschenkverpackungen für Anfänger",
        url: "www.wichtelpin.np/geschenke",
        icon: "📌"
    },
    {
        id: "tab-20",
        website: "gurkenrechte",
        page: "home",
        title: "Gurkenrechte e. V.",
        url: "www.gurkenrechte.np",
        icon: "🥒"
    },
    {
        id: "tab-21",
        website: "search",
        page: "fruchtfliegen-rache",
        title: "Können Fruchtfliegen Rache nehmen?",
        url: "www.nordpolsuche.np",
        icon: "🔍"
    },
    {
        id: "tab-22",
        website: "nordpoltube",
        page: "schleife",
        title: "Schleife binden in 24 einfachen Schritten",
        url: "www.nordpoltube.np",
        icon: "▶️"
    },
    {
        id: "tab-23",
        website: "search",
        page: "vergessen",
        title: "Was wollte ich gerade googeln?",
        url: "www.nordpolsuche.np",
        icon: "🔍"
    },
    {
        id: "tab-24",
        website: "tannengruen",
        page: "home",
        title: "Prof. Dr. Tannengrün – Persönliche Homepage",
        url: "www.prof-tannengruen.np",
        icon: "🎄"
    }
];

const browserDefaultTab = "tab-24";

const browserWebsiteRegistry = {};

function registerWebsite(name, renderFunction) {
    browserWebsiteRegistry[name] = renderFunction;
}
