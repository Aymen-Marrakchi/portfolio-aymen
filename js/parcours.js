document.addEventListener("DOMContentLoaded", function () {

    const openButton = document.getElementById("show-graduation-video");
    const modal = document.getElementById("graduation-modal");
    const closeButton = document.getElementById("graduation-close");
    const overlay = document.getElementById("graduation-overlay");
    const video = document.getElementById("graduation-video");

    if (!openButton || !modal || !closeButton || !overlay || !video) {
        return;
    }

    function openModal() {
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        video.play().catch(() => {});
    }

    function closeModal() {
        video.pause();
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    openButton.addEventListener("click", openModal);
    closeButton.addEventListener("click", closeModal);
    overlay.addEventListener("click", closeModal);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });

});