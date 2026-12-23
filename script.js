
console.log("Welcome to Alkesh's Portfolio!");


// Select all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Select all project cards
const projectCards = document.querySelectorAll(".project-card");

// Add click event to every filter button
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected category
        const selectedFilter = button.getAttribute("data-filter");

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Filter project cards
        projectCards.forEach(function(card) {

            const projectCategory = card.getAttribute("data-category");

            if (
                selectedFilter === "all" ||
                selectedFilter === projectCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});

// Select contact form
const contactForm = document.querySelector("#contactForm");

// Listen for form submission
contactForm.addEventListener("submit", function(event) {

    // Stop default form submission
    event.preventDefault();

    // Get input values
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    // Select status message
    const status = document.querySelector("#form-status");

    // Check empty fields
    if (!name || !email || !subject || !message) {
        status.textContent = "Please fill in all fields.";
        return;
    }

    // Prepare email content
    const recipient = "alkeshshkl@gmail.com";

    const body =
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message;

    // Create email link
    const mailtoLink =
        "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    // Show instructions
    status.textContent =
        "Opening your email application. Please send the prepared message.";

    // Open default email application
    window.location.href = mailtoLink;

});
// Typing Effect
const typingText = document.querySelector("#typing-text");

const roles = [
    "Java Developer",
    "Software Developer",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 60 : 100;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}// Scroll Reveal Animation

document.body.classList.add("js-ready");

const revealElements = document.querySelectorAll(
    ".section-heading, .about-container, .skill-card, .project-card, .contact-container"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");

            // Stop observing after the element appears
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    observer.observe(element);
});// Mobile Navigation Menu

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after clicking a navigation link

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });

}