document.addEventListener('DOMContentLoaded', function() {
    const linktreeIcon = document.querySelector("footer a img");
    const speechBubble = document.querySelector("footer #speech-bubble");
    let hasHovered = false;

    if (linktreeIcon && speechBubble) {
        linktreeIcon.addEventListener("mouseover", () => {
            if (!hasHovered) {
                speechBubble.style.visibility = "hidden";
                hasHovered = true;
            }
        });
    }
});