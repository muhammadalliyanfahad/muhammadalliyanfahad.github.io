// typewriter code 

const roles = [
    "Computer Science Student",
    "Front-End Developer",
    "Software Engineer",
    "Web Designer",
    "Problem Solver"
];

const typewriter = document.getElementById("typewriter");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typewriter) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
        typewriter.textContent = currentRole.substring(0, charIndex);
    } else {
        charIndex++;
        typewriter.textContent = currentRole.substring(0, charIndex);
    }

    let speed = isDeleting ? 45 : 90;

    // Pause when the full word is typed out
    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1800;
        isDeleting = true;
    }
    // Move to the next word once deleted
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();