
const photoData = Array.from({ length: 77 }, (_, i) => ({
    id: i,
    src: `assets/photos/${String(i).padStart(2, "0")}.png`
}));

registerApp("Fotos", function (content) {
    let currentIndex = 0;

    function showGallery() {
        content.innerHTML = `
            <div class="photo-summary">
                ${photoData.length} Fotos
            </div>
            <div class="photo-grid">
                ${photoData.map((photo, index) => `
                    <button class="photo-thumbnail"
                            data-index="${index}">
                        <img src="${photo.src}"
                             loading="lazy"
                             alt="Foto ${photo.id}">
                    </button>
                `).join("")}
            </div>
        `;

        content.querySelectorAll(".photo-thumbnail")
            .forEach(button => {
                button.addEventListener("click", () => {
                    showPhoto(Number(button.dataset.index));
                });
            });
    }

    function showPhoto(index) {
        currentIndex = index;
        const photo = photoData[currentIndex];

        content.innerHTML = `
            <div class="photo-viewer">
                <button class="photo-back">
                    ‹ Mediathek
                </button>

                <div class="photo-full">
                    <img src="${photo.src}" alt="Foto">
                </div>

                <div class="photo-navigation">
                    <button id="photo-prev"
                        ${currentIndex === 0 ? "disabled" : ""}>
                        ‹
                    </button>

                    <span>
                        ${currentIndex + 1} / ${photoData.length}
                    </span>

                    <button id="photo-next"
                        ${currentIndex === photoData.length - 1
                            ? "disabled" : ""}>
                        ›
                    </button>
                </div>
            </div>
        `;

        content.querySelector(".photo-back")
            .addEventListener("click", showGallery);

        content.querySelector("#photo-prev")
            .addEventListener("click", () => {
                if (currentIndex > 0) {
                    showPhoto(currentIndex - 1);
                }
            });

        content.querySelector("#photo-next")
            .addEventListener("click", () => {
                if (currentIndex < photoData.length - 1) {
                    showPhoto(currentIndex + 1);
                }
            });

        content.scrollTop = 0;
    }

    showGallery();
});
