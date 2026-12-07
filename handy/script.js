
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

/* Uhrzeit und Datum */

function updateClock() {
    const now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleTimeString("de-DE", {
            hour: "2-digit",
            minute: "2-digit"
        });

    const date = now.toLocaleDateString("de-DE", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });

    document.getElementById("date").textContent = date;
    document.getElementById("home-date").textContent = date;
}

updateClock();
setInterval(updateClock, 1000);

/* PIN-Anzeige */

function updateDots() {
    dots.forEach((dot, index) => {
        dot.classList.toggle(
            "filled",
            index < enteredPin.length
        );
    });
}

/* PIN-Eingabe */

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

document.querySelectorAll("[data-key]").forEach(button => {
    button.addEventListener("click", () => {
        handleKey(button.dataset.key);
    });
});

/* Eingabe über physische Tastatur */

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

/* PIN überprüfen */

function checkPin() {
    if (enteredPin === CORRECT_PIN) {
        pinMessage.textContent = "Gerät wird entsperrt …";
        lockscreen.classList.add("unlocking");

        setTimeout(() => {
            unlockPhone();
        }, 300);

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

/* Gerät entsperren */

function unlockPhone() {
    unlocked = true;
    checking = false;

    localStorage.setItem("pickolos-unlocked", "true");

    lockscreen.hidden = true;
    appscreen.hidden = true;
    homescreen.hidden = false;
}

/* Gerät sperren */

function lockPhone() {
    unlocked = false;
    checking = false;
    enteredPin = "";

    localStorage.removeItem("pickolos-unlocked");

    homescreen.hidden = true;
    appscreen.hidden = true;
    lockscreen.hidden = false;

    lockscreen.classList.remove("unlocking");
    pinMessage.textContent = "PIN eingeben";

    updateDots();
}

document.getElementById("lock-button")
    .addEventListener("click", lockPhone);

/* Apps öffnen */

function openApp(name) {
    if (!unlocked) return;

    homescreen.hidden = true;
    appscreen.hidden = false;

    document.getElementById("app-title").textContent = name;

    const content = document.getElementById("app-content");

    if (name === "Einstellungen") {
        content.innerHTML = `
            <div class="notice">
                <strong>Geräteinformationen</strong>
                <p>Gerätename: Pickolos Handy</p>
                <p>Betriebssystem: PickolOS 1.0</p>
                <p>Mobilfunkanbieter: WichtelNet</p>
                <p>Eigentümer: Pickolo</p>
            </div>
        `;
    } else {
        content.innerHTML = `
            <div class="notice">
                <strong>⚠ Datenwiederherstellung</strong>
                <p>
                    Die Daten dieser Anwendung werden derzeit
                    von der kriminaltechnischen Untersuchungsstelle
                    Nordpol ausgewertet.
                </p>
                <p>Bitte versuchen Sie es zu einem späteren Zeitpunkt erneut.</p>
            </div>
        `;
    }
}

document.querySelectorAll("[data-app]").forEach(button => {
    button.addEventListener("click", () => {
        openApp(button.dataset.app);
    });
});

/* Zurück zum Homescreen */

function goHome() {
    if (!unlocked) return;

    appscreen.hidden = true;
    homescreen.hidden = false;
}

document.getElementById("back-button")
    .addEventListener("click", goHome);

document.getElementById("home-indicator")
    .addEventListener("click", goHome);

/* Gespeicherten Entsperrstatus wiederherstellen */

if (localStorage.getItem("pickolos-unlocked") === "true") {
    unlockPhone();
}

