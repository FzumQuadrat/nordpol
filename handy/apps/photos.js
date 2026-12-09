
/* =====================================================
   PICKOLOS FOTO-MEDIATHEK
   Originalfotos + PickolCam-Aufnahmen
   ===================================================== */

const photoData = Array.from({ length: 77 }, (_, i) => ({
    id: i,
    src: `assets/photos/${String(i).padStart(2, "0")}.png`,
    type: "original"
}));


/* =====================================================
   ZUFÄLLIGE REIHENFOLGE DER ORIGINALFOTOS
   ===================================================== */

let photoOrder = null;

try {

    photoOrder = JSON.parse(
        localStorage.getItem("pickolo-photo-order") || "null"
    );

} catch (error) {

    console.warn("Fotoreihenfolge konnte nicht geladen werden.");
}

if (
    !Array.isArray(photoOrder) ||
    photoOrder.length !== photoData.length ||
    new Set(photoOrder).size !== photoData.length ||
    !photoOrder.every(id =>
        Number.isInteger(id) &&
        id >= 0 &&
        id < photoData.length
    )
) {

    photoOrder = photoData.map(photo => photo.id);

    // Fisher-Yates-Algorithmus
    for (let i = photoOrder.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [photoOrder[i], photoOrder[j]] =
            [photoOrder[j], photoOrder[i]];
    }

    localStorage.setItem(
        "pickolo-photo-order",
        JSON.stringify(photoOrder)
    );
}

photoData.sort((a, b) =>
    photoOrder.indexOf(a.id) - photoOrder.indexOf(b.id)
);


/* =====================================================
   FOTO-APP
   ===================================================== */

registerApp("Fotos", function (content) {

    let currentIndex = 0;
    let allPhotos = [...photoData];
    let cameraPhotos = [];
    let objectURLs = [];
    let disposed = false;

    content.innerHTML = `
        <div class="photo-library"></div>
    `;

    const library = content.querySelector(".photo-library");


    /* ================================================
       KAMERA-FOTOS LADEN
       ================================================ */

    async function loadCameraPhotos() {

        try {

            if (typeof getPickoloCameraPhotos !== "function") {
                return;
            }

            const storedPhotos =
                await getPickoloCameraPhotos();

            if (disposed || !library.isConnected) return;

            cameraPhotos = storedPhotos
                .sort((a, b) =>
                    new Date(b.createdAt) -
                    new Date(a.createdAt)
                )
                .map(photo => {

                    const url =
                        URL.createObjectURL(photo.blob);

                    objectURLs.push(url);

                    return {
                        id: "camera-" + photo.id,
                        src: url,
                        type: "camera",
                        createdAt: photo.createdAt
                    };
                });

            // Neue Kamera-Fotos zuerst,
            // danach Pickolos Originalfotos
            allPhotos = [
                ...cameraPhotos,
                ...photoData
            ];

        } catch (error) {

            console.error(
                "Kamera-Fotos konnten nicht geladen werden:",
                error
            );

            // Originalfotos bleiben trotzdem verfügbar
            allPhotos = [...photoData];
        }
    }


    /* ================================================
       DATUM FORMATIEREN
       ================================================ */

    function formatPhotoDate(dateString) {

        return new Date(dateString).toLocaleString(
            "de-DE",
            {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
        );
    }


    /* ================================================
       GALERIE
       ================================================ */

    function showGallery() {

        if (disposed) return;

        library.innerHTML = `
            <div class="photo-summary">

                ${allPhotos.length} Fotos

                ${cameraPhotos.length > 0 ? `
                    <div class="photo-camera-summary">

                        ${cameraPhotos.length}
                        eigene
                        ${cameraPhotos.length === 1
                            ? "Aufnahme"
                            : "Aufnahmen"}

                    </div>
                ` : ""}

            </div>

            <div class="photo-grid">

                ${allPhotos.map((photo, index) => `

                    <button class="photo-thumbnail"
                            data-index="${index}">

                        <img src="${photo.src}"
                             loading="lazy"
                             alt="${photo.type === "camera"
                                ? "Eigene Kameraaufnahme"
                                : "Foto " + photo.id}">

                        ${photo.type === "camera" ? `
                            <span class="photo-camera-badge">
                                📷
                            </span>
                        ` : ""}

                    </button>

                `).join("")}

            </div>
        `;

        library.querySelectorAll(".photo-thumbnail")
            .forEach(button => {

                button.addEventListener("click", () => {

                    showPhoto(
                        Number(button.dataset.index)
                    );
                });
            });
    }


    /* ================================================
       EINZELANSICHT
       ================================================ */

    function showPhoto(index) {

        if (
            disposed ||
            index < 0 ||
            index >= allPhotos.length
        ) return;

        currentIndex = index;

        const photo = allPhotos[currentIndex];

        library.innerHTML = `

            <div class="photo-viewer">

                <button class="photo-back">
                    ‹ Mediathek
                </button>

                ${photo.type === "camera" ? `

                    <div class="photo-capture-info">

                        <strong>PickolCam</strong>

                        <span>
                            ${formatPhotoDate(photo.createdAt)}
                        </span>

                    </div>

                ` : ""}

                <div class="photo-full">

                    <img src="${photo.src}" alt="Foto">

                </div>

                <div class="photo-navigation">

                    <button id="photo-prev"
                        ${currentIndex === 0
                            ? "disabled"
                            : ""}>
                        ‹
                    </button>

                    <span>
                        ${currentIndex + 1} /
                        ${allPhotos.length}
                    </span>

                    <button id="photo-next"
                        ${currentIndex === allPhotos.length - 1
                            ? "disabled"
                            : ""}>
                        ›
                    </button>

                </div>

                ${photo.type === "camera" ? `

                    <button class="photo-download">

                        ↓ Foto speichern

                    </button>

                ` : ""}

            </div>
        `;

        library.querySelector(".photo-back")
            .addEventListener("click", showGallery);

        library.querySelector("#photo-prev")
            .addEventListener("click", () => {

                if (currentIndex > 0) {

                    showPhoto(currentIndex - 1);
                }
            });

        library.querySelector("#photo-next")
            .addEventListener("click", () => {

                if (currentIndex < allPhotos.length - 1) {

                    showPhoto(currentIndex + 1);
                }
            });

        const downloadButton =
            library.querySelector(".photo-download");

        if (downloadButton) {

            downloadButton.addEventListener("click", () => {

                downloadPhoto(photo);
            });
        }

        content.scrollTop = 0;
    }


    /* ================================================
       EIGENE FOTOS HERUNTERLADEN
       ================================================ */

    function downloadPhoto(photo) {

        const link = document.createElement("a");

        link.href = photo.src;

        link.download =
            "PickolCam-" + photo.id.replace("camera-", "") +
            ".jpg";

        document.body.appendChild(link);

        link.click();
        link.remove();
    }


    /* ================================================
       SPEICHER BEIM VERLASSEN FREIGEBEN
       ================================================ */

    function cleanup() {

        if (disposed) return;

        disposed = true;

        objectURLs.forEach(url => {

            URL.revokeObjectURL(url);
        });

        objectURLs = [];

        observer.disconnect();

        window.removeEventListener(
            "pagehide",
            cleanup
        );
    }

    const appScreen =
        document.getElementById("appscreen");

    const observer = new MutationObserver(() => {

        if (
            !library.isConnected ||
            appScreen.hidden
        ) {

            cleanup();
        }
    });

    observer.observe(appScreen, {
        attributes: true,
        attributeFilter: ["hidden"],
        childList: true,
        subtree: true
    });

    window.addEventListener("pagehide", cleanup);


    /* ================================================
       APP STARTEN
       ================================================ */

    async function initialize() {

        library.innerHTML = `
            <div class="photo-summary">
                Fotos werden geladen...
            </div>
        `;

        await loadCameraPhotos();

        if (!disposed && library.isConnected) {

            showGallery();
        }
    }

    initialize();

});
