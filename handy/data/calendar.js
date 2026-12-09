
/* =====================================================
   PICKOLOS KALENDER
   PickolOS 2.0 – Christmas Edition
   ===================================================== */


/* =====================================================
   1. KALENDERKATEGORIEN
   ===================================================== */

const calendarCategories = {
    privat: {
        name: "Privat",
        color: "#e99a35"
    },
    wichteldienst: {
        name: "Wichteldienst",
        color: "#4285d4"
    },
    weihnachten: {
        name: "Weihnachten",
        color: "#39965c"
    },
    veranstaltungen: {
        name: "Veranstaltungen",
        color: "#9564cc"
    },
    johanna: {
        name: "Johanna ❤️",
        color: "#dc639b"
    },
    erinnerungen: {
        name: "NICHT VERGESSEN!!!",
        color: "#d5b52c"
    }
};


/* =====================================================
   2. HILFSFUNKTIONEN
   ===================================================== */

const calendarEvents = [];

function addCalendarEvent(
    date,
    title,
    category,
    start = "",
    end = "",
    location = "",
    notes = "",
    reminder = "",
    repeat = ""
) {
    calendarEvents.push({
        id: "cal-" + (calendarEvents.length + 1),
        date,
        title,
        category,
        start,
        end,
        allDay: !start,
        location,
        notes,
        reminder,
        repeat
    });
}

function calendarDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function parseCalendarDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    return new Date(year, month - 1, day, 12);
}

function addRecurringCalendarEvent({
    title,
    category,
    from = "2026-01-01",
    until = "2026-12-31",
    start = "",
    end = "",
    interval = 1,
    weekdays = null,
    location = "",
    notes = "",
    reminder = "",
    repeat = "",
    condition = null
}) {
    const date = parseCalendarDate(from);
    const lastDate = parseCalendarDate(until);

    while (date <= lastDate) {

        const weekdayMatches =
            !weekdays || weekdays.includes(date.getDay());

        const conditionMatches =
            !condition || condition(date);

        if (weekdayMatches && conditionMatches) {
            addCalendarEvent(
                calendarDateString(date),
                title,
                category,
                start,
                end,
                location,
                notes,
                reminder,
                repeat
            );
        }

        date.setDate(date.getDate() + interval);
    }
}


/* =====================================================
   3. WIEDERKEHRENDE ALLTAGSTERMINE
   ===================================================== */

addRecurringCalendarEvent({
    title: "Zähne putzen",
    category: "privat",
    start: "07:30",
    end: "07:35",
    repeat: "Täglich",
    notes: "Haben Gurken eigentlich Zähne?"
});

addRecurringCalendarEvent({
    title: "Zähne putzen",
    category: "privat",
    start: "21:30",
    end: "21:35",
    repeat: "Täglich"
});

addRecurringCalendarEvent({
    title: "Duschen",
    category: "privat",
    start: "07:40",
    end: "07:50",
    interval: 2,
    repeat: "Alle zwei Tage",
    notes: "Mit Schale duschen!"
});

addRecurringCalendarEvent({
    title: "Auf Weihnachten freuen!!!",
    category: "privat",
    repeat: "Täglich",
    notes: "❤️❤️❤️"
});

addRecurringCalendarEvent({
    title: "Einkaufen",
    category: "privat",
    weekdays: [6],
    start: "10:00",
    end: "11:00",
    repeat: "Jeden Samstag"
});

addRecurringCalendarEvent({
    title: "Wohnung aufräumen",
    category: "privat",
    weekdays: [0],
    start: "11:00",
    end: "12:00",
    repeat: "Jeden Sonntag"
});

addRecurringCalendarEvent({
    title: "To-do-Liste schreiben",
    category: "privat",
    weekdays: [1],
    start: "18:00",
    end: "18:15",
    repeat: "Jeden Montag"
});

addRecurringCalendarEvent({
    title: "To-do-Liste suchen",
    category: "privat",
    weekdays: [2],
    start: "18:00",
    end: "18:30",
    repeat: "Jeden Dienstag"
});

addRecurringCalendarEvent({
    title: "Wäsche waschen",
    category: "privat",
    from: "2026-01-09",
    interval: 14,
    start: "16:00",
    end: "17:00",
    repeat: "Alle zwei Wochen",
    notes: "Mütze und Schal. Mehr habe ich ja nicht."
});

addRecurringCalendarEvent({
    title: "Blumen gießen",
    category: "privat",
    weekdays: [0],
    start: "10:00",
    end: "10:10",
    repeat: "Jeden Sonntag"
});

addRecurringCalendarEvent({
    title: "Kühlschrank kontrollieren",
    category: "privat",
    weekdays: [5],
    repeat: "Jeden Freitag",
    notes: "Gucken ob noch Plätzchen da sind."
});

addRecurringCalendarEvent({
    title: "Erinnerungen kontrollieren",
    category: "erinnerungen",
    weekdays: [3],
    repeat: "Jeden Mittwoch",
    notes: "Woran sollte ich mich nochmal erinnern?"
});


/* =====================================================
   4. WIEDERKEHRENDE WICHTELDIENST-TERMINE
   ===================================================== */

// Gruppentreffen am ersten Montag des Monats

addRecurringCalendarEvent({
    title: "Wichtelgruppentreffen",
    category: "wichteldienst",
    weekdays: [1],
    start: "18:00",
    end: "19:00",
    location: "Wichtelgemeinschaftshaus",
    repeat: "Erster Montag im Monat",
    condition: date => date.getDate() <= 7
});

// Planungstreffen alle zwei Wochen ab Oktober

addRecurringCalendarEvent({
    title: "Planungstreffen",
    category: "wichteldienst",
    from: "2026-10-01",
    until: "2026-11-30",
    interval: 14,
    start: "17:00",
    end: "18:00",
    location: "Wichteldirektion",
    repeat: "Alle zwei Wochen"
});

// Materialkontrolle am ersten Freitag des Monats

addRecurringCalendarEvent({
    title: "Materialbestand kontrollieren",
    category: "wichteldienst",
    weekdays: [5],
    start: "15:00",
    end: "15:30",
    repeat: "Erster Freitag im Monat",
    condition: date => date.getDate() <= 7,
    notes: "Glitzer nicht vergessen!"
});

// Statusberichte AUSSCHLIESSLICH vom 1.–24. Dezember

addRecurringCalendarEvent({
    title: "STATUSBERICHT ABGEBEN!!!",
    category: "wichteldienst",
    from: "2026-12-01",
    until: "2026-12-24",
    start: "20:00",
    end: "20:15",
    repeat: "Täglich vom 01.12. bis 24.12.",
    reminder: "30 Minuten vorher",
    notes: "GANZ WICHTIG!!! Diesmal wirklich nicht vergessen!"
});


/* =====================================================
   5. PRIVAT – GEBURTSTAGE UND JAHRESTAGE
   ===================================================== */

[
    ["2026-04-15", "Dillberts Geburtstag", "", "", "",
        "Anrufen geht nicht. Brief schreiben!!!"],

    ["2026-04-08", "Geburtstagsbrief für Dillbert schreiben"],

    ["2026-04-14", "Morgen hat Dillbert Geburtstag!!!"],

    ["2026-06-08", "Nationalfeiertag Gurkistans 🇬🇰", "", "", "",
        "Gurkistan, Gurkistan, du Land der Gurken!"],

    ["2026-07-22", "ICH HAB GEBURTSTAG!!! 🥳", "", "", "",
        "Der zweitschönste Tag im Jahr! Weihnachten ist schöner."],

    ["2026-09-10", "Jahrestag von Rüdigers Unfall", "", "", "",
        "Vielleicht sollte ich ihm nochmal schreiben. Tut mir immer noch leid."],

    ["2026-10-03", "Jahrestag: Auszug aus Gurkistan", "", "", "",
        "Dillbert hat damals meinen ganzen Koffer gepackt."],

    ["2026-10-04", "Zoras Geburtstag", "", "", "",
        "Vielleicht mag sie immer noch keine Geburtstagsgrüße von mir."],

    ["2026-10-05", "Jahrestag: Ankunft am Nordpol", "", "", "",
        "Beste Entscheidung überhaupt!"],

    ["2026-11-25", "Seit einem Jahr Weihnachtswichtel!!!", "", "", "",
        "ICH BIN EIN RICHTIGER WICHTEL!"],

    ["2026-11-23", "DER WEIHNACHTSMANN HAT MIR GEANTWORTET!!!",
        "", "", "", "Wir sind jetzt beste Freunde!!! ❤️"]

].forEach(event => {
    const [date, title, start, end, location, notes] = event;

    addCalendarEvent(
        date, title, "privat",
        start, end, location, notes
    );
});


/* =====================================================
   6. PICKOLOS GEBURTSTAGSVORBEREITUNGEN
   ===================================================== */

[
    ["2026-01-22", "HALBGEBURTSTAG!!! Noch 6 Monate!!!"],
    ["2026-02-22", "Noch 5 Monate – Gästeliste schreiben"],
    ["2026-03-22", "Noch 4 Monate – Gästeliste suchen"],
    ["2026-04-22", "Noch 3 Monate – Geburtstagskuchen aussuchen"],
    ["2026-05-22", "Noch 2 Monate – Einladungen schreiben"],
    ["2026-06-22", "NUR NOCH EIN MONAT BIS ZU MEINEM GEBURTSTAG!!!"],
    ["2026-07-15", "In einer Woche hab ich Geburtstag!!!"],
    ["2026-07-21", "MORGEN HAB ICH GEBURTSTAG!!!"],
    ["2026-07-23", "Gestern hatte ich Geburtstag ): "],
    ["2026-07-24", "Geburtstagsgeschenke nochmal auspacken"],
    ["2026-08-22", "Nur noch 11 Monate bis zu meinem Geburtstag!!!"],
    ["2026-09-22", "Nur noch 10 Monate!!!"],
    ["2026-10-22", "Nur noch 9 Monate!!!"],
    ["2026-11-22", "Nur noch 8 Monate!!!"],
    ["2026-12-22", "Nur noch 7 Monate!!!"]

].forEach(([date, title]) => {
    addCalendarEvent(date, title, "privat");
});


/* =====================================================
   7. PRIVAT – INDIVIDUELLE TERMINE
   ===================================================== */

[
    ["2026-01-02", "Neujahrsvorsätze aufschreiben", "10:00", "10:30", "",
        "Weniger vergessen!"],

    ["2026-01-04", "Neujahrsvorsätze suchen"],

    ["2026-01-10", "Kakao trinken mit Frieda", "15:00", "16:00"],

    ["2026-01-17", "Schneemann bauen", "14:00", "15:00"],

    ["2026-01-18", "Schneemann besuchen"],

    ["2026-01-28", "Gustav besuchen", "16:00", "17:00"],

    ["2026-02-05", "Gurkenwasser wechseln"],

    ["2026-02-13", "Ganzjahresadventskalender planen", "", "", "",
        "365 Türchen! In Schaltjahren 367!"],

    ["2026-02-14", "Valentinstagsgrüße an den Weihnachtsmann"],

    ["2026-02-21", "Spieleabend bei Frieda", "18:00", "21:00"],

    ["2026-03-04", "Nachgucken, ob ich noch grün bin"],

    ["2026-03-12", "Mit Bert basteln", "15:00", "17:00"],

    ["2026-03-17", "Gewürze kaufen", "", "", "",
        "Dürfen Gewürzgurken Gewürze essen?"],

    ["2026-03-27", "Oskar beim Mützesuchen helfen", "14:00", "15:00"],

    ["2026-04-02", "Ostereier suchen üben"],

    ["2026-04-05", "Ostereier suchen", "10:00", "12:00"],

    ["2026-04-06", "Gefundene Ostereier suchen"],

    ["2026-04-25", "Kakao trinken mit Hilda", "15:00", "16:00"],

    ["2026-05-02", "Arzttermin", "09:00", "09:30",
        "Nordpoler Gurkenpraxis", "Schale ist irgendwie schrumpelig."],

    ["2026-05-14", "Ausflug mit Gustav und Erwin", "11:00", "16:00"],

    ["2026-05-28", "Weihnachtsfilme schauen", "19:00", "21:00"],

    ["2026-06-12", "Sommermütze kaufen"],

    ["2026-06-18", "Weihnachtsmann nach Sommermantel fragen"],

    ["2026-06-20", "Sonnencreme kaufen", "", "", "",
        "Mindestens LSF 500!"],

    ["2026-06-21", "Sonnenbrand kontrollieren", "", "", "",
        "Bin ich jetzt eine rote Gurke?"],

    ["2026-06-27", "Picknick mit der Wichtelgruppe", "12:00", "16:00"],

    ["2026-07-03", "Schneemann bauen", "", "", "",
        "Warum ist der Schnee so nass?"],

    ["2026-07-11", "Eis essen mit Wilma", "15:00", "16:00"],

    ["2026-07-18", "Geburtstagskuchen probebacken", "14:00", "16:00"],

    ["2026-07-22", "Geburtstagsfeier", "15:00", "18:00",
        "Bei mir zu Hause", "Alle einladen! Auch den Weihnachtsmann!"],

    ["2026-08-01", "Sommerurlaub planen"],

    ["2026-08-08", "Sommerurlaub verschieben", "", "", "",
        "Keine Zeit. Bald ist Weihnachten."],

    ["2026-08-14", "Mütze und Schal waschen"],

    ["2026-08-29", "Brettspielabend bei Bert", "18:00", "21:00"],

    ["2026-09-05", "Weihnachtsdekoration kontrollieren"],

    ["2026-09-12", "NUR NOCH 103 TAGE BIS HEILIGABEND!!!"],

    ["2026-09-19", "Kakao trinken mit Frieda", "15:00", "16:00"],

    ["2026-10-10", "Wintermütze suchen"],

    ["2026-10-14", "Pudding für Gustav kaufen", "", "", "",
        "Gibt es Pudding von der Marke Gustav?"],

    ["2026-10-24", "Spieleabend bei Oskar", "18:00", "21:00"],

    ["2026-10-31", "Halloween", "18:00", "21:00", "",
        "Verkleidung: Gurke!"],

    ["2026-11-07", "Weihnachtsfilme schauen", "19:00", "21:00"],

    ["2026-11-15", "Neue Schere kaufen", "11:00", "11:30"],

    ["2026-11-16", "Neue Schere zurückbringen", "10:00", "10:30", "",
        "Alte Schere wiedergefunden."],

    ["2026-11-21", "Briefmarke kaufen"],

    ["2026-11-26", "Brief an Dillbert schreiben", "10:00", "10:30"],

    ["2026-11-26", "Plätzchen backen", "15:00", "17:00", "",
        "Backofen diesmal ausmachen!!!"],

    ["2026-11-30", "Wohnung aufräumen", "13:00", "14:00"],

    ["2026-11-30", "Rüdiger besuchen", "16:00", "17:00",
        "Bei Rüdiger zu Hause",
        "PLÄTZCHEN MITBRINGEN!!! Hoffentlich freut er sich.",
        "1 Stunde vorher"],

    ["2026-12-05", "Zora besuchen", "15:00", "16:00",
        "Zimtsterns Weihnachtsbäckerei",
        "Zora wollte mir irgendwas erzählen. Bin gespannt!",
        "1 Stunde vorher"],

    ["2026-12-31", "Silvester", "", "", "",
        "Bald ist wieder Weihnachten!"]

].forEach(event => {
    const [
        date, title, start, end,
        location, notes, reminder
    ] = event;

    addCalendarEvent(
        date, title, "privat",
        start, end, location, notes, reminder
    );
});


/* =====================================================
   8. DER GROSSE FRUCHTFLIEGENKONFLIKT 2026
   ===================================================== */

[
    ["2026-04-18", "Erste feindliche Fruchtfliege gesichtet",
        "Sie ist einfach in meine Wohnung gekommen!!!"],

    ["2026-04-19", "Krisensitzung",
        "Teilnehmer: Ich. Tagesordnung: Fruchtfliege."],

    ["2026-04-21", "Diplomatische Kontaktaufnahme",
        "Vielleicht kann man ja vernünftig miteinander reden."],

    ["2026-05-03", "Friedensverhandlungen",
        "Die reden irgendwie nicht mit mir."],

    ["2026-05-04", "Friedensvertrag unterzeichnen",
        "Habe für beide Seiten unterschrieben."],

    ["2026-05-17", "VERLETZUNG DES FRIEDENSVERTRAGS!!!",
        "Jetzt sind es drei!!!"],

    ["2026-05-18", "Offizielle Kriegserklärung",
        "Die haben angefangen!"],

    ["2026-05-23", "Operation Gurkenschutz",
        "Alle Fenster zu!"],

    ["2026-06-07", "Waffenstillstandsverhandlungen",
        "Morgen ist Nationalfeiertag. Da wird nicht gekämpft."],

    ["2026-06-08", "Offizielle Waffenruhe",
        "Gilt auch für Fruchtfliegen!"],

    ["2026-06-19", "Sommeroffensive vorbereiten",
        "Was ist nochmal eine Offensive?"],

    ["2026-06-21", "Sommeroffensive durchführen",
        "Plan suchen."],

    ["2026-06-22", "Sommeroffensive suchen",
        "Wo habe ich die hingelegt?"],

    ["2026-07-12", "Feindliche Verstärkung gesichtet",
        "Mindestens sieben. Vielleicht auch dieselbe siebenmal."],

    ["2026-07-24", "Gurkenfestung bauen",
        "Kissen und Decken reichen bestimmt."],

    ["2026-08-03", "Friedensgipfel am Küchentisch",
        "Plätzchen für alle Teilnehmer."],

    ["2026-08-04", "Friedensverhandlungen gescheitert",
        "Habe alle Plätzchen selbst gegessen."],

    ["2026-08-19", "Operation Essigfalle",
        "Ich mag Essig eigentlich auch."],

    ["2026-09-07", "Unbedingte Kapitulation fordern",
        "Muss vorher nachgucken, was Kapitulation bedeutet."],

    ["2026-09-21", "Fruchtfliegen verschwunden!!!",
        "Habe seit drei Tagen keine gesehen."],

    ["2026-09-22", "SIEGESFEIER!!!",
        "Pickolo 1 : Fruchtfliegen 0"],

    ["2026-11-14", "SIE SIND ZURÜCK!!!",
        "FRUCHTFLIEGE IN DER KÜCHE!!! ALARM!!!"]

].forEach(([date, title, notes]) => {
    addCalendarEvent(
        date, title, "privat",
        "", "", "Bei mir zu Hause", notes
    );
});


/* =====================================================
   9. WICHTELDIENST – INDIVIDUELLE TERMINE
   ===================================================== */

[
    ["2026-01-09", "Nachbesprechung Weihnachtsdienst 2025",
        "17:00", "18:00", "Wichteldirektion"],

    ["2026-02-07", "Wichtel-Grundkurs I",
        "09:00", "12:00", "Wichtelakademie",
        "Muss ich jetzt doch noch eine Ausbildung machen?"],

    ["2026-02-21", "Einführung in die Wichteldienstordnung",
        "10:00", "12:00", "Wichtelakademie",
        "Ganz viele Wörter."],

    ["2026-03-07", "Workshop: Wichtelstreiche für Anfänger",
        "10:00", "13:00", "Wichtelakademie",
        "Darf man den Weihnachtsmann erschrecken?"],

    ["2026-03-21", "Workshop: Weihnachtsbasteleien",
        "14:00", "17:00", "Wichtelwerkstatt",
        "Eigene Schere mitbringen."],

    ["2026-04-11", "Workshop: Geschenkverpackung",
        "10:00", "12:00", "Wichtelwerkstatt",
        "Nicht mich selbst einpacken!"],

    ["2026-05-09", "Workshop: Plätzchenbacken",
        "14:00", "17:00", "Wichtelakademie",
        "Diesmal nichts anzünden!"],

    ["2026-05-23", "Brandschutzschulung",
        "10:00", "12:00", "Wichtelakademie",
        "Anscheinend wegen mir."],

    ["2026-06-13", "Erste Hilfe für Weihnachtswichtel",
        "09:00", "13:00", "Wichtelakademie",
        "Gibt es auch Erste Hilfe für Gurken?"],

    ["2026-07-04", "Fortbildung: Umgang mit Haustieren",
        "10:00", "12:00", "Wichtelakademie",
        "Herr Knitterbart nimmt nicht teil."],

    ["2026-08-15", "Datenschutz am Nordpol",
        "10:00", "12:00", "Wichtelakademie",
        "PIN nicht aufschreiben!!!"],

    ["2026-09-05", "Wichtelprüfung",
        "09:00", "11:00", "Wichtelakademie",
        "Lernen nicht vergessen!"],

    ["2026-09-26", "Auswertung Wichtelprüfung",
        "10:00", "11:00", "Wichtelakademie"],

    ["2026-10-01", "Beginn der Weihnachtsvorbereitungen",
        "", "", "", "ENDLICH!!!"],

    ["2026-10-17", "Workshop: Adventskalender gestalten",
        "14:00", "17:00", "Wichtelwerkstatt"],

    ["2026-10-31", "Workshop: Wichteltüren bauen",
        "10:00", "13:00", "Wichtelwerkstatt"],

    ["2026-11-09", "Materialausgabe",
        "16:00", "17:00", "Wichtellager",
        "GLITZER!!!"],

    ["2026-11-14", "Workshop: Adventsüberraschungen",
        "10:00", "12:00", "Wichtelakademie"],

    ["2026-11-21", "Wichtelweihnachtsfeier",
        "18:00", "22:00", "Wichtelgemeinschaftshaus",
        "Feuerlöscher mitbringen?"],

    ["2026-11-21", "Wichteln unter Wichteln",
        "19:00", "19:30", "Wichtelgemeinschaftshaus",
        "Hoffentlich ziehe ich mich selbst."],

    ["2026-11-27", "Dienstunterlagen abholen",
        "10:00", "11:00", "Wichteldirektion"],

    ["2026-11-30", "Letzte Wichteldienstbesprechung",
        "08:00", "09:00", "Wichteldirektion",
        "MORGEN GEHT ES LOS!!!"],

    ["2026-12-01", "Beginn Wichteldienst 2026",
        "", "", "", "Mein zweites Jahr!!!"],

    ["2026-12-24", "Ende Wichteldienst 2026"]

].forEach(event => {
    const [date, title, start, end, location, notes] = event;

    addCalendarEvent(
        date, title, "wichteldienst",
        start, end, location, notes
    );
});


/* =====================================================
   10. WEIHNACHTEN – FEIERTAGE UND BESONDERE TAGE
   ===================================================== */

[
    ["2026-01-06", "Heilige Drei Könige"],
    ["2026-02-02", "Mariä Lichtmess",
        "Weihnachten ist jetzt wirklich vorbei ): "],

    ["2026-03-25", "Mariä Verkündigung"],

    ["2026-06-24", "SOMMERWEIHNACHT!!!",
        "Geburt Johannes des Täufers. HALBWEIHNACHTEN!!!"],

    ["2026-07-24", "Nur noch 5 Monate bis Weihnachten!"],
    ["2026-08-24", "Nur noch 4 Monate bis Weihnachten!"],
    ["2026-09-24", "Nur noch 3 Monate bis Weihnachten!"],
    ["2026-10-24", "Nur noch 2 Monate bis Weihnachten!"],

    ["2026-11-11", "St. Martin"],
    ["2026-11-24", "NUR NOCH EIN MONAT!!!"],

    ["2026-11-29", "1. Advent"],
    ["2026-12-06", "2. Advent"],
    ["2026-12-06", "Nikolaus"],
    ["2026-12-13", "3. Advent"],
    ["2026-12-13", "St. Lucia"],
    ["2026-12-20", "4. Advent"],

    ["2026-12-24", "HEILIGABEND!!! ❤️",
        "DER SCHÖNSTE TAG IM GANZEN JAHR!!!"],

    ["2026-12-25", "1. Weihnachtsfeiertag"],
    ["2026-12-26", "2. Weihnachtsfeiertag"],
    ["2026-12-27", "Nur noch 362 Tage bis Heiligabend!!!"]

].forEach(([date, title, notes]) => {
    addCalendarEvent(
        date, title, "weihnachten",
        "", "", "", notes
    );
});


/* =====================================================
   11. WEIHNACHTLICHE VORBEREITUNGEN
   ===================================================== */

[
    ["2026-01-24", "Weihnachtsmusik hören", "16:00", "17:00"],
    ["2026-02-24", "Weihnachtsfilm schauen", "19:00", "21:00"],
    ["2026-03-24", "Weihnachtslieder üben", "16:00", "17:00"],
    ["2026-04-24", "Weihnachtsdekoration anschauen"],
    ["2026-05-24", "Weihnachtswunschzettel anfangen"],
    ["2026-06-23", "Sommerweihnacht vorbereiten"],
    ["2026-07-25", "Weihnachtsplätzchen backen", "14:00", "16:00"],
    ["2026-08-22", "Weihnachtsmusik hören", "16:00", "17:00"],
    ["2026-09-26", "Weihnachtsfilmliste schreiben"],
    ["2026-10-03", "Weihnachtsdekoration auspacken"],
    ["2026-10-17", "Weihnachtslieder üben", "16:00", "17:00"],
    ["2026-11-08", "Weihnachtsbaum aussuchen", "14:00", "15:00"],
    ["2026-11-22", "Wunschzettel fertig schreiben"],
    ["2026-11-28", "Adventskranz binden", "10:00", "11:00"],
    ["2026-11-29", "Erste Kerze anzünden", "10:00", "10:15"],
    ["2026-12-05", "Schuhe für Nikolaus putzen"],
    ["2026-12-06", "Zweite Kerze anzünden", "10:00", "10:15"],
    ["2026-12-13", "Dritte Kerze anzünden", "10:00", "10:15"],
    ["2026-12-20", "Vierte Kerze anzünden", "10:00", "10:15"],
    ["2026-12-23", "Weihnachtslieder für morgen üben"]

].forEach(([date, title, start, end]) => {
    addCalendarEvent(
        date, title, "weihnachten",
        start, end
    );
});


/* =====================================================
   12. VERANSTALTUNGEN – ALLGEMEIN
   ===================================================== */

[
    ["2026-01-03", "Neujahrskonzert der Nordpoler Glöckchenphilharmonie",
        "18:00", "20:00", "Nordpoler Konzerthalle"],

    ["2026-01-31", "Internationales Schneemannfestival",
        "11:00", "16:00", "Nordpoler Marktplatz"],

    ["2026-03-14", "Tag der offenen Tür in der Weihnachtswerkstatt",
        "10:00", "16:00", "Weihnachtswerkstatt"],

    ["2026-04-18", "Nordpoler Frühlingskonzert",
        "18:00", "20:00", "Nordpoler Konzerthalle"],

    ["2026-05-30", "Internationales Wichteltreffen",
        "11:00", "17:00", "Wichtelgemeinschaftshaus"],

    ["2026-06-08", "Gurkistanisches Kulturfest",
        "14:00", "19:00", "Nordpoler Marktplatz"],

    ["2026-06-27", "Nordpoler Sommerfest",
        "16:00", "22:00", "Nordpoler Stadtpark"],

    ["2026-08-22", "Internationaler Wichtelkongress",
        "10:00", "17:00", "Kulturzentrum Nordstern"],

    ["2026-09-19", "Ausstellung historischer Weihnachtsdekorationen",
        "11:00", "13:00", "Nordpoler Stadtmuseum"],

    ["2026-10-10", "Meet & Greet mit Santa",
        "14:00", "16:00", "Nordpoler Marktplatz",
        "Unbedingt ein Foto machen!!!"],

    ["2026-11-07", "Eröffnung des Wintermarktes",
        "17:00", "19:00", "Nordpoler Marktplatz"],

    ["2026-11-16", "Autogrammstunde mit Rudolph",
        "15:00", "16:00", "Nordpoler Einkaufszentrum"],

    ["2026-11-27", "Große Weihnachtsbaumbeleuchtung",
        "19:00", "20:00", "Nordpoler Marktplatz"],

    ["2026-12-06", "Nikolausfeier",
        "10:00", "12:00", "Nordpoler Marktplatz"],

    ["2026-12-12", "Adventskonzert des Rentierchors",
        "18:00", "20:00", "Nordpoler Konzerthalle"],

    ["2026-12-19", "Weihnachtsmarkt",
        "15:00", "18:00", "Nordpoler Marktplatz"]

].forEach(event => {
    const [date, title, start, end, location, notes] = event;

    addCalendarEvent(
        date, title, "veranstaltungen",
        start, end, location, notes
    );
});


/* =====================================================
   13. NORDPOLER KULTURWOCHEN 2026
   Weihnachten entdecken – Zwischen Tradition,
   Wissenschaft und Magie
   ===================================================== */

const kulturwochenOrt = "Kulturzentrum Nordstern";

[
    ["2026-11-14", "Die Geschichte des Weihnachtsbaums",
        "18:00", "19:30", "Dr. Nadja Nadelzweig",
        "Vielleicht gibt es einen Weihnachtsgurkenbaum!"],

    ["2026-11-15", "Vom Lebkuchen zum Vanillekipferl – Eine kulinarische Zeitreise",
        "16:00", "17:30", "Dr. Keks Krümelmann",
        "Gibt es da Plätzchen???"],

    ["2026-11-18", "Weihnachten im Wandel der Zeit – Die Ursprünge unserer Traditionen",
        "19:00", "20:30", "Prof. Dr. Tannengrün",
        "Unbedingt hingehen!!!"],

    ["2026-11-21", "Die Physik des Rentierflugs",
        "16:00", "17:30", "Dr. Sven Schneehuf",
        "Vielleicht verstehe ich dann endlich, warum der Schlitten damals nicht geflogen ist."],

    ["2026-11-22", "Vergessene Weihnachtsbräuche und ihre Bedeutung",
        "18:00", "19:30", "Prof. Dr. Tannengrün",
        "Vergessen kann ich gut!"],

    ["2026-11-25", "Mythen, Legenden und geheimnisvolle Weihnachtsobjekte",
        "19:00", "20:30", "Prof. Dr. Tannengrün",
        "Klingt spannend!!!"],

    ["2026-11-26", "Die Psychologie der Weihnachtsvorfreude",
        "18:00", "19:30", "Dr. Holly Herzmann",
        "Da bin ich Experte!"],

    ["2026-11-28", "Die geheimnisvollen Ursprünge der Weihnachtsmagie",
        "14:00", "15:30", "Prof. Dr. Tannengrün",
        "Warum ist Weihnachten so toll?"],

    ["2026-11-29", "Musikalischer Abschluss der Kulturwochen",
        "17:00", "19:00", "Nordpoler Glöckchenphilharmonie",
        "Mitsingen!!!"]

].forEach(([date, title, start, end, speaker, note]) => {

    const notes =
        "Nordpoler Kulturwochen 2026\n" +
        "Weihnachten entdecken – Zwischen Tradition, Wissenschaft und Magie\n\n" +
        "Referent: " + speaker + "\n\n" +
        note;

    addCalendarEvent(
        date,
        title,
        "veranstaltungen",
        start,
        end,
        kulturwochenOrt,
        notes,
        "30 Minuten vorher"
    );
});


/* =====================================================
   14. ÖFFENTLICHE VORTRAGSREIHE IM DEZEMBER
   ===================================================== */

[
    ["2026-12-04",
        "Die Physik des Schnees – Warum jede Flocke einzigartig ist",
        "19:00", "20:30", "Dr. E. Eisfeld"],

    ["2026-12-05",
        "Logistik am Nordpol – Die Organisation des Weihnachtsmanagements",
        "19:00", "20:30", "Prof. Dr. Tannengrün"],

    ["2026-12-06",
        "Rentiere in der Forschung – Biologie, Ausdauer und Orientierung",
        "16:00", "17:30", "Dr. R. Rotnase"],

    ["2026-12-07",
        "Weihnachten global – Bräuche, Traditionen und ihre Ursprünge",
        "18:00", "19:30", "Prof. Dr. Z. Zimtstern"]

].forEach(([date, title, start, end, speaker]) => {

    addCalendarEvent(
        date,
        title,
        "veranstaltungen",
        start,
        end,
        "",
        "Öffentliche Vortragsreihe\n\nReferent: " + speaker
    );
});


/* =====================================================
   15. JOHANNA ❤️ – DAS GANZE JAHR
   ===================================================== */

[
    ["2026-01-06", "Abreise von Johanna ):",
        "", "", "", "Ich vermisse sie jetzt schon."],

    ["2026-01-28", "Johanna hat in einem Monat Geburtstag!!!"],

    ["2026-02-21", "Geschenk für Johanna überlegen"],

    ["2026-02-27", "MORGEN HAT JOHANNA GEBURTSTAG!!!"],

    ["2026-02-28", "Johannas Geburtstag ❤️",
        "", "", "", "ALLES ALLES LIEBE!!!"],

    ["2026-06-01", "Nur noch 6 Monate bis Johanna!!!"],

    ["2026-09-01", "Adventsüberraschungen überlegen"],

    ["2026-10-01", "Geheime Weihnachtsplanung beginnen"],

    ["2026-11-09", "Geschenke für Johanna besorgen"],

    ["2026-11-28", "Geschenke verstecken",
        "", "", "", "Liste schreiben, wo ich die versteckt habe!"],

    ["2026-11-30", "Koffer packen", "11:00", "12:00",
        "", "Mütze, Schal und ganz viele Überraschungen!"],

    ["2026-12-01", "ENDLICH WIEDER ZU JOHANNA!!! ❤️",
        "", "", "", "Das wird das schönste Weihnachten überhaupt!"]

].forEach(event => {
    const [date, title, start, end, location, notes] = event;

    addCalendarEvent(
        date, title, "johanna",
        start, end, location, notes
    );
});


/* =====================================================
   16. JOHANNAS GEHEIMER ADVENTSPLAN
   ===================================================== */

[
    ["ENDLICH WIEDER DA!!!",
        "Hoffentlich freut sie sich genauso doll wie ich."],

    ["Das mit den kleinen Füßen",
        "Die kleinen Dinger nicht vergessen."],

    ["Ein bisschen Magie",
        "Psssst!"],

    ["Operation Klebstoff",
        "Nicht wieder die eigenen Hände zusammenkleben."],

    ["Etwas Leckeres",
        "NICHT SELBER ESSEN!!!"],

    ["Schuhe kontrollieren",
        "Hoffentlich sind die groß genug."],

    ["Die Sache mit den Sternen",
        "Einer reicht nicht."],

    ["Kleine Überraschung Nr. 4 (oder 5?)",
        "Nochmal nachzählen."],

    ["Geheimprojekt Papier",
        "Das schöne Papier nehmen."],

    ["Etwas für kalte Hände",
        "Warm ist besser als kalt."],

    ["Mission Weihnachtsduft",
        "Das riecht bestimmt ganz toll!"],

    ["Mehl, Zucker und ganz viel Liebe",
        "Backofen nicht vergessen!!!"],

    ["Drei Kerzen und ein Geheimnis",
        "Heute wird es gemütlich."],

    ["Das Ding mit dem roten Band",
        "Wo habe ich das nochmal hingelegt?"],

    ["Johanna zum Lachen bringen",
        "Das schaffe ich bestimmt!"],

    ["Gemütlich machen!!!",
        "Ganz viel Weihnachtsstimmung."],

    ["Geheime Mission 17",
        "Ganz geheim. Auch vor mir."],

    ["Etwas, das für immer bleibt",
        "❤️"],

    ["Die kleine große Überraschung",
        "Oder die große kleine Überraschung?"],

    ["Vier Kerzen!!!",
        "Jetzt ist es wirklich bald so weit!"],

    ["Fast geschafft ❤️",
        "Ich will noch nicht, dass Weihnachten vorbei ist."],

    ["Letzte Vorbereitungen",
        "Liste kontrollieren."],

    ["Noch einmal schlafen!!!",
        "ICH BIN SO AUFGEREGT!!!"],

    ["Das schönste Weihnachten überhaupt ❤️",
        "Mit Johanna. Was könnte schöner sein?"]

].forEach(([title, notes], index) => {

    const day = String(index + 1).padStart(2, "0");

    addCalendarEvent(
        "2026-12-" + day,
        title,
        "johanna",
        "",
        "",
        "",
        notes
    );
});


/* =====================================================
   17. NICHT VERGESSEN!!!
   ===================================================== */

[
    ["2026-01-05", "Nicht vergessen, den Kalender zu benutzen!!!"],
    ["2026-01-13", "Neue Erinnerung erstellen"],
    ["2026-01-14", "Herausfinden, woran mich die Erinnerung erinnern sollte"],
    ["2026-01-29", "Dillbert schreiben!!!"],

    ["2026-02-06", "Für Wichtelkurs lernen"],
    ["2026-02-08", "Nachgucken, ob ich für den Wichtelkurs gelernt habe"],
    ["2026-02-26", "Johannas Geburtstag nicht vergessen!!!"],

    ["2026-03-11", "Schere mitbringen"],
    ["2026-03-20", "Schere suchen"],
    ["2026-03-23", "Nicht vergessen, was ich vergessen habe"],

    ["2026-04-08", "Briefmarke kaufen"],
    ["2026-04-14", "BRIEF ABSCHICKEN!!!"],
    ["2026-04-16", "Nachgucken, ob Brief abgeschickt wurde"],

    ["2026-05-08", "Dillbert schreiben!!!"],
    ["2026-05-09", "Backofen ausschalten!!!"],
    ["2026-05-10", "Nachgucken, ob Backofen aus ist"],
    ["2026-05-24", "Feuerlöscher kontrollieren"],

    ["2026-06-05", "Nationalflagge suchen"],
    ["2026-06-23", "Sommerweihnacht nicht vergessen!"],

    ["2026-07-10", "Geburtstag nicht vergessen!!!"],
    ["2026-07-20", "Geburtstagsgeschenke für mich kaufen"],
    ["2026-07-21", "Kuchen NICHT ESSEN!!!"],

    ["2026-08-15", "Neue Handy-PIN ausdenken"],
    ["2026-08-16", "Neue Handy-PIN vergessen"],
    ["2026-08-17", "Alte PIN merken!!!"],

    ["2026-09-04", "Für Wichtelprüfung lernen"],
    ["2026-09-06", "Lernzettel suchen"],
    ["2026-09-09", "Rüdiger schreiben"],
    ["2026-09-28", "Nicht wieder in den Rentierstall gehen"],

    ["2026-10-03", "Morgen hat Zora Geburtstag"],
    ["2026-10-09", "Weihnachtsmann nicht nerven"],
    ["2026-10-11", "Weihnachtsmann anrufen"],
    ["2026-10-20", "Adventsüberraschungen aufschreiben"],

    ["2026-11-06", "Weihnachtsgeschenke planen"],
    ["2026-11-09", "Glitzer nicht vergessen"],
    ["2026-11-15", "Schere suchen"],
    ["2026-11-21", "Briefmarke nicht vergessen!!!"],
    ["2026-11-24", "Dillbert schreiben!!!"],
    ["2026-11-26", "BRIEF ABSCHICKEN NICHT VERGESSEN!!!"],
    ["2026-11-27", "Feuerlöscher nachfüllen"],
    ["2026-11-28", "Liste mit Geschenkverstecken schreiben"],
    ["2026-11-29", "Liste mit Geschenkverstecken suchen"],
    ["2026-11-30", "Plätzchen für Rüdiger nicht vergessen!!!"],
    ["2026-11-30", "Nachgucken, was ich vergessen habe", "19:00", "19:15"],

    ["2026-12-01", "Johanna nicht vergessen! Wie könnte ich die vergessen?!"],
    ["2026-12-04", "Klebstoff suchen"],
    ["2026-12-05", "Zora nicht vergessen!!!"],
    ["2026-12-12", "Backofen ausschalten!!!"],
    ["2026-12-18", "Geschenkverstecke kontrollieren"],
    ["2026-12-23", "MORGEN IST WEIHNACHTEN!!!"]

].forEach(([date, title, start, end]) => {
    addCalendarEvent(
        date, title, "erinnerungen",
        start, end
    );
});


/* =====================================================
   18. TERMINE CHRONOLOGISCH SORTIEREN
   ===================================================== */

calendarEvents.sort((a, b) => {

    const dateComparison = a.date.localeCompare(b.date);

    if (dateComparison !== 0) {
        return dateComparison;
    }

    // Ganztägige Termine zuerst
    if (a.allDay !== b.allDay) {
        return a.allDay ? -1 : 1;
    }

    return a.start.localeCompare(b.start);
});


/* =====================================================
   19. ABFRAGEFUNKTIONEN FÜR DIE KALENDER-APP
   ===================================================== */

function getCalendarEventsForDate(
    date,
    activeCategories = Object.keys(calendarCategories)
) {
    return calendarEvents.filter(event =>
        event.date === date &&
        activeCategories.includes(event.category)
    );
}

function getCalendarEventsForMonth(
    year,
    month,
    activeCategories = Object.keys(calendarCategories)
) {
    const prefix =
        `${year}-${String(month).padStart(2, "0")}-`;

    return calendarEvents.filter(event =>
        event.date.startsWith(prefix) &&
        activeCategories.includes(event.category)
    );
}

function searchCalendarEvents(
    query,
    activeCategories = Object.keys(calendarCategories)
) {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) {
        return [];
    }

    return calendarEvents.filter(event => {

        if (!activeCategories.includes(event.category)) {
            return false;
        }

        const searchableText = [
            event.title,
            event.location,
            event.notes,
            event.date,
            calendarCategories[event.category].name
        ].join(" ").toLowerCase();

        return searchableText.includes(searchTerm);
    });
}
