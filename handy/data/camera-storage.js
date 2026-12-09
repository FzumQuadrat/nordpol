
/* =====================================================
   PICKOLOCAM – LOKALER FOTOSPEICHER
   ===================================================== */

function openPickoloCameraDB() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(
            "PickoloCameraDB", 1
        );

        request.onupgradeneeded = () => {

            const db = request.result;

            if (!db.objectStoreNames.contains("photos")) {

                db.createObjectStore("photos", {
                    keyPath: "id",
                    autoIncrement: true
                });
            }
        };

        request.onsuccess = () => resolve(request.result);

        request.onerror = () => reject(request.error);
    });
}


async function savePickoloCameraPhoto(blob) {

    const db = await openPickoloCameraDB();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            "photos", "readwrite"
        );

        const store = transaction.objectStore("photos");

        const request = store.add({
            blob: blob,
            createdAt: new Date().toISOString()
        });

        transaction.oncomplete = () => {
            db.close();
            resolve(request.result);
        };

        transaction.onabort = transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };
    });
}


async function getPickoloCameraPhotos() {

    const db = await openPickoloCameraDB();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            "photos", "readonly"
        );

        const request = transaction
            .objectStore("photos")
            .getAll();

        request.onsuccess = () => {

            const photos = request.result.reverse();

            db.close();

            resolve(photos);
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };
    });
}
