// Portfolio JavaScript

console.log("Portfolio website loaded successfully!");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Close mobile menu after clicking a navigation link

const navItems = document.querySelectorAll("#nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// Back to Top Button

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// Dynamic Copyright Year

const currentYear = new Date().getFullYear();

document.getElementById("current-year").textContent = currentYear;

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".about, .skills, .projects, .certifications, .contact"
);

const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});