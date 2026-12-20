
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
    letterPaper: "assets/dillbert/letter-open.png"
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

/* =========================================
   A-023 – Antwortschreiben Dillbert Dillgurke
   ========================================= */

letters.push({

    id: "A-023",
    type: "letter",

    title: "Antwortschreiben – Dillbert Dillgurke",

    description: "Postalisch eingegangene Beantwortung des polizeilichen Auskunftsersuchens durch den Bruder der vermissten Person.",

    releaseDate: "20.12.2026",
    isNew: true,

    sender: "Dillbert Dillgurke",
    recipient: "Wichtelpolizeidirektion Nordpol",

    assets: {
        ...dillbertAssets,
        envelopeFront: "assets/dillbert/envelope-front-05.png"
    },

    pages: [

        /* =====================================
           SEITE 1
           ===================================== */

        `
            <p>Gurkistan, 20. Dezember 2026</p>

            <p><strong>Betreff: Ihr Auskunftsersuchen</strong><br>
            Aktenzeichen: WKP-2026-2412-P</p>

            <p>Sehr geehrter Herr Klingelbart,</p>

            <p>vielen Dank für Ihr Schreiben. Die Nachricht über das Verschwinden meines kleinen Bruders hat mich zutiefst erschüttert. Seitdem mache ich mir große Sorgen um ihn.</p>

            <p>Selbstverständlich bin ich bereit, Ihre Ermittlungen zu unterstützen. Nachfolgend möchte ich die mir übermittelten Fragen in der von Ihnen vorgegebenen Reihenfolge möglichst vollständig und gewissenhaft beantworten.</p>

            <p><strong>1. Was war der Grund für Ihre Reise zum Nordpol?</strong></p>

            <p>Der Grund meiner Reise war ausschließlich der beabsichtigte Besuch meines Bruders.</p>

            <p>Seit seinem Weggang aus Gurkistan haben wir uns nicht mehr persönlich gesehen. Anfangs hatte ich noch gehofft, dass wir trotz der großen Entfernung regelmäßig miteinander in Kontakt bleiben würden. Leider erhielt ich auf meine Briefe nur selten und schließlich überhaupt keine Antwort mehr.</p>
        `,

        /* =====================================
           SEITE 2
           ===================================== */

        `
            <p>Ich weiß, dass Pickolo schon immer sehr vergesslich war. Dennoch fiel es mir zunehmend schwer, mir einzureden, dass er lediglich vergessen hatte, mir zu antworten.</p>

            <p>Da das Weihnachtsfest bevorstand, beschloss ich Ende Oktober, ihn persönlich zu besuchen. Ich wollte wissen, wie es ihm geht, wie er lebt und ob er am Nordpol glücklich geworden ist. Außerdem wollte ich mit ihm darüber sprechen, ob er sich vorstellen könnte, wieder nach Gurkistan zurückzukehren.</p>

            <p>Über meinen geplanten Besuch hatte ich ihn im Vorfeld nicht informiert. Einerseits wollte ich ihn überraschen, andererseits befürchtete ich, dass er möglicherweise Gründe finden würde, weshalb ein Besuch gerade ungünstig sei.</p>

            <p><strong>2. Weshalb buchten Sie für Ihre Rückreise zwei Fahrkarten?</strong></p>

            <p>Wie bereits erwähnt, hatte ich gehofft, Pickolo davon überzeugen zu können, gemeinsam mit mir nach Gurkistan zurückzukehren. Zumindest über die Weihnachtszeit hätte ich ihn gerne wieder bei mir gehabt.</p>
        `,

        /* =====================================
           SEITE 3
           ===================================== */

        `
            <p>Da die Züge in der Vorweihnachtszeit erfahrungsgemäß stark ausgelastet sind, hielt ich es für sinnvoll, bereits bei der Buchung eine zweite Fahrkarte zu erwerben. Auf diese Weise hätte Pickolo mich begleiten können, ohne dass wir uns kurzfristig um eine weitere Fahrkarte hätten bemühen müssen.</p>

            <p>Ich habe bewusst zwei nebeneinanderliegende Sitzplätze reserviert. Den Fensterplatz hatte ich für Pickolo vorgesehen. Schon als kleine Gurke liebte er es, während unserer gemeinsamen Reisen aus dem Fenster zu schauen. Daran hat sich vermutlich bis heute nichts geändert.</p>

            <p>Selbstverständlich hätte ich ihn niemals gegen seinen Willen zur Rückreise gedrängt. Die zweite Fahrkarte sollte lediglich sicherstellen, dass diese Möglichkeit bestand.</p>

            <p><strong>3. Wo hielten Sie sich am 30. November 2026 auf, nachdem Sie das Hotel verlassen hatten?</strong></p>

            <p>Nach dem Frühstück verließ ich das Hotel und begab mich zunächst zu Fuß in Richtung des Stadtzentrums. Da ich noch nie zuvor am Nordpol gewesen war, wollte ich mir einen kleinen Eindruck von der Stadt verschaffen.</p>
        `,

        /* =====================================
           SEITE 4
           ===================================== */

        `
            <p>Im weiteren Verlauf des Tages suchte ich die Wohnung meines Bruders auf. Nachdem ich mich dazu entschieden hatte, ihn nicht persönlich anzusprechen, ging ich zunächst ziellos durch die Straßen. Ich war zu diesem Zeitpunkt emotional sehr aufgewühlt und benötigte etwas Zeit, um meine Gedanken zu ordnen.</p>

            <p>Schließlich kehrte ich in eine Gaststätte ein. Ursprünglich beabsichtigte ich, dort lediglich einen Glühwein zu trinken. Bedauerlicherweise blieb es nicht bei diesem einen Getränk.</p>

            <p>Ich muss zu meinem Bedauern einräumen, dass ich im Laufe meines Aufenthalts eine größere Menge Glühwein mit Schuss konsumierte. Dies entspricht keineswegs meinen üblichen Gewohnheiten. Ich trinke normalerweise nur zu besonderen Anlässen und auch dann in sehr überschaubaren Mengen.</p>

            <p>Aufgrund meines damaligen Zustands kann ich weder den Namen noch die genaue Anschrift der Gaststätte angeben. Auch an die Uhrzeit meines Eintreffens und meines Aufbruchs erinnere ich mich nicht zuverlässig.</p>

            <p>Ich habe versucht, anhand meiner Erinnerungen den Tagesablauf möglichst genau zu rekonstruieren. Leider ist mir dies bislang nicht vollständig gelungen.</p>
        `,

        /* =====================================
           SEITE 5
           ===================================== */

        `
            <p>Ich erinnere mich lediglich daran, dass ich am Abend in mein Hotelzimmer zurückkehrte. Dort verbrachte ich die restliche Zeit bis zu meiner Abreise am folgenden Morgen.</p>

            <p>Mir ist bewusst, dass diese Angaben für Ihre Ermittlungen möglicherweise nicht ausreichend sind. Ich bedauere dies außerordentlich.</p>

            <p><strong>4. Hatten Sie während Ihres Aufenthalts am Nordpol persönlichen Kontakt zu Ihrem Bruder?</strong></p>

            <p>Nein. Zu einem persönlichen Gespräch ist es nicht gekommen. Ich habe Pickolo jedoch am 30. November durch eines der Fenster seiner Wohnung gesehen.</p>

            <p>Als ich vor seiner Wohnung stand, war ich zunächst fest entschlossen, an seiner Tür zu klingeln. Durch das Fenster konnte ich erkennen, dass er damit beschäftigt war, Weihnachtsgeschenke einzupacken.</p>

            <p>Überall lagen Geschenkpapier, Schleifen und Bastelmaterialien verteilt. Ein Stück Klebeband hatte sich an seiner Weihnachtsmütze verfangen, und eines der Geschenke war offenbar bereits mehrfach wieder ausgepackt worden.</p>

            <p>Es erinnerte mich sehr an unsere gemeinsame Kindheit.</p>
        `,

        /* =====================================
           SEITE 6
           ===================================== */

        `
            <p>Was mich jedoch besonders berührte, war die Freude, mit der er seiner Beschäftigung nachging. Er lächelte, betrachtete seine Geschenke und schien vollkommen in seiner kleinen Weihnachtswelt versunken zu sein.</p>

            <p>In diesem Moment wurde mir bewusst, dass mein Wunsch, ihn wieder mit nach Hause zu nehmen, möglicherweise vor allem meinem eigenen Bedürfnis entsprang.</p>

            <p>Pickolo hatte sich am Nordpol offenbar ein Leben aufgebaut, in dem er glücklich war. Er hatte eine Aufgabe gefunden, auf die er stolz war und die ihm etwas bedeutete.</p>

            <p>Ich brachte es nicht übers Herz, ihn aus dieser Welt herauszureißen.</p>

            <p>Gleichzeitig muss ich zugeben, dass mich auch eine gewisse Angst davon abhielt, an seiner Tür zu klingeln. Ich hatte mir unser Wiedersehen über Jahre hinweg vorgestellt. Ich fürchtete, dass seine Freude darüber möglicherweise nicht so groß sein würde wie meine.</p>

            <p>Vielleicht hatte er mich tatsächlich vergessen. Ich weiß nicht, ob ich es in diesem Moment ertragen hätte, das herauszufinden.</p>

            <p>Aus diesen Gründen entschied ich mich, wieder zu gehen, ohne mich bemerkbar zu machen.</p>
        `,

        /* =====================================
           SEITE 7
           ===================================== */

        `
            <p><strong>5. Wie ist Ihre Äußerung im Brief vom 24. Oktober 2026 zu verstehen, wonach Sie Ihren Bruder am liebsten entführen und wieder mit nach Hause nehmen würden?</strong></p>

            <p>Ich kann nachvollziehen, dass diese Formulierung unter den gegenwärtigen Umständen Anlass zu Nachfragen gibt.</p>

            <p>Ich versichere Ihnen jedoch ausdrücklich, dass diese Äußerung zu keinem Zeitpunkt wörtlich gemeint war.</p>

            <p>Als ich diesen Brief verfasste, war ich traurig und enttäuscht. Ich hatte erneut längere Zeit nichts von meinem Bruder gehört und vermisste ihn sehr.</p>

            <p>Seit unserer Kindheit habe ich mich für Pickolo verantwortlich gefühlt. Ich habe ihm geholfen, wenn er etwas vergessen hatte, seine Angelegenheiten geordnet und versucht, ihn vor den Folgen seiner eigenen Unachtsamkeit zu bewahren.</p>

            <p>Nach seinem Weggang fiel es mir schwer, mich daran zu gewöhnen, dass er mich offenbar nicht mehr in demselben Maße benötigte wie früher.</p>

            <p>Meine Äußerung war Ausdruck dieser Gefühle und keinesfalls die Ankündigung einer beabsichtigten Handlung.</p>

            <p>Ich würde meinem Bruder niemals etwas antun.</p>
        `,

        /* =====================================
           SEITE 8
           ===================================== */

        `
            <p>Ich hoffe, dass meine Antworten zur Aufklärung seines Verschwindens beitragen können. Sollten Sie weitere Informationen benötigen, stehe ich Ihnen selbstverständlich jederzeit zur Verfügung.</p>

            <p>Seit ich von seinem Verschwinden erfahren habe, denke ich immer wieder an jenen Nachmittag zurück. Ich frage mich, ob die Dinge anders verlaufen wären, wenn ich einfach an seiner Tür geklingelt hätte.</p>

            <p>Es fällt mir schwer, diesen Gedanken wieder loszuwerden.</p>

            <p>Ich bitte Sie, mich über neue Erkenntnisse zu seinem Aufenthaltsort zu informieren.</p>

            <p>Mit freundlichen Grüßen</p>

            <p class="signature">Dillbert Dillgurke</p>

            <p>P.S.: Sollten Sie meinen Bruder finden, richten Sie ihm bitte aus, dass er sich wegen der unbeantworteten Briefe keine Gedanken machen muss. Ich würde mich einfach freuen, wieder von ihm zu hören.</p>
        `

    ]

});
