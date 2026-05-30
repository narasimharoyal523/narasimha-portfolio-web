/* ======================================
   LOADER
====================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 1000);

});


/* ======================================
   TYPING EFFECT
====================================== */

const typingText = [
    "Python Developer",
    "Flask Developer",
    "AI Enthusiast",
    "Web Developer",
    "Problem Solver"
];

let textIndex = 0;
let charIndex = 0;

const typingElement =
document.getElementById("typing");

function typeText() {

    if(charIndex <
        typingText[textIndex].length)
    {
        typingElement.textContent +=
        typingText[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText,100);
    }

    else {

        setTimeout(eraseText,1500);
    }
}

function eraseText() {

    if(charIndex > 0)
    {
        typingElement.textContent =
        typingText[textIndex].substring(
            0,
            charIndex - 1
        );

        charIndex--;

        setTimeout(eraseText,50);
    }

    else {

        textIndex++;

        if(textIndex >= typingText.length)
        {
            textIndex = 0;
        }

        setTimeout(typeText,500);
    }
}

document.addEventListener("DOMContentLoaded", () => {

    if(typingText.length)
    {
        setTimeout(typeText,1000);
    }
});


/* ======================================
   DARK MODE
====================================== */

const themeBtn =
document.getElementById("themeBtn");

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "dark")
{
    document.body.classList.add("dark-mode");

    themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode"))
    {
        localStorage.setItem("theme","dark");

        themeBtn.innerHTML = "☀️";
    }

    else {

        localStorage.setItem("theme","light");

        themeBtn.innerHTML = "🌙";
    }
});


/* ======================================
   COUNTER ANIMATION
====================================== */

const counters =
document.querySelectorAll(".counter");

const speed = 200;

function runCounters() {

    counters.forEach(counter => {

        const updateCounter = () => {

            const target =
            +counter.getAttribute("data-target");

            const count =
            +counter.innerText;

            const increment =
            target / speed;

            if(count < target)
            {
                counter.innerText =
                Math.ceil(count + increment);

                setTimeout(updateCounter,20);
            }

            else {

                counter.innerText = target;
            }
        };

        updateCounter();
    });
}

let counterStarted = false;

window.addEventListener("scroll", () => {

    const statsSection =
    document.querySelector(".stats");

    if(statsSection)
    {
        const position =
        statsSection.getBoundingClientRect().top;

        const screenHeight =
        window.innerHeight;

        if(position < screenHeight && !counterStarted)
        {
            runCounters();

            counterStarted = true;
        }
    }
});


/* ======================================
   SCROLL TO TOP BUTTON
====================================== */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400)
    {
        topBtn.style.display = "block";
    }

    else {

        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"
    });
});


/* ======================================
   NAVBAR SCROLL EFFECT
====================================== */

const nav =
document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50)
    {
        nav.style.background =
        "rgba(15,23,42,0.9)";

        nav.style.backdropFilter =
        "blur(20px)";
    }

    else {

        nav.style.background =
        "rgba(255,255,255,0.05)";
    }
});


/* ======================================
   ACTIVE NAV LINK
====================================== */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        if(window.scrollY >= sectionTop)
        {
            current =
            section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === "#" + current
        )
        {
            link.classList.add("active");
        }
    });
});


/* ======================================
   REVEAL ON SCROLL
====================================== */

const revealElements =
document.querySelectorAll(
    ".card, .skill, .stats div"
);

function reveal() {

    revealElements.forEach(element => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        element.getBoundingClientRect().top;

        const revealPoint = 100;

        if(revealTop <
            windowHeight - revealPoint)
        {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", reveal);

reveal();


/* ======================================
   PROJECT CARD TILT EFFECT
====================================== */

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove",
    (e) => {

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const rotateX =
        (y - rect.height/2) / 20;

        const rotateY =
        (rect.width/2 - x) / 20;

        card.style.transform =
        `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.05)
        `;
    });

    card.addEventListener("mouseleave",
    () => {

        card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0)";
    });
});


/* ======================================
   MOUSE GLOW EFFECT
====================================== */

const glow =
document.createElement("div");

glow.classList.add("cursor-glow");

document.body.appendChild(glow);

document.addEventListener("mousemove",
(e) => {

    glow.style.left =
    e.clientX + "px";

    glow.style.top =
    e.clientY + "px";
});


/* ======================================
   SMOOTH SCROLL FOR NAV LINKS
====================================== */

document.querySelectorAll(
'nav a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener("click",
    function(e){

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({

            behavior:"smooth"
        });
    });
});

/* ==========================
   PROJECT FILTER
========================== */

const filterButtons =
document.querySelectorAll(".filter-btn");

const projects =
document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        document
        .querySelector(".active-filter")
        .classList.remove("active-filter");

        button.classList.add("active-filter");

        const filter =
        button.getAttribute("data-filter");

        projects.forEach(project => {

            if(
                filter === "all" ||
                project.classList.contains(filter)
            )
            {
                project.style.display =
                "block";
            }
            else
            {
                project.style.display =
                "none";
            }
        });
    });
});