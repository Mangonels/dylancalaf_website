const image = document.querySelector("img");
const speechBubble = document.querySelector("#speech-bubble");

image.addEventListener("mouseover", () => {
   speechBubble.style.visibility = "hidden";
});