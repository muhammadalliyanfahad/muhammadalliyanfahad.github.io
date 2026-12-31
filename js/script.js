const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

const text = "Computer Science Student";
const typewriter = document.getElementById("typewriter");

let index = 0;

function type() {
    if (index < text.length) {
        typewriter.textContent += text.charAt(index);
        index++;
        setTimeout(type, 90);
    }
}

if (typewriter) {
    type();
}