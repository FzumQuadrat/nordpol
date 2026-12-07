
/* =========================================
   PICKOLOS 2.0 – CHRISTMAS EDITION
   ========================================= */

const CORRECT_PIN = "2412";

let enteredPin = "";
let unlocked = false;
let checking = false;

const lockscreen = document.getElementById("lockscreen");
const homescreen = document.getElementById("homescreen");
const appscreen = document.getElementById("appscreen");

const pinMessage = document.getElementById("pin-message");
const pinDots = document.getElementById("pin-dots");
const dots = document.querySelectorAll("#pin-dots span");

/* =========================================
   UHRZEIT UND DATUM
   ========================================= */

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString("de-DE", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const date = now.toLocaleDateString("de-DE", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });

    document.getElementById("clock").textContent = time;

    document.getElementById("status-clock").textContent = time;

    document.getElementById("date").textContent = date;
}

updateClock();

setInterval(updateClock, 1000);

/* =========================================
   PIN-ANZEIGE
   ========================================= */

function updateDots() {

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "filled",
            index < enteredPin.length
        );

    });
}

/* =========================================
   PIN-EINGABE
   ========================================= */

function handleKey(key) {

    if (unlocked || checking) return;

    pinMessage.textContent = "PIN eingeben";

    if (key === "delete") {

        enteredPin = enteredPin.slice(0, -1);

        updateDots();

        return;
    }

    if (!/^\d$/.test(key)) return;

    if (enteredPin.length >= 4) return;

    enteredPin += key;

    updateDots();

    if (enteredPin.length === 4) {

        checking = true;

        setTimeout(checkPin, 180);
    }
}

/* Bildschirmtastatur */

document.querySelectorAll("[data-key]").forEach(button => {

    button.addEventListener("click", () => {

        handleKey(button.dataset.key);

    });

});

/* Physische Tastatur */

document.addEventListener("keydown", event => {

    if (unlocked) return;

    if (/^\d$/.test(event.key)) {

        handleKey(event.key);
    }

    if (event.key === "Backspace") {

        event.preventDefault();

        handleKey("delete");
    }

});

/* =========================================
   PIN ÜBERPRÜFEN
   ========================================= */

function checkPin() {

    if (enteredPin === CORRECT_PIN) {

        pinMessage.textContent = "Gerät wird entsperrt …";

        lockscreen.classList.add("unlocking");

        setTimeout(unlockPhone, 300);

    } else {

        pinMessage.textContent = "Falsche PIN";

        pinDots.classList.add("shake", "error");

        if (navigator.vibrate) {

            navigator.vibrate(150);
        }

        setTimeout(() => {

            enteredPin = "";

            checking = false;

            pinDots.classList.remove("shake", "error");

            updateDots();

        }, 500);
    }
}

/* =========================================
   GERÄT ENTSPERREN
   ========================================= */

function unlockPhone() {

    unlocked = true;

    checking = false;

    enteredPin = "";

    updateDots();

    try {

        localStorage.setItem("pickolos-unlocked", "true");

    } catch (error) {

        console.warn("Entsperrstatus konnte nicht gespeichert werden.");
    }

    lockscreen.hidden = true;

    appscreen.hidden = true;

    homescreen.hidden = false;
}

/* =========================================
   GERÄT SPERREN
   ========================================= */

function lockPhone() {

    unlocked = false;

    checking = false;

    enteredPin = "";

    try {

        localStorage.removeItem("pickolos-unlocked");

    } catch (error) {

        console.warn("Entsperrstatus konnte nicht gelöscht werden.");
    }

    homescreen.hidden = true;

    appscreen.hidden = true;

    lockscreen.hidden = false;

    lockscreen.classList.remove("unlocking");

    pinDots.classList.remove("shake", "error");

    pinMessage.textContent = "PIN eingeben";

    updateDots();
}

document.getElementById("lock-button")
    .addEventListener("click", lockPhone);

/* =========================================
   APP-SYSTEM
   ========================================= */

/*
   Hier registrieren wir später unsere
   einzelnen Apps und ihre Funktionen.
*/

const appRegistry = {};

function registerApp(name, renderFunction) {

    appRegistry[name] = renderFunction;
}

/* Platzhalter für noch nicht verfügbare Apps */

function renderUnavailableApp(content) {

    content.innerHTML = `
        <div class="notice">

            <strong>⚠ Datenwiederherstellung</strong>

            <p>
                Die Daten dieser Anwendung werden derzeit
                von der kriminaltechnischen Untersuchungsstelle
                Nordpol ausgewertet.
            </p>

            <p>
                Bitte versuchen Sie es zu einem
                späteren Zeitpunkt erneut.
            </p>

        </div>
    `;
}

/* Apps öffnen */

function openApp(name) {

    if (!unlocked) return;

    homescreen.hidden = true;

    appscreen.hidden = false;

    document.getElementById("app-title").textContent = name;

    const content = document.getElementById("app-content");

    content.innerHTML = "";

    content.scrollTop = 0;

    if (typeof appRegistry[name] === "function") {

        appRegistry[name](content);

    } else {

        renderUnavailableApp(content);
    }

    content.scrollTop = 0;
}

/* App-Buttons aktivieren */

document.querySelectorAll("[data-app]").forEach(button => {

    button.addEventListener("click", () => {

        openApp(button.dataset.app);

    });

});

/* =========================================
   ZURÜCK ZUM HOMESCREEN
   ========================================= */

function goHome() {

    if (!unlocked) return;

    appscreen.hidden = true;

    homescreen.hidden = false;
}

document.getElementById("back-button")
    .addEventListener("click", goHome);

document.getElementById("home-indicator")
    .addEventListener("click", goHome);

/* =========================================
   GESPEICHERTEN STATUS WIEDERHERSTELLEN
   ========================================= */

try {

    if (localStorage.getItem("pickolos-unlocked") === "true") {

        unlockPhone();
    }

} catch (error) {

    console.warn("Gespeicherter Status nicht verfügbar.");
}
