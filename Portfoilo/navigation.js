// SELECT NAVIGATION ELEMENTS

const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.querySelectorAll(".navbar a");


// ALL WEBSITE SECTIONS

const sections = document.querySelectorAll(
    "#home, #section-about, #section-skill, #section-project, #resume, #contact"
);


// MOBILE MENU

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

    });

}


// NAVIGATION CLICK FUNCTION

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        // Get the section ID from href

        const sectionId = link.getAttribute("href");

        const targetSection = document.querySelector(sectionId);

        // Move to the selected section

        if (targetSection) {

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

        // Close mobile menu

        if (navbar) {
            navbar.classList.remove("active");
        }

    });

});


// ACTIVE NAVIGATION WHILE SCROLLING

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active-link");

        }

    });

});