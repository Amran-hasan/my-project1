const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const infoBoxes = document.querySelectorAll(".info-box");

infoBoxes.forEach((box) => {

    box.addEventListener("mouseenter", () => {
        box.style.boxShadow = "0 0 25px rgba(56,189,248,0.4)";
    });

    box.addEventListener("mouseleave", () => {
        box.style.boxShadow = "none";
    });

});


const skillBoxes = document.querySelectorAll(".skill-box");

skillBoxes.forEach((box) => {

    box.addEventListener("mouseenter", () => {
        box.style.background = "#111c33";
    });

    box.addEventListener("mouseleave", () => {
        box.style.background = "#0f172a";
    });

});

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {
        card.style.background = "#111c33";
    });

    card.addEventListener("mouseleave", () => {
        card.style.background = "#0f172a";
    });

});

const educationCards = document.querySelectorAll(".education-card");

educationCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {
        card.style.background = "#111c33";
    });

    card.addEventListener("mouseleave", () => {
        card.style.background = "#0f172a";
    });

});


const contactForm = document.querySelector(".contact-form");
const contactBtn = document.querySelector(".contact-btn");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    contactBtn.innerText = "✓ Message Sent";

    setTimeout(() => {

        contactBtn.innerText = "Send Message";
        contactForm.reset();

    }, 2500);

});

const dateElement = document.getElementById("current-date");
const timeElement = document.getElementById("current-time");

function updateDateTime() {

    const now = new Date();

    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    dateElement.innerHTML =
        now.toLocaleDateString("en-US", dateOptions);

    timeElement.innerHTML =
        now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
}

updateDateTime();

setInterval(updateDateTime, 1000);