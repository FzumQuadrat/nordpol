const pickoloMailAddress = "wichtel.pickolo@web.de";

const wichtelMails = [

    // ========================================
    // KNUT KNITTERBART
    // ========================================

    {
        id: "mail-001",
        folder: "inbox",
        from: "Knut Knitterbart",
        fromAddress: "knut.knitterbart@nordpol-wichtelverwaltung.de",
        to: pickoloMailAddress,
        date: "12.11.2026",
        time: "08:04",
        subject: "Ein gut gemeinter Hinweis",
        read: true,
        thread: "knut-01",
        body: `Sehr geehrter Herr Dillgurke,

im Hinblick auf die bevorstehende Adventszeit möchte ich Ihnen nahelegen, Ihre diesjährige Tätigkeit als Weihnachtswichtel noch einmal gründlich zu überdenken.

Nicht jeder ist für die Ausübung dieses verantwortungsvollen Amtes geeignet.

Eine freiwillige Beendigung Ihrer Tätigkeit sowie eine dauerhafte Rückkehr nach Gurkistan wären aus meiner Sicht für alle Beteiligten von Vorteil.

Ich empfehle Ihnen, diesen Hinweis ernst zu nehmen.

Mit freundlichen Grüßen

Ein anonymer Hinweisgeber`
    },

    {
        id: "mail-002",
        folder: "sent",
        from: "Pickolo",
        fromAddress: pickoloMailAddress,
        to: "knut.knitterbart@nordpol-wichtelverwaltung.de",
        date: "12.11.2026",
        time: "17:32",
        subject: "Re: Ein gut gemeinter Hinweis",
        read: true,
        thread: "knut-01",
        body: `Hallo Herr Knitterbart!

Vielen Dank für Ihre anonyme E-Mail!

Was bedeutet anonym?

Liebe Grüße
Pickolo`
    },

    {
        id: "mail-003",
        folder: "inbox",
        from: "Knut Knitterbart",
        fromAddress: "knut.knitterbart@nordpol-wichtelverwaltung.de",
        to: pickoloMailAddress,
        date: "23.11.2026",
        time: "07:58",
        subject: "Erneute Aufforderung – dringlich",
        read: true,
        thread: "knut-02",
        body: `Sehr geehrter Herr Dillgurke,

mit Bedauern musste ich feststellen, dass Sie weiterhin Vorbereitungen für Ihren diesjährigen Wichteldienst treffen.

Offenbar haben Sie die Tragweite meiner vorherigen Nachricht nicht verstanden.

Ich fordere Sie daher erneut auf, von der Ausübung Ihrer Tätigkeit abzusehen und den Nordpol dauerhaft zu verlassen.

Bitte bestätigen Sie mir bis spätestens zum 27.11.2026 schriftlich, dass Sie dieser Aufforderung nachkommen werden.

Eine Verlängerung der Frist ist ausgeschlossen.

Mit freundlichen Grüßen

Ein weiterhin anonymer Hinweisgeber`
    },

    {
        id: "mail-004",
        folder: "sent",
        from: "Pickolo",
        fromAddress: pickoloMailAddress,
        to: "knut.knitterbart@nordpol-wichtelverwaltung.de",
        date: "23.11.2026",
        time: "19:24",
        subject: "Re: Erneute Aufforderung – dringlich",
        read: true,
        thread: "knut-02",
        body: `Hallo Herr Knitterbart!

Ich habe mir extra einen Zettel gemacht, damit ich nicht vergesse, Ihnen zu antworten.

Leider habe ich vergessen, was ich Ihnen antworten wollte.

Liebe Grüße
Pickolo`
    },

    {
        id: "mail-005",
        folder: "sent",
        from: "Pickolo",
        fromAddress: pickoloMailAddress,
        to: "knut.knitterbart@nordpol-wichtelverwaltung.de",
        date: "27.11.2026",
        time: "09:12",
        subject: "Re: Erneute Aufforderung – dringlich",
        read: true,
        thread: "knut-02",
        body: `Hallo Herr Knitterbart!

Heute ist der 27.11.!

Ich wollte Ihnen nur Bescheid sagen, damit Sie das nicht vergessen.

Liebe Grüße
Pickolo`
    },

    {
        id: "mail-006",
        folder: "inbox",
        from: "Knut Knitterbart",
        fromAddress: "knut.knitterbart@nordpol-wichtelverwaltung.de",
        to: pickoloMailAddress,
        date: "29.11.2026",
        time: "21:43",
        subject: "Fristablauf – letztmalige Aufforderung",
        read: false,
        thread: "knut-03",
        body: `Herr Dillgurke,

die Ihnen gesetzte Frist ist ohne zufriedenstellendes Ergebnis verstrichen.

Ich habe Ihnen mehrfach die Gelegenheit gegeben, diese Angelegenheit freiwillig und ohne weitere Konsequenzen zu beenden.

Sie lassen mir nun keine andere Wahl.

Sollten Sie beabsichtigen, Ihren Wichteldienst am 01.12. anzutreten, werde ich gezwungen sein, andere Maßnahmen zu ergreifen.

Sie hätten den Nordpol verlassen sollen, solange Sie noch die Möglichkeit dazu hatten.

Ein anonymer Hinweisgeber`
    },


    // ========================================
    // BESTELLUNGEN UND LIEFERUNGEN
    // ========================================

    {
        id: "mail-007",
        folder: "inbox",
        from: "Glitzer24",
        fromAddress: "bestellung@glitzer24.np",
        to: pickoloMailAddress,
        date: "12.02.2026",
        time: "14:32",
        subject: "Vielen Dank für deine Bestellung!",
        read: true,
        thread: "glitzer-februar",
        body: `Hallo Pickolo,

vielen Dank für deine Bestellung bei Glitzer24!

Bestellnummer: G24-260212-0814

500 g Bastelglitzer – Weihnachtsmix
Farbe: Bunt
Preis: 12,99 Nordpoltaler

Deine Bestellung wird in Kürze versandt.

Glitzernde Grüße
Dein Glitzer24-Team

Glitzer geht immer!`
    },

    {
        id: "mail-008",
        folder: "inbox",
        from: "Glitzer24",
        fromAddress: "versand@glitzer24.np",
        to: pickoloMailAddress,
        date: "13.02.2026",
        time: "08:16",
        subject: "Dein Glitzer ist unterwegs!",
        read: true,
        thread: "glitzer-februar",
        body: `Hallo Pickolo,

deine Bestellung G24-260212-0814 wurde versandt.

Voraussichtliche Zustellung: 15.02.2026

Bitte öffne das Paket vorsichtig.

Für Glitzer in Teppichen, Polstermöbeln, Lebensmitteln oder Haustieren übernehmen wir keine Haftung.

Glitzernde Grüße
Dein Glitzer24-Team`
    },

    {
        id: "mail-009",
        folder: "inbox",
        from: "FruchtfliegenEx",
        fromAddress: "bestellung@fruchtfliegenex.np",
        to: pickoloMailAddress,
        date: "04.05.2026",
        time: "22:47",
        subject: "Bestellung bestätigt – Fruchtfliegen-Abwehrsystem 3000",
        read: true,
        thread: "fliegen-abwehr",
        body: `Sehr geehrter Herr Dillgurke,

vielen Dank für Ihre Bestellung.

1 x Fruchtfliegen-Abwehrsystem 3000
1 x Fruchtfliegen-Lockstoff
1 x Ratgeber „Kenne deinen Feind“

Gesamtbetrag: 39,99 Nordpoltaler

Bitte beachten Sie:

Das Gerät dient ausschließlich der Bekämpfung gewöhnlicher Fruchtfliegen.

Eine Wirksamkeit gegen organisierte Fruchtfliegenbanden kann nicht garantiert werden.

Ihr FruchtfliegenEx-Team`
    },

    {
        id: "mail-010",
        folder: "inbox",
        from: "NordpolExpress",
        fromAddress: "zustellung@nordpolexpress.np",
        to: pickoloMailAddress,
        date: "06.05.2026",
        time: "11:24",
        subject: "Ihr Paket wurde zugestellt",
        read: true,
        thread: "fliegen-abwehr",
        body: `Guten Tag Herr Dillgurke,

Ihre Sendung wurde erfolgreich zugestellt.

Absender: FruchtfliegenEx
Empfänger: Pickolo Dillgurke
Lebkuchengasse 34
Nordpol

Ablageort: Vor der Wohnungstür

Vielen Dank, dass Sie NordpolExpress nutzen.

Ihr NordpolExpress-Team`
    },

    {
        id: "mail-011",
        folder: "inbox",
        from: "Glitzer24",
        fromAddress: "bestellung@glitzer24.np",
        to: pickoloMailAddress,
        date: "02.10.2026",
        time: "18:41",
        subject: "Bestellbestätigung G24-261002-1241",
        read: true,
        thread: "glitzer-oktober",
        body: `Hallo Pickolo,

vielen Dank für deine Bestellung!

1 x Bastelglitzer XXL – 5 kg
Farbe: Weihnachtszauber
Preis: 59,99 Nordpoltaler

Bestellnummer: G24-261002-1241

Deine Bestellung wird bereits bearbeitet.

Glitzernde Grüße
Dein Glitzer24-Team`
    },

    {
        id: "mail-012",
        folder: "inbox",
        from: "Glitzer24",
        fromAddress: "bestellung@glitzer24.np",
        to: pickoloMailAddress,
        date: "02.10.2026",
        time: "18:42",
        subject: "Bestellbestätigung G24-261002-1242",
        read: true,
        thread: "glitzer-oktober",
        body: `Hallo Pickolo,

vielen Dank für deine Bestellung!

1 x Bastelglitzer XXL – 5 kg
Farbe: Weihnachtszauber
Preis: 59,99 Nordpoltaler

Bestellnummer: G24-261002-1242

Deine Bestellung wird bereits bearbeitet.

Glitzernde Grüße
Dein Glitzer24-Team`
    },

    {
        id: "mail-013",
        folder: "inbox",
        from: "Glitzer24",
        fromAddress: "bestellung@glitzer24.np",
        to: pickoloMailAddress,
        date: "02.10.2026",
        time: "18:43",
        subject: "Bestellbestätigung G24-261002-1243",
        read: true,
        thread: "glitzer-oktober",
        body: `Hallo Pickolo,

vielen Dank für deine Bestellung!

1 x Bastelglitzer XXL – 5 kg
Farbe: Weihnachtszauber
Preis: 59,99 Nordpoltaler

Bestellnummer: G24-261002-1243

Deine Bestellung wird bereits bearbeitet.

Glitzernde Grüße
Dein Glitzer24-Team`
    },

    {
        id: "mail-014",
        folder: "inbox",
        from: "Glitzer24 Kundenservice",
        fromAddress: "service@glitzer24.np",
        to: pickoloMailAddress,
        date: "03.10.2026",
        time: "09:12",
        subject: "Hast du versehentlich mehrfach bestellt?",
        read: false,
        thread: "glitzer-oktober",
        body: `Hallo Pickolo,

uns ist aufgefallen, dass du innerhalb von drei Minuten drei identische Bestellungen aufgegeben hast.

Du hast insgesamt 15 kg Bastelglitzer bestellt.

Sollte dies nicht beabsichtigt gewesen sein, melde dich bitte bis heute um 12 Uhr bei unserem Kundenservice.

Andernfalls werden sämtliche Bestellungen wie gewünscht versandt.

Glitzernde Grüße
Deine Glitzer24-Kundenbetreuung`
    },

    {
        id: "mail-015",
        folder: "inbox",
        from: "NordpolExpress",
        fromAddress: "zustellung@nordpolexpress.np",
        to: pickoloMailAddress,
        date: "05.10.2026",
        time: "13:42",
        subject: "Ihre drei Pakete wurden zugestellt",
        read: true,
        thread: "glitzer-oktober",
        body: `Guten Tag Herr Dillgurke,

Ihre drei Sendungen von Glitzer24 wurden erfolgreich zugestellt.

Gesamtgewicht der Sendungen: 16,4 kg

Hinweis unseres Zustellers:

Eines der Pakete wurde bei der Zustellung versehentlich beschädigt.

Wir entschuldigen uns für die glitzernden Rückstände im Treppenhaus.

Ihr NordpolExpress-Team`
    },

    {
        id: "mail-016",
        folder: "inbox",
        from: "WichtelBastelparadies",
        fromAddress: "bestellung@wichtelbastelparadies.np",
        to: pickoloMailAddress,
        date: "09.11.2026",
        time: "16:24",
        subject: "Dein Weihnachtsbastelset XXL",
        read: true,
        thread: "bastelset",
        body: `Hallo Pickolo,

deine Bestellung ist bei uns eingegangen!

1 x Weihnachtsbastelset XXL

Enthalten sind:

- 24 Bögen Bastelpapier
- 12 Rollen Geschenkband
- 8 Rollen Klebeband
- 4 Flaschen Bastelkleber
- 120 Wackelaugen
- 1 Bastelschere
- 1 bebilderte Bastelanleitung

Wir wünschen dir eine kreative Adventszeit!

Dein WichtelBastelparadies`
    },

    {
        id: "mail-017",
        folder: "inbox",
        from: "WichtelBastelparadies",
        fromAddress: "bestellung@wichtelbastelparadies.np",
        to: pickoloMailAddress,
        date: "15.11.2026",
        time: "12:18",
        subject: "Bestellbestätigung – Kindersicherheitsschere",
        read: true,
        thread: "bastelschere",
        body: `Hallo Pickolo,

vielen Dank für deine Bestellung.

1 x Kindersicherheitsschere
Farbe: Grün
Altersempfehlung: Ab 3 Jahren

Besonders geeignet für kleine Bastelanfänger.

Abgerundete Spitzen und stumpfe Schneideflächen sorgen für zusätzliche Sicherheit.

Viel Spaß beim Basteln!

Dein WichtelBastelparadies`
    },

    {
        id: "mail-018",
        folder: "inbox",
        from: "NordpolExpress",
        fromAddress: "zustellung@nordpolexpress.np",
        to: pickoloMailAddress,
        date: "17.11.2026",
        time: "10:38",
        subject: "Ihr Paket wurde zugestellt",
        read: true,
        thread: "bastelschere",
        body: `Guten Tag Herr Dillgurke,

Ihre Sendung von WichtelBastelparadies wurde erfolgreich zugestellt.

Ablageort: Briefkasten

Wir wünschen Ihnen einen schönen Tag.

Ihr NordpolExpress-Team`
    },


    // ========================================
    // OFFIZIELLE MITTEILUNGEN
    // ========================================

    {
        id: "mail-019",
        folder: "inbox",
        from: "Zentralamt für Wichtelangelegenheiten",
        fromAddress: "rundschreiben@nordpol-wichtelverwaltung.de",
        to: pickoloMailAddress,
        date: "01.10.2026",
        time: "08:00",
        subject: "Informationen zum Wichteldienst 2026",
        read: true,
        thread: "wichteldienst",
        body: `Sehr geehrte Weihnachtswichtel,

die diesjährige Vorbereitungsphase für den Wichteldienst beginnt mit dem heutigen Tag.

Bitte überprüfen Sie rechtzeitig Ihre Ausrüstung, Reiseunterlagen und die Ihnen zugewiesenen Einsatzorte.

Der reguläre Wichteldienst beginnt am 01.12.2026 und endet am 24.12.2026.

Die geltende Wichteldienstordnung ist zu beachten.

Wir wünschen Ihnen eine erfolgreiche Vorbereitung.

Mit weihnachtlichen Grüßen

Zentralamt für Wichtelangelegenheiten

Diese Nachricht wurde automatisch erstellt.`
    },

    {
        id: "mail-020",
        folder: "inbox",
        from: "Nordpoler Kulturamt",
        fromAddress: "veranstaltungen@kulturamt-nordpol.np",
        to: pickoloMailAddress,
        date: "02.11.2026",
        time: "10:00",
        subject: "Nordpoler Kulturwochen 2026",
        read: true,
        thread: "kulturwochen",
        body: `Liebe Freundinnen und Freunde der Nordpoler Kultur,

auch in diesem Jahr laden wir Sie herzlich zu den Nordpoler Kulturwochen ein.

Entdecken Sie spannende Vorträge, historische Ausstellungen und außergewöhnliche Weihnachtsbräuche.

Ein besonderer Programmschwerpunkt ist die Vortragsreihe von Prof. Dr. Tannengrün:

„Weihnachten zwischen Mythos, Geschichte und Wissenschaft“

Vortragstermine:

18.11.2026
22.11.2026
25.11.2026
28.11.2026

Der Eintritt zu den Vorträgen ist kostenlos.

Weitere Informationen entnehmen Sie bitte dem offiziellen Veranstaltungsprogramm.

Wir freuen uns auf Ihren Besuch!

Ihr Nordpoler Kulturamt`
    },

    {
        id: "mail-021",
        folder: "inbox",
        from: "WichtelCloud",
        fromAddress: "speicher@wichtelcloud.np",
        to: pickoloMailAddress,
        date: "24.11.2026",
        time: "08:00",
        subject: "Dein Speicherplatz ist zu 99 % belegt",
        read: false,
        thread: "cloud-speicher",
        body: `Hallo Pickolo,

dein verfügbarer Cloud-Speicher ist nahezu vollständig belegt.

Bitte lösche nicht mehr benötigte Fotos, Videos und Dateien oder erweitere deinen Speicherplatz.

Tipp:

Mehrere nahezu identische Fotos desselben Gegenstands benötigen unnötig viel Speicherplatz.

Dein WichtelCloud-Team`
    },

    {
        id: "mail-022",
        folder: "inbox",
        from: "Zentralamt für Wichtelangelegenheiten",
        fromAddress: "rundschreiben@nordpol-wichtelverwaltung.de",
        to: pickoloMailAddress,
        date: "28.11.2026",
        time: "08:00",
        subject: "Erinnerung – verpflichtende Statusmeldungen",
        read: false,
        thread: "wichteldienst",
        body: `Sehr geehrte Weihnachtswichtel,

wir erinnern Sie daran, dass gemäß der geltenden Wichteldienstordnung im Zeitraum vom 01.12. bis einschließlich 24.12. täglich eine Statusmeldung einzureichen ist.

Dies gilt auch für entsprechend eingesetzte Weihnachtsgurken.

Die Meldungen dienen der Sicherstellung eines ordnungsgemäßen Wichteldienstes.

Sollten Sie Ihren Einsatzort nicht rechtzeitig erreichen können, informieren Sie bitte unverzüglich die zuständige Dienststelle.

Mit weihnachtlichen Grüßen

Zentralamt für Wichtelangelegenheiten

Diese Nachricht wurde automatisch erstellt.`
    },


    // ========================================
    // WERBUNG UND SPAM
    // ========================================

    {
        id: "mail-023",
        folder: "spam",
        from: "Internationales Weihnachtsgewinnspiel",
        fromAddress: "gewinner@gratis-schlitten-100prozent.np",
        to: pickoloMailAddress,
        date: "14.01.2026",
        time: "03:24",
        subject: "SIE HABEN EINEN WEIHNACHTSSCHLITTEN GEWONNEN!!!",
        read: true,
        thread: "schlitten-gewinn",
        body: `HERZLICHEN GLÜCKWUNSCH!!!

Sie wurden unter 24 Millionen Teilnehmern als glücklicher Gewinner ausgewählt!

Ihr Gewinn:

1 ORIGINAL WEIHNACHTSSCHLITTEN
inklusive 8 Rentieren!!!

Antworten Sie innerhalb von 24 Stunden auf diese Nachricht, um Ihren Gewinn zu sichern.

Nur eine geringe Bearbeitungsgebühr von 2.499 Nordpoltalern ist erforderlich.

GARANTIERT KEIN BETRUG!!!

Ihr Gewinnspiel-Team`
    },

    {
        id: "mail-024",
        folder: "sent",
        from: "Pickolo",
        fromAddress: pickoloMailAddress,
        to: "gewinner@gratis-schlitten-100prozent.np",
        date: "14.01.2026",
        time: "09:41",
        subject: "Re: SIE HABEN EINEN WEIHNACHTSSCHLITTEN GEWONNEN!!!",
        read: true,
        thread: "schlitten-gewinn",
        body: `HALLO!!!

Ich freue mich ganz doll über meinen neuen Schlitten!

Wann kann ich ihn abholen?

Muss ich für die Rentiere selber Futter mitbringen?

Liebe Grüße
Pickolo

P.S. Ich habe gar nicht mitgespielt. Da hatte ich aber Glück!`
    },

    {
        id: "mail-025",
        folder: "spam",
        from: "Prinz von Lebkuchistan",
        fromAddress: "prinz.vertraulich@royal-fortune.np",
        to: pickoloMailAddress,
        date: "28.01.2026",
        time: "02:17",
        subject: "Dringende vertrauliche Finanzangelegenheit",
        read: false,
        thread: null,
        body: `Mein lieber Freund,

ich bin der rechtmäßige Thronfolger des Königreichs Lebkuchistan.

Aufgrund unglücklicher Umstände benötige ich Ihre Unterstützung bei der Übertragung meines königlichen Vermögens.

Als Dank erhalten Sie 30 Prozent von insgesamt 48 Millionen Nordpoltalern.

Bitte senden Sie mir Ihre Bankdaten und eine kleine Bearbeitungsgebühr.

Mit königlichen Grüßen

Prinz Lebkucharius III.`
    },

    {
        id: "mail-026",
        folder: "spam",
        from: "GurkenSingles",
        fromAddress: "dating@gurkensingles.np",
        to: pickoloMailAddress,
        date: "14.02.2026",
        time: "19:24",
        subject: "Heiße Gewürzgurken in deiner Umgebung!",
        read: false,
        thread: null,
        body: `Hallo einsame Gurke!

24 attraktive Gewürzgurken in deiner Umgebung warten darauf, dich kennenzulernen.

Süß? Sauer? Würzig?

Bei uns findet jede Gurke ihren passenden Deckel!

Jetzt kostenlos registrieren.

Dein GurkenSingles-Team`
    },

    {
        id: "mail-027",
        folder: "inbox",
        from: "Glitzer24",
        fromAddress: "angebote@glitzer24.np",
        to: pickoloMailAddress,
        date: "20.02.2026",
        time: "08:00",
        subject: "GLITZER GLITZER GLITZER – 30 % Rabatt",
        read: true,
        thread: null,
        body: `Hallo Pickolo,

das Leben ist zu kurz für glitzerfreie Tage!

Nur dieses Wochenende:

30 % Rabatt auf sämtliche Glitzerprodukte.

Auch erhältlich:

- Glitzerkleber
- Glitzerspray
- Glitzerkonfetti
- Glitzer in Glitzerverpackungen

Glitzernde Grüße
Dein Glitzer24-Team`
    },

    {
        id: "mail-028",
        folder: "inbox",
        from: "Rudolph Cosmetics",
        fromAddress: "newsletter@rudolph-cosmetics.np",
        to: pickoloMailAddress,
        date: "17.03.2026",
        time: "09:00",
        subject: "Die perfekte rote Nase in nur 7 Tagen",
        read: false,
        thread: null,
        body: `Leuchte heller als alle anderen!

Entdecke Rudolphs neue Nasenpflegeserie.

Mit dem einzigartigen Red Nose Complex erhältst du eine strahlend rote Nase in nur sieben Tagen.

Jetzt auch mit Lichtschutzfaktor 24.

Empfohlen von Rudolph persönlich.

Rudolph Cosmetics

Deine Nase. Dein Auftritt.`
    },

    {
        id: "mail-029",
        folder: "spam",
        from: "WichtelBank Sicherheitsabteilung",
        fromAddress: "sicherheit@wichtelbank-konto-rettung.np",
        to: pickoloMailAddress,
        date: "08.04.2026",
        time: "04:52",
        subject: "ACHTUNG: Ihr Konto wurde gesperrt",
        read: false,
        thread: null,
        body: `Sehr geehrter Kunde,

wir haben ungewöhnliche Aktivitäten auf Ihrem Konto festgestellt.

Aus Sicherheitsgründen wurde Ihr Konto vorübergehend gesperrt.

Bitte bestätigen Sie unverzüglich Ihre Zugangsdaten.

Andernfalls werden sämtliche Nordpoltaler unwiderruflich gelöscht.

Ihre WichtelBank Sicherheitsabteilung`
    },

    {
        id: "mail-030",
        folder: "spam",
        from: "Weihnachtsmann-Gewinnzentrale",
        fromAddress: "auswahl@neuer-weihnachtsmann.np",
        to: pickoloMailAddress,
        date: "21.04.2026",
        time: "06:12",
        subject: "Sie wurden als neuer Weihnachtsmann ausgewählt!",
        read: true,
        thread: null,
        body: `HERZLICHEN GLÜCKWUNSCH!

Sie erfüllen alle Voraussetzungen, um der nächste Weihnachtsmann zu werden!

Keine Erfahrung erforderlich.
Keine Ausbildung erforderlich.
Keine Rentierkenntnisse erforderlich.

Sichern Sie sich jetzt Ihr offizielles Weihnachtsmann-Zertifikat für nur 499 Nordpoltaler.

Bart und Mütze sind nicht im Preis enthalten.`
    },

    {
        id: "mail-031",
        folder: "inbox",
        from: "GurkenFitness",
        fromAddress: "training@gurkenfitness.np",
        to: pickoloMailAddress,
        date: "02.05.2026",
        time: "07:00",
        subject: "In 30 Tagen zur perfekten Gurkenfigur",
        read: false,
        thread: null,
        body: `Bereit für deine Traumgurke?

Mit unserem revolutionären Trainingsprogramm erreichst du:

- Mehr Körperspannung
- Eine aufrechte Gurkenhaltung
- Knackigere Enden
- Mehr Selbstbewusstsein im Einmachglas

Jetzt sieben Tage kostenlos trainieren!

Dein GurkenFitness-Team`
    },

    {
        id: "mail-032",
        folder: "inbox",
        from: "FruchtfliegenEx",
        fromAddress: "angebote@fruchtfliegenex.np",
        to: pickoloMailAddress,
        date: "03.05.2026",
        time: "18:00",
        subject: "Ihre Fruchtfliegen lachen Sie aus?",
        read: true,
        thread: null,
        body: `Haben Sie das Gefühl, dass Ihre Fruchtfliegen Sie nicht mehr ernst nehmen?

Damit ist jetzt Schluss!

Unser neues Fruchtfliegen-Abwehrsystem 3000 sorgt für klare Verhältnisse in Ihrer Küche.

Entwickelt von führenden Experten der Fruchtfliegenbekämpfung.

Jetzt bestellen!

FruchtfliegenEx – Wir nehmen Ihren Feind ernst.`
    },

    {
        id: "mail-033",
        folder: "inbox",
        from: "FruchtfliegenEx",
        fromAddress: "angebote@fruchtfliegenex.np",
        to: pickoloMailAddress,
        date: "18.05.2026",
        time: "09:00",
        subject: "Jetzt zurückschlagen!",
        read: true,
        thread: null,
        body: `Sehr geehrter Herr Dillgurke,

wir hoffen, dass Sie mit Ihrem Fruchtfliegen-Abwehrsystem zufrieden sind.

Für besonders hartnäckige Fälle empfehlen wir unser neues Erweiterungsset.

Fruchtfliegen-Abwehrsystem 3000 PRO MAX

Jetzt mit doppelter Abwehrleistung!

Ihr FruchtfliegenEx-Team`
    },

    {
        id: "mail-034",
        folder: "inbox",
        from: "FruchtfliegenEx",
        fromAddress: "angebote@fruchtfliegenex.np",
        to: pickoloMailAddress,
        date: "28.06.2026",
        time: "10:00",
        subject: "Letzte Chance im Kampf gegen Fruchtfliegen",
        read: false,
        thread: null,
        body: `Geben Sie nicht auf!

Fruchtfliegen kennen keine Gnade.

Deshalb erhalten Sie heute 24 Prozent Rabatt auf sämtliche Produkte unseres Abwehrsortiments.

Gemeinsam können wir diesen Kampf gewinnen.

Ihr FruchtfliegenEx-Team`
    },

    {
        id: "mail-035",
        folder: "inbox",
        from: "WichtelVersicherung",
        fromAddress: "angebote@wichtelversicherung.np",
        to: pickoloMailAddress,
        date: "12.07.2026",
        time: "11:00",
        subject: "Sind Sie gegen Katzenangriffe versichert?",
        read: false,
        thread: null,
        body: `Ein kurzer Moment der Unachtsamkeit kann Ihr gesamtes Wichtelleben verändern.

Unsere Wichtel-Unfallversicherung schützt Sie bei:

- Stürzen von Wichtelleitern
- Unfällen beim Geschenkverpacken
- Unbeabsichtigten Glitzerexplosionen
- Angriffen durch Haustiere

Jetzt neu: Katzen-Schutzbrief PREMIUM.

Ihre WichtelVersicherung`
    },

    {
        id: "mail-036",
        folder: "inbox",
        from: "SchlittenScout24",
        fromAddress: "angebote@schlittenscout24.np",
        to: pickoloMailAddress,
        date: "08.08.2026",
        time: "12:00",
        subject: "Ihr Traumschlitten wartet auf Sie",
        read: true,
        thread: null,
        body: `Entdecken Sie unsere aktuellen Schlittenangebote!

Polarexpress GT
2 Rentierstärken
Baujahr 2021

Weihnachtsflitzer 3000
4 Rentierstärken
Inklusive Sitzheizung

Santa Edition
8 Rentierstärken
Flugzulassung erforderlich

Jetzt Probefahrt vereinbaren!

Ihr SchlittenScout24-Team`
    },

    {
        id: "mail-037",
        folder: "inbox",
        from: "Gurken24",
        fromAddress: "angebote@gurken24.np",
        to: pickoloMailAddress,
        date: "19.08.2026",
        time: "08:00",
        subject: "24 Gewürzgurken zum Sonderpreis",
        read: true,
        thread: "gurken-befreiung",
        body: `Unser Angebot der Woche:

24 knackige Gewürzgurken im großen Familienglas!

Jetzt nur 4,99 Nordpoltaler.

Ideal für Partys, Salate und den kleinen Hunger zwischendurch.

Nur solange der Vorrat reicht!

Ihr Gurken24-Team`
    },

    {
        id: "mail-038",
        folder: "sent",
        from: "Pickolo",
        fromAddress: pickoloMailAddress,
        to: "angebote@gurken24.np",
        date: "19.08.2026",
        time: "08:14",
        subject: "Re: 24 Gewürzgurken zum Sonderpreis",
        read: true,
        thread: "gurken-befreiung",
        body: `Sehr geehrte Damen und Herren,

bitte lassen Sie die 24 Gurken frei.

Sie haben Ihnen nichts getan.

Ich bin selber eine Gurke und finde das nicht lustig.

Mit freundlichen Grüßen

Pickolo

P.S. Bitte essen Sie auch keine von ihnen.`
    },

    {
        id: "mail-039",
        folder: "inbox",
        from: "Nordpolreisen",
        fromAddress: "newsletter@nordpolreisen.np",
        to: pickoloMailAddress,
        date: "02.09.2026",
        time: "10:00",
        subject: "Entfliehen Sie dem Weihnachtsstress",
        read: false,
        thread: null,
        body: `Sie brauchen eine Auszeit?

Entdecken Sie unsere exklusiven Winterangebote.

- Strandurlaub in Lebkuchistan
- Wellness im warmen Gurkenwasser
- All-inclusive auf den Zimtinseln
- Entspannungsurlaub ohne Weihnachtsmusik

Buchen Sie jetzt Ihren Traumurlaub.

Ihr Nordpolreisen-Team`
    },

    {
        id: "mail-040",
        folder: "spam",
        from: "Internationale WichtelAkademie",
        fromAddress: "diplom@wichtelabschluss-sofort.np",
        to: pickoloMailAddress,
        date: "18.09.2026",
        time: "02:43",
        subject: "Wichteldiplom in nur 48 Stunden",
        read: false,
        thread: null,
        body: `Sie möchten offiziell Weihnachtswichtel werden?

Keine Lust auf jahrelange Ausbildung?

Bei uns erhalten Sie Ihr persönliches Wichteldiplom innerhalb von nur 48 Stunden!

Keine Prüfungen.
Keine Anwesenheitspflicht.
Keine Vorkenntnisse.

Jetzt für nur 199 Nordpoltaler!

Eine Anerkennung durch die offizielle Wichtelverwaltung können wir nicht garantieren.`
    },

    {
        id: "mail-041",
        folder: "inbox",
        from: "Glitzer24",
        fromAddress: "angebote@glitzer24.np",
        to: pickoloMailAddress,
        date: "12.11.2026",
        time: "12:00",
        subject: "Wir vermissen dich, Pickolo!",
        read: false,
        thread: null,
        body: `Hallo Pickolo,

deine letzte Glitzerbestellung liegt schon über einen Monat zurück.

Ist alles in Ordnung?

Als einer unserer besten Kunden erhältst du einen exklusiven Rabatt von 15 Prozent auf deine nächste Bestellung.

Wir freuen uns auf dich!

Glitzernde Grüße
Dein Glitzer24-Team`
    },

    {
        id: "mail-042",
        folder: "spam",
        from: "Nordpol-Lotterie",
        fromAddress: "gewinn@millionen-fuer-alle.np",
        to: pickoloMailAddress,
        date: "21.11.2026",
        time: "03:12",
        subject: "Ihr Gewinn über 3.000.000 Nordpoltaler",
        read: false,
        thread: null,
        body: `Sehr geehrter Gewinner,

Ihre E-Mail-Adresse wurde zufällig als Hauptgewinner unserer internationalen Lotterie ausgewählt.

Ihr Gewinn beträgt:

3.000.000 NORDPOLTALER

Bitte übermitteln Sie uns Ihre persönlichen Daten, damit wir die Auszahlung veranlassen können.

Eine Teilnahme an der Lotterie war nicht erforderlich.

Herzlichen Glückwunsch!`
    },

    {
        id: "mail-043",
        folder: "spam",
        from: "WichtelCloud Support",
        fromAddress: "support@wichtelcloud-sofort-retten.np",
        to: pickoloMailAddress,
        date: "27.11.2026",
        time: "04:24",
        subject: "Ihr Konto wird in 24 Stunden gelöscht!",
        read: false,
        thread: null,
        body: `LETZTE WARNUNG!

Aufgrund eines schwerwiegenden Problems wird Ihr WichtelCloud-Konto innerhalb von 24 Stunden dauerhaft gelöscht.

Sämtliche Fotos und Dateien gehen verloren.

Zur Verhinderung der Löschung benötigen wir Ihre Zugangsdaten.

Handeln Sie sofort!

Ihr WichtelCloud Support`
    },

    {
        id: "mail-044",
        folder: "inbox",
        from: "KeksExpress",
        fromAddress: "newsletter@keksexpress.np",
        to: pickoloMailAddress,
        date: "30.11.2026",
        time: "08:00",
        subject: "Andere Wichtel in deiner Nähe essen diese Kekse",
        read: false,
        thread: null,
        body: `Hallo Pickolo,

entdecke die beliebtesten Kekse in deiner Umgebung!

Platz 1: Vanillekipferl
Platz 2: Zimtsterne
Platz 3: Spekulatius

Bestelle noch heute und genieße frisch gebackene Weihnachtsplätzchen direkt bei dir zu Hause.

Dein KeksExpress-Team`
    }

];
