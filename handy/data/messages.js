
const wichtelChats = [
{
    id: "zora",
    name: "Zora Zimtstern",
    avatar: "assets/contacts/zora.png",
    emoji: "🍪",
    color: "#e5c4a0",
    status: "",
    unread: 11,
    messages: [

        // NOVEMBER 2022 – Arbeitsalltag

        {date:"07.11.2022",time:"07:12",from:"them",text:"Guten Morgen Pickolo! Wo bleibst du?"},
        {date:"07.11.2022",time:"07:14",from:"me",text:"Guten Morgen Zora!!! ❤️"},
        {date:"07.11.2022",time:"07:14",from:"me",text:"Wieso?"},
        {date:"07.11.2022",time:"07:15",from:"them",text:"Du hast seit 14 Minuten Dienst."},
        {date:"07.11.2022",time:"07:15",from:"me",text:"Heute schon wieder?"},
        {date:"07.11.2022",time:"07:16",from:"them",text:"Du arbeitest montags bis freitags bei mir. Das hatten wir besprochen."},
        {date:"07.11.2022",time:"07:17",from:"me",text:"Achsoooo"},
        {date:"07.11.2022",time:"07:17",from:"me",text:"Welcher Tag ist heute?"},
        {date:"07.11.2022",time:"07:18",from:"them",text:"Montag."},
        {date:"07.11.2022",time:"07:18",from:"me",text:"Oh"},
        {date:"07.11.2022",time:"07:19",from:"me",text:"Komme!!!"},

        {date:"09.11.2022",time:"18:32",from:"me",text:"Zora?"},
        {date:"09.11.2022",time:"18:33",from:"me",text:"Was ist der Unterschied zwischen Puderzucker und Mehl?"},
        {date:"09.11.2022",time:"18:41",from:"them",text:"Puderzucker ist süß."},
        {date:"09.11.2022",time:"18:42",from:"me",text:"Ahhhh"},
        {date:"09.11.2022",time:"18:42",from:"me",text:"Das erklärt einiges."},
        {date:"09.11.2022",time:"18:43",from:"them",text:"Pickolo, was hast du gemacht?"},

        {date:"14.11.2022",time:"16:22",from:"them",text:"Kannst du morgen bitte etwas früher kommen? Wir haben eine große Bestellung."},
        {date:"14.11.2022",time:"16:24",from:"me",text:"Na klar! 🫡"},

        {date:"15.11.2022",time:"06:48",from:"them",text:"Pickolo?"},
        {date:"15.11.2022",time:"07:32",from:"them",text:"Wir hatten früher gesagt. Nicht später."},
        {date:"15.11.2022",time:"07:46",from:"me",text:"ICH HAB VERGESSEN FRÜHER AUFZUSTEHEN"},

        {date:"24.11.2022",time:"17:42",from:"me",text:"Danke dass ich bei dir arbeiten darf Zora!!! Du bist die beste Bäckerin auf der ganzen Welt ❤️❤️❤️"},
        {date:"24.11.2022",time:"17:48",from:"them",text:"Ach Pickolo, das ist lieb von dir. 😊"},
        {date:"24.11.2022",time:"17:49",from:"them",text:"Auch wenn du mich manchmal wahnsinnig machst."},
        {date:"24.11.2022",time:"17:50",from:"me",text:"Danke!!!"},

        // DEZEMBER 2022

        {date:"05.12.2022",time:"16:32",from:"them",text:"Denk bitte daran, den Backofen auszuschalten, bevor du gehst."},
        {date:"05.12.2022",time:"16:34",from:"me",text:"Hab ich!"},
        {date:"05.12.2022",time:"16:35",from:"me",text:"Glaube ich"},
        {date:"05.12.2022",time:"16:35",from:"me",text:"Moment"},
        {date:"05.12.2022",time:"16:36",from:"me",text:"Muss nochmal zurück"},

        {date:"24.12.2022",time:"08:12",from:"me",text:"FROHE WEIHNACHTEN ZORAAAAA 🎄🎄🎄"},
        {date:"24.12.2022",time:"09:23",from:"them",text:"Frohe Weihnachten, Pickolo! ❤️ Genieß deine freien Tage."},
        {date:"24.12.2022",time:"09:24",from:"me",text:"ICH HAB FREI?!"},
        {date:"24.12.2022",time:"09:25",from:"me",text:"Juhuuuuuuuu"},

        // JANUAR 2023

        {date:"08.01.2023",time:"14:32",from:"them",text:"Frohes neues Jahr! Denk dran, morgen geht es wieder los. 😊"},
        {date:"08.01.2023",time:"14:38",from:"me",text:"Was geht los?"},
        {date:"08.01.2023",time:"14:39",from:"them",text:"Die Arbeit, Pickolo."},
        {date:"08.01.2023",time:"14:40",from:"me",text:"Stimmt! Ich hab ja einen Beruf!"},

        // FEBRUAR 2023

        {date:"13.02.2023",time:"11:23",from:"me",text:"Zora ich hab eine Idee für neue Plätzchen"},
        {date:"13.02.2023",time:"11:25",from:"them",text:"Oh je. Erzähl."},
        {date:"13.02.2023",time:"11:26",from:"me",text:"Gurkenkipferl"},
        {date:"13.02.2023",time:"11:26",from:"them",text:"Nein."},
        {date:"13.02.2023",time:"11:27",from:"me",text:"Mit Dill"},
        {date:"13.02.2023",time:"11:27",from:"them",text:"Auch nein."},

        // MAI 2023

        {date:"17.05.2023",time:"18:22",from:"them",text:"Pickolo, hast du den Schlüssel zur Bäckerei mitgenommen?"},
        {date:"17.05.2023",time:"18:25",from:"me",text:"Nein"},
        {date:"17.05.2023",time:"18:26",from:"me",text:"Ich hab aber einen Schlüssel gefunden"},
        {date:"17.05.2023",time:"18:26",from:"them",text:"Wo?"},
        {date:"17.05.2023",time:"18:27",from:"me",text:"In meiner Tasche"},
        {date:"17.05.2023",time:"18:28",from:"them",text:"..."},

        // SEPTEMBER 2023

        {date:"02.09.2023",time:"19:32",from:"me",text:"Zoraaaaa"},
        {date:"02.09.2023",time:"19:33",from:"me",text:"Kannst du mir mal richtig backen beibringen?"},
        {date:"02.09.2023",time:"19:35",from:"them",text:"Das versuche ich seit über einem Jahr, Pickolo. 😂"},
        {date:"02.09.2023",time:"19:36",from:"me",text:"Ich will auch mal so tolle Plätzchen machen wie du"},
        {date:"02.09.2023",time:"19:38",from:"them",text:"Das kriegen wir schon noch hin. ❤️"},

        // Zoras Sorgen

        {date:"23.09.2023",time:"19:12",from:"them",text:"Ach Pickolo, manchmal weiß ich echt nicht mehr weiter."},
        {date:"23.09.2023",time:"19:14",from:"me",text:"Wo willst du denn hin?"},
        {date:"23.09.2023",time:"19:15",from:"them",text:"Nein, ich meine mit der Bäckerei."},
        {date:"23.09.2023",time:"19:15",from:"them",text:"Wir haben diesen Monat wieder weniger eingenommen als im letzten Jahr."},
        {date:"23.09.2023",time:"19:16",from:"them",text:"Die Leute wollen immer irgendwas Neues. Überall eröffnen diese modernen Bäckereien."},
        {date:"23.09.2023",time:"19:17",from:"me",text:"Aber deine Plätzchen sind doch die leckersten auf der ganzen Welt!!!"},
        {date:"23.09.2023",time:"19:18",from:"them",text:"Das ist lieb von dir ❤️"},
        {date:"23.09.2023",time:"19:18",from:"them",text:"Aber davon kann ich leider keine Rechnungen bezahlen."},
        {date:"23.09.2023",time:"19:19",from:"them",text:"Ich würde so gerne mal frischen Wind in die Bäckerei bringen. Etwas Eigenes schaffen."},
        {date:"23.09.2023",time:"19:20",from:"them",text:"Die Rezepte meiner Familie sind teilweise mehrere hundert Jahre alt."},
        {date:"23.09.2023",time:"19:21",from:"them",text:"Ich möchte die Tradition nicht aufgeben, sondern weiterschreiben. Verstehst du?"},
        {date:"23.09.2023",time:"19:22",from:"me",text:"Hast du schon mal versucht die Rezepte auf neues Papier zu schreiben?"},
        {date:"23.09.2023",time:"19:23",from:"them",text:"😂"},
        {date:"23.09.2023",time:"19:23",from:"them",text:"Ach Pickolo."},
        {date:"23.09.2023",time:"19:24",from:"them",text:"Ich habe in den letzten Monaten bestimmt 30 neue Rezepte ausprobiert. Nichts davon war wirklich gut."},
        {date:"23.09.2023",time:"19:25",from:"them",text:"Vielleicht bin ich einfach nicht so eine gute Bäckerin wie meine Vorfahren."},
        {date:"23.09.2023",time:"19:25",from:"me",text:"DOCH BIST DU!!!"},
        {date:"23.09.2023",time:"19:26",from:"me",text:"Und wenn keiner deine Plätzchen kauft dann esse ich die alle!!!"},
        {date:"23.09.2023",time:"19:27",from:"them",text:"Dann bin ich nächste Woche pleite. 😂❤️"},
        {date:"23.09.2023",time:"19:28",from:"me",text:"Wir schaffen das Zora!!!"},
        {date:"23.09.2023",time:"19:29",from:"them",text:"Danke, dass du mir zuhörst."},
        {date:"23.09.2023",time:"19:30",from:"me",text:"Immer gerne!!!"},

        // OKTOBER 2023 – Gescheitertes Experiment

        {date:"16.10.2023",time:"17:32",from:"me",text:"UND???"},
        {date:"16.10.2023",time:"17:32",from:"me",text:"Wie sind die neuen Plätzchen geworden???"},
        {date:"16.10.2023",time:"17:41",from:"them",text:"Frag lieber nicht."},
        {date:"16.10.2023",time:"17:42",from:"me",text:"Okay"},
        {date:"16.10.2023",time:"17:43",from:"me",text:"Wie sind die neuen Plätzchen geworden?"},
        {date:"16.10.2023",time:"17:44",from:"them",text:"Die ganze Ladung ist im Müll gelandet."},
        {date:"16.10.2023",time:"17:45",from:"me",text:"Oh nein 😭"},
        {date:"16.10.2023",time:"17:45",from:"them",text:"Drei Tage Arbeit für nichts."},
        {date:"16.10.2023",time:"17:46",from:"me",text:"Soll ich dir beim Backen helfen?"},
        {date:"16.10.2023",time:"17:48",from:"them",text:"Das ist lieb. Aber ich glaube, ich brauche erstmal eine Pause von meinen Experimenten."},
        {date:"16.10.2023",time:"17:49",from:"them",text:"Wir bleiben jetzt erstmal bei den Familienrezepten."},
        {date:"16.10.2023",time:"17:50",from:"me",text:"Okay Zora ❤️"},

        // 18. NOVEMBER 2023 – Pickolos Experiment

        {date:"18.11.2023",time:"14:12",from:"them",text:"Pickolo, ich muss heute etwas früher los."},
        {date:"18.11.2023",time:"14:12",from:"them",text:"Kannst du die letzte Ladung Vanillekipferl alleine fertig machen?"},
        {date:"18.11.2023",time:"14:13",from:"them",text:"Das Rezept liegt neben der Waage."},
        {date:"18.11.2023",time:"14:13",from:"them",text:"Bitte genau an die Mengenangaben halten!"},
        {date:"18.11.2023",time:"14:15",from:"me",text:"JAWOHL CHEFIN 🫡"},
        {date:"18.11.2023",time:"14:15",from:"me",text:"Du kannst dich auf mich verlassen!!!"},

        {date:"18.11.2023",time:"18:24",from:"me",text:"ZORAAAAAAA"},
        {date:"18.11.2023",time:"18:24",from:"me",text:"Hab alles sauber gemacht und aufgeräumt!!!"},
        {date:"18.11.2023",time:"18:25",from:"me",text:"Sogar unter dem Tisch!!!"},
        {date:"18.11.2023",time:"18:25",from:"me",text:"Und eine ganze Fuhre frische Plätzchen steht auf dem Tisch"},
        {date:"18.11.2023",time:"18:26",from:"me",text:"GANZ ALLEINE GEBACKEN"},
        {date:"18.11.2023",time:"18:32",from:"them",text:"Sehr gut! Danke dir 😊"},
        {date:"18.11.2023",time:"18:33",from:"me",text:"Nach meinem eigenen Rezept!!!"},
        {date:"18.11.2023",time:"18:33",from:"them",text:"Wie bitte?"},
        {date:"18.11.2023",time:"18:34",from:"me",text:"ÜBERRASCHUNG!!!"},
        {date:"18.11.2023",time:"18:34",from:"me",text:"Ich hab da diese komischen Tonkabohnen gefunden"},
        {date:"18.11.2023",time:"18:35",from:"me",text:"Und getrocknete Mango"},
        {date:"18.11.2023",time:"18:35",from:"me",text:"Und ein bisschen von dem anderen Zeug"},
        {date:"18.11.2023",time:"18:36",from:"them",text:"Was für anderes Zeug?!"},
        {date:"18.11.2023",time:"18:36",from:"me",text:"Weiß nicht mehr"},
        {date:"18.11.2023",time:"18:37",from:"them",text:"Pickolo, du solltest die Vanillekipferl nach Rezept backen."},
        {date:"18.11.2023",time:"18:38",from:"me",text:"Aber du wolltest doch was Neues machen"},
        {date:"18.11.2023",time:"18:38",from:"me",text:"Und ich wollte dir helfen ❤️"},
        {date:"18.11.2023",time:"18:39",from:"them",text:"Das ist das Originalrezept meiner Urururgroßmutter!"},
        {date:"18.11.2023",time:"18:40",from:"them",text:"Du kannst doch nicht einfach irgendwelche Zutaten da reinwerfen."},
        {date:"18.11.2023",time:"18:41",from:"me",text:"Aber die riechen voll lecker!!!"},
        {date:"18.11.2023",time:"18:42",from:"them",text:"Die Ladung war für eine Kundenbestellung, Pickolo."},
        {date:"18.11.2023",time:"18:43",from:"me",text:"Oh"},
        {date:"18.11.2023",time:"18:44",from:"them",text:"Wir reden morgen darüber."},
        {date:"18.11.2023",time:"18:45",from:"me",text:"Bist du jetzt böse auf mich?"},
        {date:"18.11.2023",time:"18:51",from:"them",text:"Gute Nacht, Pickolo."},
        {date:"18.11.2023",time:"18:52",from:"me",text:"Gute Nacht Zora ❤️"},

        // 19. NOVEMBER 2023 – Der Bruch

        {date:"19.11.2023",time:"18:42",from:"them",text:"Hallo Pickolo,"},
        {date:"19.11.2023",time:"18:42",from:"them",text:"Ich habe nochmal über heute Morgen nachgedacht."},
        {date:"19.11.2023",time:"18:43",from:"them",text:"Das ist alles ein bisschen aus dem Ruder gelaufen."},
        {date:"19.11.2023",time:"18:44",from:"them",text:"Ich weiß, dass du mir eigentlich nur helfen wolltest."},
        {date:"19.11.2023",time:"18:45",from:"them",text:"Ich hätte nicht so mit dir sprechen dürfen."},
        {date:"19.11.2023",time:"18:46",from:"them",text:"Es tut mir wirklich leid."},
        {date:"19.11.2023",time:"18:48",from:"them",text:"Ich habe das nicht so gemeint, was ich zu dir gesagt habe."},

        {date:"20.11.2023",time:"10:32",from:"them",text:"Hallo Pickolo, geht es dir gut?"},

        {date:"22.11.2023",time:"17:12",from:"them",text:"Ich würde gerne nochmal in Ruhe mit dir reden."},
        {date:"22.11.2023",time:"17:13",from:"them",text:"Melde dich doch bitte mal."},

        {date:"24.12.2023",time:"10:24",from:"them",text:"Ich wünsche dir frohe Weihnachten, Pickolo. Ich hoffe, es geht dir gut. ❤️"},

        // FAST DREI JAHRE FUNKSTILLE

        // 20. NOVEMBER 2026 – Erneute Kontaktaufnahme

        {date:"20.11.2026",time:"15:32",from:"them",text:"Hallo Pickolo! 😊"},
        {date:"20.11.2026",time:"15:33",from:"them",text:"Ich weiß, es ist schon eine ganze Weile her. Aber ich würde dich wirklich gerne mal wiedersehen."},
        {date:"20.11.2026",time:"16:12",from:"me",text:"Hallooooo!!!"},
        {date:"20.11.2026",time:"16:12",from:"me",text:"Wer bist du?"},
        {date:"20.11.2026",time:"16:14",from:"them",text:"Zora!"},
        {date:"20.11.2026",time:"16:15",from:"me",text:"Hallo Zora!!!"},
        {date:"20.11.2026",time:"16:15",from:"me",text:"Welche Zora?"},
        {date:"20.11.2026",time:"16:16",from:"them",text:"Zora Zimtstern. Aus der Bäckerei."},
        {date:"20.11.2026",time:"16:17",from:"me",text:"Ahhhhh"},
        {date:"20.11.2026",time:"16:17",from:"me",text:"Die mit den Plätzchen?"},
        {date:"20.11.2026",time:"16:18",from:"them",text:"Ja, genau die. 😂"},
        {date:"20.11.2026",time:"16:19",from:"me",text:"ZORAAAAAAA ❤️❤️❤️"},
        {date:"20.11.2026",time:"16:19",from:"me",text:"Wie geht es dir???"},
        {date:"20.11.2026",time:"16:21",from:"them",text:"Mir geht es gut! Und dir?"},
        {date:"20.11.2026",time:"16:22",from:"me",text:"ICH BIN JETZT WEIHNACHTSWICHTEL"},
        {date:"20.11.2026",time:"16:23",from:"them",text:"Was? Wirklich?"},
        {date:"20.11.2026",time:"16:23",from:"me",text:"Jaaaaaa"},
        {date:"20.11.2026",time:"16:24",from:"me",text:"Also eigentlich bin ich eine Gurke"},
        {date:"20.11.2026",time:"16:24",from:"me",text:"Aber beruflich Wichtel"},
        {date:"20.11.2026",time:"16:25",from:"them",text:"Das freut mich wirklich sehr für dich! ❤️"},
        {date:"20.11.2026",time:"16:26",from:"them",text:"Hättest du in den nächsten Wochen mal Zeit? Ich würde dir gerne etwas erzählen."},
        {date:"20.11.2026",time:"16:27",from:"me",text:"Was denn?"},
        {date:"20.11.2026",time:"16:28",from:"them",text:"Das würde ich dir lieber persönlich sagen."},
        {date:"20.11.2026",time:"16:29",from:"me",text:"Ist es ein Geheimnis?"},
        {date:"20.11.2026",time:"16:30",from:"them",text:"So ähnlich."},
        {date:"20.11.2026",time:"16:30",from:"me",text:"ICH LIEBE GEHEIMNISSE"},
        {date:"20.11.2026",time:"16:31",from:"me",text:"Aber ich vergesse sie immer"},
        {date:"20.11.2026",time:"16:33",from:"them",text:"Wie sieht es am nächsten Samstag aus?"},
        {date:"20.11.2026",time:"16:34",from:"me",text:"Da muss ich Geschenke vorbereiten"},
        {date:"20.11.2026",time:"16:35",from:"them",text:"Dann vielleicht am 5. Dezember?"},
        {date:"20.11.2026",time:"16:36",from:"me",text:"Wann ist das?"},
        {date:"20.11.2026",time:"16:37",from:"them",text:"Der Samstag danach."},
        {date:"20.11.2026",time:"16:38",from:"me",text:"Ahhhhh"},
        {date:"20.11.2026",time:"16:39",from:"me",text:"Da hab ich Zeit!"},
        {date:"20.11.2026",time:"16:40",from:"them",text:"Super! Um 15 Uhr bei mir in der Bäckerei?"},
        {date:"20.11.2026",time:"16:41",from:"me",text:"Jaaaaa 😍"},
        {date:"20.11.2026",time:"16:42",from:"them",text:"Schreib es dir bitte irgendwo auf."},
        {date:"20.11.2026",time:"16:43",from:"me",text:"Hab ich schon"},
        {date:"20.11.2026",time:"16:43",from:"me",text:"Also gleich"},
        {date:"20.11.2026",time:"16:44",from:"them",text:"Ich freue mich auf dich, Pickolo. ❤️"},
        {date:"20.11.2026",time:"16:45",from:"me",text:"Ich mich auch auf dich Zora!!! ❤️"},

        // 5. DEZEMBER 2026 – Das verpasste Treffen

        {date:"05.12.2026",time:"14:32",from:"them",text:"Hey Pickolo! Ich hoffe, du hast unser Treffen nicht vergessen. 😊"},
        {date:"05.12.2026",time:"14:33",from:"them",text:"Ich habe extra ein paar Plätzchen für dich gemacht."},
        {date:"05.12.2026",time:"15:18",from:"them",text:"Wo bleibst du denn?"},
        {date:"05.12.2026",time:"15:47",from:"them",text:"Pickolo?"},
        {date:"05.12.2026",time:"16:12",from:"them",text:"Hast du es etwa vergessen? 😂"},
        {date:"05.12.2026",time:"18:03",from:"them",text:"Ich mache jetzt langsam Feierabend. Schade, dass es heute nicht geklappt hat."},

        // 6. DEZEMBER 2026

        {date:"06.12.2026",time:"10:24",from:"them",text:"Hallo Pickolo, alles gut bei dir?"},
        {date:"06.12.2026",time:"14:52",from:"them",text:"Ich habe versucht, dich anzurufen."},

        // 7. DEZEMBER 2026

        {date:"07.12.2026",time:"09:32",from:"them",text:"Langsam mache ich mir wirklich Sorgen um dich."},
        {date:"07.12.2026",time:"17:43",from:"them",text:"Hat irgendjemand etwas von dir gehört?"},

        // 8. DEZEMBER 2026

        {date:"08.12.2026",time:"08:12",from:"them",text:"Bitte melde dich, sobald du das liest. ❤️"}

    ]
},
    {
    id: "ruediger",
    name: "Rüdiger Rotnase",
    avatar: "assets/contacts/ruediger.png",
    emoji: "🦌",
    color: "#d5bba5",
    status: "",
    unread: 0,
    messages: [

        // SEPTEMBER 2024 – Erste Kontaktaufnahme nach dem Unfall

        {date:"12.09.2024",time:"14:32",from:"me",text:"Hallo Rüdiger!!!"},
        {date:"12.09.2024",time:"14:33",from:"me",text:"Ich hab deine Nummer von Gustav bekommen"},
        {date:"12.09.2024",time:"14:34",from:"me",text:"Ich wollte mich nochmal entschuldigen für das was passiert ist 😔"},
        {date:"12.09.2024",time:"14:35",from:"me",text:"Das wollte ich wirklich nicht"},

        {date:"12.09.2024",time:"16:42",from:"them",text:"Du hast echt die Frechheit mir zu schreiben?"},
        {date:"12.09.2024",time:"16:42",from:"them",text:"DU BIST SCHULD."},
        {date:"12.09.2024",time:"16:43",from:"them",text:"An allem."},
        {date:"12.09.2024",time:"16:43",from:"them",text:"Das ist alles nur wegen dir passiert."},
        {date:"12.09.2024",time:"16:44",from:"me",text:"Es tut mir wirklich leid 😢"},
        {date:"12.09.2024",time:"16:44",from:"them",text:"Was soll ich mit deiner Entschuldigung anfangen?!"},
        {date:"12.09.2024",time:"16:45",from:"them",text:"Davon wird auch nichts mehr so wie vorher."},
        {date:"12.09.2024",time:"16:45",from:"them",text:"Du hast mir ALLES kaputt gemacht."},
        {date:"12.09.2024",time:"16:46",from:"me",text:"Kann ich das irgendwie wieder gut machen?"},
        {date:"12.09.2024",time:"16:46",from:"them",text:"NEIN"},
        {date:"12.09.2024",time:"16:47",from:"them",text:"Ich hasse dich."},
        {date:"12.09.2024",time:"16:47",from:"them",text:"Lass mich einfach in Ruhe."},
        {date:"12.09.2024",time:"16:49",from:"me",text:"Okay 😔"},
        {date:"12.09.2024",time:"16:52",from:"me",text:"Gute Besserung trotzdem ❤️"},

        // Erneuter Kontaktversuch

        {date:"28.09.2024",time:"10:12",from:"me",text:"Hallo Rüdiger wie geht es dir mittlerweile?"},
        {date:"28.09.2024",time:"10:13",from:"me",text:"Schon besser?"},
        {date:"28.09.2024",time:"12:32",from:"them",text:"Was genau hast du an LASS MICH IN RUHE nicht verstanden?"},
        {date:"28.09.2024",time:"12:34",from:"me",text:"Oh stimmt"},
        {date:"28.09.2024",time:"12:34",from:"me",text:"Hab ich vergessen 😔"},

        // OKTOBER 2024

        {date:"17.10.2024",time:"17:32",from:"me",text:"Hallo Rüdiger!"},
        {date:"17.10.2024",time:"17:33",from:"me",text:"Kann ich dich mal besuchen kommen?"},
        {date:"17.10.2024",time:"19:12",from:"them",text:"Nein."},
        {date:"17.10.2024",time:"19:13",from:"me",text:"Okay vielleicht ein anderes Mal 😊"},

        // WEIHNACHTEN 2024

        {date:"24.12.2024",time:"09:32",from:"me",text:"FROHE WEIHNACHTEN RÜDIGER 🎄❤️"},
        {date:"24.12.2024",time:"09:33",from:"me",text:"Ich hoffe du hast einen ganz tollen Tag!!!"},
        {date:"24.12.2024",time:"11:42",from:"them",text:"Willst du mich eigentlich verarschen?"},
        {date:"24.12.2024",time:"11:42",from:"them",text:"Ausgerechnet DU wünschst mir frohe Weihnachten?"},
        {date:"24.12.2024",time:"11:43",from:"them",text:"Dank dir kann ich heute hier rumsitzen und den anderen dabei zuschauen."},
        {date:"24.12.2024",time:"11:44",from:"them",text:"Vielen Dank auch."},
        {date:"24.12.2024",time:"11:46",from:"me",text:"Das wollte ich nicht 😢"},
        {date:"24.12.2024",time:"11:47",from:"them",text:"Halt einfach den Mund."},

        // MÄRZ 2025

        {date:"14.03.2025",time:"12:42",from:"me",text:"Hallo Rüdiger! Ich wollte mal hören wie es dir geht 😊"},

        // JUNI 2025

        {date:"23.06.2025",time:"16:12",from:"me",text:"Rüdiger???"},
        {date:"23.06.2025",time:"16:13",from:"me",text:"Hast du eine neue Nummer?"},
        {date:"23.06.2025",time:"18:42",from:"them",text:"Nein."},
        {date:"23.06.2025",time:"18:43",from:"me",text:"Ah gut!!!"},

        // SEPTEMBER 2025

        {date:"18.09.2025",time:"14:32",from:"me",text:"Wollen wir mal zusammen einen Kakao trinken?"},
        {date:"18.09.2025",time:"14:33",from:"me",text:"Ich lade dich ein!!!"},

        // NOVEMBER 2025 – Pickolos neuer Beruf

        {date:"25.11.2025",time:"17:12",from:"me",text:"RÜDIGER ICH BIN JETZT WEIHNACHTSWICHTEL!!!"},
        {date:"25.11.2025",time:"17:13",from:"me",text:"Ist das nicht toll???"},
        {date:"25.11.2025",time:"19:32",from:"them",text:"Herzlichen Glückwunsch."},
        {date:"25.11.2025",time:"19:33",from:"me",text:"DANKE ❤️"},

        // WEIHNACHTEN 2025

        {date:"24.12.2025",time:"08:42",from:"me",text:"Frohe Weihnachten Rüdiger!!! 🎄🎁"},
        {date:"24.12.2025",time:"12:32",from:"them",text:"Für mich gibt es kein Weihnachten mehr."},
        {date:"24.12.2025",time:"12:33",from:"me",text:"Wieso? 😢"},

        // APRIL 2026

        {date:"08.04.2026",time:"13:42",from:"me",text:"Hallo Rüdiger! Ich hab heute an dich gedacht ❤️"},

        // JULI 2026

        {date:"17.07.2026",time:"15:32",from:"me",text:"Wollen wir uns mal wiedersehen?"},
        {date:"17.07.2026",time:"18:12",from:"them",text:"Was willst du eigentlich von mir?"},
        {date:"17.07.2026",time:"18:13",from:"me",text:"Dich wiedersehen 😊"},

        // OKTOBER 2026

        {date:"12.10.2026",time:"10:32",from:"me",text:"Hallo Rüdiger!!!"},
        {date:"12.10.2026",time:"10:33",from:"me",text:"Bist du noch böse auf mich?"},
        {date:"12.10.2026",time:"14:42",from:"them",text:"Was glaubst du denn?"},
        {date:"12.10.2026",time:"14:43",from:"me",text:"Weiß nicht deswegen frag ich ja"},

        // 27. NOVEMBER 2026 – Die Verabredung

        {date:"27.11.2026",time:"10:12",from:"me",text:"Hallo Rüdiger!"},
        {date:"27.11.2026",time:"10:12",from:"me",text:"Ich hab Plätzchen gebacken!"},
        {date:"27.11.2026",time:"10:13",from:"me",text:"Also manche davon sind Plätzchen geworden."},
        {date:"27.11.2026",time:"10:14",from:"me",text:"Soll ich dir welche vorbeibringen?"},
        {date:"27.11.2026",time:"13:42",from:"them",text:"Du gibst wohl nie auf, oder?"},
        {date:"27.11.2026",time:"13:43",from:"me",text:"Was soll ich denn aufgeben?"},
        {date:"27.11.2026",time:"13:45",from:"them",text:"Na schön. Montag. 16 Uhr."},
        {date:"27.11.2026",time:"13:46",from:"me",text:"JAAAAAAAAAA 🥳"},
        {date:"27.11.2026",time:"13:47",from:"them",text:"Bei mir zu Hause. Und komm bloß nicht zu spät."},
        {date:"27.11.2026",time:"13:48",from:"me",text:"Ich freu mich!!! ❤️"},
        {date:"27.11.2026",time:"13:49",from:"me",text:"Welcher Montag?"},
        {date:"27.11.2026",time:"13:50",from:"them",text:"Der 30. November."},
        {date:"27.11.2026",time:"13:51",from:"me",text:"Okay schreib ich mir auf!!!"}

    ]
},
    {
    id: "weihnachtsmann",
    name: "Weihnachtsmann",
    avatar: "assets/contacts/weihnachtsmann.png",
    emoji: "🎅",
    color: "#eac5c5",
    status: "Beschäftigt",
    unread: 0,
    messages: [

        // NOVEMBER 2025 – Der neue Job

        {date:"25.11.2025",time:"18:12",from:"me",text:"HALLO WEIHNACHTSMANN!!! 🎅❤️"},
        {date:"25.11.2025",time:"18:12",from:"me",text:"ICH BIN JETZT AUCH WICHTEL"},
        {date:"25.11.2025",time:"18:13",from:"me",text:"Also wir sind jetzt Kollegen!!!"},
        {date:"25.11.2025",time:"18:14",from:"me",text:"Hier ist übrigens Pickolo"},
        {date:"25.11.2025",time:"18:14",from:"me",text:"Die Gurke"},

        {date:"28.11.2025",time:"14:32",from:"me",text:"Hallo Kollege!!!"},
        {date:"28.11.2025",time:"14:33",from:"me",text:"Wollen wir mal zusammen Mittagessen?"},
        {date:"28.11.2025",time:"14:34",from:"me",text:"Ich hab ein Brot dabei"},
        {date:"28.11.2025",time:"14:35",from:"me",text:"Also ein halbes"},
        {date:"28.11.2025",time:"14:38",from:"me",text:"Jetzt nicht mehr"},

        // DEZEMBER 2025 – Wichtige berufliche Fragen

        {date:"03.12.2025",time:"10:32",from:"me",text:"Du Weihnachtsmann?"},
        {date:"03.12.2025",time:"10:33",from:"me",text:"Bekommen Weihnachtswichtel eigentlich auch Weihnachtsgeschenke?"},
        {date:"03.12.2025",time:"10:34",from:"me",text:"Und wer bringt dir deine Geschenke?"},
        {date:"03.12.2025",time:"10:35",from:"me",text:"Gibt es noch einen Weihnachtsmann für Weihnachtsmänner?"},

        {date:"06.12.2025",time:"08:12",from:"me",text:"ALLES GUTE ZUM GEBURTSTAG!!!"},
        {date:"06.12.2025",time:"08:14",from:"me",text:"Ach nee das ist der Nikolaus"},
        {date:"06.12.2025",time:"08:14",from:"me",text:"Sorry"},

        {date:"24.12.2025",time:"07:32",from:"me",text:"FROHE WEIHNACHTEN CHEF!!! 🎄"},
        {date:"24.12.2025",time:"07:33",from:"me",text:"Viel Spaß beim Fliegen!!!"},
        {date:"24.12.2025",time:"07:34",from:"me",text:"Kannst du mich nächstes Jahr mitnehmen?"},

        // JANUAR 2026

        {date:"01.01.2026",time:"00:02",from:"me",text:"FROHES NEUES JAHR BESTER FREUND!!! ❤️"},

        // FEBRUAR 2026

        {date:"14.02.2026",time:"09:32",from:"me",text:"Alles Gute zum Valentinstag 🌹"},

        // JUNI 2026

        {date:"18.06.2026",time:"14:32",from:"me",text:"Trägst du im Sommer eigentlich auch den dicken Mantel?"},
        {date:"18.06.2026",time:"14:33",from:"me",text:"Schwitzt du dann nicht?"},
        {date:"18.06.2026",time:"14:35",from:"me",text:"Oder hast du einen Sommerweihnachtsmannmantel?"},

        // SEPTEMBER 2026

        {date:"12.09.2026",time:"10:32",from:"me",text:"NUR NOCH 103 TAGE BIS WEIHNACHTEN!!!"},
        {date:"12.09.2026",time:"10:33",from:"me",text:"Falls du das vergessen hast"},

        // NOVEMBER 2026 – Die erste Antwort

        {date:"23.11.2026",time:"16:32",from:"me",text:"WEIHNACHTSMANN!!!"},
        {date:"23.11.2026",time:"16:33",from:"me",text:"Ich hab eine Idee!!!"},
        {date:"23.11.2026",time:"16:34",from:"me",text:"Kann ich dieses Jahr deinen Schlitten fahren?"},
        {date:"23.11.2026",time:"16:35",from:"them",text:"Nein."},
        {date:"23.11.2026",time:"16:35",from:"me",text:"DU HAST MIR GEANTWORTET 😍😍😍"},
        {date:"23.11.2026",time:"16:36",from:"me",text:"ICH WUSSTE DASS WIR FREUNDE SIND"},
        {date:"23.11.2026",time:"16:37",from:"me",text:"Das ist der schönste Tag meines Lebens ❤️"},

        // 29. NOVEMBER 2026 – Erster Advent

        {date:"29.11.2026",time:"09:32",from:"me",text:"Schönen ersten Advent mein Freund!!! 🕯️"},
        {date:"29.11.2026",time:"09:33",from:"me",text:"Ich freu mich schon so auf Johanna!!!"},
        {date:"29.11.2026",time:"09:34",from:"me",text:"Dieses Jahr wird das beste Weihnachten überhaupt ❤️"}

    ]
},
    {
        id: "pickolo",
        name: "Pickolo (Du)",
        avatar: "assets/contacts/pickolo.png",
        emoji: "🥒",
        color: "#c4dbb5",
        status: "Nachrichten an dich selbst",
        unread: 0,
        messages: [
            {
                date: "26.11.2026",
                time: "12:00",
                from: "me",
                text: "Hallo Pickolo!"
            },
            {
                date: "26.11.2026",
                time: "12:01",
                from: "me",
                text: "Achso. Das bin ja ich."
            },
            {
                date: "26.11.2026",
                time: "12:03",
                from: "me",
                text: "WICHTIG!!! Nicht vergessen!!!"
            }
        ]
    },
    {
        id: "wichtelgruppe",
        name: "Wichtelgruppe 🎄",
        avatar: "assets/contacts/wichtelgruppe.png",
        emoji: "🎄",
        color: "#b8d2bb",
        status: "Weihnachten 2026",
        group: true,
        unread: 3,
        messages: [
            {
                date: "01.12.2026",
                time: "08:30",
                from: "them",
                sender: "Frieda Flocke",
                text: "Guten Morgen zusammen!"
            },
            {
                date: "01.12.2026",
                time: "08:32",
                from: "them",
                sender: "Bert Bastelbart",
                text: "Wer übernimmt die Geschenkestation?"
            },
            {
                date: "01.12.2026",
                time: "08:45",
                from: "them",
                sender: "Frieda Flocke",
                text: "Hat jemand Pickolo gesehen?"
            }
        ]
    }
];

