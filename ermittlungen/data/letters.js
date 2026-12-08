
const letters = [
    {
        id: "A-002",
        type: "letter",

        title: "Nicht versandter Brief",

        description: "Frankierter Briefumschlag ohne Poststempel. Sichergestellt im Arbeitsbereich der vermissten Person.",

        releaseDate: "09.12.2026",
        isNew: true,

        sender: "Pickolo",
        recipient: "Dillbert",

        assets: {
            envelopeFront: "assets/A-002/envelope-front.png",
            envelopeBack: "assets/A-002/envelope-back.png",
            envelopeOpen: "assets/A-002/envelope-open.png",
            letterFolded: "assets/A-002/letter-folded.png",
            letterPaper: "assets/A-002/letter-paper.png"
        },

        front: `
            <div class="letter-date">
                Nordpol, 26. November 2026
            </div>

            <p>Lieber Dillbert,</p>

            <p>
                ich wollte dir schon ganz lange einen Brief malen.
                Ääääh schreiben. Nein....Verfassen!
                Genau, einen Brief verpassen!
                Es tut mir leid, dass ich dir so lange nicht
                geschrieben habe. Ich hatte mir extra einen
                Zettel gemacht, damit ich es nicht vergesse.
                Aber dann habe ich vergessen, wo der Zettel ist.
                Oh! Jetzt fällt es mir wieder ein!
                Der klebt an meinem Kühlschrank.
                Dummer Pickolo!
            </p>

            <p>
                Mir geht es ganz wunderbar!
                Ich bin jetzt schon das zweite Jahr ein
                offizieller Weihnachtszwerg.....äääh
                Weihnachtswichtel. Nein wie war das?
                Weihnachtswichtiger! Ne....
                <strong>WEIHNACHTSWICHTEL.</strong>
                Und bald darf ich endlich wieder zu Johanna!
                Ich habe schon ganz viele Überraschungen
                für sie vorbereitet und versteckt.
                Damit ich nicht vergesse, wo ich sie
                versteckt habe, habe ich alles aufgeschrieben.
                Jetzt muss ich nur noch den Zettel finden.
                Verdammt, wo liegt der nochmal?
                Naja das wird mir schon noch einfallen.
            </p>

            <p>
                Und stell dir vor:
                <strong>DER WEIHNACHTSMANN HAT MIR GESCHRIEBEN!!!</strong>
                Er hat „Nein“ geschrieben.
                Ich glaube, wir sind jetzt beste Freunde
                für immer und ewig!
            </p>

            <p>
                Ansonsten hatte ich in letzter Zeit wieder
                große Probleme mit diesen kleinen fliegenden
                Monstern. Du weißt schon.
                Obstmücken...ne....ääääähhh.
                Luft....nein...aaaah....
                <strong>Fruchtfliegen!</strong>
                Meine Erzfeinde!
                Eine von denen saß letztens einfach auf
                meinem Kopf. AUF MEINEM KOPF!!!
                Ich habe ihr ganz deutlich gesagt,
                dass ich keine Frucht bin.
                Aber sie hat mir überhaupt nicht zugehört.
                Unverschämtheit.
            </p>
        `,

        back: `
            <p>
                Ach, und ich war letztens im Supermarkt.
                Da waren ganz viele Gurken in Gefangenschaft.
                Ich wollte eine Befreiungsaktion starten,
                aber dann kam die Verkäuferin.
                Jetzt habe ich Hausverbot.
                Dabei habe ich da doch gar kein Haus?!
                Total dumm von ihr!
            </p>

            <p>
                Wie geht es dir eigentlich?
                Das wollte ich dich schon ganz am Anfang fragen.
                Hab ich aber wieder vergessen....
                Dummer Pickolo!
            </p>

            <p>
                Ich hoffe, du hast mich noch nicht vergessen.
                Obwohl du ja eigentlich nie etwas vergisst.
                Glaub ich zumindest
            </p>

            <p>Ich hab dich ganz doll lieb!</p>

            <p class="letter-signature">
                Dein Pickolo
            </p>

            <p>
                P.S.: Ich habe extra eine Briefmarke gekauft!
            </p>

            <p>
                P.P.S.: Wo ist die Briefmarke?
            </p>

            <p>
                P.P.P.S.: Gefunden!
                Sie klebt schon auf dem Umschlag....
                Dummer Pickolo!
            </p>

            <p>
                <strong>
                    P.P.P.P.S.: BRIEF ABSCHICKEN NICHT VERGESSEN!!!
                </strong>
            </p>
        `
    }
];

