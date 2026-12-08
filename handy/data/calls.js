const phoneContacts = {
    weihnachtsmann: {
        name: "Weihnachtsmann",
        number: "+999 100 024",
        avatar: "assets/contacts/weihnachtsmann.png",
        emoji: "🎅"
    },
    ruediger: {
        name: "Rüdiger Rotnase",
        number: "+999 450 812",
        avatar: "assets/contacts/ruediger.png",
        emoji: "🦌"
    },
    zora: {
        name: "Zora Zimtstern",
        number: "+999 320 118",
        avatar: "assets/contacts/zora.png",
        emoji: "🍪"
    },
    bert: {
        name: "Bert Bastelbart",
        number: "+999 510 001",
        emoji: "🎄"
    },
    frieda: {
        name: "Frieda Flocke",
        number: "+999 510 002",
        emoji: "❄️"
    },
    gustav: {
        name: "Gustav Glöckchen",
        number: "+999 510 003",
        emoji: "🔔"
    },
    wilma: {
        name: "Wilma Winterstern",
        number: "+999 510 004",
        emoji: "⭐"
    },
    erwin: {
        name: "Erwin Eiszapfen",
        number: "+999 510 005",
        emoji: "🧊"
    },
    hilda: {
        name: "Hilda Himmelsstern",
        number: "+999 510 006",
        emoji: "🌟"
    },
    oskar: {
        name: "Oskar Ohrenmütze",
        number: "+999 510 007",
        emoji: "🧝"
    },
    kundenservice: {
        name: "WichtelNet Kundenservice",
        number: "+999 800 100",
        emoji: "🎧"
    },
    notfall: {
        name: "Nordpol-Notfallhotline",
        number: "112",
        emoji: "🚨"
    },
    direktion: {
        name: "Wichteldirektion",
        number: "+999 200 001",
        emoji: "🏛️"
    },
        unbekannt: {
        name: "Private Nummer",
        number: "Rufnummer unterdrückt",
        emoji: "?",
        unknown: true
    }
};


// Aufbau:
// Datum, Uhrzeit, Kontakt, Richtung, Dauer in Sekunden
//
// out  = ausgehend
// in   = eingehend und angenommen
// miss = eingehend und verpasst
//
// Dauer 0 bei ausgehend = keine Antwort

const phoneCalls = [

    // JANUAR

    ["02.01.2026","10:32","weihnachtsmann","out",0],
    ["05.01.2026","14:12","kundenservice","out",1432],
    ["05.01.2026","14:39","kundenservice","out",2832],
    ["12.01.2026","09:32","bert","in",142],
    ["18.01.2026","16:42","ruediger","out",0],
    ["24.01.2026","12:32","frieda","out",384],

    // FEBRUAR

    ["03.02.2026","11:32","kundenservice","out",842],
    ["08.02.2026","14:12","gustav","out",3],
    ["14.02.2026","09:42","weihnachtsmann","out",0],
    ["14.02.2026","09:44","weihnachtsmann","out",0],
    ["18.02.2026","17:32","bert","out",132],
    ["23.02.2026","13:12","notfall","out",8],
    ["23.02.2026","13:13","notfall","out",12],
    ["26.02.2026","16:32","wilma","in",248],

    // MÄRZ

    ["04.03.2026","10:32","kundenservice","out",1842],
    ["09.03.2026","18:12","ruediger","out",0],
    ["12.03.2026","14:32","bert","in",242],
    ["17.03.2026","11:42","frieda","in",184],
    ["21.03.2026","16:32","weihnachtsmann","out",0],
    ["28.03.2026","13:12","oskar","out",0],

    // APRIL

    ["05.04.2026","09:32","weihnachtsmann","out",0],
    ["08.04.2026","13:45","ruediger","out",0],
    ["12.04.2026","14:32","kundenservice","out",2832],
    ["12.04.2026","15:24","kundenservice","out",4320],
    ["19.04.2026","17:32","hilda","in",324],
    ["27.04.2026","12:32","bert","miss",0],

    // MAI

    ["03.05.2026","10:12","bert","out",92],
    ["08.05.2026","15:42","frieda","out",284],
    ["13.05.2026","16:32","kundenservice","out",1842],
    ["19.05.2026","14:32","weihnachtsmann","out",0],
    ["23.05.2026","11:32","erwin","out",32],
    ["29.05.2026","18:12","gustav","miss",0],

    // JUNI

    ["04.06.2026","14:32","kundenservice","out",924],
    ["12.06.2026","10:32","ruediger","out",0],
    ["18.06.2026","14:42","weihnachtsmann","out",0],
    ["21.06.2026","12:42","notfall","out",278],
    ["24.06.2026","16:32","bert","in",184],
    ["28.06.2026","18:32","wilma","out",384],

    // JULI

    ["03.07.2026","11:32","kundenservice","out",1324],
    ["10.07.2026","14:32","hilda","out",248],
    ["17.07.2026","15:42","ruediger","out",0],
    ["22.07.2026","10:32","weihnachtsmann","out",0],
    ["28.07.2026","16:32","bert","out",124],

    // AUGUST

    ["04.08.2026","14:32","kundenservice","out",942],
    ["09.08.2026","17:32","frieda","in",324],
    ["14.08.2026","17:42","notfall","out",82],
    ["19.08.2026","11:32","weihnachtsmann","out",0],
    ["24.08.2026","16:32","oskar","miss",0],
    ["24.08.2026","16:34","oskar","out",0],
    ["29.08.2026","12:32","bert","in",182],

    // SEPTEMBER

    ["01.09.2026","08:42","bert","out",2292],
    ["04.09.2026","14:32","kundenservice","out",1234],
    ["12.09.2026","10:36","weihnachtsmann","out",0],
    ["12.09.2026","10:38","weihnachtsmann","out",0],
    ["18.09.2026","17:32","ruediger","out",0],
    ["22.09.2026","14:32","hilda","out",124],
    ["25.09.2026","18:32","erwin","in",24],
    ["29.09.2026","10:32","bert","in",324],

    // OKTOBER

    ["01.10.2026","08:32","bert","out",184],
    ["03.10.2026","14:32","kundenservice","out",2132],
    ["06.10.2026","16:32","weihnachtsmann","out",0],
    ["12.10.2026","10:42","ruediger","out",0],
    ["14.10.2026","12:42","gustav","in",42],
    ["14.10.2026","12:44","gustav","out",0],
    ["17.10.2026","16:32","frieda","out",248],
    ["21.10.2026","14:32","bert","miss",0],
    ["21.10.2026","15:12","bert","out",124],
    ["26.10.2026","11:32","wilma","in",842],
    ["31.10.2026","18:42","weihnachtsmann","out",0],

    // NOVEMBER

    ["02.11.2026","09:32","bert","in",142],
    ["04.11.2026","14:32","kundenservice","out",1842],
    ["06.11.2026","16:32","weihnachtsmann","out",0],
    ["08.11.2026","11:32","ruediger","out",0],
    ["09.11.2026","16:42","bert","out",342],
    ["11.11.2026","14:32","hilda","in",242],
    ["12.11.2026","13:32","notfall","out",124],
    ["14.11.2026","17:32","frieda","out",324],
    ["16.11.2026","18:42","gustav","out",0],
    ["18.11.2026","10:32","bert","in",284],

    // Erste Anrufe der unbekannten Nummer

    ["19.11.2026","14:32","kundenservice","out",1082],
    ["19.11.2026","17:32","unbekannt","miss",0],
    ["20.11.2026","11:32","weihnachtsmann","out",0],
    ["21.11.2026","12:32","wilma","out",184],
    ["22.11.2026","10:14","unbekannt","miss",0],
    ["23.11.2026","16:38","weihnachtsmann","out",0],
    ["23.11.2026","16:40","weihnachtsmann","out",0],
    ["24.11.2026","14:32","bert","in",384],
    ["25.11.2026","18:42","unbekannt","in",24],
    ["26.11.2026","17:44","erwin","out",42],
    ["27.11.2026","09:16","unbekannt","miss",0],
    ["27.11.2026","10:08","ruediger","out",0],
    ["28.11.2026","11:32","bert","out",184],
    ["28.11.2026","16:23","unbekannt","in",102],
    ["29.11.2026","09:36","weihnachtsmann","out",0],
    ["29.11.2026","11:38","unbekannt","miss",0],
    ["29.11.2026","14:32","hilda","out",242],
    ["29.11.2026","18:12","unbekannt","miss",0],

    // 30. NOVEMBER – LETZTE AKTIVITÄTEN

    ["30.11.2026","09:32","weihnachtsmann","out",0],
    ["30.11.2026","10:24","bert","in",134],
    ["30.11.2026","11:24","unbekannt","miss",0],
    ["30.11.2026","14:31","unbekannt","miss",0],
    ["30.11.2026","14:36","unbekannt","in",198],
    ["30.11.2026","14:42","ruediger","out",0],

    // DEZEMBER – NUR NOCH VERPASSTE ANRUFE

    ["01.12.2026","08:12","direktion","miss",0],
    ["01.12.2026","13:24","direktion","miss",0],
    ["01.12.2026","17:42","direktion","miss",0],

    ["02.12.2026","08:04","direktion","miss",0],
    ["02.12.2026","15:32","direktion","miss",0],

    ["03.12.2026","08:12","direktion","miss",0],
    ["03.12.2026","12:42","direktion","miss",0],
    ["03.12.2026","16:32","direktion","miss",0],

    ["04.12.2026","08:05","direktion","miss",0],
    ["04.12.2026","14:32","direktion","miss",0],

    // Zora wartet vergeblich auf Pickolo

    ["05.12.2026","08:02","direktion","miss",0],
    ["05.12.2026","12:05","direktion","miss",0],
    ["05.12.2026","15:12","zora","miss",0],
    ["05.12.2026","15:25","zora","miss",0],
    ["05.12.2026","15:48","zora","miss",0],
    ["05.12.2026","16:30","direktion","miss",0],
    ["05.12.2026","18:42","zora","miss",0],

    ["06.12.2026","08:04","direktion","miss",0],
    ["06.12.2026","10:15","zora","miss",0],
    ["06.12.2026","14:30","direktion","miss",0],
    ["06.12.2026","17:12","zora","miss",0],

    ["07.12.2026","08:02","direktion","miss",0],
    ["07.12.2026","09:12","zora","miss",0],
    ["07.12.2026","12:10","direktion","miss",0],
    ["07.12.2026","16:45","direktion","miss",0],
    ["07.12.2026","18:32","zora","miss",0],

    ["08.12.2026","08:05","direktion","miss",0],
    ["08.12.2026","09:42","zora","miss",0],
    ["08.12.2026","11:24","direktion","miss",0]

].map(([date, time, contact, type, duration]) => ({
    date,
    time,
    contact,
    type,
    duration
}));
