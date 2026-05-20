const typingText = document.getElementById("typing");

const words = [
    "Frontend Developer",
    "Web Designer",
    "BCA Student",
    "UI Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(isDeleting){

        typingText.textContent =
        currentWord.substring(0, charIndex--);

    }else{

        typingText.textContent =
        currentWord.substring(0, charIndex++);

    }

    let speed = isDeleting ? 80 : 120;

    if(!isDeleting && charIndex === currentWord.length){

        speed = 1500;
        isDeleting = true;

    }else if(isDeleting && charIndex === 0){

        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;

    }

    setTimeout(typeEffect, speed);
}

typeEffect();

/* Navbar Shadow on Scroll */

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.boxShadow =
        "0px 0px 15px rgba(0,0,0,0.5)";

    }else{

        nav.style.boxShadow = "none";

    }

});

/* Project Card Animation */

const projectCard =
document.querySelector(".project-card");

projectCard.addEventListener("mouseenter", () => {

    projectCard.style.transform =
    "translateY(-10px) scale(1.02)";

});

projectCard.addEventListener("mouseleave", () => {

    projectCard.style.transform =
    "translateY(0px) scale(1)";

});