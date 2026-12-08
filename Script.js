
// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

const navLinks = document.querySelectorAll(".navbar a");


// Open and close mobile menu

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen ? "✕" : "☰";

    });

}


// Close mobile menu after clicking a link

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbar) {
            navbar.classList.remove("active");
        }

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = "☰";
        }

    });

});


// 2. TYPING ANIMATION


const typingElement = document.getElementById("typing");

const roles = [
    "Full Stack Developer",
    "Java Developer",
    "Web Developer",
    "Software Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingAnimation() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (deleting) {

        typingElement.textContent =
            currentRole.substring(0, characterIndex - 1);

        characterIndex--;

    } else {

        typingElement.textContent =
            currentRole.substring(0, characterIndex + 1);

        characterIndex++;

    }

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;
        speed = 1500;

    }

    else if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 500;

    }

    setTimeout(typingAnimation, speed);

}

if (typingElement) {
    typingAnimation();
}



// 3. SKILLS FILTER


const filterButtons = document.querySelectorAll(
    ".fillter-btn, .fillter-btn-active"
);

const skillCards = document.querySelectorAll(".skill-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {

            btn.classList.remove("fillter-btn-active");
            btn.classList.add("fillter-btn");

        });

        button.classList.add("fillter-btn-active");
        button.classList.remove("fillter-btn");

        const selectedCategory =
            button.dataset.category.trim().toLowerCase();

        skillCards.forEach(function (card) {

            const cardCategory =
                card.dataset.category.trim().toLowerCase();

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});



// 4. SCROLL REVEAL ANIMATION


const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .resume-content, #contactForm"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {

    element.classList.add("reveal");

    observer.observe(element);

});



// 5. ACTIVE NAVIGATION

const sections = document.querySelectorAll(
    "#home, #section-about, #section-skill, #section-project, #resume, #contact"
);

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 150) {

            currentSection = section.id;

        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active-link");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();



// 6. AUTOMATIC FOOTER YEAR


const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}



// 7. CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("userMessage").value.trim();

        if (!name || !email || !message) {

            alert("Please fill in all the fields.");

            return;

        }

        const myEmail = "yourmail@example.com";

        const subject = encodeURIComponent(
            "Portfolio Contact - " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:" + myEmail +
            "?subject=" + subject +
            "&body=" + body;

    });

}



// 8. CONSOLE MESSAGE


console.log("Manthesh Portfolio JavaScript Loaded Successfully!");


// document.querySelectorAll('.navbar a[href^="#"]').forEach(link => {

//     link.addEventListener("click", function (event) {

//         const targetId = this.getAttribute("href");
//         const targetSection = document.querySelector(targetId);

//         if (targetSection) {
//             event.preventDefault();

//             targetSection.scrollIntoView({
//                 behavior: "smooth",
//                 block: "start"
//             });
//         }

//     });

// });