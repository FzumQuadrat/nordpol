
/* =====================================================
   PICKOLOS NOTIZEN
   PickolOS 2.0 – Christmas Edition
   ===================================================== */

const noteFolders = {
    allgemein: "Allgemein",
    einkaufen: "Einkaufslisten",
    wichtig: "GANZ WICHTIG!!!",
    weihnachten: "Weihnachten",
    johanna: "Johanna ❤️",
    geheim: "STRENG GEHEIM!!!",
    geloescht: "Zuletzt gelöscht"
};

const pickoloNotes = [];

function addPickoloNote(
    title,
    folder,
    date,
    body,
    pinned = false,
    time = "12:00"
) {
    pickoloNotes.push({
        id: "note-" + (pickoloNotes.length + 1),
        title,
        folder,
        date,
        time,
        body,
        pinned
    });
}


/* =====================================================
   ALLGEMEIN
   ===================================================== */

addPickoloNote(
    "Neujahrsvorsätze",
    "allgemein",
    "2026-01-02",
    `- [ ] Weniger vergessen
- [ ] Mehr aufräumen
- [ ] Weniger Plätzchen essen
- [ ] Mehr Sport machen
- [ ] Dillbert öfter schreiben

Nachtrag:

~~Weniger Plätzchen essen~~

Man sollte sich realistische Ziele setzen.`
);

addPickoloNote(
    "Haben Gurken Zähne?",
    "allgemein",
    "2026-01-18",
    `Ich putze mir jeden Morgen und jeden Abend die Zähne.

Aber wo sind meine Zähne?

Vielleicht putze ich mir seit Jahren die Schale.

Dann ist meine Schale wenigstens sauber.`
);

addPickoloNote(
    "Geschäftsidee",
    "allgemein",
    "2026-02-13",
    `**Adventskalender mit 365 Türchen**

Dann ist einfach jeden Tag Advent!

In Schaltjahren brauchen wir 367 Türchen.

Oder 366?

An Heiligabend könnte man zwei aufmachen.

ICH BIN EIN GENIE!!!`
);

addPickoloNote(
    "Wichtel-Grundkurs",
    "allgemein",
    "2026-02-07",
    `Heute ganz viel gelernt.

Was genau weiß ich nicht mehr.

Aber es war bestimmt wichtig.

Die anderen hatten alle einen Block dabei.

Ich hatte Plätzchen dabei.

Die anderen hätten lieber Plätzchen dabei gehabt.`
);

addPickoloNote(
    "Gewürzgurken",
    "allgemein",
    "2026-03-17",
    `Wenn ich Gewürze esse, bin ich dann eine Gewürzgurke?

Wenn ich Salz esse, bin ich dann eine Salzgurke?

Wenn ich Schokolade esse, bin ich dann eine Schokoladengurke?

Das muss ich ausprobieren.`
);

addPickoloNote(
    "Ostereier",
    "allgemein",
    "2026-04-06",
    `Gestern 12 Ostereier gefunden.

Heute wollte ich sie essen.

Habe vergessen, wo ich sie hingelegt habe.

Jetzt kann ich nochmal Ostereier suchen!!!

Ostern ist eigentlich auch ganz cool.`
);

addPickoloNote(
    "Wichtige wissenschaftliche Frage",
    "allgemein",
    "2026-05-12",
    `Wenn ich einen Gurkensalat esse, ist das dann Kannibalalismus?

Kannibalismus.

Kannibalalismus.

Egal. Lieber nicht ausprobieren.`
);

addPickoloNote(
    "Sommerkleidung",
    "allgemein",
    "2026-06-18",
    `Ich brauche unbedingt eine Sommermütze.

Meine Weihnachtsmütze ist zu warm.

Aber ohne Weihnachtsmütze ist irgendwie nicht Weihnachten.

Vielleicht einfach eine kleinere Weihnachtsmütze?`
);

addPickoloNote(
    "Geburtstagsgäste",
    "allgemein",
    "2026-07-20",
    `- [x] Bert
- [x] Frieda
- [x] Gustav
- [x] Hilda
- [x] Oskar
- [x] Wilma
- [x] Erwin
- [ ] Weihnachtsmann
- [ ] Weihnachtsmann nochmal fragen

Vielleicht kommt er ja doch.

Hoffentlich!`
);

addPickoloNote(
    "Waschmaschine",
    "allgemein",
    "2026-08-14",
    `Mütze und Schal gewaschen.

Jetzt habe ich nichts zum Anziehen.

Ich bin quasi nackig.

Dabei bin ich eigentlich immer nackig.

Komisch.`
);

addPickoloNote(
    "Halloweenkostüm",
    "allgemein",
    "2026-10-30",
    `Ideen:

- [ ] Gespenst
- [ ] Vampir
- [ ] Weihnachtsmann
- [x] Gurke

Das letzte Kostüm habe ich schon.

Geld gespart!!!`
);

addPickoloNote(
    "Meine Schere",
    "allgemein",
    "2026-11-16",
    `Schere verloren.

Neue Schere gekauft.

Alte Schere gefunden.

Neue Schere zurückgebracht.

Jetzt finde ich die alte Schere wieder nicht.

ICH KAUFE KEINE NEUE SCHERE MEHR!!!`
);


/* =====================================================
   EINKAUFSLISTEN
   ===================================================== */

addPickoloNote(
    "Einkaufen Januar",
    "einkaufen",
    "2026-01-10",
    `- [x] Mehl
- [x] Zucker
- [x] Butter
- [ ] Gemüse
- [x] Schokolade
- [x] Schokolade mit Nüssen
- [x] Noch mehr Schokolade

Schokolade mit Nüssen ist gesund.

Weil Nüsse gesund sind.`
);

addPickoloNote(
    "Bastelmaterial",
    "einkaufen",
    "2026-03-20",
    `- [x] Papier
- [x] Kleber
- [x] Glitzer
- [x] Noch mehr Glitzer
- [ ] Schere

Brauche ich wirklich so viel Glitzer?

JA.`
);

addPickoloNote(
    "Sommer-Einkaufsliste",
    "einkaufen",
    "2026-06-20",
    `- [x] Sonnencreme
- [ ] Sonnenbrille
- [ ] Weihnachtsmütze für den Sommer
- [x] Eis
- [ ] Ventilator

Nachtrag: Sonnencreme vergessen aufzutragen.

Dummer Pickolo.`
);

addPickoloNote(
    "Geburtstagseinkauf",
    "einkaufen",
    "2026-07-21",
    `- [x] Luftballons
- [x] Kerzen
- [x] Kuchen
- [x] Plätzchen
- [ ] Geschenk für mich
- [ ] Geschenkpapier für mein Geschenk

Ich muss mein Geschenk verstecken.

Damit ich morgen überrascht bin!`
);

addPickoloNote(
    "Weihnachtseinkauf",
    "einkaufen",
    "2026-11-08",
    `- [x] Weihnachtskugeln
- [x] Lametta
- [x] Lichterkette
- [ ] Batterien
- [x] Geschenkpapier
- [ ] Klebeband
- [x] Plätzchen

Die Plätzchen sind schon wieder weg.

Keine Ahnung wohin.`
);

addPickoloNote(
    "Einkaufsliste",
    "einkaufen",
    "2026-11-29",
    `- [x] Milch
- [x] Mehl
- [ ] Zucker
- [ ] Schokolade
- [ ] Noch mehr Schokolade
- [x] Briefmarke
- [ ] Feuerlöscher

Ach nee. Gurken trinken keine Milch.

Obwohl. Hab ich das schonmal ausprobiert?

Milch doch kaufen!

Dummer Pickolo.`,
    false,
    "11:42"
);


/* =====================================================
   GANZ WICHTIG!!!
   ===================================================== */

addPickoloNote(
    "GANZ WICHTIG!!!",
    "wichtig",
    "2026-11-28",
    `**NICHT VERGESSEN!!!**

Was?

Keine Ahnung.

Aber es war ganz wichtig.

Deswegen habe ich die Notiz angepinnt.

Vielleicht fällt es mir wieder ein.`,
    true,
    "19:32"
);

addPickoloNote(
    "Meine Passwörter",
    "wichtig",
    "2026-08-15",
    `Hier keine Passwörter aufschreiben!!!

Hat die Frau beim Datenschutz gesagt.

Wo habe ich meine Passwörter dann aufgeschrieben?

Neue Notiz machen.

Aber nicht mit Passwörtern.

Ääääh.`
);

addPickoloNote(
    "To-do-Liste",
    "wichtig",
    "2026-05-11",
    `- [x] To-do-Liste schreiben
- [ ] To-do-Liste abarbeiten
- [ ] Neue To-do-Liste schreiben
- [ ] Alte To-do-Liste suchen
- [ ] Herausfinden, welche To-do-Liste die neue ist`
);

addPickoloNote(
    "Wichteldienstordnung",
    "wichtig",
    "2026-11-27",
    `**Vom 1. bis 24. Dezember:**

Jeden Abend Statusbericht abgeben!!!

Nicht vergessen!!!

Habe extra einen Termin im Kalender gemacht.

Was muss eigentlich in so einen Bericht rein?

Vielleicht:

Hallo, ich bin Pickolo und ich bin immer noch da.

Reicht das?`,
    true
);

addPickoloNote(
    "Dillbert schreiben",
    "wichtig",
    "2026-11-24",
    `- [x] Papier besorgen
- [x] Stift besorgen
- [x] Briefmarke besorgen
- [ ] Brief schreiben
- [ ] Brief abschicken

Hoffentlich freut er sich.

Habe ihm schon ganz lange nicht geschrieben.

Oder doch?

Muss mal nachgucken.`
);

addPickoloNote(
    "Backofen",
    "wichtig",
    "2026-11-26",
    `1. Plätzchen rein.
2. Warten.
3. Plätzchen raus.
4. BACKOFEN AUS!!!

Schritt 4 ist besonders wichtig.

Hat die Feuerwehr gesagt.`
);

addPickoloNote(
    "Wichtige Wörter",
    "wichtig",
    "2026-09-06",
    `Für die Wichtelprüfung:

Administration = Verwaltung

Koordination = Sachen organisieren

Organisation = Sachen koordinieren

Bürokratie = Herr Knitterbart

Ich glaube, das reicht.`
);

addPickoloNote(
    "Was ich vergessen habe",
    "wichtig",
    "2026-11-27",
    `Weiß ich nicht.

Sonst hätte ich es ja nicht vergessen.`
);


/* =====================================================
   WEIHNACHTEN
   ===================================================== */

addPickoloNote(
    "Fragen an den Weihnachtsmann",
    "weihnachten",
    "2026-11-12",
    `Wer schenkt dir eigentlich etwas?

Ist dein Bart echt?

Schläfst du mit deiner Mütze?

Wie viele Rentiere sind ein Rentier?

Hast du im Sommer Urlaub?

Darf ich mal deinen Schlitten fahren?

Sind wir beste Freunde?`
);

addPickoloNote(
    "Mein Wunschzettel",
    "weihnachten",
    "2026-11-22",
    `- Einmal mit dem Weihnachtsmann fliegen
- Ganz viele Plätzchen
- Eine neue Weihnachtsmütze
- Dass Rüdiger nicht mehr böse auf mich ist
- Dass es Dillbert gut geht
- Dass Johanna sich freut
- Dass Weihnachten niemals aufhört

Eigentlich brauche ich gar nicht so viele Geschenke.

Außer Plätzchen.`
);

addPickoloNote(
    "Sommerweihnacht",
    "weihnachten",
    "2026-06-24",
    `Heute ist HALBWEIHNACHTEN!!!

Geburtstag von Johannes dem Täufer.

Ich habe extra Weihnachtsmusik angemacht.

Gustav findet das nicht so toll.

Gustav versteht Weihnachten nicht.`
);

addPickoloNote(
    "Weihnachtsfilme",
    "weihnachten",
    "2026-09-26",
    `- [x] Kevin allein zu Haus
- [x] Der Grinch
- [x] Drei Haselnüsse für Aschenbrödel
- [ ] Kevin allein am Nordpol

Den letzten Film gibt es irgendwie nicht.

Vielleicht kann ich den selber drehen.`
);

addPickoloNote(
    "Mein Weihnachtslied",
    "weihnachten",
    "2026-10-17",
    `O Gurkenbaum, o Gurkenbaum,

wie grün sind deine Gurken.

Du gurkst nicht nur zur Sommerzeit,

nein auch im Winter, wenn es schneit.

O Gurkenbaum, o Gurkenbaum,

wie grün sind deine Gurken.

**Text: Pickolo**

Musik: Weiß ich nicht.`
);

addPickoloNote(
    "BESTER TAG MEINES LEBENS",
    "weihnachten",
    "2026-11-23",
    `DER WEIHNACHTSMANN HAT MIR GEANTWORTET!!!

Er hat NEIN geschrieben.

An mich!!!

Persönlich!!!

ICH GLAUBE WIR SIND JETZT BESTE FREUNDE!!! ❤️❤️❤️`,
    false,
    "17:02"
);

addPickoloNote(
    "Warum ich Weihnachten liebe",
    "weihnachten",
    "2026-11-29",
    `Weil alles so schön leuchtet.

Weil es Plätzchen gibt.

Weil die Leute irgendwie netter sind.

Weil man anderen eine Freude machen kann.

Weil man sich auf etwas freuen kann.

Und weil ich dann bei Johanna sein darf.

Ich wünschte, es wäre immer Weihnachten.`
);


/* =====================================================
   JOHANNA
   ===================================================== */

addPickoloNote(
    "Wieder zu Hause",
    "johanna",
    "2026-01-06",
    `Bin wieder am Nordpol.

Hier ist es auch schön.

Aber irgendwie fehlt was.

Ich glaube, es ist Johanna.

Nur noch ganz viele Tage, bis ich wieder zu ihr darf. ):`
);

addPickoloNote(
    "Johannas Geburtstag",
    "johanna",
    "2026-02-28",
    `HEUTE HAT JOHANNA GEBURTSTAG!!!

Ich würde ihr gerne einen Kuchen backen.

Aber wie schicke ich einen Kuchen vom Nordpol nach Deutschland?

Vielleicht lieber nicht.

Der Postwichtel isst den bestimmt auf.`
);

addPickoloNote(
    "Was ich an Johanna mag ❤️",
    "johanna",
    "2026-06-01",
    `Sie ist lieb.

Sie bastelt mit mir.

Sie hat mir eine Wohnung gebaut.

Sie mag mich, obwohl ich manchmal ein bisschen dusselig bin.

Sie hat mich nie gefragt, warum eine Gurke überhaupt Weihnachtswichtel sein will.

Ich glaube, ich habe die beste Johanna der Welt.`
);

addPickoloNote(
    "Meine Weihnachtsideen ❤️",
    "johanna",
    "2026-11-24",
    `Also für Johanna:

- [x] Ganz viele Ideen überlegen
- [x] Überraschungen vorbereiten
- [x] Geschenke besorgen
- [ ] Geschenke wiederfinden
- [ ] Alles einpacken
- [ ] Nichts vergessen!!!

Dieses Jahr soll noch schöner werden als letztes Jahr.

Ich habe mir ganz viel Mühe gegeben.

Hoffentlich merkt sie das.`,
    true
);

addPickoloNote(
    "Koffer",
    "johanna",
    "2026-11-29",
    `- [ ] Mütze
- [ ] Schal
- [ ] Geschenke
- [ ] Plätzchen
- [ ] Bastelsachen
- [ ] Zahnbürste
- [ ] Weihnachtsstimmung
- [ ] Mich selbst

MICH SELBST NICHT VERGESSEN!!!`
);

addPickoloNote(
    "Bald geht es los",
    "johanna",
    "2026-11-30",
    `Morgen geht es endlich los.

Ich freue mich soooooooo doll.

Ich hoffe, Johanna hat mich auch ein bisschen vermisst.

Dieses Jahr machen wir das schönste Weihnachten überhaupt.

Versprochen. ❤️`,
    false,
    "09:16"
);


/* =====================================================
   STRENG GEHEIM!!!
   ===================================================== */

addPickoloNote(
    "FEINDANALYSE",
    "geheim",
    "2026-04-19",
    `**STRENG VERTRAULICH**

Feind: Fruchtfliege

Anzahl: 1

Größe: Sehr klein

Gefährlichkeit: SEHR GROSS

Besondere Fähigkeiten:

- Fliegen
- Nicht erwischt werden
- Mich ärgern

Weitere Untersuchungen erforderlich.`
);

addPickoloNote(
    "Friedensvertrag",
    "geheim",
    "2026-05-04",
    `**Friedensvertrag zwischen Pickolo und den Fruchtfliegen**

Artikel 1:
Die Fruchtfliegen verlassen meine Wohnung.

Artikel 2:
Ich darf meine Plätzchen behalten.

Artikel 3:
Weihnachten wird nicht angegriffen.

Unterschrift Pickolo: Pickolo

Unterschrift Fruchtfliegen: Pickolo

Die haben keinen Stift.`
);

addPickoloNote(
    "KRIEGSERKLÄRUNG",
    "geheim",
    "2026-05-18",
    `Sehr geehrte Fruchtfliegen,

ihr habt unseren Friedensvertrag gebrochen.

Hiermit erkläre ich euch offiziell den Krieg.

Aber nicht an Weihnachten.

Und nicht während meines Mittagsschlafs.

Mit unfreundlichen Grüßen

Pickolo

Oberster Gurkenkommandant`
);

addPickoloNote(
    "Operation Sommeroffensive",
    "geheim",
    "2026-06-19",
    `**Militärischer Geheimplan**

Phase 1: Feind beobachten.

Phase 2: Plan ausdenken.

Phase 3: Plan aufschreiben.

Phase 4: Plan wiederfinden.

Phase 5: Feind besiegen.

Aktueller Stand: Phase 4.`
);

addPickoloNote(
    "Gurkenfestung",
    "geheim",
    "2026-07-24",
    `Benötigtes Material:

- [x] 4 Kissen
- [x] 2 Decken
- [x] Plätzchen als Proviant
- [ ] Verteidigungsanlage

Problem:

Die Fruchtfliegen können fliegen.

Hätte ich vorher bedenken sollen.`
);

addPickoloNote(
    "Protokoll des Friedensgipfels",
    "geheim",
    "2026-08-04",
    `Teilnehmer:

Pickolo: anwesend

Fruchtfliegen: anwesend

Ergebnis:

Keine Einigung.

Plätzchen wurden vollständig vernichtet.

Von mir.

Verhandlungen vertagt.`
);

addPickoloNote(
    "Operation Essigfalle",
    "geheim",
    "2026-08-19",
    `Habe eine Essigfalle aufgestellt.

Riecht irgendwie nach zu Hause.

Habe mich daneben gesetzt.

Jetzt weiß ich nicht mehr, ob das eine Falle für die Fruchtfliegen oder für mich ist.`
);

addPickoloNote(
    "SIEGESMELDUNG",
    "geheim",
    "2026-09-22",
    `**DER KRIEG IST VORBEI!!!**

Die Fruchtfliegen sind verschwunden.

Pickolo hat gewonnen.

Ich ernenne mich hiermit zum Generalfeldgurkenmarschall.

Morgen Siegesplätzchen backen.`
);

addPickoloNote(
    "ALARMSTUFE ROT",
    "geheim",
    "2026-11-14",
    `SIE SIND ZURÜCK!!!

Eine Fruchtfliege in der Küche.

Das ist bestimmt ein Spion.

Ich werde sie beobachten.

Unauffällig.

Habe mich hinter einem Plätzchen versteckt.`,
    true
);


/* =====================================================
   ZULETZT GELÖSCHT
   ===================================================== */

addPickoloNote(
    "Neue PIN",
    "geloescht",
    "2026-11-15",
    `Hier wollte ich meine neue PIN aufschreiben.

Habe sie vergessen.

Dann brauche ich die Notiz auch nicht.`
);

addPickoloNote(
    "Diätplan",
    "geloescht",
    "2026-11-19",
    `Keine Plätzchen mehr.

Keine Schokolade mehr.

Keine Süßigkeiten mehr.

~~Keine Plätzchen mehr.~~

~~Keine Schokolade mehr.~~

~~Keine Süßigkeiten mehr.~~

Blöde Notiz.`
);

addPickoloNote(
    "Plätzchenexperiment Nr. 1",
    "allgemein",
    "2023-11-18",
    `Zora hat gesagt, dass wir mal was Neues ausprobieren müssen.

Also habe ich was Neues ausprobiert!!!

**Zutaten:**

- Zoras normale Vanillekipferldingsis
- Ein bisschen Tonkabohne
- Getrocknete Mango (ganz klein geschnibbelt)
- Ein bisschen Orangenschale
- Ganz viel Liebe!!!

~~Ein bisschen Gurkenwasser~~

Lieber nicht. Das trinke ich selber.

Habe leider vergessen, wie viel ich von allem reingemacht habe.

Ich glaube, das könnten die weltbesten Plätzchen werden!!!

Hoffentlich freut sich Zora morgen. ❤️`,
    false,
    "17:48"
);

/* =====================================================
   SORTIERUNG UND ABFRAGEN
   ===================================================== */

pickoloNotes.sort((a, b) =>
    (b.date + b.time).localeCompare(a.date + a.time)
);

function getPickoloNotes(folder = "all") {

    if (folder === "all") {
        return pickoloNotes.filter(
            note => note.folder !== "geloescht"
        );
    }

    return pickoloNotes.filter(
        note => note.folder === folder
    );
}

function searchPickoloNotes(query) {

    const term = query.trim().toLowerCase();

    if (!term) return [];

    return getPickoloNotes().filter(note =>
        (
            note.title + " " +
            note.body + " " +
            noteFolders[note.folder]
        ).toLowerCase().includes(term)
    );
}
