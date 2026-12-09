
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


/* =========================================
   A-014 – Briefkorrespondenz Dillbert
   ========================================= */

const dillbertAssets = {
    envelopeBack: "assets/dillbert/envelope-back.png",
    envelopeOpen: "assets/dillbert/envelope-open.png",
    letterFolded: "assets/dillbert/letter-folded.png",
    letterPaper: "assets/dillbert/letter-paper.png"
};

letters.push(

    /* =====================================
       A-014-1 – 23. November 2022
       ===================================== */

    {
        id: "A-014-1",
        type: "letter",
        title: "Briefkorrespondenz – Schriftstück 1",
        description: "Privates Schriftstück mit zugehörigem Briefumschlag. Poststempel vom 23.11.2022.",
        releaseDate: "11.12.2026",
        isNew: true,

        sender: "Dillbert Dillgurke",
        recipient: "Pickolo",

        assets: {
            ...dillbertAssets,
            envelopeFront: "assets/dillbert/envelope-front-01.png"
        },

        front: `
            <p>Gurkistan, 23. November 2022</p>

            <p>Mein lieber Pickolo,</p>

            <p>nun bist du schon seit einigen Wochen am Nordpol. Es ist immer noch ganz ungewohnt, morgens aufzuwachen und nicht als Erstes nachsehen zu müssen, was du wieder angestellt hast. Gestern habe ich beim Aufräumen tatsächlich noch einen deiner alten Erinnerungszettel gefunden. Darauf stand lediglich „Nicht vergessen!“. Was genau du nicht vergessen solltest, hattest du natürlich nicht dazugeschrieben, das hast du wahrscheinlich vergessen. Ich musste herzlich lachen.</p>

            <p>Wie geht es dir denn? Hast du dich inzwischen gut eingelebt? Ist deine Wohnung gemütlich? Hast du nette Nachbarn und Freunde gefunden? Und wie gefällt dir die Arbeit in der Bäckerei? Ich hoffe, deine Chefin ist geduldig mit dir. Du musst mir unbedingt erzählen, wie es am Nordpol aussieht. Liegt dort wirklich das ganze Jahr über Schnee? Hast du schon ein Rentier gesehen? Oder vielleicht sogar den Weihnachtsmann?</p>

            <p>Manchmal denke ich daran zurück, wie wir damals gemeinsam in unserem kleinen Gurkenglas saßen und du mir von all den Dingen erzählt hast, die du eines Tages erleben wolltest. Besonders von Weihnachten konntest du nie genug bekommen. Und jetzt bist du tatsächlich dort, wo Weihnachten zu Hause ist. Ich bin unglaublich stolz auf dich.</p>
        `,

        back: `
            <p>Bitte pass gut auf dich auf. Denk daran, regelmäßig zu essen, deine Wohnung ordentlich zu halten und vor allem den Backofen auszuschalten. Ich weiß, dass du das alles auch ohne mich kannst. Trotzdem kann ich es mir wohl nicht abgewöhnen, dich daran zu erinnern.</p>

            <p>Und falls du irgendwann Hilfe brauchst, ganz egal wobei, kannst du mir jederzeit schreiben.</p>

            <p>Ich freue mich schon sehr auf deinen nächsten Brief aus dem hohen Norden!</p>

            <p>Bis Bald!</p>

            <p class="signature">Dein Dillbert</p>

            <p>P.S.: Ich habe deinen Lieblingsplatz am Fenster freigelassen. Falls du uns irgendwann besuchen kommst, wartet er auf dich.</p>
        `
    },


    /* =====================================
       A-014-2 – 12. März 2025
       ===================================== */

    {
        id: "A-014-2",
        type: "letter",
        title: "Briefkorrespondenz – Schriftstück 2",
        description: "Privates Schriftstück mit zugehörigem Briefumschlag. Poststempel vom 12.03.2025.",
        releaseDate: "11.12.2026",
        isNew: true,

        sender: "Dillbert Dillgurke",
        recipient: "Pickolo",

        assets: {
            ...dillbertAssets,
            envelopeFront: "assets/dillbert/envelope-front-02.png"
        },

        front: `
            <p>Gurkistan, 12. März 2025</p>

            <p>Mein lieber Pickolo,</p>

            <p>ich hoffe sehr, dass dich dieser Brief erreicht. Auf meine letzten Briefe habe ich leider keine Antwort erhalten. Vermutlich hast du wieder einmal vergessen, mir zu schreiben. Zumindest hoffe ich, dass das der Grund ist. Seit du mir von dem schrecklichen Unfall mit dem Rentier erzählt hast, mache ich mir große Sorgen um dich. Wie geht es dir inzwischen? Konntest du noch einmal mit Rüdiger sprechen? Hast du mittlerweile eine neue Arbeitsstelle gefunden? Ich weiß, dass du niemals jemandem absichtlich wehtun würdest. Du möchtest doch immer nur helfen, auch wenn dabei manchmal etwas schiefgeht. Mach dir bitte nicht allzu viele Vorwürfe.</p>

            <p>Hast du eigentlich schon einmal darüber nachgedacht, wieder nach Hause zu kommen? Zumindest für eine Weile? Du könntest dich hier ein wenig erholen und wir könnten gemeinsam überlegen, wie es für dich weitergeht. Du weißt doch, dass hier immer ein Platz für dich frei ist. Ich vermisse unsere gemeinsamen Abende, deine völlig verrückten Geschichten und sogar das Chaos, das du ständig hinterlassen hast. Wer hätte gedacht, dass ich mich eines Tages danach sehnen würde, deine Sachen hinter dir herzuräumen?</p>
        `,

        back: `
            <p>Solltest du Geld für die Heimreise benötigen, lass es mich bitte wissen. Auch wenn du lieber am Nordpol bleiben möchtest und dort Unterstützung brauchst, werde ich dir selbstverständlich helfen. Du bist nun einmal mein kleiner Bruder. Daran wird sich auch nichts ändern, wenn zwischen uns Tausende Kilometer liegen.</p>

            <p>Bitte schreib mir bald wieder. Ein paar Zeilen würden mir schon reichen. Ich möchte einfach nur wissen, dass es dir gut geht.</p>

            <p>Pass auf dich auf!</p>

            <p class="signature">Dein Dillbert</p>

            <p>P.S.: Dein Lieblingsplatz am Fenster ist übrigens immer noch frei.</p>
        `
    },


    /* =====================================
       A-014-3 – 8. Februar 2026
       ===================================== */

    {
        id: "A-014-3",
        type: "letter",
        title: "Briefkorrespondenz – Schriftstück 3",
        description: "Privates Schriftstück mit zugehörigem Briefumschlag. Poststempel vom 08.02.2026.",
        releaseDate: "11.12.2026",
        isNew: true,

        sender: "Dillbert Dillgurke",
        recipient: "Pickolo",

        assets: {
            ...dillbertAssets,
            envelopeFront: "assets/dillbert/envelope-front-03.png"
        },

        front: `
            <p>Gurkistan, 8. Februar 2026</p>

            <p>Mein lieber Pickolo,</p>

            <p>ein offizieller Weihnachtswichtel! Ich kann es immer noch kaum glauben. Wenn ich daran denke, wie du früher in unserem Gurkenglas davon geträumt hast, eines Tages dem Weihnachtsmann zu helfen, muss ich unweigerlich lächeln. Und nun hast du es tatsächlich geschafft. Ich bin unheimlich stolz auf dich!</p>

            <p>Wie war denn dein erstes Weihnachten als Weihnachtswichtel? Hat alles so funktioniert, wie du es dir vorgestellt hast? Und wie geht es Johanna? Du hast in deinem letzten Brief so begeistert von ihr erzählt. Sie scheint dir wirklich viel zu bedeuten. Leider habe ich seitdem nichts mehr von dir gehört. Über Weihnachten habe ich jeden Tag in den Briefkasten geschaut und gehofft, dass du mir von deinen Erlebnissen berichtest. Auch auf meinen Weihnachtsbrief hast du leider nicht geantwortet.</p>

            <p>Ich weiß, dass du viel zu tun hast und gerne einmal etwas vergisst. Das war schließlich schon immer so. Trotzdem muss ich gestehen, dass es mich inzwischen ein wenig traurig macht, so selten von dir zu hören.</p>
        `,

        back: `
            <p>Hier in Gurkistan hat sich nicht viel verändert. Alles geht seinen gewohnten Gang. Nur ist es sehr still geworden, seit du nicht mehr da bist. Manchmal ertappe ich mich dabei, wie ich beim Einkaufen noch immer Dinge in den Korb lege, die eigentlich nur du magst. Weißt du, früher habe ich mir manchmal gewünscht, einfach einen einzigen Tag meine Ruhe zu haben. Einen Tag, an dem ich nichts suchen, nichts reparieren und dich an nichts erinnern muss. Mittlerweile habe ich mehr solcher Tage, als mir lieb ist.</p>

            <p>Bitte versteh mich nicht falsch. Ich freue mich wirklich darüber, dass du am Nordpol so glücklich bist. Ich möchte auch nicht, dass du deinen großen Traum für mich aufgibst. Aber manchmal wünsche ich mir, dass du in deinem neuen Leben auch ein bisschen Platz für dein altes lässt. Vielleicht könntest du mich dieses Jahr einmal besuchen kommen? Es muss ja nicht lange sein. Ein paar gemeinsame Tage würden mir schon sehr viel bedeuten.</p>

            <p>Und bitte schreib mir etwas häufiger. Es muss kein langer Brief sein. Ich würde mich sogar über einen deiner völlig unverständlichen Erinnerungszettel freuen.</p>

            <p>Ich vermisse dich, kleiner Bruder.</p>

            <p class="signature">Dein Dillbert</p>
        `
    },


    /* =====================================
       A-014-4 – 24. Oktober 2026
       ===================================== */

    {
        id: "A-014-4",
        type: "letter",
        title: "Briefkorrespondenz – Schriftstück 4",
        description: "Privates Schriftstück mit zugehörigem Briefumschlag. Poststempel vom 24.10.2026.",
        releaseDate: "11.12.2026",
        isNew: true,

        sender: "Dillbert Dillgurke",
        recipient: "Pickolo",

        assets: {
            ...dillbertAssets,
            envelopeFront: "assets/dillbert/envelope-front-04.png"
        },

        front: `
            <p>Gurkistan, 24. Oktober 2026</p>

            <p>Mein lieber Pickolo,</p>

            <p>nun ist es wieder Herbst geworden. Bald beginnt deine geliebte Weihnachtszeit und vermutlich bist du schon mitten in den Vorbereitungen. Ich kann mir gut vorstellen, wie aufgeregt du bist. Ich habe lange überlegt, ob ich dir überhaupt noch einmal schreiben soll. In den vergangenen Monaten habe ich dir so viele Briefe geschickt, dass ich irgendwann aufgehört habe, sie zu zählen. Jedes Mal hoffe ich auf eine Antwort. Und jedes Mal versuche ich, mir meine Enttäuschung nicht anmerken zu lassen, wenn keine kommt.</p>

            <p>Ich weiß, dass du vergesslich bist, Pickolo. Das weiß wohl niemand besser als ich. Aber manchmal frage ich mich inzwischen, ob du wirklich nur vergisst, mir zu schreiben, oder ob du mich einfach nicht mehr vermisst. Es sind mittlerweile fast vier Jahre vergangen, seit du ausgezogen bist. Damals dachte ich, dass du irgendwann mit einem Koffer voller Geschichten vor meiner Tür stehen würdest. Dass wir gemeinsam am Fenster sitzen und du mir stundenlang von deinen Abenteuern erzählst. Ich habe mich so sehr darauf gefreut.</p>
        `,

        back: `
            <p>Manchmal nehme ich unsere alten Fotos aus dem Schrank. Weißt du noch, wie wir uns damals versprochen haben, immer aufeinander aufzupassen? Ganz egal, was passiert und wohin es uns verschlägt? Ich frage mich, ob du dich überhaupt noch daran erinnerst. Versteh mich bitte nicht falsch. Ich gönne dir dein Glück von ganzem Herzen. Aber ich hätte mir nie vorstellen können, dass dein größter Traum gleichzeitig bedeuten würde, dass ich meinen kleinen Bruder kaum noch sehe und fast nichts mehr von ihm höre. Manchmal würde ich dich am liebsten einfach entführen und wieder mit nach Hause nehmen. Dann müsstest du dich wenigstens einmal daran erinnern, dass du noch einen großen Bruder hast. Du kennst mich ja. Wahrscheinlich würde ich dir sogar beim Packen helfen.</p>

            <p>Ach, Pickolo. Ich wünschte einfach, du würdest von selbst nach Hause kommen wollen.</p>

            <p>Vielleicht schaffen wir es ja dieses Jahr noch, uns wiederzusehen. Das wäre für mich das schönste Weihnachtsgeschenk, das du mir machen könntest.</p>

            <p>Ich hab dich lieb.</p>

            <p class="signature">Dein Dillbert</p>

            <p>P.S.: Dein Platz am Fenster ist immer noch frei. Ich bringe es einfach nicht übers Herz, ihn anderweitig zu nutzen.</p>
        `
    }

);


