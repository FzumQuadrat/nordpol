const documents = [

    {
        id: "A-007-1",
        type: "document",
        title: "Arbeitsvertrag",

        description:
            "Arbeitsvertrag zwischen Pickolo Dillgurke " +
            "und der Bäckerei Zimtstern aus dem Jahr 2022.",

        releaseDate: "14.12.2026",
        isNew: true,

        pages: [
            {
                src: "assets/A-007-1/arbeitsvertrag.png",
                label: "Arbeitsvertrag – Vorderseite"
            }
        ]
    }

];

documents.push({
    id: "A-007-2",
    type: "document",
    title: "Kündigungsschreiben",

    description:
        "Schreiben der Bäckerei Zimtstern zur Beendigung " +
        "des Arbeitsverhältnisses mit Pickolo Dillgurke.",

    releaseDate: "14.12.2026",
    isNew: true,

    pages: [
        {
            src: "assets/A-007-3/kuendigung.png",
            label: "Kündigungsschreiben vom 19.11.2023"
        }
    ]
});

documents.push({
    id: "A-003",
    type: "document",
    title: "Handschriftliches Backrezept",

    description:
        "In Pickolos Küche sichergestellte Kopie eines " +
        "Familienrezepts der Bäckerei Zimtstern mit " +
        "zahlreichen handschriftlichen Ergänzungen.",

    releaseDate: "14.12.2026",
    isNew: true,

    pages: [
        {
            src: "assets/A-003/familienrezept.png",
            label: "Vanillekipferl – Familienrezept Zimtstern"
        }
    ]
});

documents.push({
    id: "A-005-1",
    type: "document",
    title: "Zeitungsartikel – Bäckerei Zimtstern",

    description:
        "Im Wohnbereich Pickolos sichergestellter " +
        "Zeitungsausschnitt aus dem Nordpoler Weihnachtsboten.",

    releaseDate: "14.12.2026",
    isNew: true,

    pages: [
        {
            src: "assets/A-005-1/zeitungsartikel.png",
            label: "Nordpoler Weihnachtsbote vom 12.12.2023"
        }
    ]
});
