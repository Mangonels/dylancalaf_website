document.addEventListener('DOMContentLoaded', function() {
    const image = document.querySelector("footer a img"); // More specific selector
    const speechBubble = document.querySelector("footer #speech-bubble"); // More specific selector

    if (image && speechBubble) { // Check if elements exist
        image.addEventListener("mouseover", () => {
            speechBubble.style.visibility = "visible";
        });

        image.addEventListener("mouseout", () => {
            speechBubble.style.visibility = "hidden";
        });
    }
});